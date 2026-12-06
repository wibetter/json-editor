# 添加自定义配置类型

指标卡的 `content.title` 已经是字符串。如果设计规范要求标题限制字数并显示计数，可以用 `short-title` 替换原有的 `input`。组件仍从原路径读取字符串，长度限制和输入反馈由属性面板负责。

## 1. 在数据编辑器中注册 React 控件

新建 `short-title.jsx`，写入下面的代码。渲染时按 `keyRoute` 读取值，用户输入时通过同一路径写回 Store，编辑器就会向宿主触发 `onChange`。使用框架给出的路径后，控件放进对象或数组行也能找到自己的值。

```jsx
import React from 'react'
import { registerRenderer } from '@wibetter/json-editor'

function ShortTitle({ targetJsonSchema, jsonStore, keyRoute }) {
  const { title, default: initial = '', maxLength = 12, readOnly } = targetJsonSchema
  const value = jsonStore.readField(keyRoute) ?? initial

  return (
    <label>
      {title}
      <input
        type="text"
        value={value}
        maxLength={maxLength}
        readOnly={readOnly}
        onChange={event => jsonStore.updateFormValueData(keyRoute, event.target.value)}
      />
      <span>{value.length} / {maxLength}</span>
    </label>
  )
}

registerRenderer({ type: 'short-title', component: ShortTitle })
```

如果由开发者手写 Schema，这一步就可以使用新控件了。控件读取 `targetJsonSchema` 定义的标题、默认值、长度和只读状态；写入数据的只有输入的文字。

## 2. 在 Schema 设计器中登记同一个配置类型

新建 `short-title-schema.js`。用 `registerSchema` 登记设计器配置类型，用 `buildPropsSchema` 定义用户点齿轮后可以调整的属性。

```js
import { buildPropsSchema, registerSchema } from '@wibetter/json-schema-editor'

registerSchema({
  type: 'short-title',
  label: '短标题（带字数提示）',
  isContainer: false,
  defaultSchema: {
    type: 'short-title', title: '短标题', default: '', maxLength: 12,
  },
  propsSchema: buildPropsSchema({
    maxLength: { type: 'number', title: '字数上限', minimum: 1, maximum: 80, precision: 0 },
    default: { type: 'input', title: '默认文字' },
    readOnly: { type: 'boolean', title: '只读' },
  }),
})
```

`label` 是配置类型下拉框中的名称，`defaultSchema.title` 是新建字段的标题。`isContainer: false` 表示该配置类型为叶子字段。`propsSchema` 中的 key 与控件读取的属性名对应。调用 `buildPropsSchema` 会自动加入描述、显隐表达式等通用设置。此例可直接使用设计器的通用字段行；需要改变字段在设计树中的编辑方式时，可在描述对象中提供 `renderer(props)`。

## 3. 加载注册文件并试用

在渲染两个编辑器之前，在应用入口引入这两个模块一次。使用轻量入口时，两个注册模块分别从对应包的 `esm/basic.mjs` 导入方法，与应用实际导入的编辑器保持一致。

```js
import './short-title.jsx'
import './short-title-schema.js'
```

在[指标卡示例](../guide/quick-start.md)的组件设计器里选中「内容 → 指标标题」，保留 key `title`，将配置类型换成「短标题（带字数提示）」。在高级设置中把字数上限设为 8。注册后可用下面的完整 Schema 独立试用。集成到指标卡时，把其中的 `title` 字段合并进现有的「内容」分组。

```json
{
  "type": "object",
  "properties": {
    "content": {
      "type": "object",
      "title": "内容",
      "properties": {
        "title": {"type": "short-title", "title": "指标标题", "maxLength": 8, "default": "本月成交额"}
      },
      "propertyOrder": ["title"]
    }
  },
  "propertyOrder": ["content"]
}
```

**示例效果图**

![自定义短标题的渲染效果](/images/configuration-types/short-title.png)

在属性面板输入「本周订单量」，应看到 `5 / 8`。编辑器将字符串写入 `node.props.content.title`，画布继续使用 `MetricCard` 的标题渲染逻辑。设计器调整 `maxLength` 更新的是组件 Schema。

## 新配置类型没有出现时

| 现象 | 从哪里检查 |
| --- | --- |
| 设计器的下拉框里找不到配置类型 | 确认注册模块已在首次渲染前执行。从设计器的同一入口导入 `schemaRegistry`，用 `schemaRegistry.has('short-title')` 或 `getAllTypes()` 检查。 |
| 设计器可以选，但表单只显示普通输入框 | 对照字段 `type` 和 `registerRenderer` 的名称。使用唯一的小写配置类型标识；未知渲染器会回退到普通输入框，重复注册会提示重名。 |
| 控件显示了，但下一次打开没有输入的文字 | 确认通过 `updateFormValueData(keyRoute, value)` 写回，并在宿主保存 `onChange` 返回的 JSON。 |
