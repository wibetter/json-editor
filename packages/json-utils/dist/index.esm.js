import {
  isEqual as isEqual$1,
  cloneDeep,
  truncate as truncate$1,
} from 'lodash';
import qs from 'qs';
import _extends from '@babel/runtime/helpers/extends';
import clone from 'lodash/clone';
import isPlainObject from 'lodash/isPlainObject';

/*
 * 拆分以连字符连接的 JSON 键路径，用于定位父对象和当前字段。
 */
/**
 * 获取父元素的key路径值
 */
function getParentKeyRoute(curKeyRoute) {
  var curKeyArr = curKeyRoute.split('-');
  curKeyArr.pop();
  return curKeyArr.join('-');
}
/**
 * 获取父元素的key路径值和当前key
 */
function getParentKeyRoute_CurKey(curKeyRoute) {
  var curKeyArr = curKeyRoute.split('-');
  var curKey = curKeyArr.pop() || '';
  return [curKeyArr.join('-'), curKey];
}
/** 内部路径用 ~1 表示键名中的连字符，~0 表示波浪号。旧路径优先逐段匹配。 */
function fieldSegment(key) {
  return key.replace(/~/g, '~0').replace(/-/g, '~1');
}
function fieldPath(route, source, schema) {
  if (schema === void 0) {
    schema = false;
  }
  if (!route) return [];
  var parts = route.split('-');
  var keys = [];
  var node = source;
  var _loop = function _loop(_i) {
    var target = schema
      ? node === null || node === void 0
        ? void 0
        : node.properties
      : node;
    var key = parts[_i].replace(/~1/g, '-').replace(/~0/g, '~');
    var own = function own(k) {
      return target != null && Object.prototype.hasOwnProperty.call(target, k);
    };
    if (target && !own(key)) {
      // 兼容旧版直接传入的 minimum-child 等字面键。
      for (var j = _i + 1; j < parts.length; j++) {
        var name = parts.slice(_i, j + 1).join('-');
        if (own(name)) {
          key = name;
          _i = j;
          break;
        }
      }
    }
    keys.push(key);
    node =
      schema && node !== null && node !== void 0 && node.items
        ? node.items
        : own(key)
          ? target[key]
          : undefined;
    i = _i;
  };
  for (var i = 0; i < parts.length; i++) {
    _loop(i);
  }
  return keys;
}

/*
 * 将十六进制和 RGB、RGBA 颜色文本解析为数值通道，供颜色识别与样式转换共用。
 */
// 颜色解析与转换
/**
 * 将十六进制颜色拆成独立的红、绿、蓝通道。
 * 三位简写会逐位展开，例如 `#aBc` 和 `aabbcc` 都得到 { r: 170, g: 187, b: 204 }。
 *
 * @param hex 三位或六位十六进制字符串，允许首尾空白、大小写混用及省略前缀 #。
 * @returns 每个通道的十进制整数。位数不符、带透明度或含非十六进制字符时返回 null。
 */
function hexToRgb(hex) {
  var match =
    typeof hex === 'string' && /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(hex.trim());
  if (!match) {
    return null;
  }
  var digits = match[1];
  // 简写颜色的每一位代表一个通道，高低两位取同一数字。
  var fullHex =
    digits.length === 3
      ? digits.replace(/./g, function (digit) {
          return digit + digit;
        })
      : digits;
  return {
    r: parseInt(fullHex.slice(0, 2), 16),
    g: parseInt(fullHex.slice(2, 4), 16),
    b: parseInt(fullHex.slice(4, 6), 16),
  };
}
/**
 * 将配置中的颜色字面量解析为 RGBA，供颜色校验、转换和样式回显共用。
 * Hex 在此入口必须带 #。rgb() 和 rgba() 使用逗号分隔的整数通道，
 * 超出范围的值直接判为无效，便于调用方保留原配置或使用默认值。
 *
 * @param value 待解析的配置值，支持 #RGB、#RRGGBB、rgb() 和 rgba()。
 * @returns 包含 alpha 的新对象，未指定透明度时 alpha 为 1。
 * 非字符串、非法颜色、未解析的 CSS 变量和颜色关键字均返回 null。
 */
function parseColor(value) {
  if (typeof value !== 'string') {
    return null;
  }
  var color = value.trim();
  if (color.startsWith('#')) {
    var rgb = hexToRgb(color);
    return (
      rgb &&
      _extends({}, rgb, {
        alpha: 1,
      })
    );
  }
  var match = /^(rgb|rgba)\(([^()]*)\)$/i.exec(color);
  if (!match) {
    return null;
  }
  // 去除每个分量两侧的空白，保留空字段以便后续判断格式是否完整。
  var parts = match[2].split(',').map(function (part) {
    return part.trim();
  });
  var hasAlpha = match[1].toLowerCase() === 'rgba';
  if (parts.length !== (hasAlpha ? 4 : 3)) {
    return null;
  }
  var channels = parts.slice(0, 3);
  // RGB 分量只接受十进制整数，避免小数或越界值进入 Hex 转换。
  if (
    !channels.every(function (channel) {
      return /^\d{1,3}$/.test(channel) && Number(channel) <= 255;
    })
  ) {
    return null;
  }
  // 允许 0、.5、0.5、1、1.0 等写法，拒绝空值和超出 [0, 1] 的透明度。
  if (hasAlpha && !/^(?:0|0?\.\d+|1(?:\.0+)?)$/.test(parts[3])) {
    return null;
  }
  var _channels$map = channels.map(Number),
    r = _channels$map[0],
    g = _channels$map[1],
    b = _channels$map[2];
  return {
    r: r,
    g: g,
    b: b,
    alpha: hasAlpha ? Number(parts[3]) : 1,
  };
}

/*
 * 提供设计器初始化用的根 Schema，按功能、样式和数据三个分组排列示例字段。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  properties：存放所有的子字段数据内容
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  readOnly：字段项可设置是否可编辑
 *  required：指定必填子字段的键名
 *  propertyOrder：按序存放所有子字段的key值（排序功能）
 */
var initJSONSchemaData = {
  type: 'object',
  title: 'jsonSchemaObject',
  properties: {
    func: {
      type: 'object',
      title: '功能设置',
      properties: {
        a: {
          title: '单文本框',
          type: 'input',
          default: '',
          // 默认值
          description: '',
          // 字段项的说明和描述
          placeholder: '',
          // 输入提示
          isRequired: false,
        },
      },
      propertyOrder: ['a'],
    },
    style: {
      type: 'object',
      title: '样式设置',
      properties: {
        b: {
          title: '单文本框',
          type: 'input',
          default: '',
          // 默认值
          description: '',
          // 字段项的说明和描述
          placeholder: '', // 输入提示
        },
      },
      propertyOrder: ['b'],
    },
    data: {
      type: 'object',
      title: '数据设置',
      properties: {
        c: {
          title: '单文本框',
          type: 'input',
          default: '',
          // 默认值
          description: '',
          // 字段项的说明和描述
          placeholder: '',
          // 输入提示
          isRequired: false,
        },
      },
      propertyOrder: ['c'],
    },
  },
  propertyOrder: ['func', 'style', 'data'],
};

/*
 * 提供单行文本字段模板，以空字符串初始化内容、说明和输入提示。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  placeholder：输入提示
 *  readOnly：字段项可设置是否可编辑
 */
var initInputData = {
  title: '单文本框',
  type: 'input',
  default: '',
  // 默认值
  description: '',
  // 字段项的说明和描述
  placeholder: '', // 输入提示
};

/*
 * 公式字段保存表达式文本。未提供变量目录时，编辑器从兄弟字段提取变量。
 */
var initInputFormulaData = {
  type: 'input-formula',
  title: '公式编辑器',
  default: '',
  description: '',
  placeholder: '请输入公式',
};

/*
 * 事件字段整体读写一张事件表。事件目录仅供面板选择，目标组件由画布提供。
 */
var initEventActionData = {
  type: 'event-action',
  title: '事件配置',
  isContainer: false,
  // 目录只提供面板候选项，已选的事件和动作由 jsonData 提供。
  includeDefaultActions: true,
  actions: [],
  events: [
    {
      eventName: 'init',
      eventLabel: '初始化',
    },
    {
      eventName: 'click',
      eventLabel: '点击',
    },
    {
      eventName: 'change',
      eventLabel: '值变化',
    },
    {
      eventName: 'mouseenter',
      eventLabel: '鼠标移入',
    },
    {
      eventName: 'mouseleave',
      eventLabel: '鼠标移出',
    },
  ],
};

/*
 * 提供布尔开关的初始 Schema，新建字段时默认关闭。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的UI展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */
var initBooleanData = {
  type: 'boolean',
  title: '布尔值',
  default: false,
  // 默认值
  description: '', // 字段项的说明和描述
};

/*
 * 提供多行文本字段模板，预留默认内容、说明与输入提示。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  placeholder：输入提示
 *  readOnly：字段项可设置是否可编辑
 */
var initTextareaData = {
  type: 'textarea',
  title: '多行文本框',
  default: '',
  // 默认值
  description: '',
  // 字段项的说明和描述
  placeholder: '', // 输入提示
};

/*
 * 提供富文本编辑字段的初始配置，默认内容和输入提示均为空。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  placeholder：输入提示
 *  readOnly：字段项可设置是否可编辑
 */
var initTextEditorData = {
  type: 'text-editor',
  title: '富文本',
  default: '',
  // 默认值
  description: '',
  // 字段项的说明和描述
  placeholder: '', // 输入提示
};

/*
 * 定义数字输入字段的初始值与范围，默认值为 1，取值范围为 0 到 1000。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的UI展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  minimum：最小值
 *  maximum：最大值
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */
var initNumberData = {
  type: 'number',
  title: '数量number',
  default: 1,
  // 默认值
  minimum: 0,
  // 在高级设置中配置
  maximum: 1000,
  // 在高级设置中配置
  description: '', // 字段项的说明和描述
};

/*
 * 数值滑块的初始配置。minimum、maximum 和 step 约束控件，default 是写入数据的数值。
 */
var initSliderData = {
  type: 'slider',
  title: '数值滑块',
  minimum: 0,
  maximum: 100,
  step: 1,
  default: 0,
};

/*
 * 提供单选框组的三个示例选项，预留默认选中值的配置位置。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  options：用于设置选择项
 *  isRequired：是否是必填项
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */
var initRadioData = {
  type: 'radio',
  title: '单选',
  options: [
    {
      label: '选项a',
      value: 'a',
    },
    {
      label: '选项b',
      value: 'b',
    },
    {
      label: '选项c',
      value: 'c',
    },
  ],
  // default: 'a',
  description: '',
};

/*
 * 提供下拉选择的初始选项，每项分别指定显示标签和保存值。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  options：用于设置选择项
 *  isRequired：是否是必填项
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */
var initSelectData = {
  type: 'select',
  title: '下拉选择',
  options: [
    {
      label: '选项a',
      value: 'a',
    },
    {
      label: '选项b',
      value: 'b',
    },
    {
      label: '选项c',
      value: 'c',
    },
  ],
  // default: 'a',
  description: '',
};

/*
 * 定义表格选择字段的示例列和候选行，默认单选并允许搜索和清空。
 */
var initInputTableData = {
  type: 'input-table',
  title: '表格选择',
  columns: [
    {
      name: 'key',
      label: 'API字段',
    },
    {
      name: 'label',
      label: '字段类型',
    },
  ],
  options: [
    {
      key: 'value',
      value: 123,
      label: '数字',
    },
    {
      key: 'name',
      value: 'name',
      label: '文本',
    },
  ],
  multiple: false,
  showSearch: true,
  allowClear: true,
};

/*
 * 定义复选框组的示例选项，使用数组记录默认选中的值。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  options：用于设置选择项
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */
var initCheckboxSchema = {
  type: 'checkboxes',
  title: '多选',
  options: [
    {
      label: '选项a',
      value: 'a',
    },
    {
      label: '选项b',
      value: 'b',
    },
    {
      label: '选项c',
      value: 'c',
    },
  ],
  default: ['a'],
  description: '',
};

/*
 * 提供级联选择的多级地区示例，用 children 连接各级选项，并开启搜索和清空。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  options：用于设置选择项
 *  isRequired：是否是必填项
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */
var initCascaderSchema = {
  type: 'cascader',
  title: '级联选择',
  options: [
    {
      value: 'zhejiang',
      label: 'Zhejiang',
      children: [
        {
          value: 'hangzhou',
          label: 'Hangzhou',
          children: [
            {
              value: 'xihu',
              label: 'West Lake',
            },
          ],
        },
      ],
    },
    {
      value: 'jiangsu',
      label: 'Jiangsu',
      children: [
        {
          value: 'nanjing',
          label: 'Nanjing',
          children: [
            {
              value: 'zhonghuamen',
              label: 'Zhong Hua Men',
            },
          ],
        },
      ],
    },
  ],
  default: 'a',
  description: '',
  showSearch: true,
  allowClear: true,
};

/*
 * 提供同时选择日期和时间的字段模板，预留默认值、说明和输入提示。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  placeholder：输入提示
 *  readOnly：字段项可设置是否可编辑
 */
var initDateTimeData = {
  type: 'date-time',
  title: '日期时间',
  default: '',
  // 默认值
  description: '',
  // 字段项的说明和描述
  placeholder: '', // 输入提示
};

/*
 * 提供日期选择字段的初始配置，用空字符串表示尚未选择日期。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  placeholder：输入提示
 *  readOnly：字段项可设置是否可编辑
 */
var initDateData = {
  type: 'date',
  title: '日期Date',
  default: '',
  // 默认值
  description: '',
  // 字段项的说明和描述
  placeholder: '', // 输入提示
};

/*
 * 新建日期范围字段时默认编辑日期。起止键描述端点在目标对象中的保存位置，供设计器和数据编辑器共用。
 */
var initDateRangeData = {
  type: 'date-range',
  title: '日期范围',
  timeType: 'date',
  startKey: 'rangeStart',
  endKey: 'rangeEnd',
};

/*
 * 提供时间选择字段的初始配置，用空字符串表示尚未选择时间。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  placeholder：输入提示
 *  readOnly：字段项可设置是否可编辑
 */
var initTimeData = {
  type: 'time',
  title: '时间Time',
  default: '',
  // 默认值
  description: '',
  // 字段项的说明和描述
  placeholder: '', // 输入提示
};

/*
 * 提供颜色选择字段的初始配置，默认值为白色的六位十六进制色值。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */
var initColorData = {
  type: 'color',
  title: '颜色color',
  default: '#ffffff',
  // 默认值
  description: '', // 字段项的说明和描述
};

/*
 * 提供链接地址字段的初始 Schema，预留默认地址、说明和输入提示。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  placeholder：输入提示
 *  readOnly：字段项可设置是否可编辑
 */
var initURLData = {
  type: 'url',
  title: '链接地址url',
  default: '',
  // 默认值
  description: '',
  // 字段项的说明和描述
  placeholder: '', // 输入提示
};

/*
 * 定义图片字段的初始地址和显示尺寸，默认锁定宽高比，上传后保存图片资源地址。
 */
var initIMGData = {
  title: '图片',
  type: 'image',
  default: '',
  // 默认值
  description: '上传图片',
  // 字段项的说明和描述
  imgWidth: 200,
  // 图片默认的宽度，单位默认px
  imgHeight: 200,
  // 图片默认的高度，单位默认px
  imgRatioReadOnly: true, // 图片宽高比例是否可调整
};

/*
 * 提供图片地址上传字段的配置，列出 JPEG、PNG 扩展名，将 multiple 配置项预设为 true。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  accept：允许选择的文件扩展名
 *  multiple：是否允许多选
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */
var initInputImageData = {
  title: '图片地址',
  type: 'input-image',
  description: '',
  // 字段项的说明和描述
  accept: '.jpeg,.jpg,.png',
  multiple: true,
};

/*
 * 定义数组字段的初始结构，以包含 name 文本框的对象作为元素模板。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  items：定义数组中每个元素共用的 Schema
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */
var initArrayData = {
  type: 'array',
  title: '数组Array',
  description: '',
  // 字段项的说明和描述
  // default: [],
  items: {
    type: 'object',
    title: '数组项',
    description: '',
    // 字段项的说明和描述
    properties: {
      name: {
        type: 'input',
        title: '名字',
        default: '',
        // 默认值
        description: '',
        // 字段项的说明和描述
        placeholder: '', // 输入提示
      },
    },
    propertyOrder: ['name'],
  },
};

/*
 * 定义对象字段的初始子项和展示顺序，预置一个键名为 a 的文本框。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  properties：存放所有的子字段数据内容
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  readOnly：字段项可设置是否可编辑
 *  required：指定必填子字段的键名
 *  propertyOrder：按序存放所有子字段的key值（排序功能）
 */
var initObjectData = {
  type: 'object',
  title: '对象Object',
  description: '',
  // 字段项的说明和描述
  properties: {
    a: {
      type: 'input',
      title: '单文本框',
      default: '',
      // 默认值
      description: '',
      // 字段项的说明和描述
      placeholder: '', // 输入提示
    },
  },
  propertyOrder: ['a'],
};

/*
 * 提供空数组模板，默认数据为空列表，预留对象型 items 以便根据样本推断元素结构。
 */
var EmptyArray = {
  type: 'array',
  title: '数组Array',
  description: '',
  default: [],
  items: {
    type: 'object',
    title: '数组项',
    description: '',
    properties: {},
    propertyOrder: [],
  },
};

/*
 * 提供没有预设子字段的对象模板，供转换器逐个填入推断出的属性。
 */
var EmptyObject = {
  type: 'object',
  title: '对象Object',
  description: '',
  properties: {},
};

/*
 * 定义带单位的数值字段，分别用 unit 和 quantity 保存数值与单位的配置，默认组合为 50px。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  properties：存放所有的子字段数据内容
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  readOnly：字段项可设置是否可编辑
 *  required：指定必填子字段的键名
 *  propertyOrder：按序存放所有子字段的key值（排序功能）
 */
var initQuantityData = {
  type: 'quantity',
  title: '单位计量',
  isContainer: false,
  properties: {
    unit: {
      type: 'number',
      title: '单位数值',
      default: 50,
      // 默认值
      minimum: 0,
      // 在高级设置中配置
      maximum: 1000,
      // 在高级设置中配置
      description: '', // 字段项的说明和描述
    },
    quantity: {
      type: 'select',
      // 选择列表
      default: 'px',
      options: [
        {
          label: 'px',
          value: 'px',
        },
        {
          label: 'rem',
          value: 'rem',
        },
        {
          label: 'em',
          value: 'em',
        },
        {
          label: '%',
          value: '%',
        },
      ],
      title: '单位类型',
    },
  },
  propertyOrder: ['unit', 'quantity'],
};

/*
 * 定义内外边距与共用单位的初始配置，两个间距均从零开始，默认单位为 px。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  properties：存放所有的子字段数据内容
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  readOnly：字段项可设置是否可编辑
 *  required：指定必填子字段的键名
 *  propertyOrder：按序存放所有子字段的key值（排序功能）
 */
var initPaddingMarginData = {
  type: 'padding-margin',
  title: '边距设置',
  isContainer: false,
  properties: {
    margin: {
      title: '外边距',
      type: 'input',
      default: '0',
      // 默认值为'0'：'0px 0px 0px 0px'；为'5px': '5px 5px 5px 5px'
      description: '',
    },
    padding: {
      title: '内边距',
      type: 'input',
      default: '0',
      description: '',
    },
    quantity: {
      type: 'select',
      // 选择列表
      default: 'px',
      options: [
        {
          label: 'px',
          value: 'px',
        },
        {
          label: 'rem',
          value: 'rem',
        },
        {
          label: 'em',
          value: 'em',
        },
        {
          label: '%',
          value: '%',
        },
      ],
      title: '单位类型',
    },
  },
  propertyOrder: ['margin', 'padding', 'quantity'],
};

/*
 * 定义 Flex 对齐字段的初始布局，默认横向排列、主轴起点对齐、交叉轴拉伸。
 */
var initFlexStyleData = {
  type: 'flex-style',
  title: '内部对齐',
  default: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
  },
};

/*
 * 提供 JSON 内容字段的初始配置，用空对象作为默认值。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  placeholder：输入提示
 *  readOnly：字段项可设置是否可编辑
 */
var initJsonData = {
  title: 'json数据',
  type: 'json',
  default: {},
  // 默认值
  description: '', // 字段项的说明和描述
};

/*
 * 提供 JavaScript 代码字段的输入提示和示例函数，默认值以源码字符串保存。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  placeholder：输入提示
 *  readOnly：字段项可设置是否可编辑
 */
var initCodeAreaData = {
  type: 'codearea',
  title: '函数类型',
  placeholder: '请输入函数方法',
  // 输入提示
  default: 'function func() { console.log("hello, world!"); }',
  // 默认值
  description: '用于定义函数方法', // 字段项的说明和描述
};

/*
 * 定义 HTML 片段字段的输入提示及默认段落源码。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  placeholder：输入提示
 *  readOnly：字段项可设置是否可编辑
 */
var initHtmlAreaData = {
  title: '富文本',
  type: 'htmlarea',
  placeholder: '请输入html代码片段',
  default: '<p>hello,world!</p>',
  // 默认值
  description: '用于放置html代码片段', // 字段项的说明和描述
};

/*
 * 提供 API 字段的初始 Schema 和空请求数据，分别定义请求地址、方法、请求头和参数的编辑方式与初值。
 */
var initApiData = {
  type: 'api',
  title: 'API 配置',
  isContainer: false,
  properties: {
    url: {
      type: 'url',
      title: '请求地址',
      default: '',
      description: 'API 的 URL',
      isRequired: true,
    },
    method: {
      type: 'select',
      title: '请求方式',
      default: 'get',
      options: [
        {
          label: 'GET',
          value: 'get',
        },
        {
          label: 'POST',
          value: 'post',
        },
        {
          label: 'PUT',
          value: 'put',
        },
        {
          label: 'DELETE',
          value: 'delete',
        },
      ],
      isRequired: true,
    },
    headers: {
      type: 'json',
      title: '请求头',
      default: '{}',
      description: '请求头对象',
    },
    data: {
      type: 'json',
      title: '请求参数',
      default: '{}',
      description: '请求体或查询参数',
    },
  },
  propertyOrder: ['url', 'method', 'headers', 'data'],
};

/*
 * 将字段类型名映射到初始 Schema 模板，供新建字段和从 JSON 推断结构时查找。
 */
// 类型数据清单
var TypeDataList = {
  jsonschema: initJSONSchemaData,
  input: initInputData,
  'input-formula': initInputFormulaData,
  'event-action': initEventActionData,
  boolean: initBooleanData,
  object: initObjectData,
  array: initArrayData,
  'empty-array': EmptyArray,
  'empty-object': EmptyObject,
  url: initURLData,
  textarea: initTextareaData,
  color: initColorData,
  image: initIMGData,
  number: initNumberData,
  slider: initSliderData,
  'input-image': initInputImageData,
  json: initJsonData,
  codearea: initCodeAreaData,
  htmlarea: initHtmlAreaData,
  'text-editor': initTextEditorData,
  date: initDateData,
  'date-range': initDateRangeData,
  'date-time': initDateTimeData,
  time: initTimeData,
  quantity: initQuantityData,
  'padding-margin': initPaddingMarginData,
  'flex-style': initFlexStyleData,
  radio: initRadioData,
  select: initSelectData,
  'input-table': initInputTableData,
  cascader: initCascaderSchema,
  checkboxes: initCheckboxSchema,
  api: initApiData,
};

/*
 * 检查基础值与容器类型，并通过日期、网址、颜色、计量单位和字符串数组等特征辅助推断字段类型。
 */
/** 识别以 http:// 或 https:// 开头的字符串，供推断网址输入框使用。 */
function isURL(s) {
  return /^http[s]?:\/\/.*/.test(s);
}
/** 通过对象类型标签识别字符串原始值和包装对象。 */
function isString(o) {
  return Object.prototype.toString.call(o).slice(8, -1) === 'String';
}
/** 同时接受数字原始值和 Number 包装对象，不转换数字字符串。 */
function isNumber(value) {
  return (
    typeof value === 'number' ||
    Object.prototype.toString.call(value) === '[object Number]'
  );
}
/** 通过对象类型标签识别布尔原始值和包装对象。 */
function isBoolean(o) {
  return Object.prototype.toString.call(o).slice(8, -1) === 'Boolean';
}
/** 检查年月日是否采用 YYYY-MM-DD 格式，不校验日历日期的有效性。 */
function isDateStr(dateStr) {
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}
/** 匹配日期与时间以空白分隔的文本，时间可精确到分或秒。 */
function isDateTimeStr(dateStr) {
  return (
    /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}$/.test(dateStr) ||
    /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}$/.test(dateStr)
  );
}
/** 识别 HH:mm 和 HH:mm:ss 两种时间格式。 */
function isTimeStr(dateStr) {
  return /^\d{2}:\d{2}:\d{2}$/.test(dateStr) || /^\d{2}:\d{2}$/.test(dateStr);
}
/**
 *  判断是否是数组类型
 * */
function isArray(curObj) {
  var isArray = false;
  if (Object.prototype.toString.call(curObj).slice(8, -1) === 'Array') {
    isArray = true;
  }
  return isArray;
}
/**
 * 判断数组元素是否全部为字符串，空数组也满足此条件。
 */
function isSelect(curObj) {
  if (!isArray(curObj)) {
    return false;
  }
  for (var ind = 0, size = curObj.length; ind < size; ind++) {
    var arrItem = curObj[ind];
    if (!isString(arrItem)) {
      // 只要有一个不是string类型就认为不是select
      return false;
    }
  }
  return true;
}
/**
 *  判断是否是对象类型
 * */
function isObject(curObj) {
  var isObject = false;
  if (Object.prototype.toString.call(curObj).slice(8, -1) === 'Object') {
    isObject = true;
  }
  return isObject;
}
/**
 * 检查传入值是否出现在计量模板的旧版 enum 单位清单中。
 * */
function isQuantity(val) {
  var _TypeDataList$quantit;
  var isObject = false;
  // 获取当前计量单位元素可选的单位类型
  var quantityList =
    ((_TypeDataList$quantit = TypeDataList.quantity.properties.quantity) ===
      null || _TypeDataList$quantit === void 0
      ? void 0
      : _TypeDataList$quantit.enum) || [];
  if (quantityList.indexOf(val) >= 0) {
    isObject = true;
  }
  return isObject;
}
/**
 * 识别颜色字面量、透明色及支持的主题变量，排除仅含 RGB 通道的变量。
 * */
function isColor(colorVal) {
  if (typeof colorVal !== 'string') return false;
  var value = colorVal.trim();
  // 只识别颜色变量，避免把长度变量或 RGB 通道列表推断成颜色控件。
  return (
    parseColor(value) !== null ||
    /^#(?:[\da-f]{4}|[\da-f]{8})$/i.test(value) ||
    value === 'transparent' ||
    (/^var\(\s*--(?:brand-color|color-(?:bg|text|border|icon|button-primary))(?:-[a-z0-9]+)*\s*\)$/.test(
      value,
    ) &&
      !/-rgb\s*\)$/.test(value))
  );
}
/**
 *  判断是否是函数类型
 * */
function isFunction(curObj) {
  var isFunction = false;
  if (Object.prototype.toString.call(curObj).slice(8, -1) === 'Function') {
    isFunction = true;
  }
  return isFunction;
}

/*
 * 提供查询参数解析与序列化、深拷贝、对象比较、属性存在性判断和字符串截断工具。
 */
/**
 * 获取 URL 上的所有参数
 * 例如，页面地址含 ?a1=123 时返回 { a1: '123' }。
 */
function urlParse() {
  var urlParams = {};
  if (location.search) {
    urlParams = qs.parse(location.search.substring(1));
  }
  return urlParams;
}
/**
 * 转换成 URL 上的参数字符串
 * @param {*} urlParams
 * 例如：{a1: 123} => a1=123
 */
function urlStringify(urlParams) {
  var urlStr = '';
  if (urlParams) {
    urlStr = qs.stringify(urlParams);
  }
  return urlStr;
}
/** js对象数据深拷贝，避免数据联动 */
function objClone(targetObj) {
  // const newObj = JSON.stringify(targetObj);
  // return JSON.parse(newObj);
  return cloneDeep(targetObj);
}
/** 深度比较完整内容，id 和 lastUpdateTime 与其他字段一样参与比较。 */
function isEqual(targetObj, nextTargetObj) {
  return isEqual$1(targetObj, nextTargetObj);
}
/**
 * 仅适用于调用方保证内容变化时 id 或 lastUpdateTime 也会变化的对象。
 * 两个字段都匹配且至少一个有值时跳过内容比较，均无值时回退到深度比较。
 */
function isEqualByIdT(targetObj, nextTargetObj) {
  if (
    hasProperties(targetObj) !== hasProperties(nextTargetObj) ||
    typeof targetObj !== typeof nextTargetObj
  ) {
    return false;
  }
  if (isObject(targetObj)) {
    var id = targetObj.id,
      lastUpdateTime = targetObj.lastUpdateTime;
    if (
      id !== nextTargetObj.id ||
      lastUpdateTime !== nextTargetObj.lastUpdateTime
    ) {
      return false;
    }
    if (hasProperties(id) || hasProperties(lastUpdateTime)) return true;
  }
  return isEqual(targetObj, nextTargetObj);
}
/** 判断当前属性是否存在
 * 备注：要识别boolean类型的数值 */
function hasProperties(targetProperties) {
  var hasProperties = false;
  if (targetProperties !== undefined && targetProperties !== null) {
    // targetProperties 等于""、0、false时均认为是存在的属性
    hasProperties = true;
  }
  return hasProperties;
}
// 截断字符串，避免撑开元素
// https://www.lodashjs.com/docs/lodash.truncate
function truncate(str, paramConfig) {
  if (str) {
    return truncate$1(str, paramConfig);
  }
  return truncate$1(str, paramConfig);
}

/*
 * 按连字符分隔的键路径读取嵌套 JSON 值，可按需复制结果以隔离后续修改。
 */
/**
 * getJSONDataByKeyRoute: 根据key值路径获取对应的json数据
 * 【方法参数说明】
 * keyRoute: key值索引路径
 * targetJsonDataObj: json数据对象
 * useObjClone: 是否进行深拷贝，避免影响原有数据。（默认不进行深拷贝）
 */
function getJsonDataByKeyRoute(keyRoute, targetJsonDataObj, useObjClone) {
  var curJsonDataObj = targetJsonDataObj;
  if (keyRoute) {
    var keyRouteArr = fieldPath(keyRoute, targetJsonDataObj);
    for (var index = 0, size = keyRouteArr.length; index < size; index++) {
      // 1、获取当前的jsonKey值
      var curKey = keyRouteArr[index];
      if (curKey) {
        // 只有curKey不为空的时候才进行赋值
        // 2、根据key值获取对应的数据对象
        curJsonDataObj =
          curJsonDataObj != null &&
          Object.prototype.hasOwnProperty.call(curJsonDataObj, curKey)
            ? curJsonDataObj[curKey]
            : undefined;
      }
    }
  }
  if (!useObjClone) return curJsonDataObj;
  if (!keyRoute) return objClone(curJsonDataObj);
  // Lodash preserves non-cloneable nested values (e.g. functions) by reference.
  return curJsonDataObj !== null && typeof curJsonDataObj === 'object'
    ? objClone([curJsonDataObj])[0]
    : curJsonDataObj;
}

function _createForOfIteratorHelperLoose$6(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (t) return (t = t.call(r)).next.bind(t);
  if (Array.isArray(r) || (t = _unsupportedIterableToArray$6(r)) || e) {
    t && (r = t);
    var o = 0;
    return function () {
      return o >= r.length ? { done: true } : { done: false, value: r[o++] };
    };
  }
  throw new TypeError(
    'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
  );
}
function _unsupportedIterableToArray$6(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray$6(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
          ? _arrayLikeToArray$6(r, a)
          : void 0
    );
  }
}
function _arrayLikeToArray$6(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
/**
 * getSchemaByIndexRoute: 根据index索引路径获取对应的schema数据
 * 【方法参数说明】
 * indexRoute: index索引路径
 * targetJsonSchemaObj: schema数据对象
 * useObjClone: 是否进行深拷贝，避免影响原有数据。（默认不进行深拷贝）
 */
function getSchemaByIndexRoute(indexRoute, targetJsonSchemaObj, useObjClone) {
  var node = targetJsonSchemaObj;
  if (indexRoute === '') return useObjClone ? objClone(node) : node;
  for (
    var _iterator = _createForOfIteratorHelperLoose$6(
        String(indexRoute).split('-'),
      ),
      _step;
    !(_step = _iterator()).done;
  ) {
    var part = _step.value;
    if (!node || !/^(0|[1-9]\d*)$/.test(part)) return undefined;
    if (node.type === 'array' && part === '0') node = node.items;
    else if (node.options && part === '0') node = node.options;
    else {
      var _node$propertyOrder, _node$properties, _node$properties2;
      var key = (
        (_node$propertyOrder = node.propertyOrder) !== null &&
        _node$propertyOrder !== void 0
          ? _node$propertyOrder
          : Object.keys(
              (_node$properties = node.properties) !== null &&
                _node$properties !== void 0
                ? _node$properties
                : {},
            )
      )[Number(part)];
      if (
        key === undefined ||
        !Object.prototype.hasOwnProperty.call(
          (_node$properties2 = node.properties) !== null &&
            _node$properties2 !== void 0
            ? _node$properties2
            : {},
          key,
        )
      )
        return undefined;
      node = node.properties[key];
    }
  }
  return useObjClone ? objClone(node) : node;
}

/*
 * 管理字段类型到 JSON 值类型的映射，供转换器分派对象、数组和基础值的处理逻辑。
 */
// 内置的期望类型值
var valExpectType = {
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
  'input-formula': 'string',
  // JSON 存储公式原文，变量目录属于 Schema 配置。
  'event-action': 'object',
  // 键为业务事件名，值包含有序动作列表。
  json: 'string',
  number: 'number',
  slider: 'number',
  // 滑块与数字输入共用 JSON 数值类型。
  'input-image': 'string',
  object: 'object',
  quantity: 'string',
  radio: 'string',
  select: 'string',
  textarea: 'string',
  'text-editor': 'string',
  time: 'string',
  url: 'string',
};
/** 查找字段对应的值类型，未登记时沿用传入的类型名。 */
function getExpectType(type) {
  return valExpectType[type] || type;
}
/** 为扩展字段登记值类型，遇到已有映射时保留原规则并提示调用方。 */
function registerExpectType(type, valType) {
  if (valExpectType[type]) {
    console.warn(
      '\u5F53\u524D\u5DF2\u7ECF\u5B58\u5728' +
        type +
        '(' +
        valExpectType[type] +
        ')\uFF0C\u6682\u65F6\u4E0D\u652F\u6301\u8986\u76D6\u3002',
    );
    return;
  }
  valExpectType[type] = valType;
}

function _createForOfIteratorHelperLoose$5(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (t) return (t = t.call(r)).next.bind(t);
  if (Array.isArray(r) || (t = _unsupportedIterableToArray$5(r)) || e) {
    t && (r = t);
    var o = 0;
    return function () {
      return o >= r.length ? { done: true } : { done: false, value: r[o++] };
    };
  }
  throw new TypeError(
    'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
  );
}
function _unsupportedIterableToArray$5(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray$5(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
          ? _arrayLikeToArray$5(r, a)
          : void 0
    );
  }
}
function _arrayLikeToArray$5(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
/** 判断是否为空的Schema
 * 包括 通用schema和组件配置专用的schema
 * */
function isEmptySchema(targetJsonSchema) {
  var isEmpty = true;
  if (!targetJsonSchema) {
    return isEmpty;
  }
  var curType = targetJsonSchema.type;
  if (
    curType === 'object' &&
    targetJsonSchema.properties &&
    targetJsonSchema.propertyOrder &&
    targetJsonSchema.propertyOrder.length > 0
  ) {
    // Object对象类型
    isEmpty = false;
  } else if (
    curType === 'array' &&
    targetJsonSchema.items &&
    targetJsonSchema.items.properties &&
    targetJsonSchema.items.propertyOrder &&
    targetJsonSchema.items.propertyOrder.length > 0
  ) {
    // Array数组类型
    isEmpty = false;
  } else if (
    (targetJsonSchema.type &&
      targetJsonSchema.type !== 'array' &&
      targetJsonSchema.type !== 'object') ||
    targetJsonSchema.type
  ) {
    // 其他基本类型
    isEmpty = false;
  }
  return isEmpty;
}
/** 判断是否是容器类型元素
 *  容器类型字段：object数值类型
 *  主要用于判断当前元素点击新增时是添加子元素还是添加兄弟节点，容器类型点击新增时则添加子节点。
 *  备注：array类型字段只有固定的一个items属性，不能新增其他子元素。
 * */
function isContainerSchema(curSchema) {
  // 即使手写 Schema 省略 isContainer，事件名也不能被当作子字段编辑。
  if (curSchema.type === 'event-action') return false;
  var isContainerElem = false;
  var valueType = getExpectType(curSchema.type);
  var isContainer =
    curSchema.isContainer !== undefined ? curSchema.isContainer : true; // 默认 isContainer 为 true
  if (valueType === 'object' && isContainer) {
    isContainerElem = true;
  }
  return isContainerElem;
}
/** 判断是否是结构化的schema数据，
 *  根节点须为对象，根节点和排序表中的每个直接子项都须提供 properties 与 propertyOrder。
 * */
function isStructuredSchema(jsonSchema) {
  var isStructured = true;
  var currentType = jsonSchema.type;
  if (
    currentType !== 'object' ||
    !jsonSchema.propertyOrder ||
    !jsonSchema.properties
  ) {
    isStructured = false;
  } else {
    jsonSchema.propertyOrder.map(function (key) {
      /** 1. 获取当前schema对象 */
      var curSchemaData = jsonSchema.properties[key];
      /** 2. 判断是否是容器类型元素，如果是则禁止选中 */
      var curType =
        curSchemaData === null || curSchemaData === void 0
          ? void 0
          : curSchemaData.type;
      if (
        curType !== 'object' ||
        !key.trim() ||
        !(
          curSchemaData !== null &&
          curSchemaData !== void 0 &&
          curSchemaData.propertyOrder
        ) ||
        !curSchemaData.properties
      ) {
        isStructured = false;
      }
    });
  }
  return isStructured;
}
/**
 * 判断是否是同一个父元素
 * 备注：用于判断两个元素是否在同一个父级容器中
 */
function isSameParent(curIndex, targetIndex) {
  var curIndexArr = curIndex.split('-');
  var targetIndexArr = targetIndex.split('-');
  curIndexArr.pop();
  targetIndexArr.pop();
  if (curIndexArr.join('-') === targetIndexArr.join('-')) {
    return true;
  }
  return false;
}
/**
 * 判断当前元素在目标元素的位置 前 or 后（根据当前元素的位置和目标元素的位置）
 */
function getCurPosition(curIndex, targetIndex) {
  var curIndexArr = curIndex.split('-');
  var targetIndexArr = targetIndex.split('-');
  for (
    var i = 0;
    i < Math.min(curIndexArr.length, targetIndexArr.length);
    i++
  ) {
    var diff = Number(curIndexArr[i]) - Number(targetIndexArr[i]);
    if (diff !== 0) return diff > 0 ? 'after' : 'before';
  }
  return curIndexArr.length > targetIndexArr.length ? 'after' : 'before';
}
/**
 * 获取父元素的路径值
 */
function getParentIndexRoute(curIndexRoute) {
  var curIndexArr =
    typeof curIndexRoute === 'string'
      ? curIndexRoute.split('-')
      : [curIndexRoute.toString()];
  curIndexArr.pop();
  return curIndexArr.join('-');
}
/**
 * 获取下一个兄弟元素的路径值
 */
function getNextIndexRoute(curIndexRoute) {
  var curIndexArr =
    typeof curIndexRoute === 'string'
      ? curIndexRoute.split('-')
      : [curIndexRoute.toString()];
  var lastIndex = curIndexArr.pop();
  var endIndex = Number(lastIndex) + 1;
  curIndexArr.push('' + endIndex);
  return curIndexArr.join('-');
}
/**
 * 获取父元素的路径值和当前index
 */
function getParentIndexRoute_CurIndex(curIndexRoute) {
  var curIndexArr =
    typeof curIndexRoute === 'string'
      ? curIndexRoute.split('-')
      : [curIndexRoute.toString()];
  var curIndex = curIndexArr.pop() || '';
  return [curIndexArr.join('-'), curIndex];
}
/**
 * 将当前路径值向前移动一位
 */
function moveForward(curIndexRoute) {
  var curIndexArr =
    typeof curIndexRoute === 'string'
      ? curIndexRoute.split('-')
      : [curIndexRoute.toString()];
  var curIndex = curIndexArr.pop();
  curIndexArr.push(Number(curIndex) - 1);
  return curIndexArr.join('-');
}
/**
 * 将当前路径值向后移动一位
 */
function moveBackward(curIndexRoute) {
  var curIndexArr =
    typeof curIndexRoute === 'string'
      ? curIndexRoute.split('-')
      : [curIndexRoute.toString()];
  var curIndex = curIndexArr.pop();
  curIndexArr.push(Number(curIndex) + 1);
  return curIndexArr.join('-');
}
/**
 * 开启默认选中首项时读取第一个选项值，多选时将结果包装为数组。
 */
function getDefaultOptionVal(jsonSchema, multiple) {
  var defaultVal = '';
  var hasOptions = false;
  if (
    jsonSchema.defaultActiveFirstOption === false ||
    !jsonSchema.defaultActiveFirstOption
  ) {
    // 当默认不选择第一个数据项时，则不自动生成数值
    return undefined;
  }
  if (jsonSchema.options && jsonSchema.options[0]) {
    defaultVal = jsonSchema.options[0].value;
    hasOptions = true;
  }
  if (multiple || jsonSchema.multiple) {
    defaultVal = hasOptions ? [defaultVal] : [];
  }
  return defaultVal;
}
// 只补缺失的顺序，显式定义的顺序交给调用方维护。避免改写传入模板。
/** 只识别旧内置三分组模板，保留插件注册的同名 data 字段。 */
function migrateTemplate(schema) {
  var _fields$func, _fields$style, _data$properties;
  var fields =
    schema === null || schema === void 0 ? void 0 : schema.properties;
  var data = fields === null || fields === void 0 ? void 0 : fields.data;
  if (
    (schema === null || schema === void 0 ? void 0 : schema.title) !==
      'jsonSchemaObject' ||
    (fields === null ||
    fields === void 0 ||
    (_fields$func = fields.func) === null ||
    _fields$func === void 0
      ? void 0
      : _fields$func.type) !== 'object' ||
    (fields === null ||
    fields === void 0 ||
    (_fields$style = fields.style) === null ||
    _fields$style === void 0
      ? void 0
      : _fields$style.type) !== 'object' ||
    (data === null || data === void 0 ? void 0 : data.type) !== 'data' ||
    data.title !== '数据设置' ||
    !(
      (_data$properties = data.properties) !== null &&
      _data$properties !== void 0 &&
      _data$properties.c
    )
  )
    return schema;
  return _extends({}, schema, {
    properties: _extends({}, fields, {
      data: _extends({}, data, {
        type: 'object',
      }),
    }),
  });
}
function normalizeSchema(schema) {
  var _schema$propertyOrder;
  schema = migrateTemplate(schema);
  if (
    (schema === null || schema === void 0 ? void 0 : schema.type) === 'array' &&
    schema.items
  )
    return _extends({}, schema, {
      items: normalizeSchema(schema.items),
    });
  if (
    (schema === null || schema === void 0 ? void 0 : schema.type) !==
      'object' ||
    !schema.properties
  )
    return schema;
  var properties = Object.fromEntries(
    Object.keys(schema.properties).map(function (key) {
      return [key, normalizeSchema(schema.properties[key])];
    }),
  );
  return _extends({}, schema, {
    properties: properties,
    propertyOrder:
      (_schema$propertyOrder = schema.propertyOrder) !== null &&
      _schema$propertyOrder !== void 0
        ? _schema$propertyOrder
        : Object.keys(properties),
  });
}
/** 诊断首个无效节点。未提供顺序时由 normalizeSchema 补齐。 */
function schemaError(node, path, registered) {
  if (path === void 0) {
    path = '$';
  }
  if (!node || typeof node.type !== 'string' || !node.type.trim())
    return path + '.type 缺失';
  if (registered && !registered(node.type))
    return path + '.type 未注册 ' + node.type;
  if (node.type === 'array')
    return schemaError(node.items, path + '.items', registered);
  if (node.type !== 'object') return;
  var fields = node.properties;
  if (!fields || typeof fields !== 'object' || Array.isArray(fields))
    return path + '.properties 应为对象';
  var order =
    node.propertyOrder === undefined ? Object.keys(fields) : node.propertyOrder;
  if (!Array.isArray(order)) return path + '.propertyOrder 应为数组';
  var seen = new Set();
  for (
    var _iterator = _createForOfIteratorHelperLoose$5(order.entries()), _step;
    !(_step = _iterator()).done;
  ) {
    var _step$value = _step.value,
      index = _step$value[0],
      _key = _step$value[1];
    var location = path + '.propertyOrder[' + index + ']';
    if (typeof _key !== 'string' || !_key.trim())
      return location + ' 字段名不能为空';
    if (seen.has(_key)) return location + ' 重复字段 ' + _key;
    if (!Object.prototype.hasOwnProperty.call(fields, _key))
      return location + ' 未找到字段 ' + _key;
    seen.add(_key);
    var error = schemaError(
      fields[_key],
      path + '.properties.' + _key,
      registered,
    );
    if (error) return error;
  }
  for (
    var _i = 0, _Object$keys = Object.keys(fields);
    _i < _Object$keys.length;
    _i++
  ) {
    var key = _Object$keys[_i];
    if (!seen.has(key)) return path + '.propertyOrder 遗漏字段 ' + key;
  }
  return undefined;
}

/*
 * 为公式编辑器收集当前字段所在对象的变量，按展示顺序去重并补齐未列入排序表的属性。
 */
/** 公式引用直接父对象的字段。数组行使用 items 的 Schema 路径，不带数据行号。 */
function getSchemaVariables(rootSchema, indexRoute, options) {
  if (indexRoute === void 0) {
    indexRoute = '';
  }
  if (options === void 0) {
    options = {};
  }
  if (!rootSchema || indexRoute === '') return [];
  var _getParentIndexRoute_ = getParentIndexRoute_CurIndex(indexRoute),
    route = _getParentIndexRoute_[0],
    index = _getParentIndexRoute_[1];
  var parent = getSchemaByIndexRoute(route, rootSchema);
  var properties =
    parent === null || parent === void 0 ? void 0 : parent.properties;
  if (!properties || parent.type === 'array') return [];
  // 按原始索引定位当前字段，再去重、过滤失效键并补齐排序表中遗漏的字段。
  var order = Array.isArray(parent.propertyOrder)
    ? parent.propertyOrder
    : Object.keys(properties);
  var currentKey = order[Number(index)];
  var keys = Array.from(
    new Set([].concat(order.slice(), Object.keys(properties))),
  );
  return keys
    .filter(function (key) {
      return (
        (options.includeSelf || key !== currentKey) &&
        Object.prototype.hasOwnProperty.call(properties, key) &&
        properties[key]
      );
    })
    .map(function (key) {
      var _options$getTypeLabel, _options;
      var field = properties[key];
      return {
        label: field.title || key,
        value: key,
        tag:
          key === currentKey
            ? 'self'
            : ((_options$getTypeLabel = (_options = options).getTypeLabel) ===
                null || _options$getTypeLabel === void 0
                ? void 0
                : _options$getTypeLabel.call(_options, field.type)) ||
              field.type,
      };
    });
}

function _createForOfIteratorHelperLoose$4(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (t) return (t = t.call(r)).next.bind(t);
  if (Array.isArray(r) || (t = _unsupportedIterableToArray$4(r)) || e) {
    t && (r = t);
    var o = 0;
    return function () {
      return o >= r.length ? { done: true } : { done: false, value: r[o++] };
    };
  }
  throw new TypeError(
    'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
  );
}
function _unsupportedIterableToArray$4(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray$4(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
          ? _arrayLikeToArray$4(r, a)
          : void 0
    );
  }
}
function _arrayLikeToArray$4(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
/**
 * getSchemaByKeyRoute: 根据key值路径获取对应的schema数据
 * 【方法参数说明】
 * keyRoute: key值路径
 * targetJsonSchemaObj: schema数据对象
 * useObjClone: 是否进行深拷贝，避免影响原有数据。（默认不进行深拷贝）
 */
function getSchemaByKeyRoute(keyRoute, targetJsonSchemaObj, useObjClone) {
  var node = targetJsonSchemaObj;
  for (
    var _iterator = _createForOfIteratorHelperLoose$4(
        fieldPath(keyRoute, node, true),
      ),
      _step;
    !(_step = _iterator()).done;
  ) {
    var _node$properties;
    var key = _step.value;
    if (!node || !key) return undefined;
    if (
      node.type === 'array' &&
      (key === 'items' || /^(0|[1-9]\d*)$/.test(key))
    )
      node = node.items;
    else if (
      Object.prototype.hasOwnProperty.call(
        (_node$properties = node.properties) !== null &&
          _node$properties !== void 0
          ? _node$properties
          : {},
        key,
      )
    )
      node = node.properties[key];
    else return undefined;
  }
  return useObjClone ? objClone(node) : node;
}

/*
 * 将设计器的节点索引路径转换为字段键路径，识别数组元素和选项列表的路径段。
 */
/**
 * indexRoute2keyRoute：根据index索引路径获取对应的key值路径
 * 对象优先使用 propertyOrder 定位字段，索引 0 还可表示 items 或 options。
 * 【方法参数说明】
 * indexRoute: index索引路径
 * targetJsonSchemaObj: schema数据对象
 * */
function indexRoute2keyRoute(indexRoute, targetJsonSchemaObj) {
  var curJsonSchemaObj = targetJsonSchemaObj;
  var curKeyRoute = '';
  var indexRouteArr =
    typeof indexRoute === 'string'
      ? indexRoute.split('-')
      : [indexRoute.toString()];
  for (var index = 0, size = indexRouteArr.length; index < size; index++) {
    // 获取指定路径的json数据对象，需要按以下步骤（备注：确保是符合规则的json格式数据）
    var curIndex = indexRouteArr[index];
    if (curIndex === '0' && curJsonSchemaObj.items) {
      // 从items中获取数据
      curJsonSchemaObj = curJsonSchemaObj.items; // 对象类型数据引用
      curKeyRoute = curKeyRoute ? curKeyRoute + '-items' : 'items';
    } else if (curIndex === '0' && curJsonSchemaObj.options) {
      // 从options中获取数据
      curJsonSchemaObj = curJsonSchemaObj.options;
      curKeyRoute = curKeyRoute ? curKeyRoute + '-options' : 'options';
    } else if (curIndex) {
      // 1、先根据路径值获取key值
      var curKey = '0';
      // 1、先根据路径值获取key值
      if (curJsonSchemaObj.propertyOrder) {
        curKey = curJsonSchemaObj.propertyOrder[curIndex];
      } else if (curJsonSchemaObj.properties) {
        var propertyOrder = Object.keys(curJsonSchemaObj.properties);
        curKey = propertyOrder[Number(curIndex)];
      }
      // 2、根据key值获取对应的json数据对象
      curJsonSchemaObj = curJsonSchemaObj.properties[curKey]; // 对象类型数据引用
      curKeyRoute = curKeyRoute ? curKeyRoute + '-' + curKey : curKey;
    }
  }
  return curKeyRoute;
}

/*
 * 按 Schema 中的属性顺序将字段键路径转换为树节点的索引路径，用于定位嵌套字段。
 */
/**
 * keyRoute2indexRoute：根据key值路径获取对应的index索引路径
 * 有序属性按键名查找下标，数组元素和选项列表在路径中记为 0。
 * 【方法参数说明】
 * keyRoute: key值路径
 * targetJsonSchemaObj: schema数据对象
 * */
function keyRoute2indexRoute(keyRoute, targetJsonSchemaObj) {
  var curJsonSchemaObj = targetJsonSchemaObj;
  var curIndexRoute = '';
  var keyRouteArr = fieldPath(keyRoute, targetJsonSchemaObj, true);
  for (var index = 0, size = keyRouteArr.length; index < size; index++) {
    var curKey = keyRouteArr[index];
    if (!curJsonSchemaObj || !curKey) return '-1';
    if (curKey) {
      // 1、先根据路径值获取key值
      var curIndex = -1;
      // 1、先根据路径值获取key值
      if (curJsonSchemaObj.propertyOrder) {
        curIndex = curJsonSchemaObj.propertyOrder.indexOf(curKey);
        // 2、根据key值获取对应的json数据对象
        curJsonSchemaObj = curJsonSchemaObj.properties[curKey]; // 对象类型数据引用
      } else if (curJsonSchemaObj.properties) {
        var propertyOrder = Object.keys(curJsonSchemaObj.properties);
        curIndex = propertyOrder.indexOf(curKey);
        // 2、根据key值获取对应的json数据对象
        curJsonSchemaObj = curJsonSchemaObj.properties[curKey]; // 对象类型数据引用
      } else if (
        curJsonSchemaObj.items &&
        (curKey === 'items' || /^(0|[1-9]\d*)$/.test(curKey))
      ) {
        // 兼容数组类型
        curIndex = 0; // curKey;
        curJsonSchemaObj = curJsonSchemaObj.items; // 对象类型数据引用
      } else if (curJsonSchemaObj.options) {
        // 兼容数组类型
        curIndex = 0;
        curJsonSchemaObj = curJsonSchemaObj.options;
      }
      if (curIndex < 0) return '-1';
      curIndexRoute = curIndexRoute
        ? curIndexRoute + '-' + curIndex
        : curIndex.toString();
    }
  }
  return curIndexRoute;
}

/*
 * 根据 JSON 样本推断字段类型，复制相应模板并递归生成对象属性和数组元素的 Schema。
 */
/**
 * 基础类型的jsonData转schema
 * 备注：目前可转换Boolean、Number、URL、Date、DateTime、Time、color、json类型
 * 无法识别的长文本使用 textarea，其余普通文本和数字字符串使用 input。
 * */
function baseJson2Schema(jsonData) {
  if (jsonData === null)
    return {
      type: 'json',
      default: null,
    };
  var curJsonSchema = '';
  if (isBoolean(jsonData)) {
    // 1、Boolean类型
    curJsonSchema = objClone(TypeDataList.boolean);
  } else if (isNumber(jsonData)) {
    // 2、Number类型
    curJsonSchema = objClone(TypeDataList.number);
  } else if (isURL(jsonData)) {
    // 3、URL类型
    curJsonSchema = objClone(TypeDataList.url);
  } else if (isDateStr(jsonData)) {
    // 4、Date类型
    curJsonSchema = objClone(TypeDataList.date);
  } else if (isDateTimeStr(jsonData)) {
    // 5、DateTime类型
    curJsonSchema = objClone(TypeDataList['date-time']);
  } else if (isTimeStr(jsonData)) {
    // 6、Time类型
    curJsonSchema = objClone(TypeDataList.time);
  } else if (isColor(jsonData)) {
    // 7、Color类型
    curJsonSchema = objClone(TypeDataList.color);
  } else {
    curJsonSchema = objClone(
      (jsonData === null || jsonData === void 0 ? void 0 : jsonData.length) > 30
        ? TypeDataList.textarea
        : TypeDataList.input,
    );
  }
  return curJsonSchema;
}
/**
 * Object类型的jsonData转schema
 * 逐项保留样本中的业务键。
 * */
function objectJson2Schema(jsonData) {
  var curJsonSchema = {};
  if (isObject(jsonData)) {
    var properties = Object.keys(jsonData);
    curJsonSchema = objClone(TypeDataList['empty-object']);
    curJsonSchema.propertyOrder = properties;
    curJsonSchema.properties = Object.fromEntries(
      properties.map(function (key) {
        return [key, json2schema(jsonData[key])];
      }),
    );
  }
  return curJsonSchema;
}
/**
 * Array类型的jsonData转schema
 * 非空字符串数组去重后生成多选项，其他非空数组用首个元素推断 items。
 * */
function arrayJson2Schema(jsonData) {
  if (jsonData.length && isSelect(jsonData)) {
    var _schema = objClone(TypeDataList.select);
    _schema.multiple = true;
    _schema.options = Array.from(new Set(jsonData), function (value) {
      return {
        label: value,
        value: value,
      };
    });
    return _schema;
  }
  var schema = objClone(TypeDataList['empty-array']);
  if (jsonData.length) {
    var item = json2schema(jsonData[0]);
    // 缺字段、类型冲突和不同的嵌套结构都不能安全地套用首行模板。
    var shape = JSON.stringify(item);
    if (
      jsonData.some(function (row, index) {
        return index > 0 && JSON.stringify(json2schema(row)) !== shape;
      })
    ) {
      return {
        type: 'json',
        jsonKind: 'array',
        title: '数组 JSON',
        default: [],
      };
    }
    schema.items = item;
  }
  return schema;
}
function json2schema(jsonData) {
  var curJsonSchema = {};
  if (jsonData && isObject(jsonData)) {
    curJsonSchema = objectJson2Schema(jsonData);
  } else if (jsonData && isArray(jsonData)) {
    curJsonSchema = arrayJson2Schema(jsonData);
  } else {
    curJsonSchema = baseJson2Schema(jsonData);
  }
  return curJsonSchema;
}

function _createForOfIteratorHelperLoose$3(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (t) return (t = t.call(r)).next.bind(t);
  if (Array.isArray(r) || (t = _unsupportedIterableToArray$3(r)) || e) {
    t && (r = t);
    var o = 0;
    return function () {
      return o >= r.length ? { done: true } : { done: false, value: r[o++] };
    };
  }
  throw new TypeError(
    'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
  );
}
function _unsupportedIterableToArray$3(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray$3(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
          ? _arrayLikeToArray$3(r, a)
          : void 0
    );
  }
}
function _arrayLikeToArray$3(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
/**
 * 在迁移边界生成独立副本。普通对象与数组通过显式栈逐层复制，避免深层 JSON 消耗调用栈。
 * 保留已复制对象的映射用于共享引用，其他对象类型沿用 objClone。
 */
function cloneSchema(source) {
  var copies = new WeakMap();
  var pending = [];
  /**
   * 返回原始值或已有副本。遇到新的普通对象或数组时先建立浅副本，再加入待处理列表。
   */
  function copy(value) {
    if (!value || typeof value !== 'object') return value;
    if (copies.has(value)) return copies.get(value);
    if (!Array.isArray(value) && !isPlainObject(value)) return objClone(value);
    var result = clone(value);
    copies.set(value, result);
    pending.push(value);
    return result;
  }
  var root = copy(source);
  while (pending.length) {
    var value = pending.pop();
    var result = copies.get(value);
    for (
      var _iterator = _createForOfIteratorHelperLoose$3(
          Reflect.ownKeys(result),
        ),
        _step;
      !(_step = _iterator()).done;
    ) {
      var key = _step.value;
      var item = result[key];
      if (item && typeof item === 'object') result[key] = copy(item);
    }
  }
  return root;
}
// 2020-07-29
/**
 * 将早期 Schema 根节点的标题、类型和特殊控件结构迁移为新版。
 * 子节点采用新版迁移规则。返回迁移后的独立数据。
 */
function oldSchemaToNewSchemaV1(oldSchema) {
  var newJSONSchema = cloneSchema(oldSchema);
  // 1.根据原有的description值生成title值
  if (!newJSONSchema.title && newJSONSchema.description) {
    newJSONSchema.title = newJSONSchema.description;
  }
  // 2.缺少 type 时沿用旧版 format 的值
  if (!newJSONSchema.type) {
    newJSONSchema.type = newJSONSchema.format;
  }
  // 3.不需要default属性的类型自动删除
  if (
    (newJSONSchema.type === 'quantity' ||
      newJSONSchema.type === 'array' ||
      newJSONSchema.type === 'object') &&
    hasProperties(newJSONSchema.default)
  ) {
    delete newJSONSchema.default; // 单位计量输入类型的默认值改放unit属性中
  }
  // 转换旧版的radio类型的数据结构
  if (newJSONSchema.type === 'radio') {
    newJSONSchema.type = 'string';
    if (newJSONSchema.enum && newJSONSchema.enumextra) {
      // 统一转换至items
      newJSONSchema.items = {
        type: 'string',
        enum: objClone(newJSONSchema.enum),
        enumextra: objClone(newJSONSchema.enumextra),
      };
      // 删除此前的enum、enumextra
      delete newJSONSchema.enum;
      delete newJSONSchema.enumextra;
    }
  }
  // 转换旧版的quantity类型的数据结构
  if (newJSONSchema.type === 'quantity') {
    var curProperties = newJSONSchema.properties;
    var newQuantitySchema = objClone(TypeDataList.quantity); // 新版quantity的schema数据对象
    if (
      curProperties.quantity &&
      isObject(curProperties.quantity) &&
      curProperties.quantity.default
    ) {
      var oldDefault = curProperties.quantity.default;
      // percent 自动转换成 %
      newQuantitySchema.properties.quantity.default =
        oldDefault === 'percent' ? '%' : oldDefault;
    }
    // 融合新版schema数据
    newJSONSchema = newQuantitySchema;
  }
  // 根节点已按 V1 处理，子节点使用新版迁移规则。
  migrateChildren(newJSONSchema, true);
  return newJSONSchema;
}
/**
 * 复制传入的旧 Schema，并返回转换后的数据。原有属性顺序会被保留，缺失顺序时从 properties 补齐。
 */
function oldSchemaToNewSchema(oldSchema) {
  var root = cloneSchema(oldSchema);
  migrateChildren(root, false);
  return root;
}
/**
 * 迭代处理副本中的 properties 与适用的 items，共享节点只处理一次。
 * v1Root 为 true 时，根节点已应用 V1 规则，这里只处理它的排序数据和子节点。
 */
function migrateChildren(root, v1Root) {
  var pending = [root];
  var seen = new Set();
  while (pending.length) {
    var node = pending.pop();
    if (seen.has(node)) continue;
    seen.add(node);
    var legacy = v1Root && node === root;
    if (!legacy) migrateNode(node);
    if (node.properties) {
      if (!node.propertyOrder)
        node.propertyOrder = Object.keys(node.properties);
      for (
        var _iterator2 = _createForOfIteratorHelperLoose$3(node.propertyOrder),
          _step2;
        !(_step2 = _iterator2()).done;
      ) {
        var key = _step2.value;
        pending.push(node.properties[key]);
      }
    }
    if ((legacy || node.type === 'array') && node.items)
      pending.push(node.items);
  }
}
/**
 * 就地调整单个节点，清理容器默认值，并将旧版选择控件的枚举数组转换为 options。
 */
function migrateNode(newJSONSchema) {
  // 删除不需要的属性
  if (!newJSONSchema.required) {
    delete newJSONSchema.required;
  }
  // 不需要default属性的类型自动删除
  if (
    (newJSONSchema.type === 'quantity' ||
      newJSONSchema.type === 'array' ||
      newJSONSchema.type === 'object') &&
    hasProperties(newJSONSchema.default)
  ) {
    delete newJSONSchema.default; // 单位计量输入类型的默认值改放unit属性中
  }
  // 转换旧版的选择类型的数据结构
  if (
    newJSONSchema.type === 'radio' ||
    newJSONSchema.type === 'checkboxes' ||
    newJSONSchema.type === 'select'
  ) {
    if (
      newJSONSchema.items &&
      newJSONSchema.items.enum &&
      newJSONSchema.items.enumextra
    ) {
      newJSONSchema.options = [];
      newJSONSchema.items.enum.forEach(function (option, optionIndex) {
        newJSONSchema.options.push({
          label: newJSONSchema.items.enumextra[optionIndex] || option,
          value: option,
        });
      });
      // 删除此前的items
      delete newJSONSchema.items;
    }
  }
}

function _createForOfIteratorHelperLoose$2(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (t) return (t = t.call(r)).next.bind(t);
  if (Array.isArray(r) || (t = _unsupportedIterableToArray$2(r)) || e) {
    t && (r = t);
    var o = 0;
    return function () {
      return o >= r.length ? { done: true } : { done: false, value: r[o++] };
    };
  }
  throw new TypeError(
    'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
  );
}
function _unsupportedIterableToArray$2(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray$2(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
          ? _arrayLikeToArray$2(r, a)
          : void 0
    );
  }
}
function _arrayLikeToArray$2(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
/** 保留标识的原始类型，使 0、"0" 和 false 可以分别选中。 */
function getInputTableKey(option) {
  if (!option || typeof option !== 'object' || Array.isArray(option))
    return undefined;
  for (var _i = 0, _arr = ['key', 'value', 'label']; _i < _arr.length; _i++) {
    var field = _arr[_i];
    var key = option[field];
    if (
      (typeof key === 'string' && key.trim() !== '') ||
      typeof key === 'boolean' ||
      Number.isFinite(key)
    )
      return key;
  }
  return undefined;
}
/** 单选和多选共用同一套还原规则。复制整行，避免修改表单时改到候选项或默认值。 */
function inputTableValue(schema, data) {
  var multiple = schema.multiple === true;
  // 初始化根字段时，编辑器也可能传入一个空对象。
  var value =
    data &&
    typeof data === 'object' &&
    !Array.isArray(data) &&
    getInputTableKey(data) === undefined
      ? schema.default
      : data !== null && data !== void 0
        ? data
        : schema.default;
  if (value == null) return multiple ? [] : undefined;
  var selected = new Map();
  var _loop = function _loop() {
      var item = _step.value;
      if (item == null || item === '') return 0; // continue
      var option = item;
      if (typeof item !== 'object') {
        // 早期版本只保存取值字段。能对应候选行时补回整行，候选已移除时保留原值。
        var field = schema.valueField || 'value';
        option = (Array.isArray(schema.options) &&
          schema.options.find(function (row) {
            return (
              (row === null || row === void 0 ? void 0 : row[field]) === item
            );
          })) || {
          value: item,
        };
      }
      var key = getInputTableKey(option);
      if (key === undefined || selected.has(key)) return 0; // continue
      if (!multiple)
        return {
          v: objClone(option),
        };
      selected.set(key, option);
    },
    _ret;
  for (
    var _iterator = _createForOfIteratorHelperLoose$2(
        Array.isArray(value) ? value : [value],
      ),
      _step;
    !(_step = _iterator()).done;
  ) {
    _ret = _loop();
    if (_ret === 0) continue;
    if (_ret) return _ret.v;
  }
  return multiple ? objClone(Array.from(selected.values())) : '';
}

function _createForOfIteratorHelperLoose$1(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (t) return (t = t.call(r)).next.bind(t);
  if (Array.isArray(r) || (t = _unsupportedIterableToArray$1(r)) || e) {
    t && (r = t);
    var o = 0;
    return function () {
      return o >= r.length ? { done: true } : { done: false, value: r[o++] };
    };
  }
  throw new TypeError(
    'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
  );
}
function _unsupportedIterableToArray$1(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray$1(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
          ? _arrayLikeToArray$1(r, a)
          : void 0
    );
  }
}
function _arrayLikeToArray$1(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
/*
 * 解析 CSS 边框简写和分边属性，支持按方向读取、局部修改以及合并相同的四边声明。
 */
var sides = ['top', 'right', 'bottom', 'left'];
var attributes = ['width', 'style', 'color'];
var cssKey =
  /^border(?:-?(top|right|bottom|left))?(?:-?(width|style|color))?$/i;
var lineStyle =
  /^(none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i;
var lineWidth = /^(?:[+.\d]|thin$|medium$|thick$|(?:calc|min|max|clamp)\()/i;
/** 将方向或属性的首字母大写，以拼接 borderTop、borderLeftColor 等样式键。 */
function capitalize(name) {
  return name[0].toUpperCase() + name.slice(1);
}
/** 只按括号外的空白拆分，保留 rgb、calc 和嵌套 var 中的空格。 */
function cssValues(value) {
  var text = String(value !== null && value !== void 0 ? value : '').trim();
  var values = [];
  var depth = 0;
  var start = 0;
  for (var i = 0; i < text.length; i++) {
    if (text[i] === '(') depth++;
    if (text[i] === ')') depth--;
    if (!depth && /\s/.test(text[i])) {
      if (i > start) values.push(text.slice(start, i));
      start = i + 1;
    }
  }
  if (start < text.length) values.push(text.slice(start));
  return values;
}
/** 从单边简写中提取粗细、线型和颜色，三段式首位的 CSS 变量按粗细处理。 */
function parseBorder(value) {
  var border = {};
  var tokens = cssValues(value);
  tokens.forEach(function (token, index) {
    // 完整简写按粗细、线型、颜色写入，第一项也可以是 CSS 变量。
    var variableWidth =
      tokens.length === 3 && index === 0 && /^var\(/i.test(token);
    if (lineStyle.test(token)) border.style = token;
    else if (lineWidth.test(token) || variableWidth)
      border.width = normalize('width', token);
    else border.color = token;
  });
  return border;
}
/** 为非零的无单位数字宽度补上 px，清空的属性返回 undefined。 */
function normalize(key, value) {
  var text = String(value !== null && value !== void 0 ? value : '').trim();
  if (key === 'width' && /^(?:\d+\.?\d*|\.\d+)$/.test(text) && Number(text))
    return text + 'px';
  return text || undefined;
}
/** 按声明顺序展开 CSS。简写替换整条边，细分属性只覆盖对应分量。 */
function expand(value) {
  var rest = _extends({}, value);
  var edges = sides.map(function () {
    return {};
  });
  var _loop = function _loop() {
    var _match$, _match$2;
    var _Object$entries$_i = _Object$entries[_i],
      name = _Object$entries$_i[0],
      declaration = _Object$entries$_i[1];
    var match = cssKey.exec(name);
    if (!match) return 1; // continue
    delete rest[name];
    var side =
      (_match$ = match[1]) === null || _match$ === void 0
        ? void 0
        : _match$.toLowerCase();
    var key =
      (_match$2 = match[2]) === null || _match$2 === void 0
        ? void 0
        : _match$2.toLowerCase();
    if (!key) {
      var border = parseBorder(declaration);
      sides.forEach(function (dir, i) {
        if (!side || dir === side) edges[i] = _extends({}, border);
      });
    } else if (side) {
      var i = sides.findIndex(function (dir) {
        return dir === side;
      });
      edges[i][key] = normalize(key, declaration);
    } else {
      // borderWidth、borderStyle、borderColor 支持上右下左的一至四值写法。
      var _cssValues = cssValues(declaration),
        top = _cssValues[0],
        _cssValues$ = _cssValues[1],
        right = _cssValues$ === void 0 ? top : _cssValues$,
        _cssValues$2 = _cssValues[2],
        bottom = _cssValues$2 === void 0 ? top : _cssValues$2,
        _cssValues$3 = _cssValues[3],
        left = _cssValues$3 === void 0 ? right : _cssValues$3;
      [top, right, bottom, left].forEach(function (part, i) {
        edges[i][key] = normalize(key, part);
      });
    }
  };
  for (
    var _i = 0, _Object$entries = Object.entries(rest);
    _i < _Object$entries.length;
    _i++
  ) {
    if (_loop()) continue;
  }
  return {
    edges: edges,
    rest: rest,
  };
}
/** “全部”模式按属性回显四边的共同值。 */
function readThemeBorder(value, side) {
  var _expand = expand(value),
    edges = _expand.edges;
  if (side !== 'all') return edges[sides.indexOf(side)];
  var common = {};
  var _loop2 = function _loop2() {
    var key = _step.value;
    if (
      edges.every(function (edge) {
        return edge[key] === edges[0][key];
      })
    )
      common[key] = edges[0][key];
  };
  for (
    var _iterator = _createForOfIteratorHelperLoose$1(attributes), _step;
    !(_step = _iterator()).done;
  ) {
    _loop2();
  }
  return common;
}
/** 从最新值修改指定边。四边相同只写一个 border，清空后不保留空声明。 */
function themeBorderValue(value, edit) {
  var _expand2 = expand(value),
    edges = _expand2.edges,
    rest = _expand2.rest;
  if (edit) {
    sides.forEach(function (side, i) {
      if (edit.side === 'all' || edit.side === side)
        edges[i][edit.key] = normalize(edit.key, edit.value);
    });
  }
  /** 仅在简写可无损还原各分量时合并输出，否则按属性分别写入。 */
  function write(name, edge) {
    var shorthand = attributes
      .map(function (key) {
        return edge[key];
      })
      .filter(Boolean)
      .join(' ');
    if (!shorthand) return;
    // 只设置了 CSS 变量等无法从简写还原的值时，使用明确的属性名。
    var parsed = parseBorder(shorthand);
    if (
      attributes.every(function (key) {
        return parsed[key] === edge[key];
      })
    ) {
      rest[name] = shorthand;
    } else {
      for (
        var _iterator2 = _createForOfIteratorHelperLoose$1(attributes), _step2;
        !(_step2 = _iterator2()).done;
      ) {
        var key = _step2.value;
        if (edge[key]) rest[name + capitalize(key)] = edge[key];
      }
    }
  }
  if (
    edges.every(function (edge) {
      return attributes.every(function (key) {
        return edge[key] === edges[0][key];
      });
    })
  )
    write('border', edges[0]);
  else
    sides.forEach(function (side, i) {
      return write('border' + capitalize(side), edges[i]);
    });
  return rest;
}

/*
 * 定义报表字体样式的可选子项和默认字段清单，并判断哪些控件直接读写父对象的属性。
 */
var reportTextFields = [
  {
    key: 'fontSize',
    label: '字号',
    kind: 'length',
    placeholder: '例如 14 或 14px',
  },
  {
    key: 'fontWeight',
    label: '字重',
    kind: 'select',
    options: [
      {
        label: '常规',
        value: 'normal',
      },
      {
        label: '粗体',
        value: 'bold',
      },
    ].concat(
      [100, 200, 300, 400, 500, 600, 700, 800, 900].map(function (value) {
        return {
          label: String(value),
          value: value,
        };
      }),
    ),
  },
  {
    key: 'color',
    label: '文字颜色',
    kind: 'color',
  },
  {
    key: 'textAlign',
    label: '对齐',
    kind: 'select',
    options: [
      {
        label: '左对齐',
        value: 'left',
      },
      {
        label: '居中',
        value: 'center',
      },
      {
        label: '右对齐',
        value: 'right',
      },
      {
        label: '两端对齐',
        value: 'justify',
      },
    ],
  },
  {
    key: 'fontFamily',
    label: '字体族',
    kind: 'text',
  },
  {
    key: 'lineHeight',
    label: '行高',
    kind: 'length',
  },
  {
    key: 'fontStyle',
    label: '斜体',
    kind: 'text',
  },
  {
    key: 'textDecoration',
    label: '文字装饰',
    kind: 'text',
  },
  {
    key: 'verticalAlign',
    label: '垂直对齐',
    kind: 'text',
  },
];
/** 新建字体面板包含全部排版工具。已配置 fields 的面板继续使用自己的子项清单。 */
var defaultReportTextFields = reportTextFields.map(function (_ref) {
  var key = _ref.key;
  return key;
});
/** border-style 与已有的 border 共用同一个配置和数据协议。 */
function isBorderType(type) {
  return type === 'border' || type === 'border-style';
}
/**
 * 表单编辑和 Schema 转 JSON 共用的同层写入规则。显式开启 bindToParent 的日期范围、
 * 报表描边和图表阴影可以直接维护同层字段，转换时跳过这些面板项自身的键。
 * 主题边框、容器背景及自定义 CSS 有独立的对象结构，始终绑定自身。
 */
function editsParentStyle(schema) {
  return (
    schema.bindToParent === true &&
    (schema.type === 'date-range' ||
      (isBorderType(schema.type) && schema.borderMode !== 'theme') ||
      (schema.type === 'background-style' && schema.styleMode === 'chart'))
  );
}

function _createForOfIteratorHelperLoose(r, e) {
  var t =
    ('undefined' != typeof Symbol && r[Symbol.iterator]) || r['@@iterator'];
  if (t) return (t = t.call(r)).next.bind(t);
  if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e) {
    t && (r = t);
    var o = 0;
    return function () {
      return o >= r.length ? { done: true } : { done: false, value: r[o++] };
    };
  }
  throw new TypeError(
    'Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
  );
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ('string' == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return (
      'Object' === t && r.constructor && (t = r.constructor.name),
      'Map' === t || 'Set' === t
        ? Array.from(r)
        : 'Arguments' === t ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
          ? _arrayLikeToArray(r, a)
          : void 0
    );
  }
}
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
/** 比较两个值是否同属数组、对象或其他值，补充 typeof 对容器类型的区分。 */
function isEqualByType(value1, value2) {
  return (
    isObject(value1) + '-' + isArray(value1) ===
    isObject(value2) + '-' + isArray(value2)
  );
}
/** 优先复用类型兼容的旧值，按控件规则补充默认值，并保留自定义字段的原始数据。 */
function baseSchema2JsonData(jsonSchema, jsonData) {
  var _ref,
    _jsonSchema$default,
    _jsonSchema$propertie,
    _jsonSchema$propertie2,
    _jsonSchema$propertie3;
  if (jsonSchema.type === 'json') {
    var accepts = function accepts(value) {
      if (value === undefined || isFunction(value)) return false;
      if (jsonSchema.jsonKind === 'array') return isArray(value);
      if (jsonSchema.jsonKind === 'object') return isObject(value);
      return true;
    };
    if (accepts(jsonData)) return objClone(jsonData);
    var fallback = jsonSchema.default;
    if (typeof fallback === 'string') {
      try {
        fallback = JSON.parse(fallback);
      } catch (_unused) {
        /* 原生字符串 */
      }
    }
    return accepts(fallback)
      ? objClone(fallback)
      : jsonSchema.jsonKind === 'array'
        ? []
        : {};
  }
  if (
    jsonSchema.type === 'select' &&
    jsonSchema.withLabel &&
    jsonData !== undefined
  )
    return objClone(jsonData);
  if (jsonSchema.type === 'input-table') {
    return inputTableValue(jsonSchema, jsonData);
  }
  var curJsonData = undefined;
  var oldValue = jsonData;
  if (
    hasProperties(oldValue) &&
    hasProperties(jsonSchema.default) &&
    (typeof oldValue !== typeof jsonSchema.default ||
      !isEqualByType(oldValue, jsonSchema.default))
  ) {
    // 表示当前数据类型发生变化，则丢弃旧版数据
    oldValue = undefined;
  }
  /** 旧版原有数值优先使用，其次在使用schema中定义的默认值 */
  var curValue = hasProperties(oldValue) ? oldValue : jsonSchema.default;
  switch (jsonSchema.type) {
    case 'input-formula':
      // 公式只保存源码。显式清空的字符串也属于有效旧值，不能被默认公式覆盖。
      curJsonData =
        typeof jsonData === 'string'
          ? jsonData
          : typeof jsonSchema.default === 'string'
            ? jsonSchema.default
            : '';
      break;
    case 'select':
    case 'radio':
      curJsonData =
        curValue !== null && curValue !== void 0
          ? curValue
          : getDefaultOptionVal(jsonSchema);
      break;
    case 'checkboxes':
      curJsonData =
        curValue !== null && curValue !== void 0
          ? curValue
          : getDefaultOptionVal(jsonSchema, true);
      break;
    case 'color':
      if (curValue === '#fff' || curValue === '#FFF') {
        curValue = '#ffffff'; // 避免出现#fff类型的值，type=color不能识别
      }
      curJsonData = hasProperties(curValue) ? curValue : '#ffffff';
      break;
    case 'boolean':
      curJsonData = hasProperties(curValue) ? curValue : false;
      break;
    case 'border-radius': {
      // 统一圆角和四角对象都是合法旧值，不能因与 Schema 默认值类型不同而丢弃。
      var radius =
        jsonData !== null && jsonData !== void 0
          ? jsonData
          : jsonSchema.default;
      if (isObject(radius)) return objClone(radius);
      return typeof radius === 'string' || Number.isFinite(radius) ? radius : 0;
    }
    case 'slider':
      // 已保存的有限数值优先，包括 0。新字段依次采用默认值、下界和 0，使纯类型声明也有可用的起点。
      return typeof jsonData === 'number' && Number.isFinite(jsonData)
        ? jsonData
        : (_ref =
              (_jsonSchema$default = jsonSchema.default) !== null &&
              _jsonSchema$default !== void 0
                ? _jsonSchema$default
                : jsonSchema.minimum) !== null && _ref !== void 0
          ? _ref
          : 0;
    case 'number':
      curJsonData = hasProperties(curValue) ? curValue : undefined;
      break;
    case 'quantity':
      var defaultUnit =
        ((_jsonSchema$propertie = jsonSchema.properties) === null ||
        _jsonSchema$propertie === void 0 ||
        (_jsonSchema$propertie = _jsonSchema$propertie.quantity) === null ||
        _jsonSchema$propertie === void 0
          ? void 0
          : _jsonSchema$propertie.default) || 'px';
      // 根据 schema 的默认值生成初始字符串
      var defaultNum =
        (_jsonSchema$propertie2 =
          (_jsonSchema$propertie3 = jsonSchema.properties) === null ||
          _jsonSchema$propertie3 === void 0 ||
          (_jsonSchema$propertie3 = _jsonSchema$propertie3.unit) === null ||
          _jsonSchema$propertie3 === void 0
            ? void 0
            : _jsonSchema$propertie3.default) !== null &&
        _jsonSchema$propertie2 !== void 0
          ? _jsonSchema$propertie2
          : '';
      curJsonData = hasProperties(curValue)
        ? curValue
        : '' + defaultNum + defaultUnit;
      break;
    default:
      // 自定义字段没有内置转换规则，插件缺失时也要保留宿主传入的原值。
      // 旧 Schema 的空字符串默认值不能覆盖对象、数组或显式传入的 null。
      if (
        jsonData !== undefined &&
        (jsonSchema.typeOn || isCustomField(jsonSchema.type))
      ) {
        return objClone(jsonData);
      }
      curJsonData = hasProperties(curValue) ? curValue : undefined;
  }
  return objClone(curJsonData);
}
/** 可由插件自行决定值结构的字段。评分和按钮组没有单独的内置模板。 */
function isCustomField(type) {
  return (
    !Object.prototype.hasOwnProperty.call(TypeDataList, type) &&
    getExpectType(type) === type &&
    type !== 'input-rate' &&
    type !== 'button-group-select'
  );
}
/** 按属性顺序递归生成对象。直接绑定父对象的面板保留同层数据，跳过面板自身的键。 */
function objectSchema2JsonData(jsonSchema, jsonData) {
  jsonSchema = migrateTemplate(jsonSchema);
  var curJsonData = {};
  var curType = jsonSchema.type;
  if (isObject(jsonSchema) && getExpectType(jsonSchema.type) === 'object') {
    // 事件规则属于当前组件的数据。先于通用默认值逻辑返回，避免旧 Schema 的 default
    // 在初始化、清空或新增数组行时写入事件。深拷贝隔离宿主数据和各行的动作参数。
    if (curType === 'event-action') {
      return isObject(jsonData) ? objClone(jsonData) : {};
    }
    var jsonItem = jsonSchema;
    var oldValue = jsonData;
    if (
      hasProperties(oldValue) &&
      ((hasProperties(jsonItem.default) &&
        typeof oldValue !== typeof jsonSchema.default) ||
        !isObject(oldValue))
    ) {
      // 表示当前数据类型发生变化，则丢弃旧版数据
      oldValue = undefined;
    }
    /** 旧版原有数值优先使用，其次在使用schema中定义的默认值 */
    var curValue = hasProperties(oldValue) ? oldValue : jsonItem.default;
    if (curType === 'flex-style') {
      // 三个轴属性可分别声明默认值。原有样式可能还包含 gap 等字段，随对象一并保留。
      return _extends(
        {},
        initFlexStyleData.default,
        isObject(jsonItem.default) ? objClone(jsonItem.default) : {},
        isObject(oldValue) ? objClone(oldValue) : {},
      );
    }
    // 日期范围和样式面板只编辑对象的一部分，保留未开放的属性和嵌套对象。
    if (
      curType === 'date-range' ||
      curType === 'text-style' ||
      isBorderType(curType) ||
      curType === 'background-style'
    ) {
      var value = isObject(curValue) ? objClone(curValue) : {};
      return isBorderType(curType) && jsonSchema.borderMode === 'theme'
        ? themeBorderValue(value)
        : value;
    }
    if (
      jsonSchema.isContainer === false &&
      curValue &&
      isObject(curValue) &&
      JSON.stringify(curValue) !== '{}'
    ) {
      curJsonData = objClone(curValue);
    } else if (
      oldValue === undefined &&
      jsonItem.default &&
      isObject(jsonItem.default)
    ) {
      curJsonData = objClone(jsonItem.default);
    } else if (jsonSchema.properties) {
      var curPropertyOrder = [];
      if (jsonSchema.propertyOrder) {
        curPropertyOrder = jsonSchema.propertyOrder;
        for (
          var _iterator = _createForOfIteratorHelperLoose(curPropertyOrder),
            _step;
          !(_step = _iterator()).done;
        ) {
          var key = _step.value;
          if (!Object.prototype.hasOwnProperty.call(jsonSchema.properties, key))
            throw new Error('propertyOrder 未找到字段 ' + key);
        }
      } else {
        curPropertyOrder = Object.keys(jsonSchema.properties);
      }
      // 报表配置组直接修改父对象，面板只声明部分属性时也要保留宿主原有数据。
      if (
        isObject(curValue) &&
        curPropertyOrder.some(function (key) {
          return editsParentStyle(jsonSchema.properties[key]);
        })
      ) {
        curJsonData = objClone(curValue);
      }
      // 其他非固定格式的Object类型
      curPropertyOrder.map(function (jsonKey) {
        var curJsonItem = jsonSchema.properties[jsonKey];
        // 虚拟配置组直接编辑刚复制的父对象。跳过面板自身的键，避免序列化出额外的嵌套层级。
        if (editsParentStyle(curJsonItem)) return;
        var curOldValue = jsonData && jsonData[jsonKey];
        switch (getExpectType(curJsonItem.type)) {
          case 'array':
            curJsonData[jsonKey] = arraySchema2JsonData(
              curJsonItem,
              curOldValue,
            );
            break;
          case 'object':
            // 普通对象类型
            curJsonData[jsonKey] = objectSchema2JsonData(
              curJsonItem,
              curOldValue,
            );
            break;
          default:
            // 其他基础类型
            curJsonData[jsonKey] = baseSchema2JsonData(
              curJsonItem,
              curOldValue,
            );
        }
      });
    }
  }
  return curJsonData;
}
/** 按 items 逐行合并已有数据或默认数组，保留显式空数组，未提供值时创建一个初始项。 */
function arraySchema2JsonData(jsonSchema, jsonData) {
  var curJsonData = [];
  // 判断是否是数组类型
  if (jsonSchema && getExpectType(jsonSchema.type) === 'array') {
    // Array数据对象类型
    var oldValue = jsonData;
    if (
      hasProperties(oldValue) &&
      ((hasProperties(jsonSchema.default) &&
        typeof oldValue !== typeof jsonSchema.default) ||
        !isArray(oldValue))
    ) {
      // 表示当前数据类型发生变化，则丢弃旧版数据
      oldValue = undefined;
    }
    /** 旧版原有数值优先使用，其次在使用schema中定义的默认值 */
    var curValue = hasProperties(oldValue) ? oldValue : jsonSchema.default;
    if (getExpectType(jsonSchema.type) === 'array') {
      if (isArray(curValue)) {
        curValue.map(function (arrItem) {
          curJsonData.push(
            schema2json(
              jsonSchema.items || {
                type: 'object',
              },
              arrItem,
            ),
          );
        });
      } else if (curValue) {
        curJsonData = objClone(curValue);
      } else {
        var childItems = schema2json(
          jsonSchema.items || {
            type: 'object',
          },
          curValue,
        );
        // 没有可用的默认项时保持空数组，避免保存嵌套列表时把 undefined 序列化成 null。
        if (childItems !== undefined) curJsonData.push(childItems);
      }
    } else {
      // 考虑select类型（多选的数值也是以array对象记录）
      curJsonData = hasProperties(curValue) ? curValue : [];
    }
  }
  return curJsonData;
}
function schema2json(jsonSchema, jsonData) {
  var curJsonData = {};
  if (getExpectType(jsonSchema.type) === 'object') {
    curJsonData = objectSchema2JsonData(jsonSchema, jsonData);
  } else if (getExpectType(jsonSchema.type) === 'array') {
    curJsonData = arraySchema2JsonData(jsonSchema, jsonData);
  } else {
    curJsonData = baseSchema2JsonData(jsonSchema, jsonData);
  }
  return curJsonData;
}

/*
 * 将嵌套 JSON 转为 TreeSelect 节点，并将节点的连字符路径还原为属性和数组下标表达式。
 */
/**
 * 以指定根路径或 data 为起点，数字段转为数组下标，其余段转为点号属性。
 * */
function dataRoute2dataPath(dataRoute, baseDataPath) {
  var dataPath = baseDataPath || 'data'; // 默认数据根路径值为data
  var dataRouteArr = dataRoute.split('-');
  dataRouteArr.map(function (path) {
    if (/^\d+$/.test(path)) {
      dataPath = dataPath + '[' + path + ']';
    } else {
      dataPath = dataPath + '.' + path;
    }
  });
  return dataPath;
}
/**
 * 递归遍历对象属性和数组下标，以完整路径作为 TreeSelect 节点的 key 和 value。
 * 例如 users 数组首项的 name 属性生成 { title: 'name', key: 'users-0-name', value: 'users-0-name' }。
 * */
function json2treeData(mockData, parentDataRoute) {
  var treeData = [];
  if (isObject(mockData)) {
    var mockDataProps = Object.keys(mockData);
    mockDataProps.map(function (propKey) {
      var mockDataItem = mockData[propKey];
      var curDataRoute = parentDataRoute
        ? parentDataRoute + '-' + propKey
        : propKey;
      if (isObject(mockDataItem) || isArray(mockDataItem)) {
        treeData.push({
          title: propKey,
          value: curDataRoute,
          key: curDataRoute,
          children: json2treeData(mockDataItem, curDataRoute),
        });
      } else {
        treeData.push({
          title: propKey,
          value: curDataRoute,
          key: curDataRoute,
        });
      }
    });
  } else if (isArray(mockData)) {
    mockData.map(function (mockDataItem, index) {
      var indexStr = index.toString();
      var curDataRoute = parentDataRoute
        ? parentDataRoute + '-' + index
        : indexStr;
      if (isObject(mockDataItem) || isArray(mockDataItem)) {
        treeData.push({
          title: indexStr,
          value: curDataRoute,
          key: curDataRoute,
          children: json2treeData(mockDataItem, curDataRoute),
        });
      } else {
        treeData.push({
          title: indexStr,
          value: curDataRoute,
          key: curDataRoute,
        });
      }
    });
  }
  return treeData;
}

/*
 * 列出 Schema 的保留键和内置类型名，供设计器在编辑字段名或选项标签时提示命名冲突。
 */
var KeyWordList = [
  'key',
  'enum',
  'enumextra',
  'items',
  'input',
  'boolean',
  'number',
  'color',
  'url',
  'textarea',
  'text-editor',
  'radio',
  'select',
  'checkboxes',
  'date',
  'date-time',
  'time',
  'json',
  'codearea',
  'htmlarea',
  'quantity',
  'array',
  'object',
];

export {
  KeyWordList,
  TypeDataList,
  dataRoute2dataPath,
  defaultReportTextFields,
  editsParentStyle,
  fieldPath,
  fieldSegment,
  getCurPosition,
  getDefaultOptionVal,
  getExpectType,
  getInputTableKey,
  getJsonDataByKeyRoute,
  getNextIndexRoute,
  getParentIndexRoute,
  getParentIndexRoute_CurIndex,
  getParentKeyRoute,
  getParentKeyRoute_CurKey,
  getSchemaByIndexRoute,
  getSchemaByKeyRoute,
  getSchemaVariables,
  hasProperties,
  hexToRgb,
  indexRoute2keyRoute,
  inputTableValue,
  isArray,
  isBoolean,
  isBorderType,
  isColor,
  isContainerSchema,
  isDateStr,
  isDateTimeStr,
  isEmptySchema,
  isEqual,
  isEqualByIdT,
  isFunction,
  isNumber,
  isObject,
  isQuantity,
  isSameParent,
  isSelect,
  isString,
  isStructuredSchema,
  isTimeStr,
  isURL,
  json2schema,
  json2treeData,
  keyRoute2indexRoute,
  migrateTemplate,
  moveBackward,
  moveForward,
  normalizeSchema,
  objClone,
  oldSchemaToNewSchema,
  oldSchemaToNewSchemaV1,
  parseColor,
  readThemeBorder,
  registerExpectType,
  reportTextFields,
  schema2json,
  schemaError,
  themeBorderValue,
  truncate,
  urlParse,
  urlStringify,
};
