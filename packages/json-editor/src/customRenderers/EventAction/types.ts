/*
 * 定义事件配置字段保存的 JSON 结构，供面板、动作草稿和外部 TypeScript 项目共用。
 * 动作目录和表单状态只用于编辑，不随事件规则写入数据。
 */

/** 从外层到内层的稳定行键，区分数字与同名字符串。 */
export type EventRowPath = (string | number)[];

/** 条件分支的表达式留空表示最后的兜底分支。并行分支只包含动作序列。 */
export interface ActionBranch {
  expression?: string | boolean;
  actions: ComponentAction[];
  [key: string]: unknown;
}

/** 单条动作配置。args 保留用户输入的参数值和公式模板。 */
export interface ComponentAction {
  [key: string]: unknown;
  actionType: string;
  actions?: ComponentAction[];
  branches?: ActionBranch[];
  componentId?: string;
  targetRows?: EventRowPath;
  args?: Record<string, unknown>;
  expression?: string | boolean;
  outputVar?: string;
  stopPropagation?: string | boolean;
  preventDefault?: string | boolean;
  ignoreError?: boolean;
}

/** 单个事件的配置，actions 数组顺序对应面板中的排列顺序。 */
export interface EventRule {
  actions: ComponentAction[];
  debounce?: { wait: number };
  track?: { id: string; name: string };
}

/** 以事件名为键的规则表，通常保存在「事件」分组下的 cmpEvent.onEvent 字段。 */
export type ComponentEvents = Record<string, EventRule>;
