// 导入所有内置 schema 文件，触发各自的自注册副作用
import './schema/input';
import './schema/inputFormula';
import './schema/boolean';
import './schema/number';
import './schema/color';
import './schema/url';
import './schema/textarea';
import './schema/textEditor';
import './schema/json';
import './schema/date';
import './schema/inputImage';
import './schema/radio';
import './schema/select';
import './schema/inputTable';
import './schema/cascader';
import './schema/checkboxes';
import './schema/quantity';
import './schema/paddingMargin';
import './schema/object';
import './schema/array';
import './schema/api';
import './schema/buttonGroupSelect';
import './schema/rate';
// 设计器启动时执行自定义 Schema 入口中的注册，使类型选择和高级配置读取同一份描述。
import '../customSchema/index';
