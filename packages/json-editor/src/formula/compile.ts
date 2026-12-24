/*
 * Acorn 负责分词、优先级和语法检查。这里逐个检查语法树节点，并把允许的节点
 * 转为接收当前数据的求值函数。编译过程不读取表单数据，也不执行用户输入的源码。
 */

import { parse, tokenizer, tokTypes, type AnyNode } from 'acorn';
import type { FormulaMode, FormulaOptions } from './options';
import { formulaCalls, scalar, type Evaluate } from './functions';

const syntax = { ecmaVersion: 2020, sourceType: 'module' } as const;
const reservedKeys = new Set(['__proto__', 'prototype', 'constructor']);

/** 取值和写回配置都不允许使用原型相关的保留名称。 */
export function isReservedKey(key: string) {
  return reservedKeys.has(key);
}

/** offset 与文本框选区一样从 0 开始，公式面板可直接定位到出错的源码。 */
function invalid(message: string, offset: number): never {
  throw Object.assign(new SyntaxError(message), { offset });
}

/**
 * 解析整段输入，防止只读取开头一个合法表达式而忽略尾部的语句。
 * 保留括号节点以便限制嵌套深度。通过词法单元识别分号，字符串和注释中的分号不受影响。
 */
function parseFormula(source: string) {
  try {
    const { body } = parse(source, {
      ...syntax,
      preserveParens: true,
      onToken(token) {
        if (token.type === tokTypes.semi)
          invalid('公式中不能使用分号', token.start);
      },
    });
    const [first, extra] = body;
    if (first?.type !== 'ExpressionStatement' || extra)
      invalid('请输入一条表达式', extra?.start ?? first?.start ?? 0);
    return first.expression;
  } catch (error) {
    // Acorn 提供的是原文绝对位置 pos，多行公式和中文字段都无需再换算行列。
    if (error instanceof SyntaxError && 'pos' in error)
      Object.assign(error, { offset: error.pos });
    throw error;
  }
}

/**
 * 读取事件参数中一个占位符的公式。传入的文本从左花括号之后开始。
 * 公式不支持对象和代码块，因此遇到第一个独立的右花括号就结束。
 * 用 Acorn 分词可以跳过字符串和注释里的花括号，避免截断合法公式。
 */
export function readPlaceholder(text: string) {
  const tokens = tokenizer(text, syntax);
  let token = tokens.getToken();
  while (token.type !== tokTypes.braceR) {
    if (token.type === tokTypes.eof)
      invalid('参数公式缺少右花括号或超出长度限制', token.start);
    token = tokens.getToken();
  }
  return text.slice(0, token.start);
}

/** 静态字段名在保存前就能检查。动态下标必须在每次运行时用实际值再次检查。 */
function checkKey(key: unknown, offset: number) {
  if (typeof key !== 'string' && typeof key !== 'number')
    invalid('字段名必须是字符串或数字', offset);
  if (isReservedKey(String(key))) invalid('不能访问字段 ' + key, offset);
  return key;
}

/** 根变量和嵌套属性只读当前数据的自有字段，不查找全局变量、原型成员或函数。 */
function field(data: any, key: string | number) {
  if (data == null || !Object.prototype.hasOwnProperty.call(data, key))
    throw Error('未知字段 ' + key);
  const value = data[key];
  if (typeof value === 'function') throw Error('字段必须是数据');
  return value;
}

/**
 * 只有下面列出的二元运算可以用于公式。两侧的值先经过标量检查，
 * 避免隐式类型转换执行数据对象的 valueOf 或 toString。
 */
const binary = new Map<string, (a: any, b: any) => any>([
  ['+', (a, b) => a + b],
  ['-', (a, b) => a - b],
  ['*', (a, b) => a * b],
  ['/', (a, b) => a / b],
  ['%', (a, b) => a % b],
  ['**', (a, b) => a ** b],
  ['<', (a, b) => a < b],
  ['<=', (a, b) => a <= b],
  ['>', (a, b) => a > b],
  ['>=', (a, b) => a >= b],
  ['==', (a, b) => a == b],
  ['!=', (a, b) => a != b],
]);

/**
 * 编译时检查所有分支，包括运行时可能跳过的分支。每个返回的函数只保留
 * 当前节点需要的常量或子函数，同一棵语法树可以在多行表单数据上重复使用。
 */
interface Environment {
  functions?: FormulaOptions['functions'];
  filters?: FormulaOptions['filters'];
  source: string;
}

function compileNode(node: AnyNode, depth: number, env: Environment): Evaluate {
  if (depth > 64) invalid('公式嵌套不能超过 64 层', node.start);
  const child = (part: AnyNode) => compileNode(part, depth + 1, env);

  switch (node.type) {
    case 'ParenthesizedExpression':
      return child(node.expression);

    case 'Literal': {
      // Acorn 也能解析正则和大整数，公式只接收 JSON 标量。
      if ('regex' in node || 'bigint' in node)
        invalid('不支持正则表达式或大整数', node.start);
      const value = node.value;
      return () => value;
    }

    case 'Identifier': {
      if (node.name === 'undefined') return () => undefined;
      const key = checkKey(node.name, node.start);
      return (data) => field(data, key);
    }

    case 'MemberExpression': {
      const object = child(node.object);
      const { property, computed } = node;
      // user.name 和 user["name"] 在编译时就能确定字段，rows[index] 则按本次数据取下标。
      if (!computed && property.type === 'Identifier') {
        const key = checkKey(property.name, property.start);
        return (data) => field(object(data), key);
      }
      if (property.type === 'Literal') {
        const key = checkKey(property.value, property.start);
        return (data) => field(object(data), key);
      }
      const index = child(property);
      const offset = property.start;
      return (data) => field(object(data), checkKey(index(data), offset));
    }

    case 'ArrayExpression': {
      const items = node.elements.map((item) => {
        if (!item) invalid('数组中不能有空位', node.start);
        return child(item);
      });
      return (data) => items.map((read) => read(data));
    }

    case 'UnaryExpression': {
      const read = child(node.argument);
      if (node.operator === '!') return (data) => !read(data);
      if (node.operator === '+') return (data) => +scalar(read(data));
      if (node.operator === '-') return (data) => -scalar(read(data));
      invalid('不支持运算符 ' + node.operator, node.start);
    }

    case 'BinaryExpression': {
      const left = child(node.left);
      if (
        node.operator === '|' &&
        env.filters &&
        node.right.type === 'Identifier'
      ) {
        const name = node.right.name;
        if (
          isReservedKey(name) ||
          !Object.prototype.hasOwnProperty.call(env.filters, name)
        )
          invalid('未知模板过滤器 ' + name, node.right.start);
        const filter = env.filters[name];
        return (data) => filter(left(data));
      }
      const right = child(node.right);
      // 严格相等不触发隐式转换，可以直接比较数组、对象的引用。
      if (node.operator === '===') return (data) => left(data) === right(data);
      if (node.operator === '!==') return (data) => left(data) !== right(data);
      const operate = binary.get(node.operator);
      if (!operate)
        invalid(
          '不支持运算符 ' + node.operator,
          env.source.indexOf(node.operator, node.left.end),
        );
      return (data) => operate(scalar(left(data)), scalar(right(data)));
    }

    case 'LogicalExpression': {
      // 交给 JS 的短路运算决定是否读取右侧，避免订阅未使用的 MobX 字段。
      const left = child(node.left);
      const right = child(node.right);
      if (node.operator === '&&') return (data) => left(data) && right(data);
      if (node.operator === '||') return (data) => left(data) || right(data);
      return (data) => left(data) ?? right(data);
    }

    case 'ConditionalExpression': {
      const test = child(node.test);
      const yes = child(node.consequent);
      const no = child(node.alternate);
      return (data) => (test(data) ? yes(data) : no(data));
    }

    case 'CallExpression': {
      // 只在函数表中查找直接调用的名称。即使数据中有同名字段，也不能把它当作函数执行。
      const { callee } = node;
      if (callee.type !== 'Identifier')
        invalid('只能直接调用内置公式函数', callee.start);
      const name = callee.name;
      if (
        env.functions &&
        !isReservedKey(name) &&
        Object.prototype.hasOwnProperty.call(env.functions, name)
      ) {
        const { evaluate, allowArrow } = env.functions[name];
        if (typeof evaluate !== 'function')
          invalid('无效的公式函数 ' + name, callee.start);
        const args = node.arguments.map((argument): Evaluate => {
          if (!allowArrow || argument.type !== 'ArrowFunctionExpression')
            return child(argument);
          // 仅允许直接传给已声明函数的表达式体，参数绑定在本次回调的局部数据中。
          if (argument.async || argument.body.type === 'BlockStatement')
            invalid('回调须为同步表达式', argument.start);
          const names = argument.params.map((param) => {
            if (param.type !== 'Identifier')
              invalid('回调参数须为标识符', param.start);
            return checkKey(param.name, param.start);
          });
          const body = child(argument.body);
          return (data) =>
            (...values: unknown[]) => {
              const scope = { ...data };
              names.forEach((key, index) => {
                scope[key] = values[index];
              });
              return body(scope);
            };
        });
        return (data) => evaluate(...args.map((read) => read(data)));
      }
      const compileCall = formulaCalls.get(callee.name);
      if (!compileCall) invalid('未知公式函数 ' + callee.name, callee.start);
      const inputs = node.arguments.map(child);
      try {
        return compileCall(inputs);
      } catch (error) {
        invalid((error as Error).message, callee.start);
      }
    }

    default:
      // 默认拒绝所有未列出的节点，包括赋值、函数定义以及解析器将来新增的语法。
      invalid('不支持的公式语法 ' + node.type, node.start);
  }
}

/** 从根节点开始计数，单独一个常量或字段的嵌套深度为 0。 */
export function compile(
  source: string,
  options?: FormulaOptions,
  mode: FormulaMode = 'expression',
): Evaluate {
  return compileNode(parseFormula(source), 0, {
    source,
    functions: options?.functions,
    filters: mode === 'template' ? options?.filters : undefined,
  });
}

/** 按语法树提取静态变量路径。忽略字符串、函数名以及箭头函数自己的形参。 */
export function expressionReferences(source: string) {
  const paths: string[][] = [];
  function visit(
    node: AnyNode,
    locals: Set<string>,
    suffix: string[] = [],
  ): void {
    if (node.type === 'Identifier') {
      if (!locals.has(node.name)) paths.push([node.name, ...suffix]);
      return;
    }
    if (node.type === 'ParenthesizedExpression')
      return visit(node.expression, locals, suffix);
    if (node.type === 'MemberExpression') {
      const key = node.property;
      if (!node.computed && key.type === 'Identifier')
        return visit(node.object, locals, [key.name, ...suffix]);
      if (key.type === 'Literal')
        return visit(node.object, locals, [String(key.value), ...suffix]);
      visit(node.object, locals);
      visit(key, locals);
      return;
    }
    if (node.type === 'BinaryExpression' && node.operator === '|')
      return visit(node.left, locals);
    if (node.type === 'ArrowFunctionExpression') {
      const inner = new Set(locals);
      for (const param of node.params)
        if (param.type === 'Identifier') inner.add(param.name);
      return visit(node.body, inner);
    }
    for (const [key, value] of Object.entries(node)) {
      if (key === 'callee') continue;
      for (const child of Array.isArray(value) ? value : [value]) {
        if (child && typeof child.type === 'string') visit(child, locals);
      }
    }
  }
  visit(parseFormula(source), new Set());
  return paths;
}
