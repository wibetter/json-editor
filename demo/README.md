## 本地源码联调

在根目录运行 `npm ci` 按仓库锁文件安装依赖，然后运行 `npm run dev:source`。首次启动和修改子包源码后，命令会依次构建 JSONUtils、JSONEditor、SchemaEditor，再启动根 Demo。构建会更新子包的本地发布产物。

要验证已有的打包产物，运行 `npm run dev`。

在「SchemaEditor 配置（左）」中开启「锁定结构」即可体验 `lockStatus`，默认关闭。锁定后字段名、类型、层级和顺序保持固定，字段的新增、复制、删除和排序入口隐藏。仍可修改标题和高级属性，展开选择字段后可用选项行的「＋」和「×」增删选项。切换到「源码模式」后，「可编辑」开关会暂时禁用，解锁后恢复原先的设置。右侧 JSONEditor 的编辑权限不受影响。

在「JSONEditor 配置（右）」的「主题色」中点击预设色块，或点击「自定义」选择颜色、输入 HEX 色值。Demo 通过 `options.theme` 切换当前编辑器的主题色，主按钮跟随主题色，左侧 SchemaEditor 保持原样。点击第一个蓝色色块可恢复默认色 `#1890ff`。

在右侧「外观」中点击「图表颜色」的色块、颜色值或下拉箭头，可以打开取色面板。默认的 `var(--brand-color)` 跟随上方主题色变化。展开「字体样式」等复合字段可对比原有的紧凑色块。

## 事件 / 事件配置示例

打开右侧「事件」页签，找到「事件配置」。[示例源码](./IndexDemo.jsx) 通过 `initialJsonData.cmpEvent.onEvent` 提供已有规则，通过 `options` 提供候选目录。

1. 展开「点击地区」，点击「更新组件数据」查看地区和成交额模板。第二条「高亮销售卡片」是通过 `options.cmpActions` 提供的组件特性动作。可以拖动手柄或点击箭头调整顺序。
2. 选择「添加事件 → 初始化」，点击新事件旁的加号。搜索「导出数据」可查看通过 `JSONEditor.registerEventAction` 注册的通用动作，填写文件名并确认。
3. 打开右侧的「源码模式」，检查 `cmpEvent.onEvent.click.actions` 和 `cmpEvent.onEvent.init.actions`。删除全部事件后，`cmpEvent.onEvent` 变为 `{}`。Demo 只编辑配置，具体动作由业务组件执行。

## 发布校验

在仓库根目录运行 `npm run release:verify`。命令在临时目录检出当前 `HEAD`，按锁文件安装依赖，重新构建三个库和 Demo，再用相同的 tarball 执行消费者编译与浏览器回归。需要 Chrome，可通过 `CHROME_BIN` 指定可执行文件。输出包含源码提交、包版本及各 tarball 的 SHA-512 摘要。

确认待发布的版本与源码已提交后，运行 `npm run publish`。命令重新执行上述验证，检查 npm 上已有版本的摘要，并按 JSONUtils、JSONEditor、SchemaEditor 的顺序发布已验证的 tarball。

## 静态资源与历史版本

生产构建通过 `demo/basic.jsx` 及其模块导入收集脚本、样式与图片，通过 `public/template.html` 生成首页。新增资源请在使用它的入口或组件中导入。

已入库的 `online-demo/6.0.0` 和 `online-demo/7.0.0` 保留为已发布快照，包括既有静态文件 URL。部署新构建时保留历史快照，使用新版本目录或将新文件增量上传；先核对引用方，再决定旧 URL 的下线时间。

## Demo 访问统计

部署时设置环境变量 `DEMO_BAIDU_SITE_ID` 为站点的 32 位十六进制百度统计 ID，再执行构建。留空即可关闭统计，适用于本地、内部和离线演示。
