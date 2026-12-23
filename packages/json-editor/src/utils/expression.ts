/*
 * 将公式解析为可复用的求值函数，供字段条件、公式试算和业务事件共用。
 * 限定字段访问与函数调用范围，缓存编译结果和错误，并为字段联动提供容错求值入口。
 */

import {
  createEvaluator,
  DEFAULT_CONSTANTS,
  DEFAULT_FUNCTIONS,
  type Node,
} from '@arcanag/safe-expr';
import { Evaluate, formulaCalls, scalar } from './formulaFunctions';

const maxLength = 4096;
// 全部字段共享编译结果。缓存键是公式源码，值为可复用的求值函数或编译错误。
const cache = new Map<string, Evaluate | Error>();
const maxDepth = 64;
const reserved = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * 根变量、点号属性和方括号索引都通过此入口取值。
 * 只允许字符串或数字索引访问对象自有字段，保留名和函数值会在此报错。
 */
function field(data: any, key: any) {
  if (
    (typeof key !== 'string' && typeof key !== 'number') ||
    reserved.has(String(key)) ||
    data == null ||
    !Object.prototype.hasOwnProperty.call(data, key)
  )
    throw Error('未知字段');
  const value = data[key];
  if (typeof value === 'function') throw Error('字段必须是数据');
  return value;
}

// 仅开放已有的联动公式函数，避免上游新增函数时自动扩展编辑器的调用范围。
const mathFunctions = new Set([
  'sin',
  'cos',
  'tan',
  'asin',
  'acos',
  'atan',
  'sinh',
  'cosh',
  'tanh',
  'asinh',
  'acosh',
  'atanh',
  'sqrt',
  'cbrt',
  'log',
  'log2',
  'ln',
  'lg',
  'log10',
  'expm1',
  'log1p',
  'abs',
  'ceil',
  'floor',
  'round',
  'trunc',
  'exp',
  'length',
  'sign',
  'min',
  'max',
  'pow',
  'hypot',
  'atan2',
  'roundTo',
  'fac',
]);

function call(name: string, args: Evaluate[]): Evaluate {
  const compileCall = formulaCalls.get(name);
  if (compileCall) return compileCall(args);
  // 小写 if 沿用普通函数的参数求值顺序。面板的 IF 由 formulaCalls 按需取值。
  if (name === 'if')
    return (data) => {
      const [test, yes, no] = args.map((read) => scalar(read(data)));
      return test ? yes : no;
    };
  if (!mathFunctions.has(name)) throw Error('未知公式函数');
  const fn = DEFAULT_FUNCTIONS[name];
  if (name === 'length' && args.length === 1)
    return (data) => {
      const value = args[0](data);
      return Array.isArray(value) ? value.length : fn(scalar(value));
    };
  return (data) => fn(...args.map((read) => scalar(read(data))));
}

function binary(op: string, left: Evaluate, right: Evaluate): Evaluate {
  // 短路分支只读取实际用到的字段，避免多订阅 MobX 数据或提前读取缺失字段。
  switch (op) {
    case 'and':
      return (data) => !!left(data) && !!right(data);
    case 'or':
      return (data) => !!left(data) || !!right(data);
    case '&&':
      return (data) => left(data) && right(data);
    case '||':
      return (data) => left(data) || right(data);
    case '??':
      return (data) => left(data) ?? right(data);
    case '===':
      return (data) => left(data) === right(data);
    case '!==':
      return (data) => left(data) !== right(data);
    case 'in':
      return (data) => {
        const item = left(data);
        const list = right(data);
        if (!Array.isArray(list) && typeof list !== 'string')
          throw Error('in 需要数组或字符串');
        return Array.prototype.indexOf.call(list, item) !== -1;
      };
  }
  return (data) => {
    const a = scalar(left(data));
    const b = scalar(right(data));
    switch (op) {
      case '==':
        return a == b;
      case '!=':
        return a != b;
      case '<':
        return a < b;
      case '>':
        return a > b;
      case '<=':
        return a <= b;
      case '>=':
        return a >= b;
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '*':
        return a * b;
      case '/':
        return a / b;
      case '%':
        return a % b;
      case '^':
        return Math.pow(a, b);
      default:
        throw Error('不支持的公式运算符');
    }
  };
}

// 相同优先级的运算符交给 safe-expr 解析，再按中序遍历顺序还原原写法。
const aliases = new Map([
  ['&&', 'and'],
  ['||', 'or'],
  ['??', 'or'],
  ['===', '=='],
  ['!==', '!='],
  ['in', '=='],
]);
const aliased = new Set(aliases.values());

// 原始长度与括号深度在转换前限制。编号、分隔空格与分组标记会增加解析文本长度和树深度。
const parser = createEvaluator({
  maxLength: maxLength * 8,
  maxDepth: maxDepth * 2,
  maxArrayLiteral: Math.ceil(maxLength / 2),
});

/**
 * 标识符统一编号，避免中文字段、同名函数和内部标记互相干扰。
 * 引号中的运算符和注释保持原样。使用独立的分组标记保留 (-2)^2 与 -2^2 的区别。
 */
function compile(source: string): Evaluate {
  const names: string[] = [];
  const spellings: string[] = [];
  // 记录原始起点，归一化后的变量编号、运算符和额外空格都可能改变解析器的索引。
  const matches = Array.from(
    source.matchAll(
      /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|0[xX][\da-fA-F]+|0[bB][01]+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[$_\p{ID_Start}][$\p{ID_Continue}]*|===|!==|==|!=|>=|<=|&&|\|\||\?\?|\S/gu,
    ),
  ).filter(([token]) => !token.startsWith('/*') && !token.startsWith('//'));
  const tokens = matches.map((match) => match[0]);
  function invalid(message: string, i: number) {
    return Object.assign(Error(message), { offset: matches[i].index });
  }
  let afterOperand = false;
  let nesting = 0;
  const normalized = tokens.map((token, i) => {
    const next = tokens[i + 1];
    const afterDot = tokens[i - 1] === '.';
    if (token === ';') throw invalid('只支持单个公式', i);
    if (token === ',' && (!afterOperand || !next || [']', ')'].includes(next)))
      throw invalid('无效公式', i);
    if (token === '(' || token === '[') {
      if (++nesting > maxDepth) throw Error('公式嵌套过深');
    } else if (token === ')' || token === ']') {
      nesting--;
    }

    let word = token;
    if (token === '(' && !afterOperand) {
      word = 'group(';
    } else if (!afterDot && (aliases.has(token) || aliased.has(token))) {
      spellings.push(token);
      word = aliases.get(token) || token;
    } else if (token === '!' && afterOperand) {
      // 用专有成员标记后缀阶乘，使其优先于乘方。用户书写的属性名会统一编号。
      word = '.factorial';
    } else if (!afterDot && (token === '!' || token === 'not')) {
      word = next === '(' ? 'negate' : 'not';
    } else if (
      /^[$_\p{ID_Start}]/u.test(token) &&
      (afterDot || !['true', 'false', 'PI', 'E'].includes(token))
    ) {
      if (reserved.has(token)) throw invalid('未知字段', i);
      word = 'v' + names.length;
      names.push(token);
    } else if (/^['"]/.test(token)) {
      // safe-expr 不解码 Unicode 转义。还原时保留引号和反斜杠的转义边界。
      word = token.replace(/\\(?:u[\da-fA-F]{4}|[\s\S])/g, (escape) => {
        if (escape === "\\'") return escape;
        const char = JSON.parse('"' + escape + '"');
        return char === token[0] || char === '\\' ? '\\' + char : char;
      });
    } else if (/^[\d.]/.test(token) && token !== '.') {
      if (/^0[xXbB]/.test(token)) word = String(Number(token));
      if (next === '!') word = '(' + word + ')';
    }
    afterOperand =
      /^(?:v\d+|true|false|PI|E|negate)$/.test(word) ||
      (/^['"\d.]/.test(token) && token !== '.') ||
      [')', ']', '.factorial'].includes(word);
    return word;
  });

  // 只映射能确认的词元或文末；内部生成的字符没有对应源码时不提供跳转。
  let ast: Node;
  const code = normalized.join(' ');
  try {
    ast = parser.compile(code).ast;
  } catch (error: any) {
    const at = error.index;
    if (!Number.isInteger(at)) throw error;
    let offset = at === code.length ? source.length : undefined;
    let start = 0;
    for (const [i, word] of normalized.entries()) {
      if (
        at === start ||
        (at > start && at < start + word.length && word === tokens[i])
      ) {
        offset = matches[i].index! + at - start;
        break;
      }
      start += word.length + 1;
    }
    throw Object.assign(
      Error(error.message.replace(/ at character \d+$/, '')),
      { offset },
    );
  }
  const nameOf = (id: string) => names[Number(id.slice(1))];
  let spelling = 0;

  /** 将公开语法树编译为可复用的取值函数。编译阶段检查所有分支，求值阶段按需读取数据。 */
  function branch(node: Node, depth: number): Evaluate {
    if (depth > maxDepth) throw Error('公式嵌套过深');
    const child = (value: Node) => branch(value, depth + 1);
    switch (node.type) {
      case 'Literal':
        return () => node.value;
      case 'Identifier': {
        if (node.name === 'PI' || node.name === 'E')
          return () => DEFAULT_CONSTANTS[node.name];
        const key = nameOf(node.name);
        if (key === 'null') return () => null;
        if (key === 'undefined') return () => undefined;
        return (data) => field(data, key);
      }
      case 'Member': {
        const object = child(node.object);
        if (!node.computed && node.property.type === 'Literal') {
          if (node.property.value === 'factorial')
            return (data) => DEFAULT_FUNCTIONS.fac(scalar(object(data)));
          const key = nameOf(String(node.property.value));
          return (data) => field(object(data), key);
        }
        const key = child(node.property);
        return (data) => field(object(data), key(data));
      }
      case 'Unary': {
        const read = child(node.argument);
        if (node.operator === 'not') return (data) => !read(data);
        return node.operator === '-'
          ? (data) => -scalar(read(data))
          : (data) => +scalar(read(data));
      }
      case 'Binary': {
        const left = child(node.left);
        const op = aliased.has(node.operator)
          ? spellings[spelling++]
          : node.operator;
        return binary(op, left, child(node.right));
      }
      case 'Conditional': {
        const test = child(node.test);
        const yes = child(node.consequent);
        const no = child(node.alternate);
        return (data) => (test(data) ? yes(data) : no(data));
      }
      case 'Array': {
        const items = node.elements.map(child);
        return (data) => items.map((read) => read(data));
      }
      case 'Call': {
        if (node.callee === 'group' || node.callee === 'negate') {
          if (node.args.length !== 1) throw Error('无效公式');
          if (node.callee === 'group') return branch(node.args[0], depth);
          const read = child(node.args[0]);
          return (data) => !read(data);
        }
        return call(nameOf(node.callee), node.args.map(child));
      }
    }
  }
  return branch(ast, 0);
}

/**
 * 编译成功时返回求值函数，编辑器可用它校验草稿，也可传入当前上下文试算。
 * 缓存最多保留 256 条，达到上限时移除最早插入的记录。编译错误也会缓存，重复打开同一公式可以直接复用。
 * 求值函数接收本次数据，因此表单更新后重复执行同一公式仍能读取最新值。
 */
export function compileExpression(expression: string): Evaluate {
  if (typeof expression !== 'string' || expression.length > maxLength)
    throw Error('单条公式最多支持 4096 个字符');
  let evaluate = cache.get(expression);
  if (!evaluate) {
    try {
      evaluate = compile(expression);
    } catch (error) {
      evaluate = error instanceof Error ? error : Error('无效公式');
    }
    if (cache.size >= 256) cache.delete(cache.keys().next().value!);
    cache.set(expression, evaluate);
  }
  if (evaluate instanceof Error) throw evaluate;
  return evaluate;
}

/**
 * 字段联动通过这个入口沿用容错约定。空公式返回 false，编译或求值出错时返回空字符串。
 * 编辑器直接调用 compileExpression，以便取得具体错误并展示给正在编辑公式的用户。
 */
export function evalExpression(expression: string, data: any) {
  if (!expression) return false;
  try {
    return compileExpression(expression)(data);
  } catch {
    return '';
  }
}
