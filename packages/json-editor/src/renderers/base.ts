/*
 * 集中导入完整构建和轻量构建共用的内置渲染器。
 * 通过各模块的注册逻辑提供对象、数组、输入、选择、日期、接口等基础字段类型。
 */

// 内置的渲染器
import '$renderers/Array/index';
import '$renderers/Object/index';
import '$renderers/Quantity/index';
import '$renderers/PaddingAndMargin/index';
import '$renderers/Radio/index';
import '$renderers/ButtonGroupSelect/index';
import '$renderers/Checkbox/index';
import '$renderers/InputForm/index';
import '$renderers/TextAreaForm/index';
import '$renderers/NumberForm/index';
// 数值滑块和下方的日期范围通过 base 注册，完整入口与轻量入口共用这份清单。
import '$renderers/Slider/index';
import '$renderers/BooleanForm/index';
import '$renderers/Select/index';
import '$renderers/InputTable';
import '$renderers/Cascader/index';
import '$renderers/InputImage/index';
import '$renderers/DateTimeForm/index';
import '$renderers/DateRange/index';
import '$renderers/TimeForm/index';
import '$renderers/URLForm/index';
import '$renderers/Api/index';
import '$renderers/RateForm/index';
