/*
 * 定义树中可逐行编辑选项的字段类型，并为高级配置面板组合通用属性与类型专属属性。
 */

/**
 * 在树中逐行维护选项的类型。数组 items 和独立字段共用同一份清单，
 * 与 input-table 等通过高级配置维护 options 的类型区分开。
 */
export const OPTION_NODE_TYPES = new Set([
  'select',
  'radio',
  'checkboxes',
  'button-group-select',
]);

/**
 * 通用 propsSchema 字段片段
 * 所有元素类型均包含这些高级配置字段
 */
export const COMMON_PROPS_SCHEMA_PROPERTIES = {
  name: {
    type: 'input',
    title: 'name',
    placeholder: '例如 user.profile.title，留空沿用当前 key',
    description:
      '设置配置项的 name 值，用于记录配置项数值的 key，可用点分隔各级字段，例如 user.profile.title。不能包含连字符（-）。如果未填写，则默认使用当前字段的 key 值路径作为 name。',
    isDataPath: true,
  },
  description: {
    type: 'input',
    title: '字段描述',
    description: '字段描述内容将作为 Title 的补充信息提供给用户',
    placeholder: '请输入字段描述',
  },
  showKey: {
    type: 'boolean',
    title: '展示Key值',
    description: '开启后，在 JSONEditor 端会展示当前 Key 值，以便增加辨识度',
  },
  onShow: {
    type: 'input-formula',
    title: '显隐表达式',
    description:
      '通过公式控制当前字段显隐，例如 dataType === 1。变量列表包含同层字段，self 标签标记当前字段自身；点击变量插入实际 key。留空表示始终显示。',
    placeholder: '请输入显隐表达式',
  },
  style: {
    type: 'css-code',
    title: '字段样式',
    description:
      '作用于整个字段。可用 root 表示字段本身，使用选择器调整内部元素。',
    placeholder: 'root {\n  padding: 8px;\n  background: #f5f7fa;\n}',
  },
  titleStyle: {
    type: 'css-code',
    title: '标题样式',
    description: '作用于字段标题。可用 .title-text 单独设置标题文字。',
    placeholder: 'color: #2451aa;\nfont-weight: 600;',
  },
  contentStyle: {
    type: 'css-code',
    title: '内容样式',
    description:
      '作用于字段内容区。可使用 input、textarea 等选择器设置内部控件。',
    placeholder: 'input, textarea {\n  border-radius: 8px;\n}',
  },
};

export const COMMON_PROPS_SCHEMA_ORDER = Object.keys(
  COMMON_PROPS_SCHEMA_PROPERTIES,
);

/** CSS 声明会解析为字符串。只改颜色等其他属性时，保留原有 React 数值样式的自动单位。 */
export function preserveStyleNumbers(
  key: string,
  previous: unknown,
  next: unknown,
) {
  if (
    !['style', 'titleStyle', 'contentStyle'].includes(key) ||
    !previous ||
    typeof previous !== 'object' ||
    !next ||
    typeof next !== 'object' ||
    Array.isArray(next)
  )
    return next;

  const style: Record<string, unknown> = { ...next };
  for (const [name, value] of Object.entries(previous)) {
    if (typeof value === 'number' && style[name] === String(value))
      style[name] = value;
  }
  return style;
}

/**
 * 带只读/必填的通用可编辑属性
 */
export const EDITABLE_PROPS = {
  readOnly: {
    type: 'boolean',
    title: '是否只读',
    description: '当前属性设置为只读后，用户不能对其进行任何编辑操作',
  },
  isRequired: {
    type: 'boolean',
    title: '是否必填项',
    description:
      '当前属性设置为必填项后，如果用户没有给其设置数值，则会进行标红提示',
  },
};

/**
 * 构建完整的 propsSchema（合并类型专属字段与通用字段）
 */
export function buildPropsSchema(
  typeSpecificProperties: Record<string, any> = {},
) {
  const typeSpecificOrder = Object.keys(typeSpecificProperties).filter(
    (key) => !COMMON_PROPS_SCHEMA_ORDER.includes(key),
  );

  return {
    type: 'object' as const,
    wrapWithPanel: false,
    properties: {
      ...typeSpecificProperties,
      ...COMMON_PROPS_SCHEMA_PROPERTIES,
    },
    propertyOrder: [...typeSpecificOrder, ...COMMON_PROPS_SCHEMA_ORDER],
  };
}
