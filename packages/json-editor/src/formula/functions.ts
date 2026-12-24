/*
 * 集中定义逻辑、数学、文本、日期和数组函数的参数提示与求值规则。
 * 公式面板按分组展示函数，表达式编译器按名称查找实现，并按函数语义决定参数求值顺序。
 */

import { formulaDate } from './date';

/** 编译结果接收本次的数据作用域。同一个公式可以针对不同的数据行重复执行。 */
export type Evaluate = (data: any) => any;
/**
 * 普通参数、字段引用和嵌套表达式在编译后都表示为 Evaluate。
 * 函数编译器用这些参数求值器生成一次调用，运行时可决定读取顺序和读取范围。
 */
type CompileCall = (args: Evaluate[]) => Evaluate;

/**
 * 基础算术、比较和文本函数通过这里检查操作数，避免 JS 在隐式转换时调用对象方法。
 * 接收数组的函数自行取值并处理数组，数值聚合则逐个检查成员。
 */
export function scalar(value: any) {
  if (
    value != null &&
    typeof value !== 'number' &&
    typeof value !== 'string' &&
    typeof value !== 'boolean'
  )
    throw Error('需要标量');
  return value;
}

/** 普通函数按源码中的参数顺序读取全部标量，再把它们传给具体实现。条件函数自行控制分支读取。 */
function scalars(fn: (...values: any[]) => any): CompileCall {
  return (args) => (data) => fn(...args.map((read) => scalar(read(data))));
}

/**
 * SUM、MIN 和 MAX 共用同一套聚合流程。SUM(1, 2) 直接遍历实参，SUM(scores) 则遍历单个数组实参。
 * 每项通过 Number 转为数值，并用各函数提供的初始值累积。空数组或空实参列表返回该初始值。
 */
function aggregate(
  fn: (total: number, value: number) => number,
  initial: number,
): CompileCall {
  return (args) => (data) => {
    const values = args.map((read) => read(data));
    const list =
      values.length === 1 && Array.isArray(values[0]) ? values[0] : values;
    // 只读取数组元素，避免执行由数据对象提供的同名方法。
    let total = initial;
    for (let i = 0; i < list.length; i++) {
      total = fn(total, Number(scalar(list[i])));
    }
    return total;
  };
}

/**
 * YEAR、MONTH 和 DAY 复用严格 ISO 日期解析。输入必须为有效日期文本，出错时交给试算或联动入口处理。
 * Day.js 的月份序号从 0 开始，MONTH 对外返回 1 至 12。
 */
function datePart(unit: 'year' | 'month' | 'date'): CompileCall {
  return scalars((value) => {
    const date = formulaDate(value);
    if (!date?.isValid()) throw Error('需要有效的日期文本');
    return date.get(unit) + (unit === 'month' ? 1 : 0);
  });
}

/**
 * 左侧面板用分组和 parameters 生成函数列表和参数提示，解释器用同一清单中的 compile 生成调用。
 * 参数的读取方式由各条目定义。大写名称只在函数调用位置查表，数据字段仍可以命名为 SUM 或 IF。
 */
type FunctionGroup = Record<
  string,
  { parameters: string; compile: CompileCall }
>;
export const formulaGroups: Record<string, FunctionGroup> = {
  逻辑函数: {
    IF: {
      parameters: '条件, 成立时的值, 否则的值',
      /** 检查参数个数，运行时只读取条件命中的结果分支。 */
      compile: (args) => {
        if (args.length !== 3) throw Error('IF 需要三个参数');
        const [condition, yes, no] = args;
        return (data) => (condition(data) ? yes(data) : no(data));
      },
    },
    AND: {
      parameters: '条件, …',
      /** 从左向右求值，遇到第一个假值即停止。 */
      compile: (args) => (data) => args.every((read) => read(data)),
    },
    OR: {
      parameters: '条件, …',
      /** 从左向右求值，遇到第一个真值即停止。 */
      compile: (args) => (data) => args.some((read) => read(data)),
    },
    XOR: {
      parameters: '条件, …',
      /** 统计真值个数，结果为奇数时返回 true。 */
      compile: (args) => (data) =>
        args.filter((read) => read(data)).length % 2 === 1,
    },
    IFS: {
      parameters: '条件1, 值1, 条件2, 值2, …, 默认值',
      /** 按顺序匹配条件与结果对，末尾的单独参数作为默认值。 */
      compile: (args) => (data) => {
        // 所有条件均未命中且没有默认值时返回 undefined。
        for (let i = 0; i < args.length; i += 2) {
          if (i === args.length - 1) return args[i](data);
          if (args[i](data)) return args[i + 1](data);
        }
      },
    },
  },
  数学函数: {
    SUM: { parameters: '数值, …', compile: aggregate((a, b) => a + b, 0) },
    MAX: { parameters: '数值, …', compile: aggregate(Math.max, -Infinity) },
    MIN: { parameters: '数值, …', compile: aggregate(Math.min, Infinity) },
    ABS: { parameters: '数值', compile: scalars(Math.abs) },
    ROUND: {
      parameters: '数值, 小数位数',
      /** 按指定位数四舍五入，默认保留两位小数。 */
      compile: scalars((value, digits = 2) => {
        // 将位数取整后通过 10 的幂调整小数点位置。负位数可用于按十位、百位等取整。
        const factor = Math.pow(10, Math.round(digits));
        return Math.round(value * factor) / factor;
      }),
    },
  },
  文本函数: {
    // 文本转换把 null、undefined 视作空文本，保留 0 和 false 的文本表示。
    LEN: {
      parameters: '文本',
      /** 读取转换为文本后的长度，空值按空字符串计算。 */
      compile: scalars((value) => String(value ?? '').length),
    },
    TRIM: {
      parameters: '文本',
      /** 去除文本首尾的空白字符，保留正文中的间隔。 */
      compile: scalars((value) => String(value ?? '').trim()),
    },
    UPPER: {
      parameters: '文本',
      /** 将标量转换为文本并转成大写。 */
      compile: scalars((value) => String(value ?? '').toUpperCase()),
    },
    LOWER: {
      parameters: '文本',
      /** 将标量转换为文本并转成小写。 */
      compile: scalars((value) => String(value ?? '').toLowerCase()),
    },
    CONCATENATE: {
      parameters: '文本, …',
      /** 按参数顺序连接文本，不插入分隔符。 */
      compile: scalars((...values) => values.join('')),
    },
  },
  日期函数: {
    YEAR: { parameters: '日期文本', compile: datePart('year') },
    MONTH: { parameters: '日期文本', compile: datePart('month') },
    DAY: { parameters: '日期文本', compile: datePart('date') },
  },
  数组函数: {
    COUNT: {
      parameters: '数组',
      /** 数组返回长度，其他值按真假返回 1 或 0。 */
      compile:
        ([read]) =>
        (data) => {
          const value = read?.(data);
          return Array.isArray(value) ? value.length : Number(Boolean(value));
        },
    },
  },
};

/** 将展示用的分组压平为名称到编译器的索引，供表达式解释器按函数名查找。 */
export const formulaCalls = new Map(
  Object.values(formulaGroups).flatMap((group) =>
    Object.entries(group).map(
      ([name, entry]) => [name, entry.compile] as const,
    ),
  ),
);
