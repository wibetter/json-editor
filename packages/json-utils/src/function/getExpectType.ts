// 内置的期望类型值
const valExpectType: Record<string, string> = {
  array: 'array',
  boolean: 'boolean',
  'padding-margin': 'object',
  codearea: 'string',
  color: 'string',
  date: 'string',
  // 日期范围由两个端点组成，下面的样式控件也持有对象。转换时按对象分派，可保留已有的同级属性。
  'date-range': 'object',
  'text-style': 'object',
  'flex-style': 'object',
  border: 'object',
  'border-style': 'object',
  'background-style': 'object',
  'date-time': 'string',
  'func-body': 'string',
  htmlarea: 'string',
  image: 'string',
  input: 'string',
  'input-formula': 'string', // JSON 存储公式原文，变量目录属于 Schema 配置。
  json: 'string',
  number: 'number',
  slider: 'number', // 滑块与数字输入共用 JSON 数值类型。
  'input-image': 'string',
  object: 'object',
  quantity: 'string',
  radio: 'string',
  select: 'string',
  textarea: 'string',
  'text-editor': 'string',
  time: 'string',
  url: 'string',
  'box-style': 'object',
  datasource: 'object',
  'dynamic-data': 'object',
  event: 'object',
};

// 根据type获取对应元素的期望类型值
export function getExpectType(type: string) {
  return valExpectType[type] || type;
}

// 注册新的期望类型值
export function registerExpectType(type: string, valType: string) {
  if (valExpectType[type]) {
    console.warn(
      `当前已经存在${type}(${valExpectType[type]})，暂时不支持覆盖。`,
    );
    return;
  }
  valExpectType[type] = valType;
}
