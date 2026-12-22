/*
 * 为完整构建和轻量构建提供统一的 Braft 编辑器，注册取色与表格扩展并加载所需样式。
 */

import BraftEditor from 'braft-editor';
// @ts-expect-error 扩展包未提供类型声明。
import ColorPicker from 'braft-extensions/dist/color-picker';
// @ts-expect-error 扩展包未提供类型声明。
import Table from 'braft-extensions/dist/table';
import 'braft-extensions/dist/color-picker.css';
import 'braft-extensions/dist/table.css';
import 'braft-editor/dist/index.css';

const colorOptions = {
  theme: 'light', // 指定取色器样式主题，支持dark和light两种样式
};
BraftEditor.use([ColorPicker(colorOptions)]);

// 表格配置项
const tableOptions = {
  defaultColumns: 3, // 默认列数
  defaultRows: 3, // 默认行数
  withDropdown: false, // 插入表格前是否弹出下拉菜单
  columnResizable: false, // 是否允许拖动调整列宽，默认false
  exportAttrString: 'border="1" style="border-collapse: collapse"', // 指定输出HTML时附加到table标签上的属性字符串
};
BraftEditor.use(Table(tableOptions));

export default BraftEditor;
