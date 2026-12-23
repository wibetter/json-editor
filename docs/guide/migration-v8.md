# 从 7.x 升级到 8.0.0

一起升级 `@wibetter/json-editor`、`@wibetter/json-schema-editor` 和 `@wibetter/json-utils`。下面的变化会影响已有调用，尤其是没有类型检查的 JavaScript 项目。

## 破坏性改动

| 旧调用或行为 | 8.0.0 的迁移方式 |
| --- | --- |
| `options.eventComponents` | 改传 `options.components` |
| `options.eventActions` 或目录层的 `options.actions` | 改传 `options.cmpActions` |
| 设计器 `typeList` | 用 `registerSchema(descriptor)` 注册每个字段，数据编辑器用 `registerRenderer` 注册渲染器 |
| 工具包 `schemaMetaList` | 从 `TypeDataList` 按类型名读取模板并复制后修改 |
| 工具包 `metaElemAnalyzer` | 已移除，按业务需要遍历 `properties` 和 `items` 统计节点 |
| 数据回调自动附加 `lastUpdateTime` | 将版本放在宿主元数据中。过渡期可指定 `options.legacyTimestamp = true`，仅对没有该业务键的对象根快照生效 |
| 依赖匿名实例之间的缓存共享 | 用稳定的 `editorKey` 区分文档。换版本时更新 `options.documentVersion`，建议使用保存时间的毫秒值。旧格式缓存不会导入，升级前请先保存草稿 |
| 将未知字段当文本编辑 | 注册对应组件。找不到插件时显示类型和路径并保留原值 |
| 依赖推断隐式解析 JSON 字符串或按首行过滤数组 | 需要转换时显式解析。异构数组以 JSON 源码编辑，显式 Schema 仍按声明的字段转换 |
| 对含只读子字段的容器使用源码编辑 | 整块源码只读，其他字段仍可通过表单编辑 |

`event-action` 字段继续忽略旧的 `default` 和 `readOnly` 选项。上级容器只读时禁止写回事件。

组件能力 `components[i].actions` 和已保存规则的 `click.actions` 保持原义。旧目录别名已移除，即使新参数传入空数组也不会回退。关闭内置动作还需要设置 `includeDefaultActions: false`。

```js
const options = {
  components: [{ id: 'sales', label: '销售图', actions: ['reload'] }],
  cmpActions: [{ type: 'highlight', label: '高亮' }],
};
const jsonData = { click: { actions: [{ actionType: 'reload', componentId: 'sales' }] } };
```

## 表单与路径

- `wideScreen`、`viewStyle`、`jsonView` 和 `jsonViewReadOnly` 优先使用 `options` 中的值，包括显式的 `false`。缺省时读取同名顶层参数。
- `getSchemaByKeyRoute` 允许用 `rows-items-name` 或 `rows-0-name` 查询元素定义。索引路径中的数组元素定义使用 0。数字 0 和字符串 `'0'` 都表示第一个节点，空字符串表示根。未命中返回 `undefined`。
- 用 `fieldSegment('a-b')` 编码字面键，避免与嵌套路径 `a-b` 混淆。旧的单个连字符键仍可读取。空字段名需先在设计器改名。
- 只读控制限制编辑器交互。保存端仍需校验业务权限。CodeArea 仅解析 JavaScript 语法，合法文本不会在编辑器中运行。
- 单选、多选和日期范围会占满可用宽度。固定宽度场景可在字段 `contentStyle` 设置 `maxWidth`。

## 会话缓存

- 每个 `editorKey` 直接对应一条 `sessionStorage` 记录。请使用稳定的唯一键，避免与宿主应用的存储键重复。旧版共享缓存不会自动迁移，升级前请保存需要保留的草稿。
- 同一个键下的不同 `options.documentVersion` 分开恢复，共用条数上限。折叠状态（含数组展开项）和表单字段草稿各最多 100 条。某类写入第 101 条时，删除该类最早写入的 50 条，剩下 51 条。更新已有条目会刷新写入顺序。
- 浏览器报告存储配额不足时，本批有修改的类别各删除最早的 50 条，不足 50 条时全部删除，然后重试一次。重试仍失败时，本次未写入的剩余数据仅在当前实例的内存中可用。
- 成功保存业务数据后，可调用 `clearEditorCache(editorKey)` 取消待写入的缓存并直接删除该键下所有版本的草稿、折叠状态和常用颜色。其他编辑器的缓存保持不变。
