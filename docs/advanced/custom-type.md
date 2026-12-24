# 添加自定义配置类型

<script setup>
import GradientPreview from './gradient/Preview.vue'
</script>

运营人员要在几组品牌渐变中挑选卡片背景，并微调渐变方向。我们用 `gradient-picker` 演示整个接入过程。JSONEditor 负责选取当前卡片的颜色，SchemaEditor 负责让设计者设置新卡片的默认值。

<ManualDemo name="Custom" title="在设计树和配置面板中使用渐变配色器" height="660">

![渐变配色器在两种编辑器中的位置及卡片效果](/images/configuration-types/gradient-picker.png)

</ManualDemo>

<span id="_1-定义配色和渐变方向"></span>

## 第一步，确定保存格式

选「落日」，将角度拖到 45°。下面的卡片即时预览效果。切换配色时角度保持不变，调整角度时保留配色标识。

<GradientPreview />

使用 `{"preset":"sunset","angle":45}` 保存这两个值。`preset` 指向稳定的配色标识，`angle` 是以度为单位的数字。以后调整色表，只需要改一次定义。若业务要求每张卡片固定使用创建时的颜色，可以把色值也保存进数据。

### gradient.js

<<< ../examples/gradient.js

### gradient.css

<<< ../examples/gradient.css

<span id="_2-在-jsoneditor-中注册控件"></span><span id="_3-在-schemaeditor-中复用配色器"></span>

## 第二步，接入两个编辑器

在[示例工程](/play/examples.zip)的 `main.jsx` 中将导入路径改为 `./Custom.jsx`。自行接入时，确保 `Custom.jsx`、`gradient.js` 和 `gradient.css` 位于同一目录。

| 要接入的地方 | 如何配置 |
| --- | --- |
| JSONEditor 表单 | `registerRenderer({ type, component })` 注册 React 组件。通过 `jsonStore.readField(keyRoute)` 读取当前实例值 |
| 写回数据 | `jsonStore.updateFormValueData(keyRoute, next)` 提交完整字段值。合并未改动的属性，并遵守 `readOnly` |
| SchemaEditor 类型菜单 | `registerSchema` 声明相同的 `type`、中文标签和 `defaultSchema`。普通字段设 `isContainer: false` |
| 高级设置 | `buildPropsSchema` 描述可配置的选项。本例让 `default` 再用一次配色器，另设只读开关 |

<span id="_4-连接设计器、属性面板和指标卡"></span>

### Custom.jsx

<<< ../examples/Custom.jsx

<span id="试试两种不同的修改"></span>

## 第三步，检查默认值和实例值

1. 运行页首示例，在配置面板选「落日」并设为 45°。当前卡片立即换色。
2. 点设计树中「卡片渐变」旁的齿轮，将默认渐变设为「深海」和 90°，保存并关闭。改变的是 `model.properties.gradient.default`，当前卡片仍用「落日」。
3. 点「新建卡片」。应用从最新模型重新生成数据，新卡片应显示「深海」和 90°。

## 管理插件注册

表单和设计器查找类型时会去掉首尾空格并转为小写。`MyPicker` 和 `mypicker` 指向同一类型，Schema 中的原始拼写会保留。`registerRenderer` 和 `registerSchema` 默认保留先注册的同名插件。卸载时分别调用 `unRegisterRenderer('MyPicker')` 和 `schemaRegistry.unregister('MyPicker')`，之后可以重新注册。

### 通过浏览器全局目录加载插件

导入编辑器前，可以在 `window.JSONEditorCustomRenderers` 中按类型名存放 React 组件或 `{ component: MyPicker }`。页面已挂载编辑器时，先调用 `AddJSONCustomRenderer` 登记组件，再发送只包含类型名的通知。

```js
import { AddJSONCustomRenderer } from '@wibetter/json-editor'

// MyPicker 为已经导入的 React 组件。仅发送注册名称，组件留在本页面。
AddJSONCustomRenderer('MyPicker', { component: MyPicker })
window.postMessage({
  type: 'json-editor-renderer-register-event',
  jsonRenderer: { type: 'mypicker' },
}, window.location.origin)
```

同一入口的编辑器共用一个消息监听器，最后一个实例卸载时会移除监听器。`unRegisterRenderer` 会同时清除该类型的全局目录条目。插件缺失时，字段显示路径和类型名，原值保留在 `jsonData` 中。插件注册成功后，已打开的表单会自动显示对应控件。

## 新配置类型没有出现时

| 现象 | 检查方法 |
| --- | --- |
| 设计器里找不到类型 | 在挂载前注册，检查 `schemaRegistry.has('gradient-picker')`。使用轻量入口时，注册方法与组件从同一个入口导入 |
| 表单提示缺少渲染器 | 检查 `type` 或 `typeOn` 的结果是否与 `registerRenderer` 注册的类型一致 |
| 色块改变，卡片没有变化 | 核对渲染时的路径。移入 `style` 分组后要改为读取 `data.style.gradient` |
| 刷新后恢复旧值 | 检查 `keyRoute`，保存 `onChange` 返回的完整数据并在加载时传回 `jsonData` |
