/*
 * 校验事件目录和动作草稿中的名称、嵌套参数及模板语法。
 * 校验只读取原始配置，保留模板文本供下次编辑。
 */

import {
  validateTemplateExpressions,
  fieldError,
  type FormulaOptions,
} from '../../formula';

/** 目录定义与表单输入共用的配置校验规则。 */
export class EventConfigValidator {
  /** 名称会用作配置对象的键，须排除空白和原型相关的保留名称。 */
  static isValidName(name: unknown): name is string {
    return (
      typeof name === 'string' &&
      !!name.trim() &&
      !['__proto__', 'constructor', 'prototype'].includes(name)
    );
  }

  /** 检查 JSON 参数的每一层，避免嵌套对象或数组中的无效键和公式绕过表单校验。 */
  static validateArgument(
    value: unknown,
    path = 'args',
    options?: FormulaOptions,
    inspect?: (source: string) => void,
  ): void {
    if (value && typeof value === 'object') {
      // 数组的索引也是合法的键，可以按同一规则遍历两种 JSON 容器。
      for (const [key, child] of Object.entries(value)) {
        if (!this.isValidName(key)) throw Error(path + ' 无效参数名：' + key);
        this.validateArgument(
          child,
          Array.isArray(value) ? path + '[' + key + ']' : path + '.' + key,
          options,
          inspect,
        );
      }
      return;
    }
    if (typeof value === 'string') {
      try {
        validateTemplateExpressions(value, options, inspect);
      } catch (error) {
        throw fieldError(path, value, error);
      }
    }
  }
}
