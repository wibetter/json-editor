/*
 * 按类型列表的展示顺序加载内置 Schema 描述，并引入设计器的自定义字段。
 */

import './input';
import './inputFormula';
import './boolean';
import './number';
import './color';
import './url';
import './textarea';
import './textEditor';
import './json';
import './date';
import './inputImage';
import './radio';
import './select';
import './inputTable';
import './cascader';
import './checkboxes';
import './quantity';
import './paddingMargin';
import './object';
import './array';
import './api';
import './buttonGroupSelect';
import './rate';
// 设计器启动时执行自定义 Schema 入口中的注册，使类型选择和高级配置读取同一份描述。
import '../customSchema/index';
