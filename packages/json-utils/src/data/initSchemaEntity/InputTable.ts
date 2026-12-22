/*
 * 定义表格选择字段的示例列和候选行，默认单选并允许搜索和清空。
 */

export const initInputTableData = {
  type: 'input-table',
  title: '表格选择',
  columns: [
    { name: 'key', label: 'API字段' },
    { name: 'label', label: '字段类型' },
  ],
  options: [
    { key: 'value', value: 123, label: '数字' },
    { key: 'name', value: 'name', label: '文本' },
  ],
  multiple: false,
  showSearch: true,
  allowClear: true,
};
