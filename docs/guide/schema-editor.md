# SchemaEditor · 设计组件模型 {#schemaeditor-开发者指南}

当多个组件要复用一套配置面板，或产品人员需要自己调整字段时，用 **SchemaEditor** 维护组件模型。设计树里每一行对应一个字段。可以调整控件类型、文案、顺序和嵌套关系，在高级设置中配置默认值、候选项和显隐规则。

如果通常只编辑设计树，偶尔才查看源码，可以使用 [JSONSchemaEditor 轻量版](#使用轻量入口)。

## 接入设计器

<ManualDemo name="Designer" title="SchemaEditor 的设计树与源码切换按钮" height="545">

![SchemaEditor 的设计树与源码切换按钮](/images/quick-start/schema-designer.png)

</ManualDemo>

1. 找到 `title` 行。保留左侧的字段名，把右侧标题从「指标标题」改为「卡片标题」，移开焦点。
2. 展开「查看当前 Schema」。检查 `properties.title.title` 的文案已变化，`properties.title.default` 仍为「本月成交额」。
3. 在 `amount` 行点齿轮，调整数字范围，保存并关闭。把这份模型作为 [JSONEditor](./json-editor.md) 的 `schemaData`，新的实例会按更新后的规则显示。

## 完整示例

在[下载的示例工程](/play/examples.zip)中把 `main.jsx` 替换为以下入口，按[安装说明](./quick-start.md#安装)启动。手动创建项目时，将本页的三个文件放在同一目录，确保页面含有 `<div id="root"></div>`。

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import Designer from './Designer.jsx'

// 将示例组件挂载到页面准备好的容器中。
createRoot(document.getElementById('root')).render(<Designer />)
```

### metric.json

<<< ../examples/metric.json

### Designer.jsx

<<< ../examples/Designer.jsx

应用只需要保存 `onChange` 返回的模型。示例的三个按钮由应用提供，通过切换 `jsonView` 和 `jsonViewReadOnly` 控制视图。要同时展示实例和业务预览，见[快速开始](./quick-start.md)。

## 轻量版用法与示例 {#使用轻量入口}

把上面 `Designer.jsx` 中的设计器导入换成下面这一行，并移除两个编辑器的 `lib/index.css` 导入。轻量版会引入所需的基础样式，内部的高级设置面板也会使用 [JSONEditor 轻量版](./json-editor.md#使用轻量入口)。`data`、`onChange` 和视图切换参数与常规入口相同。

```js
import SchemaEditor from '@wibetter/json-schema-editor/esm/basic.mjs'
```

### 首次查看源码时加载编辑器

<ManualDemo basic name="BasicDesigner" title="JSONSchemaEditor 轻量版切换设计树与只读源码" height="590">

![轻量版设计树上方提供查看 Schema 源码按钮](/images/quick-start/basic-designer.png)

</ManualDemo>

1. 点「运行示例」，在 `title` 行把右侧的「指标标题」改为「卡片标题」，移开焦点。此时只使用设计树。
2. 点「查看 Schema 源码」。`jsonView` 变为 `true`，首次加载源码视图和 Ace。网络较慢时会短暂显示骨架屏，加载失败时该位置会提示刷新重试。
3. 在只读源码中找到 `properties.title.title`，确认它是「卡片标题」。点「返回设计树」，刚才修改的文案仍然保留。

在[下载的示例工程](/play/examples.zip)中，将 `main.jsx` 里的 `'./Workbench.jsx'` 换成 `'./BasicDesigner.jsx'`，保留默认导入名，按[安装说明](./quick-start.md#安装)启动。示例复用上面的 `metric.json`，这里把默认导出命名为 `JSONSchemaEditor`。

<<< ../examples/BasicDesigner.jsx

如果需要查询或注册配置类型，把下文示例中的 `schemaRegistry`、`registerSchema`、`buildPropsSchema` 和设计器从同一入口导入，让设计树能找到新注册的类型。

```js
import JSONSchemaEditor, {
  buildPropsSchema,
  registerSchema,
  schemaRegistry,
} from '@wibetter/json-schema-editor/esm/basic.mjs'
```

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

**已有数据时先检查路径。** 把 `content.title` 移到 `header.title` 后，应用也要把已有标题写到新位置，并相应调整读取代码。只改标题或同层顺序时可以继续用原路径。参见[新增指标说明](./schema.md)和[按钮组单选](../types/button-group-select.md)。

## 配置表格选择

目标是让用户在两列中选一个指标，同时把未展示的单位交给业务组件。

1. 新增 `metric` 字段，选择「表格选择」`input-table`，点击齿轮。
2. 在「展示列」填 `[{"name":"key","label":"字段名"},{"name":"label","label":"指标"}]`。
3. 在「候选行」填 `[{"key":"orders","label":"订单量","unit":"单"},{"key":"sales","label":"销售额","unit":"元"}]`。若提示标识重复，检查每行的 `key`。
4. 在「默认选项」点击「订单量」。按需设置「允许搜索」「允许清空」和只读，点「保存并关闭」。
5. 用新 Schema 初始化属性面板，检查 `metric.unit` 是否为 `"单"`。表格只展示前两列，默认保存整行。

开启「允许多选」会把已选对象转成数组，切回单选只保留第一项。若组件只需要标识，单选时读取 `metric.key`，多选时用 `metric.map(row => row.key)`。参见[表格选择的写入格式](../types/input-table.md)。

## 高级设置与表达式

点击字段旁的齿轮。数字字段可设上下界，按钮组可设排列方式，具体选项来自该类型的描述对象。每次表单控件提交修改，设计器都会调用 `onChange`。「保存并关闭」会关闭弹窗，写入数据库或本地存储的时机由应用决定。

「显隐表达式」保存为 `onShow`。编辑器按父节点的 `propertyOrder` 列出同层字段，显示字段标题或 key。当前字段的 `self` 是列表标记，点击插入的是实际 key。以「单位」为例，点击「显示单位」插入 `showUnit`，试算输入 `{"showUnit":false}` 可检查关闭时的结果。

选择「公式编辑器」（`input-formula`）后，「默认公式」会列出同层的其他字段。若该字段在 Schema 中已有非空的 [`variables` 目录](./linkage.md#自定义公式变量目录)，「默认公式」优先使用它，「显隐表达式」仍使用含 `self` 的同层目录。两者分别把公式原文保存到 `default` 和 `onShow`，自动生成的变量目录不会写入 Schema。需要根据数据切换控件时，可在 Schema 源码中为字段设置 [`typeOn`](./linkage.md#用-typeon-切换控件)。

## 组件参数与变更回调

| 参数 | 用法 |
| --- | --- |
| `data` | 传入要编辑的 Schema 对象。传 `{}` 可加载包内的起始模板。业务接入时可像上例一样给出明确的根对象和字段顺序。 |
| `onChange(nextSchema)` | 收到修改后的完整 Schema 快照，包含更新后的根级 `lastUpdateTime`。在宿主保存这份快照，或把它传回 `data` 做受控回显。 |
| `theme` | 设置设计器和高级设置的品牌色，例如 `'#722ed1'` 或 `{ brandColor: '#722ed1', primaryButtonColor: '#08754a' }`。也可传 `options.theme`，顶层属性优先。见[主题品牌色](./theme.md)。 |
| `darkMode` | 默认关闭。设为 `true` 后，设计树、源码和高级设置切换为暗色。也可传 `options.darkMode`，顶层属性优先。见[切换暗黑模式](./theme.md#切换暗黑模式)。 |
| `lockStatus` | 默认关闭。开启后锁定字段名、类型、层级和顺序，源码强制只读。仍可修改标题与高级属性，适合维护既有组件模型。 |
| `options` | 传入 `theme` 和 `darkMode`，与 JSONEditor 共用一份外观设置。 |
| `jsonView` | 默认关闭，显示可视化设计树。设为 `true` 后显示源码视图。 |
| `jsonViewReadOnly` | 在源码视图中默认只读。设为 `false` 可编辑 JSON。 |
| `element` | 可指定外部 DOM 容器。组件内嵌场景可直接用 JSX。外部容器通过 Portal 共享宿主 React 根。先卸载设计器组件，再移除容器，无需单独卸载容器。 |

宿主替换 Schema 时，请传入新的对象引用。同一 `id` 或同一 `lastUpdateTime` 下的实际内容变更也能同步。外部传入的 Schema 用于回显，设计器内的编辑通过 `onChange` 通知宿主。宿主更新或移除回调后，后续编辑会使用当前回调。

## 查看与编辑源码

1. 切换到「查看源码」，找到 `properties.title.default`，确认原值为 `"本月成交额"`。
2. 切换到「编辑源码」，把它改成 `"上月成交额"`。移开焦点，在下方「查看当前 Schema」中核对新值。
3. 切回「设计」，打开标题字段的齿轮，检查默认值。

**源码改了却没生效？** 停止输入约 250 毫秒或移开焦点后才会尝试提交。先检查 JSON 语法，再确认根值是对象且 `type` 是字符串。出错时编辑区保留草稿并显示提示。导入外部 Schema 时，还要核对各层的字段类型是否已注册，以及 `propertyOrder` 中的 key 是否与 `properties` 一一对应。

## 查询与扩展配置类型

使用公开的 `schemaRegistry` 查询本次应用实际注册的配置类型。设计器的选择器从这里取列表，内置配置类型及其写入格式见[配置类型参考](../types/index.md)。

```ts
import { schemaRegistry } from '@wibetter/json-schema-editor'

// 读取已注册类型、按钮组描述及新字段的默认结构。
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
