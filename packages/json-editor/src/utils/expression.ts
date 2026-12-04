import { Parser } from 'expr-eval';

type Evaluate = (data: any) => any;
type Operation = (...args: any[]) => any;

// expr-eval 2.0.2 的解析结果使用后缀指令，条件分支单独存为 IEXPR。
// 这里集中声明用到的两个运行时接口；升级依赖时需运行字段公式回归测试。
interface Instruction {
  type: string;
  value: any;
}
const parser = new Parser({ operators: { assignment: false, fndef: false } });
const binaryOps = (parser as Parser & { binaryOps: Record<string, Operation> })
  .binaryOps;
const cache = new Map<string, Evaluate>();
const invalid = () => '';
const maxDepth = 64;
const reserved = new Set(['__proto__', 'constructor', 'prototype']);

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

// 防止运算符在对象上触发隐式类型转换。点号和下标仍可逐级读取 JSON 数据。
function scalar(value: any) {
  if (value !== null && typeof value === 'object') throw Error('需要标量');
  return value;
}

// 函数名只在调用位置查表，名为 min、length 等的普通字段仍可读取。
// 一元数学函数、常量和多参数函数均复用 expr-eval 的实现。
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

const aliases = new Map([
  ['&&', 'and'],
  ['||', 'or'],
  ['??', 'or'],
  ['===', '=='],
  ['!==', '!='],
]);

/**
 * 保留引号内的文本，将旧 Schema 的 JS 运算符拼写交给 expr-eval 的对应产生式。
 * 单独记录中缀运算符的原拼写，求值时可区分返回操作数的 ||、?? 与返回布尔值的 or。
 * 标识符统一编号，使 rows.length、中文字段以及与内置函数同名的字段都按数据键解析。
 * 优先级、括号配对、函数实参和三元分支由 expr-eval 解析。
 */
function compile(source: string): Evaluate {
  const names: string[] = [];
  const spellings: string[] = [];
  const tokens =
    source.match(
      /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|0[xX][\da-fA-F]+|0[bB][01]+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[$_\p{ID_Start}][$\p{ID_Continue}]*|===|!==|==|!=|>=|<=|&&|\|\||\?\?|\S/gu,
    ) || [];
  let afterDot = false;
  let afterOperand = false;
  let nesting = 0;
  const normalized: string[] = [];
  for (const token of tokens) {
    if (token.startsWith('/*') || token.startsWith('//')) continue;
    if (token === ';') throw Error('只支持单个公式');
    if (token === '(' || token === '[') {
      if (++nesting > maxDepth) throw Error('公式嵌套过深');
    } else if (token === ')' || token === ']') {
      nesting--;
    }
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
  const nameOf = (id: string) => names[Number(id.slice(5))];

  // 对解析结果只编译一次，字段读取统一经过 field，调用目标统一从内置函数表查找。
  // 每个操作数保留为读取当前数据的函数，使条件分支能跳过缺失字段和无关的 MobX 订阅。
  // 从后向前读取后缀指令：先编译右操作数，再取原运算符，最后编译左操作数。
  // 这样即使括号、函数参数或条件内部混用了 or 和 ||，也能对应到正确的拼写。
  function branch(instructions: Instruction[], depth: number): Evaluate {
    let end = instructions.length;
    function operand(level: number): Evaluate {
      if (level > maxDepth || !end) throw Error('无效公式');
      const { type, value } = instructions[--end];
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
          // 只读取实际命中的字段，保证短路和 MobX 按字段订阅的行为。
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
          const no = child(),
            yes = child(),
            condition = child();
          return (data) => (condition(data) ? yes(data) : no(data));
        }
        case 'IARRAY':
        case 'IFUNCALL': {
          const args = Array.from({ length: value }, child).reverse();
          if (type === 'IARRAY')
            return (data) => args.map((read) => read(data));
          // 函数指令之前必须是白名单中的名称。字段值和成员方法仅用于读取。
          const callee = instructions[--end];
          const fn =
            callee?.type === 'IVAR' && functions.get(nameOf(callee.value));
          if (!fn) throw Error('未知公式函数');
          if (fn === parser.unaryOps.length && args.length === 1) {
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
 * 为 onShow、typeOn 和动态属性计算当前值。例如
 * max(price * quantity, 0) 和 enabled and score >= 60 ? 'input' : 'textarea'。
 * 缓存最多 256 个解析结果（含语法错误），数据始终在本次求值时读取。
 * 空公式沿用 false；语法错误、字段缺失及求值错误返回空字符串，便于渲染器回退。
 */
export function evalExpression(expression: string, data: any) {
  if (!expression) return false;
  if (typeof expression !== 'string' || expression.length > 4096) return '';
  let evaluate = cache.get(expression);
  if (!evaluate) {
    try {
      evaluate = compile(expression);
    } catch {
      evaluate = invalid;
    }
    if (cache.size >= 256) cache.delete(cache.keys().next().value!);
    cache.set(expression, evaluate);
  }
  try {
    return evaluate(data);
  } catch {
    return '';
  }
}
