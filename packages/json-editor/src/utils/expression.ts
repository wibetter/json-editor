/*
 * 将公式解析为可复用的求值函数，供字段条件、公式试算和业务事件共用。
 * 限定字段访问与函数调用范围，缓存编译结果和错误，并为字段联动提供容错求值入口。
 */

import { Parser } from 'expr-eval';
import { Evaluate, formulaCalls, scalar } from './formulaFunctions';

type Operation = (...args: any[]) => any;

/**
 * expr-eval 2.0.2 的解析结果使用后缀指令，操作数在前，运算符在后，待求值的分支放在 IEXPR 中。
 * 此模块依赖解析器的指令结构和 binaryOps 函数表，升级依赖时需用公式回归测试验证。
 */
interface Instruction {
  type: string;
  value: any;
}
const parser = new Parser({ operators: { assignment: false, fndef: false } });
const binaryOps = (parser as Parser & { binaryOps: Record<string, Operation> })
  .binaryOps;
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

// 保留早期联动公式使用的 expr-eval 一元函数和指定的多参数函数。
// 函数名只在调用位置查表，名为 min、length 等的普通字段仍可读取。
const functions = new Map<string, Operation>(Object.entries(parser.unaryOps));
for (const name of [
  'min',
  'max',
  'pow',
  'hypot',
  'atan2',
  'roundTo',
  'fac',
  'if',
]) {
  functions.set(name, parser.functions[name]);
}

// 复用 expr-eval 中具有同类写法的运算符解析。调用时再按源码拼写解释实际语义。
const aliases = new Map([
  ['&&', 'and'],
  ['||', 'or'],
  ['??', 'or'],
  ['===', '=='],
  ['!==', '!='],
]);

/**
 * 先将源码整理为 expr-eval 能解析的文本，再把解析结果编译成接收数据的求值函数。
 * 标识符统一编号，使 rows.length、中文字段以及与内置函数同名的字段都可在求值时恢复为数据键。
 * 保存部分中缀运算符的原拼写，例如 or、|| 和 ?? 共用解析规则，实际返回值和短路条件各有定义。
 * 优先级、括号配对、函数实参和三元分支都由 expr-eval 负责解析。
 */
function compile(source: string): Evaluate {
  const names: string[] = [];
  const spellings: string[] = [];
  // 把字符串、注释和多字符运算符分别作为完整单元处理，例如 "a || b" 内部不参与运算符转换。
  const tokens =
    source.match(
      /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|0[xX][\da-fA-F]+|0[bB][01]+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[$_\p{ID_Start}][$\p{ID_Continue}]*|===|!==|==|!=|>=|<=|&&|\|\||\?\?|\S/gu,
    ) || [];
  let afterDot = false;
  let afterOperand = false;
  let nesting = 0;
  const normalized: string[] = [];
  for (const token of tokens) {
    // 丢弃公式注释并限制单条表达式。预先检查括号和方括号的嵌套深度，尽早终止过深的公式。
    if (token.startsWith('/*') || token.startsWith('//')) continue;
    if (token === ';') throw Error('只支持单个公式');
    if (token === '(' || token === '[') {
      if (++nesting > maxDepth) throw Error('公式嵌套过深');
    } else if (token === ')' || token === ']') {
      nesting--;
    }
    // 点号之后的名称作为属性处理。! 位于操作数之前时表示逻辑取反，位于操作数之后时保留阶乘写法。
    let word = token;
    if (
      !afterDot &&
      (aliases.has(token) || ['and', 'or', '==', '!='].includes(token))
    ) {
      spellings.push(token);
      word = aliases.get(token) || token;
    } else if (token === '!' && !afterOperand) {
      word = 'not';
    } else if (
      /^[$_\p{ID_Start}]/u.test(token) &&
      (afterDot || !['not', 'in', 'true', 'false', 'PI', 'E'].includes(token))
    ) {
      word = 'field' + names.length;
      names.push(token);
    }
    normalized.push(word);
    afterDot = token === '.';
    afterOperand =
      /^(?:field\d+|true|false|PI|E)$/.test(word) ||
      /^['"\d.]/.test(word) ||
      [')', ']', '!'].includes(word);
  }

  const parsed = parser.parse(normalized.join(' ')) as unknown as {
    tokens: Instruction[];
  };
  /** 将解析时生成的 field 编号还原为公式中的原始名称。 */
  const nameOf = (id: string) => names[Number(id.slice(5))];

  /**
   * 从末尾向前消费同一条后缀指令序列，每个操作数编译为独立的求值函数。
   * 二元运算按「右操作数、原始运算符、左操作数」的顺序编译，与 spellings 的逆序一致。
   * 例如括号、函数实参或三元分支里混用了 or 和 || 时，每条指令仍可取到自己的源码拼写。
   */
  function branch(instructions: Instruction[], depth: number): Evaluate {
    let end = instructions.length;
    /** 从当前游标取出一条指令，递归编译其操作数并限制嵌套深度。 */
    function operand(level: number): Evaluate {
      if (level > maxDepth || !end) throw Error('无效公式');
      const { type, value } = instructions[--end];
      /** 在下一层深度继续读取当前操作所需的子表达式。 */
      const child = () => operand(level + 1);
      switch (type) {
        case 'INUMBER': // expr-eval 的字面量指令也包含字符串和布尔值
          return () => value;
        case 'IVAR': {
          const key = nameOf(value);
          if (key === 'null') return () => null;
          if (key === 'undefined') return () => undefined;
          return (data) => field(data, key);
        }
        case 'IMEMBER': {
          const key = nameOf(value);
          const object = child();
          return (data) => field(object(data), key);
        }
        case 'IEXPR':
          // 延迟分支有自己的指令序列和游标，编译后交给主表达式按条件调用。
          return branch(value, level);
        case 'IOP1': {
          const arg = child();
          const fn = parser.unaryOps[value];
          return (data) =>
            value === 'not' ? !arg(data) : fn(scalar(arg(data)));
        }
        case 'IOP2': {
          const right = child();
          const op = ['and', 'or', '==', '!='].includes(value)
            ? spellings.pop()
            : value;
          const left = child();
          // 每个操作数仅在运行到对应分支时读取。and、or 返回布尔值，&&、||、?? 返回被选中的操作数。
          // 短路时跳过另一侧字段，使未用到的缺失字段和 MobX 数据读取不影响当前求值。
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
            case '[':
              return (data) => field(left(data), right(data));
            case '===':
              return (data) => left(data) === right(data);
            case '!==':
              return (data) => left(data) !== right(data);
            case '==':
              return (data) => scalar(left(data)) == scalar(right(data));
            case '!=':
              return (data) => scalar(left(data)) != scalar(right(data));
            case '+':
              return (data) => scalar(left(data)) + scalar(right(data));
            case 'in':
              return (data) => {
                const item = left(data);
                const list = right(data);
                if (!Array.isArray(list) && typeof list !== 'string')
                  throw Error('in 需要数组或字符串');
                return binaryOps.in(item, list);
              };
            default:
              return (data) =>
                binaryOps[value](scalar(left(data)), scalar(right(data)));
          }
        }
        case 'IOP3': {
          // 三元式同样逆序读取三项，运行时先判断条件，再读取选中的结果。
          const no = child(),
            yes = child(),
            condition = child();
          return (data) => (condition(data) ? yes(data) : no(data));
        }
        case 'IARRAY':
        case 'IFUNCALL': {
          // 逆序读出的参数再恢复为源码顺序。数组逐项求值，函数按各自的参数读取策略执行。
          const args = Array.from({ length: value }, child).reverse();
          if (type === 'IARRAY')
            return (data) => args.map((read) => read(data));
          // 调用目标必须是登记过的独立函数名。普通变量和对象成员通过 field 读取数据。
          const callee = instructions[--end];
          const name = callee?.type === 'IVAR' ? nameOf(callee.value) : '';
          const compileCall = formulaCalls.get(name);
          if (compileCall) return compileCall(args);
          const fn = functions.get(name);
          if (!fn) throw Error('未知公式函数');
          if (fn === parser.unaryOps.length && args.length === 1) {
            // 保留联动公式 length(rows) 的数组长度行为，标量继续使用 expr-eval 的实现。
            return (data) => {
              const input = args[0](data);
              return Array.isArray(input) ? input.length : fn(scalar(input));
            };
          }
          return (data) => fn(...args.map((read) => scalar(read(data))));
        }
        default:
          throw Error('不支持的公式语法');
      }
    }
    const read = operand(depth);
    if (end !== 0) throw Error('无效公式');
    return read;
  }
  return branch(parsed.tokens, 0);
}

/**
 * 编译成功时返回求值函数，编辑器可用它校验草稿，也可传入当前上下文试算。
 * 缓存最多保留 256 条，达到上限时移除最早插入的记录。编译错误也会缓存，重复打开同一公式可以直接复用。
 * 求值函数接收本次数据，因此表单更新后重复执行同一公式仍能读取最新值。
 */
export function compileExpression(expression: string): Evaluate {
  if (typeof expression !== 'string' || expression.length > 4096)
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
