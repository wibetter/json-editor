# SchemaEditor 开发者指南

用 `@wibetter/json-schema-editor` 的 `JSONSchemaEditor` 搭一个可以编辑字段、切换源码视图的设计器。完成下面的例子后，修改「指标标题」的默认值，就能在页面上看到更新后的 Schema。

| 你要做什么 | 用哪个组件 | 从 `onChange` 取得什么 |
| --- | --- | --- |
| 给指标卡增加字段、设置默认值和联动 | `<JSONSchemaEditor data={schema} />` | 整份 Schema，供同类卡片复用 |
| 给某一张卡填写标题和金额 | `<JSONEditor schemaData={schema} jsonData={props} />` | 当前卡片的属性值 |

只想给业务组件接入现成表单时，可以从[指标卡接入示例](./quick-start.md)开始。

## 接入设计器

在已有 React 项目中安装设计器和高级设置面板依赖的 JSONEditor。两个编辑器与应用共享 React 和 ReactDOM。当前分支支持 React 16.9 起的 16.x、17.x 和 18.x，版本选择与严格安装要求见[快速开始](./quick-start.md#安装)。旧项目请移除 `typeList` 属性，使用包导出的 `registerSchema` 注册类型。

```bash
npm install react@18 react-dom@18 @wibetter/json-schema-editor @wibetter/json-editor
```

**第一步，准备起始字段。** 新建 `metric-card.schema.json`，粘贴下面的内容。「内容」分组里有三个字段。`properties` 定义各字段，`propertyOrder` 决定显示顺序。`unit` 上的 `onShow` 引用同组开关 `showUnit`。

```json
{
  "type": "object",
  "properties": {
    "content": {
      "type": "object",
      "title": "内容",
      "properties": {
        "title": {"type": "input", "title": "指标标题", "default": "本月成交额"},
        "showUnit": {"type": "boolean", "title": "显示单位", "default": true},
        "unit": {"type": "input", "title": "单位文本", "default": "元", "onShow": "showUnit"}
      },
      "propertyOrder": ["title", "showUnit", "unit"]
    }
  },
  "propertyOrder": ["content"]
}
```

**第二步，挂载设计器。** 在相同目录创建 `SchemaWorkbench.jsx`，在应用中渲染 `<SchemaWorkbench />`。「可视化设计」「查看源码」「编辑源码」共用一个 `schema` 状态。展开底部的「查看当前 Schema」就能核对回调结果。

```jsx
import React, { useState } from 'react'
import JSONSchemaEditor from '@wibetter/json-schema-editor'
import '@wibetter/json-schema-editor/lib/index.css'
import '@wibetter/json-editor/lib/index.css'
import initialSchema from './metric-card.schema.json'

export default function SchemaWorkbench() {
  const [schema, setSchema] = useState(initialSchema)
  const [view, setView] = useState('tree')

  return (
    <>
      <label>
        编辑方式
        <select value={view} onChange={event => setView(event.target.value)}>
          <option value="tree">可视化设计</option>
          <option value="inspect">查看源码</option>
          <option value="edit">编辑源码</option>
        </select>
      </label>
      <JSONSchemaEditor
        data={schema}
        onChange={setSchema}
        jsonView={view !== 'tree'}
        jsonViewReadOnly={view !== 'edit'}
      />
      <details>
        <summary>查看当前 Schema</summary>
        <pre>{JSON.stringify(schema, null, 2)}</pre>
      </details>
    </>
  )
}
```

**第三步，验证修改。** 展开「内容」，把「指标标题」改为「卡片标题」后移开焦点。展开「查看当前 Schema」，检查 `properties.content.properties.title.title` 是否更新。字段 key 仍为 `title`，所以组件继续从 `content.title` 读取文字。

下图是完整指标卡的设计树，比上面的最小示例多了金额和外观等字段。每行从左到右依次是字段 key、配置类型、标题和操作按钮。

![指标卡的组件 Schema 设计树](/images/quick-start/schema-designer.png)

示例只把最新 Schema 放在 React 状态里。要在刷新后继续编辑，参照[指标卡完整接入示例](./quick-start.md)保存 Schema 和各个实例的 props。

## 编辑字段与分组

| 想做的事 | 在设计树中操作 | 检查结果 |
| --- | --- | --- |
| 改面板上的名称 | 改标题后移开焦点 | 只更新标题。要改数据路径才修改左侧 key，同层 key 必须唯一 |
| 增加字段 | 点对象行的加号新增子字段，点普通字段行的加号新增同级字段 | 新 key 同时出现在 `properties` 和 `propertyOrder` |
| 复制或删除 | 使用当前行的复制或删除按钮 | 副本有新的同级 key。删除会同步移除字段定义和排序项 |
| 更换控件 | 打开类型列表，选择新类型 | 保留 key、标题、描述、是否展示 key、源码按钮和显隐设置。按新类型重新检查默认值、选项和子字段 |
| 调整顺序或分组 | 拖到目标行前后，或使用容器行的「数据项排序」按类型归组 | 同层移动更新 `propertyOrder`。跨组移动还会更新两组的 `properties`，目标组有同名字段时无法移入 |
| 定义列表里的每一项 | 展开数组，编辑 `items`。需要多个字段时将 `items` 设为对象，再在该行点加号 | 全部数组项共用这份模板 |
| 设置候选项 | 展开单选框、按钮组或下拉选择行，填写 `options` | `label` 是显示文字，默认值填选项的 `value`。按钮组还可在齿轮中开启 `vertical` |

**已有数据时先检查路径。** 把 `content.title` 移到 `header.title` 后，应用也要把已有标题写到新位置，并相应调整读取代码。只改标题或同层顺序时可以继续用原路径。参见[新增指标说明](./schema.md)和[按钮组单选](../types/selection.md#按钮组单选-button-group-select)。

## 配置表格选择

目标是让用户在两列中选一个指标，同时把未展示的单位交给业务组件。

1. 新增 `metric` 字段，选择「表格选择」`input-table`，点击齿轮。
2. 在「展示列」填 `[{"name":"key","label":"字段名"},{"name":"label","label":"指标"}]`。
3. 在「候选行」填 `[{"key":"orders","label":"订单量","unit":"单"},{"key":"sales","label":"销售额","unit":"元"}]`。若提示标识重复，检查每行的 `key`。
4. 在「默认选项」点击「订单量」。按需设置「允许搜索」「允许清空」和只读，点「保存并关闭」。
5. 用新 Schema 初始化属性面板，检查 `metric.unit` 是否为 `"单"`。表格只展示前两列，默认保存整行。

开启「允许多选」会把已选对象转成数组，切回单选只保留第一项。若组件只需要标识，单选时读取 `metric.key`，多选时用 `metric.map(row => row.key)`。参见[表格选择的写入格式](../types/selection.md#表格选择-input-table)。

## 高级设置与表达式

点击字段旁的齿轮。数字字段可设上下界，按钮组可设排列方式，具体选项来自该类型的描述对象。每次表单控件提交修改，设计器都会调用 `onChange`。「保存并关闭」会关闭弹窗，写入数据库或本地存储的时机由应用决定。

「显隐表达式」保存为 `onShow`。编辑器按父节点的 `propertyOrder` 列出同层字段，显示字段标题或 key。当前字段的 `self` 是列表标记，点击插入的是实际 key。以「单位文本」为例，点击「显示单位」插入 `showUnit`，试算输入 `{"showUnit":false}` 可检查关闭时的结果。

选择「公式编辑器」（`input-formula`）后，「默认公式」会列出同层的其他字段。若该字段在 Schema 中已有非空的 [`variables` 目录](./linkage.md#自定义公式变量目录)，「默认公式」优先使用它，「显隐表达式」仍使用含 `self` 的同层目录。两者分别把公式原文保存到 `default` 和 `onShow`，自动生成的变量目录不会写入 Schema。需要根据数据切换控件时，可在 Schema 源码中为字段设置 [`typeOn`](./linkage.md#用-typeon-切换控件)。

## 组件参数与变更回调

| 参数 | 用法 |
| --- | --- |
| `data` | 传入要编辑的 Schema 对象。传 `{}` 可加载包内的起始模板。业务接入时可像上例一样给出明确的根对象和字段顺序。 |
| `onChange(nextSchema)` | 收到修改后的完整 Schema 快照，包含更新后的根级 `lastUpdateTime`。在宿主保存这份快照，或把它传回 `data` 做受控回显。 |
| `theme` | 设置设计器和高级设置的品牌色，例如 `'#722ed1'` 或 `{ brandColor: '#722ed1', primaryButtonColor: '#08754a' }`。也可传 `options.theme`，顶层属性优先。见[主题品牌色](./theme.md)。 |
| `darkMode` | 默认关闭。设为 `true` 后，设计树、源码和高级设置切换为暗色。也可传 `options.darkMode`，顶层属性优先。见[切换暗黑模式](./theme.md#切换暗黑模式)。 |
| `jsonView` | 默认关闭，显示可视化设计树。设为 `true` 后显示源码视图。 |
| `jsonViewReadOnly` | 在源码视图中默认只读。设为 `false` 可编辑 JSON。 |
| `element` | 可指定外部 DOM 容器。组件内嵌场景可直接用 JSX。外部容器通过 Portal 共享宿主 React 根。先卸载设计器组件，再移除容器，无需单独卸载容器。 |

宿主替换 Schema 时，请传入新的对象引用。同一 `id` 或同一 `lastUpdateTime` 下的实际内容变更也能同步。外部传入的 Schema 用于回显，设计器内的编辑通过 `onChange` 通知宿主。宿主更新或移除回调后，后续编辑会使用当前回调。

## 查看与编辑源码

1. 切换到「查看源码」，找到 `properties.content.properties.title.default`，确认原值为 `"本月成交额"`。
2. 切换到「编辑源码」，把它改成 `"上月成交额"`。移开焦点，在下方「查看当前 Schema」中核对新值。
3. 切回「可视化设计」，打开标题字段的齿轮，检查默认值。

**源码改了却没生效？** 停止输入约 250 毫秒或移开焦点后才会尝试提交。先检查 JSON 语法，再确认根值是对象且 `type` 是字符串。出错时编辑区保留草稿并显示提示。导入外部 Schema 时，还要核对各层的字段类型是否已注册，以及 `propertyOrder` 中的 key 是否与 `properties` 一一对应。

## 查询与扩展配置类型

使用公开的 `schemaRegistry` 查询本次应用实际注册的配置类型。设计器的选择器从这里取列表，内置配置类型及其写入格式见[配置类型参考](../types/index.md)。

```ts
import { schemaRegistry } from '@wibetter/json-schema-editor'

const availableTypes = schemaRegistry.getAllTypes()
const direction = schemaRegistry.get('button-group-select')
const directionDefaults = schemaRegistry.getDefaultSchema('button-group-select')
```

`getAllTypes()` 用来列出类型名，`getAll()` 可查看全部描述，`has(type)` 能确认某个类型是否注册。要基于默认定义改写字段，先复制一份再编辑。

在首次渲染前调用 `registerSchema(descriptor)`，下拉列表就能找到新类型。只有明确要覆盖同名描述时才传第二个参数 `true`。下面这些属性决定新类型出现在设计器里的样子。

| 描述属性 | 作用 |
| --- | --- |
| `type`、`label` | 分别指定 Schema 保存的配置类型标识和设计器下拉菜单中的名称。 |
| `defaultSchema`、`isContainer` | 指定切换到该配置类型时的起始定义，以及加号是否新增子字段。使用容器能力时，起始定义需包含 `properties` 与 `propertyOrder`。 |
| `propsSchema` | 定义齿轮弹窗里可编辑的属性。每个 key 对应当前字段 Schema 的一个属性。可用 `buildPropsSchema` 合并描述、展示 key、显隐表达式和标题样式。 |
| `renderer` | 可选的设计树渲染函数。普通配置项可使用通用行。 |
| `keyIsFixed`、`typeIsFixed`、`titleIsFixed` | 锁定对应的设计树输入项。 |
| `isFixed`、`hideOperaBtn`、`showAdvanceBtn` | 控制固定配置项的操作、行操作按钮和高级设置入口。 |

再用 JSONEditor 的 `registerRenderer({ type, component })` 注册实际表单控件。两处的 `type` 要完全相同。[渐变配色器示例](../advanced/custom-type.md)演示了怎样让默认值和每张卡片的配色复用同一个控件。

## 使用轻量入口

希望首屏先加载设计树，打开源码或复杂控件时再加载相应代码，可以用下面的导入替换常规入口。打包器需要支持动态 `import()` 和 CSS 导入。

```js
import JSONSchemaEditor, {
  buildPropsSchema,
  registerSchema,
  schemaRegistry,
} from '@wibetter/json-schema-editor/esm/basic.mjs'
```

轻量入口会导入设计器样式。设计器和它的注册方法应从同一个入口导入，使插件与实际挂载的编辑器共享注册表。

JSONEditor 和 SchemaEditor 首次加载源码视图或按需控件时，会在对应位置显示带动画的骨架屏。加载完成后，控件会自动替换骨架屏。加载失败时，该位置会提示刷新重试，其他控件仍可使用。
