# json-schema-editor

### React 宿主依赖

当前分支构建的编辑器使用宿主的 React 和 ReactDOM，两者需保持同一版本。支持 `^16.9.0 || ^17.0.0 || ^18.0.0`。已有兼容版本的应用可直接保留。Ant Design 的间接依赖 `rc-dropdown@4.2.1` 要求 React 16.11 及以上，16.9 和 16.10 可能产生 peer 警告，严格安装时请使用 16.11 及以上版本。

使用 `element` 指定外部容器时，编辑器通过 Portal 随宿主组件卸载。移除容器前先卸载组件，无需再单独调用 `unmountComponentAtNode`。

新项目可以使用 React 18。以下接入方式适用于包含本次变更的版本，npm 7.0.5 仍使用旧依赖。

```sh
npm install react@18 react-dom@18 @wibetter/json-schema-editor
```

> JSON数据可视化/SchemaEditor，以表单的形式编辑 schema 数据，可用于在线设计页面/组件的配置面板。

### 类型注册迁移

已移除 `typeList` 属性以及 Store 的 `SchemaTypeList` 和 `initSchemaTypeList`。使用包导出的 `registerSchema(descriptor)` 注册类型，通过 `schemaRegistry.get(type)` 查询描述。

### 技术栈
React/Mobx/Ant Design

### 特点
1. 提供 [35 种内置配置类型](https://json-editor-docs.netlify.app/types/)，涵盖文本、数值、选择、日期、对象、数组和样式等。
2. 支持 API 接口配置（`api`）、图片上传（`input-image`）、公式编辑（`input-formula`）和富文本编辑（`text-editor`）。[富文本使用说明](../json-editor/docs/TextEditor.md)
3. 支持拖拽排序、删除、复制、高级配置等功能
4. 支持无限嵌套
5. 支持通过表达式进行配置联动
6. 支持源码模式切换，结构锁定时源码仅供查看
7. 支持添加自定义类型
8. 支持通过 `lockStatus` 锁定已发布组件的字段结构，保留已有节点的属性编辑

### 特别说明
SchemaEditor仅用于生成结构化的json数据，还需要配合JSONEditor（[git地址](https://github.com/wibetter/json-editor)）渲染其内容。


### 按需加载入口

完整入口保留同步注册。基础表单可从 `@wibetter/json-schema-editor/esm/basic.mjs` 导入 JSONSchemaEditor，由支持动态 `import()` 和 CSS 的打包器加载源码视图及重控件。入口引入组件样式，自定义注册方法与编辑器应从同一入口导入。

## 安装

```bash
npm install --save @wibetter/json-schema-editor
```

## 使用示例

```js
import * as React from 'react';
import JSONSchemaEditor from '@wibetter/json-schema-editor';
import '@wibetter/json-schema-editor/lib/index.css';

class IndexDemo extends React.PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      jsonSchema: {},
    };
  }

  render() {
    const { jsonSchema } = this.state;
    return (
      <>
        <div className="json-action-container">
          <div className="json-schema-box">
             <JSONSchemaEditor
                data={jsonSchema}
                onChange={(newJsonSchema) => {
                  this.setState({
                    jsonSchema: newJsonSchema,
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

## JSONSchema 可配置参数说明

| name         | type     | default | desc                            |
| ------------ | -------- | ------- | ------------------------------- |
| `data`       | object   | {}      | 必填项，json schema（带结构的json数据）    |
| `onChange`   | function | () => {}  | schemaData内容变动时会触发onChange |
| `lockStatus` | boolean  | `false` | 固定当前实例的节点结构，保留属性编辑 |
| `jsonView` | boolean | `false` | 展示整份 Schema 源码 |
| `jsonViewReadOnly` | boolean | `true` | 控制源码只读状态，结构锁定时始终只读 |

## 结构锁定模式

开发阶段可省略 `lockStatus`，按需增删字段。组件发布后，在在线配置页将 `lockStatus` 设为 `true`。例如，运营人员可以把「商品名称」改为「商品标题」并调整默认值，组件仍通过原来的 `name` 字段读取数据。

```jsx
import * as React from 'react';
import JSONSchemaEditor from '@wibetter/json-schema-editor';
import '@wibetter/json-schema-editor/lib/index.css';

export default function PublishedSettings() {
  const [schemaData, setSchemaData] = React.useState({
    type: 'object',
    propertyOrder: ['name'],
    properties: {
      name: { type: 'input', title: '商品名称', default: '新品' },
    },
  });

  return (
    <JSONSchemaEditor
      data={schemaData}
      lockStatus={true}
      onChange={setSchemaData}
    />
  );
}
```

| 操作 | 锁定后的行为 |
| --- | --- |
| 编辑标题，打开齿轮调整默认值、描述、必填或显隐表达式 | 保留该类型原本允许编辑的属性 |
| 修改字段名、切换类型 | 禁用，包含嵌套对象和数组的 `items` |
| 新增、复制、删除、拖拽字段或自动排序 | 隐藏相关入口，固定字段层级与顺序 |
| 维护选择字段的选项 | 可新增、删除选项，修改值和显示文本。锁定时隐藏复制选项按钮 |
| 切换至源码视图 | 即使传入 `jsonViewReadOnly={false}`，整份 Schema 仍为只读 |

展开下拉选择（`select`）、单选（`radio`）、多选框（`checkboxes`）或按钮组单选（`button-group-select`），点击选项行的「＋」在该行后添加选项，点击「×」删除当前选项。列表为空时，点击「新增可选项」即可添加第一项。删除选项后，原有默认值保持不变，如有需要可在高级设置中调整。

将 `lockStatus` 传给编辑器组件即可，无需写入 `schemaData`。切换锁定状态不会触发 `onChange`，修改属性后仍会返回完整 Schema。同页多个编辑器可以分别设置。设为 `false` 或移除该参数后，恢复类型原有的编辑规则。

需要增删已发布组件的字段时，由开发者修改组件和 Schema 并重新发布。宿主可以通过 `data` 加载新版本。结构锁只约束设计器内的操作，保存接口可按已发布版本校验字段结构。

## 如何添加自定义类型？

从 v7.0.0 起，支持通过 `SchemaDescriptor` 描述文件注册自定义 Schema 类型。注册后，自定义类型会出现在类型选择下拉列表中，并在编辑区以自定义渲染器或通用渲染器呈现。

### SchemaDescriptor 字段说明

| 字段              | 类型                          | 必填 | 说明                                                 |
| ----------------- | ----------------------------- | ---- | ---------------------------------------------------- |
| `type`            | string                        | ✅   | 类型唯一标识，与 JSONSchema 中的 `type` 字段对应      |
| `label`           | string                        | ✅   | 在类型选择下拉中展示的名称                            |
| `isContainer`     | boolean                       | ✅   | 是否为容器类型（支持添加子元素）                      |
| `defaultSchema`   | object                        | ✅   | 新建该类型时的初始 schema 数据                        |
| `propsSchema`     | PropsSchema                   | ✅   | 高级配置面板的 schema，由 `buildPropsSchema` 构建     |
| `renderer`        | (props: any) => ReactNode     | ❌   | 自定义渲染函数，不提供则降级使用通用渲染器             |
| `isFixed`         | boolean                       | ❌   | 元素是否固定（不可复制/拖拽/删除）                    |
| `keyIsFixed`      | boolean                       | ❌   | key 字段是否不可编辑                                  |
| `typeIsFixed`     | boolean                       | ❌   | type 字段是否不可编辑                                 |
| `readOnly`        | boolean                       | ❌   | 是否只读（不可编辑）                                  |
| `hideOperaBtn`    | boolean                       | ❌   | 是否隐藏操作按钮（增删复制拖拽）                      |

### 注册自定义类型 示例

以下示例展示如何注册一个 `color-picker`（颜色选择器）类型的自定义类型：

**第一步：创建描述文件 `colorPickerPlugin.ts`**

```ts
import JSONSchemaEditor, { registerSchema, buildPropsSchema } from '@wibetter/json-schema-editor';

// 定义 ColorPicker 类型描述文件
const colorPickerDescriptor = {
  type: 'color-picker',
  label: '颜色选择器',
  isContainer: false,

  // 新建该类型时的初始 schema
  defaultSchema: {
    type: 'color-picker',
    title: '颜色选择器'
  },

  // 高级配置面板的 schema（由 buildPropsSchema 构建，会自动合并通用配置项）
  propsSchema: buildPropsSchema(),
};

// 注册成 json-schema-editor 可用配置项
registerSchema(colorPickerDescriptor);
```

**第二步：在入口文件中引入插件（确保注册在 `JSONSchemaEditor` 渲染前执行）**

```js
import './colorPickerPlugin'; // 引入即触发注册
import JSONSchemaEditor from '@wibetter/json-schema-editor';
```

## input-formula 公式编辑器

在字段类型下拉框中选择「公式编辑器」，打开「高级设置 → 默认公式」选择函数和变量。变量列表自动列出同一个对象中的其他字段，点击标题即可插入字段 key。保存后，`default` 包含公式字符串，自动生成的变量列表不会写入 Schema。[JSONEditor 公式编辑器示例](../json-editor/README.md#公式编辑器字段)

### 显隐表达式

所有数据类型的「高级设置 → 显隐表达式」统一使用公式编辑器，可选择常见函数及当前节点同层的全部字段。变量按照父节点的 `propertyOrder` 排列，显示字段标题（没有标题时显示 key），当前字段带有 `self` 标签。`self` 仅作身份标记，点击后插入的仍是字段实际 key；变量目录自动生成，仅用于编辑面板，保存时只更新 `onShow` 表达式。

例如对象中包含 `enabled`、`price`、`total` 三个字段，编辑 `total` 的显隐表达式时，三者均出现在变量列表，`total` 标记为 `self`，可以配置 `enabled && price > 0`。嵌套对象或数组行内的字段使用其直接父节点下的字段，不会混入其他层级的同名节点。独立根节点和数组 `items` 模板本身没有固定的同层字段 key，变量列表为空，仍可手动编辑公式。

显隐表达式留空表示始终显示，`false` 表示始终隐藏。使用「试算」时，可在上下文 JSON 中填写同层字段的测试值，例如 `{"enabled": true, "price": 10, "total": 20}`。

## button-group-select 类型说明

`button-group-select` 是按钮组单选类型，在 JSONEditor 中以按钮切换形式进行单击选中，交互体验类似 [amis button-group-select](https://aisuda.bce.baidu.com/amis/zh-CN/components/form/button-group-select)。

### schema 结构

`button-group-select` 的 schema 结构与 `radio`（单选）类型完全一致，支持 `options` 选项列表：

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

### 高级配置项

| 配置项                    | 类型      | 默认值  | 说明                                   |
| ------------------------- | --------- | ------- | -------------------------------------- |
| `vertical`                | boolean   | false   | 垂直模式，开启后按钮组垂直方向排列      |
| `readOnly`                | boolean   | false   | 只读模式                               |
| `isRequired`              | boolean   | false   | 是否必填                               |
| `defaultActiveFirstOption`| boolean   | false   | 是否默认高亮第一个选项                  |
| `default`                 | string    | ''      | 默认选中项的 value 值                  |

### 使用示例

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
      "default": "horizontal",
      "vertical": false
    },
    "align": {
      "type": "button-group-select",
      "title": "对齐方式（垂直）",
      "options": [
        { "label": "左对齐", "value": "left" },
        { "label": "居中", "value": "center" },
        { "label": "右对齐", "value": "right" }
      ],
      "default": "left",
      "vertical": true
    }
  },
  "propertyOrder": ["direction", "align"]
}
```

***

### 访问 schemaRegistry

可通过 `schemaRegistry` 查询已注册的所有 Schema 类型：

```ts
import JSONSchemaEditor, { schemaRegistry } from '@wibetter/json-schema-editor';

// 获取某个类型的描述文件
const colorPickerDescriptor = schemaRegistry.get('color-picker');

// 获取所有已注册类型
const allTypes = Array.from(schemaRegistry.keys());
```


受控更新使用不可变值协议。修改数据或 Schema 后传入新对象；同一 id 或时间戳下的内容更新也会生效。替换或移除 onChange 后，后续操作使用最新回调。
