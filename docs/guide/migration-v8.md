# 从 7.x 升级到 8.0.0

一起升级 `@wibetter/json-editor`、`@wibetter/json-schema-editor` 和 `@wibetter/json-utils`。下面的变化会影响已有调用，尤其是没有类型检查的 JavaScript 项目。

## 当前分支的破坏性改动 {#current-breaking-changes}

**升级前请先迁移存量 Schema 和 JSON，并备份草稿。** 以下变化针对当前分支。依赖迁移方法的项目可以先在仍提供这些方法的旧版本中完成一次性转换，核对结果并保存，再升级三个包。

| 受影响的调用或数据 | 升级方式 |
| --- | --- |
| React 16、17 项目 | 先将 `react` 和 `react-dom` 一起升级到 18，再用 `react-dom/client` 的 `createRoot` 挂载应用。两个编辑器已使用 MobX 7 和 mobx-react 10，自定义渲染器仍通过 `props.schemaStore` 和 `props.jsonStore` 读取当前实例 |
| `@wibetter/json-utils` 的 `oldSchemaToNewSchema`、`oldSchemaToNewSchemaV1`、`migrateTemplate` | 三个导出均已删除。字段用 `type` 指定控件，用 `title` 指定标题。旧内置三分组模板的 `properties.data.type` 改为 `"object"`。插件自定义的 `data` 类型无需改名 |
| `enum` 和 `enumextra`、字符串形式的选项、选项中的 `name` | 改用 `options: [{ label: '启用', value: 1 }]`。原来按下标对应的文案和值放在同一项中。设计器移除了旧枚举编辑方法 |
| `quantity` 的对象值 | 将 `{ unit: 10, quantity: 'px' }` 保存为 `"10px"`。Schema 中仍用 `properties.unit` 和 `properties.quantity` 配置数值与单位 |
| `input-table` 的单个标识和 `valueField` | 宿主先匹配完整候选行。单选传行对象，多选传行对象数组，默认值也遵循该规则。清空分别使用 `""` 和 `[]`。旧标识无法自动还原 |
| 显隐和 HTML | `onShow` 使用公式字符串，例如将布尔值 `false` 改为 `"false"`。`htmlarea` 传 HTML 源码字符串 |
| JSONEditor 顶层的 `wideScreen`、`viewStyle`、`jsonView`、`jsonViewReadOnly` | 移到 `options` 中。SchemaEditor 的参数位置保持不变 |
| `options.legacyTimestamp` 和根数据备份 | 回调只返回业务数据，业务字段 `lastUpdateTime` 原样保留。用 `options.documentVersion` 标识文档版本。Store 已删除 `initJsonData` 和 `getInitJsonDataByKeyRoute`，需要历史值时由宿主保留 |
| 组件动作 | 在 `options.cmpActions` 显式声明扩展动作，`components[].actions` 仅用于筛选目标。分组名直接使用 `group`，原「业务动作」如需更名请填写「组件特性动作」 |
| 字段路径 | `fieldPath(route)` 只接收编码后的路径。用 `fieldSegment('a-b')` 得到 `a~1b` 来访问字面键。`a-b` 始终访问嵌套字段 |

`normalizeSchema` 继续递归补齐对象及数组元素中缺失的 `propertyOrder`，保留显式顺序。它不会转换旧控件或推断旧模板。`schema2json` 继续按 Schema 生成数据并合并已有值，`json2schema` 继续从 JSON 样本推断字段结构。

## 8.0.0 的破坏性改动

| 旧调用或行为 | 8.0.0 的迁移方式 |
| --- | --- |
| 设计器 `typeList` | 用 `registerSchema(descriptor)` 注册每个字段，数据编辑器用 `registerRenderer` 注册渲染器 |
| 工具包 `schemaMetaList` | 从 `TypeDataList` 按类型名读取模板并复制后修改 |
| 工具包 `metaElemAnalyzer` | 已移除，按业务需要遍历 `properties` 和 `items` 统计节点 |
| 数据回调自动附加 `lastUpdateTime` | 将版本放在宿主元数据中，当前分支已移除过渡开关 |
| 依赖匿名实例之间的缓存共享 | 用稳定的 `editorKey` 区分文档。换版本时更新 `options.documentVersion`，建议使用保存时间的毫秒值。旧格式缓存不会导入，升级前请先保存草稿 |
| 将未知字段当文本编辑 | 注册对应组件。找不到插件时显示类型和路径并保留原值 |
| 依赖推断隐式解析 JSON 字符串或按首行过滤数组 | 需要转换时显式解析。异构数组以 JSON 源码编辑，显式 Schema 仍按声明的字段转换 |
| 对含只读子字段的容器使用源码编辑 | 整块源码只读，其他字段仍可通过表单编辑 |

`event-action` 字段忽略旧的 `default`，字段本身或上级容器设置 `readOnly: true` 都会禁止写回事件。

组件能力 `components[i].actions` 和已保存规则的 `click.actions` 保持原义。旧目录别名已移除，即使新参数传入空数组也不会回退。`includeDefaultActions: false` 会同时排除内置和全局注册动作。开启 `strictActions` 时，只显示 `cmpActions`，目标组件还须显式列出允许的动作。省略 `components` 可在默认模式下手填 ID，传空数组表示没有目标。

```js
const options = {
  components: [{ id: 'sales', label: '销售图', actions: ['reload'] }],
  cmpActions: [{ type: 'highlight', label: '高亮' }],
};
const jsonData = { click: { actions: [{ actionType: 'reload', componentId: 'sales' }] } };
```

## 表单与路径

- `wideScreen`、`viewStyle`、`jsonView` 和 `jsonViewReadOnly` 统一放在 JSONEditor 的 `options` 中。
- `getSchemaByKeyRoute` 允许用 `rows-items-name` 或 `rows-0-name` 查询元素定义。索引路径中的数组元素定义使用 0。数字 0 和字符串 `'0'` 都表示第一个节点，空字符串表示根。未命中返回 `undefined`。
- 用 `fieldSegment('a-b')` 编码字面键，避免与嵌套路径 `a-b` 混淆。空字段名需先在设计器改名。
- 只读控制限制编辑器交互。保存端仍需校验业务权限。CodeArea 仅解析 JavaScript 语法，合法文本不会在编辑器中运行。
- 单选、多选和日期范围会占满可用宽度。固定宽度场景可在字段 `contentStyle` 设置 `maxWidth`。

## 会话缓存

- 每个 `editorKey` 直接对应一条 `sessionStorage` 记录。请使用稳定的唯一键，避免与宿主应用的存储键重复。旧版共享缓存不会自动迁移，升级前请保存需要保留的草稿。
- 同一个键下的不同 `options.documentVersion` 分开恢复，共用条数上限。折叠状态（含数组展开项）和表单字段草稿各最多 500 条。某类写入第 501 条时，删除该类最早写入的 200 条，剩下 301 条。更新已有条目会刷新写入顺序。
- 浏览器报告存储配额不足时，本批有修改的类别各删除最早的 200 条，不足 200 条时全部删除，然后重试一次。重试仍失败时，本次未写入的剩余数据仅在当前实例的内存中可用。
- 成功保存业务数据后，可调用 `clearEditorCache(editorKey)` 取消待写入的缓存并直接删除该键下所有版本的草稿、折叠状态和常用颜色。其他编辑器的缓存保持不变。
