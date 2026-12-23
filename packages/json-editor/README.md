# JSONEditor功能组件

### React 宿主依赖

当前分支构建的编辑器使用宿主的 React 和 ReactDOM，两者需保持同一版本。支持 `^16.9.0 || ^17.0.0 || ^18.0.0`。已有兼容版本的应用可直接保留。Ant Design 的间接依赖 `rc-dropdown@4.2.1` 要求 React 16.11 及以上，16.9 和 16.10 可能产生 peer 警告，严格安装时请使用 16.11 及以上版本。

使用 `element` 指定外部容器时，编辑器通过 Portal 随宿主组件卸载。移除容器前先卸载组件，无需再单独调用 `unmountComponentAtNode`。

新项目可以使用 React 18。以下接入方式适用于包含本次变更的版本，npm 7.0.5 仍使用旧依赖。

```sh
npm install react@18 react-dom@18 @wibetter/json-editor
```

> JSON数据可视化/JSONEditor，可视化界面编辑json数据

### 使用场景
以表单的形式编辑 json 数据，可用于支持组件或页面可视化配置。

### 技术栈
React/Mobx/Ant Design

### 特点
1. 弹性布局，提供大屏和小屏两种展示模式
2. 提供 [35 种内置配置类型](https://json-editor-docs.netlify.app/types/)，涵盖文本、数值、选择、日期、对象、数组和样式等。
3. 支持 API 接口配置（`api`）、图片上传（`input-image`）、公式编辑（`input-formula`）和富文本编辑（`text-editor`）。[富文本使用说明](docs/TextEditor.md)
4. 支持json转schema能力，当schemaData为空而jsonData不为空时，自动通过json转换一个对应的schemaData
5. 支持通过表达式设置数据联动（支持两种数据域：全局数据域、当前局部数据域）
6. 支持源码模式切换（开启源码模式后可以开启编辑模式）
7. 支持添加自定义类型组件

### 35 种配置类型的功能覆盖范围

| 功能分类 | 支持能力 |
| --- | --- |
| 基础输入 | 单行文本、多行文本、链接、数字、布尔值 |
| 数值配置 | 滑块、评分、单位数值 |
| 枚举选择 | 单选、多选、下拉、级联、按钮组、表格选择 |
| 日期时间 | 日期、时间、日期时间、时间范围 |
| 结构化数据 | Object、Array、JSON |
| 内容编辑 | 富文本、HTML、JavaScript |
| 样式编辑 | 颜色、边距、对齐、字体、边框、圆角、背景 |
| 数据来源 | API 请求配置 |
| 高级交互 | 公式、事件动作、字段联动 |
| 文件处理 | 图片上传 |

***

## 安装

```bash
npm install --save @wibetter/json-editor
```


## 使用示例

```js
import * as React from 'react';
import JSONEditor from '@wibetter/json-editor';
import '@wibetter/json-editor/lib/index.css';

class IndexDemo extends React.PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      jsonSchema: {},
      jsonData: {},
      options: {
        wideScreen: false,   // 宽屏/小屏模式
        viewStyle: 'fold',   // 展示风格：fold | tabs
        jsonView: false,     // 是否开启源码模式
        jsonViewReadOnly: true, // 源码模式是否只读
      },
    };
  }

  render() {
    const { jsonSchema, jsonData, options } = this.state;
    return (
      <>
        <div className="json-action-container">
          <div className="json-editor-box">
            <JSONEditor
              schemaData={jsonSchema}
              jsonData={jsonData}
              options={options}
              onChange={(newJsonData) => {
                this.setState({
                  jsonData: newJsonData
                });
              }}
            />
          </div>
        </div>
      </>
    );
  }
}
```

## JSONEditor 可配置参数

| name         | type     | default | desc                            |
| ------------ | -------- | ------- | ------------------------------- |
| `schemaData` | object   | {}      | 非必填，json的结构数据，备注：schemaData为空而jsonData不为空时，会自动通过jsonData生产一份对应的schemaData |
| `jsonData`   | object   | {}      | 必填项，json的内容数据                    |
| `options`    | object   | {}      | 非必填，配置项对象，详见下方 options 说明       |
| `onChange`   | function | () => {}    | jsonData内容变动时会触发onChange   |

## 字段公式

### 公式编辑器字段

在 JSONSchemaEditor 中选择「公式编辑器」，通过「高级设置 → 默认公式」配置初始表达式。JSONEditor 会自动列出同一对象中的其他字段。下面的「总价」可以引用「单价」和「数量」。

```json
{
  "type": "object",
  "properties": {
    "price": { "type": "number", "title": "单价", "default": 7 },
    "count": { "type": "number", "title": "数量", "default": 3 },
    "total": { "type": "input-formula", "title": "总价", "default": "price * count" }
  },
  "propertyOrder": ["price", "count", "total"]
}
```

点击字段中的 ƒ 按钮，左侧可搜索函数，右侧可按字段标题、key 或类型搜索变量。变量按父对象的 `propertyOrder` 排列，未设标题时显示 key。点击变量插入实际 key。数组内的公式直接引用当前行的其他字段。

「展开试算」会读取当前根数据和父级数据，同名变量以父级为准。上例的试算结果是 `21`，确认后字段保存 `price * count`。可以临时修改试算用的 JSON，取消会丢弃草稿。

宿主可通过字段的非空 `variables` 数组或实例的 `options.formulaVariables` 提供自定义目录，字段配置优先。目录项可用 `children` 分组，`value` 填写可插入的完整路径，例如 `user.id`。未指定目录时自动提取兄弟字段。

### 显隐与类型联动

`onShow` 根据公式结果控制字段显隐，`typeOn` 根据返回的字符串选择渲染器。两者都可读取根数据和当前字段的父级数据，同名字段以父级为准。也可以从 `@wibetter/json-editor` 导入 `evalExpression`，传入公式和本次计算的数据。

| 用法 | 公式示例 |
| --- | --- |
| 读取字段、对象属性与数组元素 | `items[index].price * quantity` |
| 数学运算与内置函数 | `roundTo(max(price * quantity - discount, 0), 2)` |
| 比较与逻辑判断 | `enabled and not archived and score >= 60` |
| 条件选择 | `compact ? 'input' : 'textarea'` |

公式由 `@arcanag/safe-expr` 解析。`^` 表示乘方，优先级高于负号，例如 `-2^2` 为 `-4`，`(-2)^2` 为 `4`。函数使用括号调用，如 `abs(x)`、`sqrt(x)`、`min(a, b)`。保留旧 Schema 的 `===`、`!==`、`!`、`&&`、`||` 和 `??` 写法，其中 `&&`、`||` 返回选中的操作数，`and`、`or` 返回布尔值。相等比较与大小比较处于同一级，混用时请显式加括号，例如 `enabled === (score > 0)`。

公式只读，可调用内置公式函数。单条公式最长 4096 个字符，嵌套深度上限为 64。空公式返回 `false`，语法错误、字段缺失或不支持的函数调用返回空字符串。

## options 配置项说明

> 所有展示控制、行为配置均通过 `options` 统一传入。

| options 字段      | type    | default | desc                            |
| ----------------- | ------- | ------- | ------------------------------- |
| `theme`           | string / EditorTheme | 全局主题 | 本实例的品牌色和可选的主按钮色 |
| `viewStyle`       | string  | 'fold'  | 展示风格，`fold`：可折叠面板，`tabs`：选项卡切换面板 |
| `tabPosition`     | string  | 'center'| 标签栏位置，`viewStyle` 为 `tabs` 时有效，可选：`top`、`bottom`、`left`、`right`、`center` |
| `tabType`         | string  | 'line'  | 标签样式，`viewStyle` 为 `tabs` 时有效，可选：`line`、`card`、`editable-card` |
| `jsonView`        | boolean | false   | 是否开启全局源码模式，开启后展示 JSON 源码视图 |
| `jsonViewReadOnly`| boolean | true    | 源码模式下是否只读，`jsonView` 为 `true` 时有效 |
| `wideScreen`      | boolean | false   | 宽屏模式/小屏模式，默认是小屏模式 |
| `GlobalOptions`   | array   | []      | 全局默认选项，用于 select/radio/checkbox 等字段的默认备选项，格式：`[{ label?: string, value: string }]` |

## 主题色

默认品牌色为 `#1890ff`。通过 `options.theme` 传入颜色字符串或配置对象，更新属性即可切换当前编辑器及其弹层的颜色。指定品牌色后，该实例的主按钮默认跟随它。

```tsx
import JSONEditor, { setBrandColor, setPrimaryButtonColor } from '@wibetter/json-editor';
import '@wibetter/json-editor/lib/index.css';

// 全局设置影响未指定实例主题的编辑器和页面上的主题变量。
setBrandColor('#08754a');
setPrimaryButtonColor('#663399');
setPrimaryButtonColor(null); // 恢复跟随

const theme = { brandColor: '#663399', primaryButtonColor: '#08754a' };
const editor = <JSONEditor options={{ theme }} jsonData={{ name: '示例' }} />;
```

颜色支持 `#RGB`、`#RRGGBB`、`rgb()` 和 `rgba()`。生成十级色板时使用不透明 RGB，非法输入不会覆盖已有的全局设置。独立设置的按钮色会保留到调用 `setPrimaryButtonColor(null)`。只设置实例的 `primaryButtonColor` 时，其品牌色仍跟随全局。

样式可以直接使用 `var(--brand-color)`、`var(--color-text-brand-link)` 或 `rgba(var(--color-border-brand-rgb), 0.12)`。局部主题的变量定义在对应的 `.json-editor-container` 及其弹层内，外部预览区默认使用页面的全局变量。

## button-group-select 类型说明

`button-group-select` 是内置的按钮组单选类型，在表单中以按钮切换形式进行单击选中，交互体验类似 [amis button-group-select](https://aisuda.bce.baidu.com/amis/zh-CN/components/form/button-group-select)。

### schema 结构

schema 结构与 `radio`（单选）类型完全一致：

```json
{
  "type": "button-group-select",
  "title": "布局方向",
  "options": [
    { "label": "水平", "value": "horizontal" },
    { "label": "垂直", "value": "vertical" },
    { "label": "自适应", "value": "auto" }
  ],
  "default": "horizontal",
  "description": "请选择布局方向"
}
```

### 配置项

| 字段        | 类型    | 默认值 | 说明                                      |
| ----------- | ------- | ------ | ----------------------------------------- |
| `options`   | array   | []     | 选项列表，格式：`[{ label, value }]`       |
| `default`   | string  | ''     | 默认选中项的 value 值                      |
| `vertical`  | boolean | false  | 垂直模式，开启后按钮组以垂直方向排列        |
| `readOnly`  | boolean | false  | 只读模式，禁止用户切换                     |

### 使用示例

**平铺模式（默认）：**

```json
{
  "type": "object",
  "properties": {
    "direction": {
      "type": "button-group-select",
      "title": "排列方向",
      "options": [
        { "label": "水平", "value": "horizontal" },
        { "label": "垂直", "value": "vertical" }
      ],
      "default": "horizontal"
    }
  },
  "propertyOrder": ["direction"]
}
```

**垂直模式：**

```json
{
  "type": "object",
  "properties": {
    "align": {
      "type": "button-group-select",
      "title": "对齐方式",
      "options": [
        { "label": "左对齐", "value": "left" },
        { "label": "居中对齐", "value": "center" },
        { "label": "右对齐", "value": "right" }
      ],
      "default": "left",
      "vertical": true
    }
  },
  "propertyOrder": ["align"]
}
```

***

## input-rate 类型说明

`input-rate` 是内置的评分类型，在表单中以星星评分形式进行交互，底层使用 [Ant Design Rate](https://ant.design/components/rate-cn) 组件。

### schema 结构

```json
{
  "type": "input-rate",
  "title": "评分",
  "default": 3,
  "description": "请对该内容进行评分",
  "count": 5,
  "allowHalf": false,
  "allowClear": true,
  "size": "default",
  "tooltips": "差,较差,一般,良好,优秀"
}
```

### 配置项

| 字段          | 类型    | 默认值      | 说明                                                           |
| ----------- | ------- | ----------- | -------------------------------------------------------------- |
| `default`   | number  | 0           | 默认评分值                                                     |
| `count`     | number  | 5           | star 总数                                                      |
| `allowHalf` | boolean | false       | 是否允许选择半星                                               |
| `allowClear`| boolean | true        | 是否允许再次点击后清除评分                                     |
| `size`      | string  | `'default'` | 评分组件尺寸，可选：`'small'`、`'default'`、`'large'`         |
| `tooltips`  | string  | -           | 自定义每项的提示信息，多个值用英文逗号分隔，如：`差,较差,一般,良好,优秀` |
| `readOnly`  | boolean | false       | 只读模式，禁止用户交互                                         |

### 使用示例

**基础用法：**

```json
{
  "type": "object",
  "properties": {
    "score": {
      "type": "input-rate",
      "title": "满意度评分",
      "default": 3,
      "description": "请对本次服务进行评分"
    }
  },
  "propertyOrder": ["score"]
}
```

**半星 + 提示文案：**

```json
{
  "type": "object",
  "properties": {
    "rating": {
      "type": "input-rate",
      "title": "内容质量",
      "default": 2.5,
      "count": 5,
      "allowHalf": true,
      "allowClear": true,
      "size": "large",
      "tooltips": "差,较差,一般,良好,优秀"
    }
  },
  "propertyOrder": ["rating"]
}
```

## event-action 事件配置

在 Schema 中声明 `{ "type": "event-action", "title": "事件配置" }`。通过 JSONEditor 的 `options` 提供可选事件（`events`）、上下文变量（`variables`）、目标组件（`components`）和组件特性动作（`cmpActions`）。通过 `jsonData` 传入事件规则，省略时从空面板开始。

下例中，`options.components[0].actions` 声明图表支持高亮，`jsonData.click.actions` 指定点击时要执行的动作及目标组件。

```jsx
import JSONEditor, { registerEventAction } from '@wibetter/json-editor';

const dispose = registerEventAction({ type: 'log', label: '记录日志', params: true });
const options = {
  events: [{ eventName: 'click', eventLabel: '点击' }],
  variables: [{ label: '用户', value: 'context.user' }],
  components: [{ id: 'chart', label: '图表', actions: ['highlight'] }],
  cmpActions: [{ type: 'highlight', label: '高亮', target: true }],
};
// 根字段直接接收事件表。使用 Demo 的「事件」分组时，将这张表放在 jsonData.cmpEvent.onEvent。
const jsonData = { click: { actions: [{ actionType: 'highlight', componentId: 'chart' }] } };
const editor = <JSONEditor schemaData={{ type: 'event-action' }} options={options} jsonData={jsonData} />;
```

通用动作在同一入口的所有实例中生效，卸载扩展时调用 `dispose()`。组件特性动作只在当前实例生效。[事件配置使用说明](../../docs/types/events.md)

## 日期和时间

日期选择器和公式使用 Day.js。单值 `date` 保存 `YYYY-MM-DD`，`date-time` 保存 `YYYY-MM-DD HH:mm`，`time` 保存 `HH:mm:ss`。日期时间与时刻都可以回显带秒或不带秒的旧数据。更新 `jsonData` 后控件同步回显，清空单值返回空字符串。公式 YEAR、MONTH 和 DAY 读取 ISO 日期文本，带时区偏移量的输入按宿主本地时区取值。

## date-range 日期范围

将 `calendar` 的 Schema 设为 `{ "type": "date-range" }`，一次选择或清空会同时更新该对象的 `rangeStart` 和 `rangeEnd`，并保留其余日历属性。可以通过 `startKey` 和 `endKey` 指定另外两个不同的字段名。

| timeType | 保存格式 |
| --- | --- |
| date（默认） | YYYY-MM-DD |
| date-time | YYYY-MM-DD HH:mm |
| time | HH:mm |

## slider 数值滑块

透明度可以配置为 `{ "type": "slider", "minimum": 0, "maximum": 1, "step": 0.1, "default": 0.5 }`。保存值为 JSON 数字。普通 `number` 输入框的键盘和加减按钮也支持 `step`，可用 `precision` 指定小数位数。

### 按需加载入口

完整入口保留同步注册。富文本模块及其样式随包提供，无需另装 Braft。基础表单可从 `@wibetter/json-editor/esm/basic.mjs` 导入 JSONEditor，由支持动态 `import()` 和 CSS 的打包器加载源码视图及重控件。入口引入组件样式，自定义注册方法与编辑器应从同一入口导入。

***

## 自定义类型组件

JSONEditor 支持通过注册自定义渲染器来扩展字段类型，可以针对特定的 `type` 值渲染自定义类型组件。

### 注册方式

```js
import { registerRenderer } from '@wibetter/json-editor';

class MyCustomRenderer extends React.Component {
  render() {
    const { targetJsonSchema, jsonStore, keyRoute } = this.props;
    const currentValue = jsonStore.getJSONDataByKeyRoute(keyRoute);

    return (
      <div className="custom-field">
        <label>{targetJsonSchema.title}</label>
        <input
          value={currentValue ?? ''}
          onChange={(e) => {
            jsonStore.updateFormValueData(keyRoute, e.target.value);
          }}
        />
      </div>
    );
  }
}

// 注册json-editor自定义渲染器
registerRenderer({
  type: 'custom-config',
  component: MyCustomRenderer,
});
```

### 渲染器 Props 说明

自定义渲染器组件会接收以下 props：

| prop              | type   | desc                                      |
| ----------------- | ------ | ----------------------------------------- |
| `keyRoute`        | string | 当前字段在 JSON 数据中的路径，如 `style-color`   |
| `jsonKey`         | string | 当前字段的 key 值                           |
| `targetJsonSchema`| object | 当前字段的 schema 配置对象                  |
| `jsonStore`       | object | JSON 数据 store，提供数据读写方法             |
| `schemaStore`     | object | Schema 数据 store                          |
| `renderChild`     | func   | 渲染子字段的方法，用于嵌套结构场景            |
| `parentType`      | string | 父级字段的 type 值                          |

### 完整自定义类型组件示例

```js
import * as React from 'react';
import JSONEditor, { registerRenderer } from '@wibetter/json-editor';
import '@wibetter/json-editor/lib/index.css';

class ColorPickerRenderer extends React.Component {
  render() {
    const { targetJsonSchema, jsonStore, keyRoute } = this.props;
    const { title, description } = targetJsonSchema;
    const currentValue = jsonStore.getJSONDataByKeyRoute(keyRoute) ?? '#ffffff';

    return (
      <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
        <span style={{ marginRight: 8 }}>{title}</span>
        <input
          type="color"
          value={currentValue}
          title={description}
          onChange={(e) => {
            jsonStore.updateFormValueData(keyRoute, e.target.value);
          }}
        />
        <span style={{ marginLeft: 8 }}>{currentValue}</span>
      </div>
    );
  }
}

// 注册成json-editor配置项
registerRenderer({
  type: 'color-picker',
  component: ColorPickerRenderer
});


// 使用示例
class Demo extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      jsonSchema: {
        type: 'object',
        properties: {
          style: {
            type: 'object',
            title: '外观设置',
            properties: {
              bgColor: {
                type: 'color-picker',  // 对应自定义渲染器的 type
                title: '背景颜色',
                default: '#ffffff',
              },
            },
            propertyOrder: ['bgColor'],
          },
        },
        propertyOrder: ['style'],
      },
      jsonData: {},
      options: {
        viewStyle: 'fold',
        wideScreen: true,
      },
    };
  }

  render() {
    const { jsonSchema, jsonData, options } = this.state;
    return (
      <JSONEditor
        schemaData={jsonSchema}
        jsonData={jsonData}
        options={options}
        onChange={(newJsonData) => {
          this.setState({ jsonData: newJsonData });
        }}
      />
    );
  }
}
```

受控更新使用不可变值协议。修改数据或 Schema 后传入新对象；同一 id 或时间戳下的内容更新也会生效。替换或移除 onChange 后，后续操作使用最新回调。

### 会话缓存

缓存默认开启，设置 `options.cache = false` 可关闭。每个实例直接使用 `editorKey` 作为 `sessionStorage` 的键，请确保该键与宿主的其他数据不重名。未指定键时，编辑器生成临时键并在卸载时清理。指定稳定的键可以在同一会话中恢复草稿。

编辑时先更新内存，每 150 毫秒合并写入。页面离开或具名实例卸载时会立即同步待写入的缓存。每个键下的折叠状态和表单字段草稿各限 500 条，超过时删除对应类别中最早写入的 200 条。浏览器配额不足时，本批修改的类别各清理最多 200 条后重试一次。

宿主保存成功后，可调用 `clearEditorCache(editorKey)` 清除该键下所有版本的草稿、折叠状态和常用颜色，并取消尚未写入的缓存。
