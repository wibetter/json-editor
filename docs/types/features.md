# 功能配置

根据业务组件需要的输入，选择图片上传或公式编辑器。

| 我想做什么 | 需要准备 | 组件读取什么 |
| --- | --- | --- |
| [上传卡片封面](#图片上传-input-image) | 能接收文件并返回图片地址的上传接口 | `cover` 中的图片地址 |
| [编辑汇总公式](#公式-input-formula) | 同组的数值字段，或应用提供的变量 | `totalFormula` 中的表达式，展示时再计算 |

可以用[最小示例](./index.md)先试公式。上传图片时会向配置的地址发送文件，记得把示例地址换成自己的上传接口。

## 图片上传 `input-image`

<!--@include: ./index.md#input-image-->

## 公式 `input-formula`

<!--@include: ./index.md#input-formula-->

<!-- 保留旧版手册的事件配置锚点。 -->
<span id="事件配置-event-action"></span>要配置组件之间的联动，请查看[事件](./events.md#事件配置-event-action)中的示例。
