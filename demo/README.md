## 本地源码联调

在根目录运行 `npm install --no-package-lock` 安装依赖，然后运行 `npm run dev:source`。首次启动和修改子包源码后，命令会依次构建 JSONUtils、JSONEditor、SchemaEditor，再启动根 Demo。构建会更新子包的本地发布产物。

只需启动一次时，运行 `npm run dev`。命令先构建三个工作区包，再启动 AKFun 开发服务器。仅修改 Demo 页面时可直接使用热更新。

## 预览与编辑

打开页面后，左侧显示圆环图，右侧默认打开 JSONEditor。切换到 SchemaEditor 可调整表单结构。点击编辑区右上角的「双栏编辑」按钮，可并排使用两个编辑器，再次点击返回预览。手机上预览和编辑区上下排列。

- 在「数据」中将分组维度改为「渠道」，可看到五个城市的数据合并为三个渠道。将统计指标切换为「访客数」，中心总数会变为 10,130。点击「明细」可对照各组数值。
- 鼠标悬停或用 Tab 键聚焦扇区，可查看对应分组。点击画布底部的百分比恢复原始缩放，按 Esc 退出全屏预览。
- 悬停或用 Tab 键聚焦编辑器名称旁的信息图标，可查看使用说明。「编辑器设置」中两个分组旁的图标可查看对应的设置说明。
- 点击「配置类型」可按分组查找 36 种内置配置。点击「编辑器设置」可切换宽屏、源码、编辑权限及标签页布局。
- 「锁定结构」只影响 SchemaEditor。锁定后，字段仍可修改标题、高级属性和选项，Schema 源码只能查看。解锁后恢复原来的编辑权限。
- 选择预设色或输入自定义色值可切换 JSONEditor 的主题色。默认靛紫色为 `#6856ef`。当「图表颜色」为 `var(--brand-color)` 时，首个分组的颜色跟随主题。
- 点击「复制 JSON」复制完整配置，切换到 SchemaEditor 可复制 Schema。源码模式提交有效的完整 JSON 时会清除本示例旧的字段草稿、折叠状态和常用颜色。确认「重置示例」会恢复初始数据和 Schema，并清空本示例的缓存。

## 圆环图配置示例

圆环图源码集中在 [chartComp](./chartComp/) 中。[Demo 入口](./IndexDemo.jsx) 分别引入配置结构、默认值和预览组件，初始化和重置时使用同一套示例。

- [schemaData.js](./chartComp/schemaData.js) 定义四个页签、字段类型、选项及默认值。调整表单结构时从这里开始。
- [jsonData.js](./chartComp/jsonData.js) 提供样例行、筛选条件、外观和事件数据，并用 `schema2json` 补齐其余默认值。更换演示数据时修改 `data.rows`。
- [chartModel.js](./chartComp/chartModel.js) 根据当前配置筛选和汇总样例行，计算分组占比和展示顺序。筛选条件留空时包含所有地区或渠道。
- [ChartPreview.jsx](./chartComp/ChartPreview.jsx) 和 [chart.scss](./chartComp/chart.scss) 负责圆环、图例、明细和对比指标的展示。统计周期用于显示报表日期范围。无匹配行或指标合计为零时，图表显示空状态。

| 页签 | 可以试试 |
| --- | --- |
| 数据 | 切换分组维度和统计指标，在「对比指标」中搜索并多选，展开「数据筛选」设置地区与渠道，增删或复制样例数据行。 |
| 属性 | 关闭「显示图例」观察关联字段显隐，修改单选、多选、数字、评分和公式。 |
| 属性 → 时间相关配置 | 在 `props.schedule` 中对比日期、时间、日期时间及各自的范围控件。「每日查询时段」使用自定义键名 `opensAt` 和 `closesAt`。 |
| 属性 → 报表元素相关配置 | 在 `props.content` 中修改图表标题，编辑摘要、链接、富文本、HTML、JavaScript 和 JSON，选择本地图片预览封面。 |
| 外观 | 切换尺寸单位，拖动内径滑块，设置颜色、边距、对齐、字体、边框、圆角、背景和阴影。 |
| 外观 → 自定义样式 | 在 [css-code](../docs/types/css-code.md) 中修改 `root` 和 `.chart-period` 的 `color`，分别查看卡片文字和日期颜色。其余规则保存在 `style.wrapperCustomStyle` 中。 |
| 事件 | 展开「点击地区」查看动作参数，或添加初始化事件。 |

`/api/chart` 仅作为配置示例，页面不会自动请求该地址。封面图片以 Data URL 保存在当前页面的 JSON 中，无需上传服务。代码输入框只校验语法，页面不会执行示例代码。

在仓库根目录运行 `npm test`，可检查示例是否覆盖设计器注册的全部内置类型，并验证数据回填。

## 事件 / 事件配置示例

打开 JSONEditor 的「事件」页签，找到「事件配置」。[示例数据](./chartComp/jsonData.js) 通过 `jsonData.cmpEvent.onEvent` 提供已有规则。[编辑器选项](./chartComp/editorOptions.js) 提供事件、变量、目标组件和组件特性动作，Demo 将这些选项传给 JSONEditor。

1. 展开「点击地区」，点击「更新组件数据」查看地区和成交额模板。第二条「高亮销售卡片」是通过 `options.cmpActions` 提供的组件特性动作。可以拖动手柄或点击箭头调整顺序。
2. 选择「添加事件 → 初始化」，点击新事件旁的加号。搜索「导出数据」可查看通过 `JSONEditor.registerEventAction` 注册的通用动作，填写文件名并确认。
3. 打开 JSONEditor 的「源码模式」，检查 `cmpEvent.onEvent.click.actions` 和 `cmpEvent.onEvent.init.actions`。删除全部事件后，`cmpEvent.onEvent` 变为 `{}`。Demo 只编辑配置，具体动作由业务组件执行。

## 发布校验

在仓库根目录运行 `npm run release:verify`。命令在临时目录检出当前 `HEAD`，根据[根锁文件是否存在](../scripts/README.md#52-安装清理构建与测试)选择安装命令，构建三个库，运行类型检查和项目测试，再构建 Demo 并打包。输出包含源码提交、包版本及各 tarball 的 SHA-512 摘要。

确认待发布的源码已提交后，运行 `npm run publish`。脚本先在临时副本中将每个子包的补丁版本加一，同步内部依赖和已有的根锁文件，再执行上述验证，检查 npm 上已有版本的摘要，并按 JSONUtils、JSONEditor、SchemaEditor 的顺序发布。成功后请将脚本写回工作区的版本改动一起提交。

若要使用尚未提交的改动，先运行 `npm run release:verify -- --worktree`，确认后再运行 `npm run publish -- --worktree`。该模式包含已跟踪文件的当前改动，新增文件需先用 `git add` 加入跟踪。详见[发布源码选择](../scripts/README.md#51-源码选择)。

## 静态资源与历史版本

开发和生产构建共用 `demo/index.jsx`。两个编辑器从各自的包名导入，AKFun 根据动态导入生成分块，并使用 `public/template.html` 生成首页。部署时将首页、样式以及全部分块一起上传，保留原有目录层级。

已入库的 `online-demo/6.0.0` 和 `online-demo/7.0.0` 保留为已发布快照，包括既有静态文件 URL。部署新构建时保留历史快照，使用新版本目录或将新文件增量上传；先核对引用方，再决定旧 URL 的下线时间。

## Demo 访问统计

部署时设置环境变量 `DEMO_BAIDU_SITE_ID` 为站点的 32 位十六进制百度统计 ID，再执行构建。留空即可关闭统计，适用于本地、内部和离线演示。
