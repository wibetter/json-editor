# JSON Editor 构建、测试与 npm 发布脚本说明

两个编辑器从 8.1 起默认按需加载。请在仓库根目录运行命令，构建环境建议使用 Node.js 20 或 22。前端编译与打包统一由 AKFun 5.3.5 完成。

> **只验证发布流程时，执行 `npm run release:verify`。** `npm run publish` 会向公共 npm 仓库发布符合条件的包。两条命令都从本地 Git 的 `HEAD` 提取源码。

## 1. 开发与构建

```bash
# 安装工作区依赖，按顺序生成库、类型声明和在线 Demo。
npm ci
npm run build

# 本地调试。predev 负责准备工作区包，改动编辑器源码时也可以使用 dev:source。
npm run dev
```

| 任务 | 实际构建步骤 |
| --- | --- |
| `npm run build:packages` | 依次构建 JSONUtils、JSONEditor（含富文本）和 SchemaEditor |
| `npm run build:demo` | 通过根目录 [AKFun 配置](../akfun.config.js) 打包 `demo/index.jsx` |
| `npm run build` | 依次执行以上两项，首次构建无需准备历史产物 |
| `npm run build:types` | 按两个编辑器的公共入口生成可发布的类型声明 |
| `npm run build:docs-demos` | 生成工作区包，再通过 [AKFun 示例配置](../build/docs-demo.config.js) 生成在线和离线示例 |
| `npm run docs:build` | 先构建示例和下载包，再由 VitePress 生成文档页面 |

`build2lib` 和 `build:demo-libs` 在根目录均为 `build:packages` 的兼容别名。文档工程首次使用前需要运行 `npm ci --prefix docs`。

## 2. 编辑器入口与异步分块

两个编辑器共享 [editor.config.js](../build/editor.config.js)。每个包从自己的 `src/main.tsx` 出发，AKFun 的 `build2esm` 一次生成 `dist/esm/index.mjs`、`dist/lib/index.js` 及各自的 `chunks`。类型声明必须放在共同的输出根目录内。公共类型由 `dts-bundle-generator` 单独汇总到 `index.d.ts`。

- [渲染器清单](../packages/json-editor/src/renderers/index.ts) 决定控件何时加载。普通控件同步注册，复杂控件通过 [lazyControl](../shared/lazyControl.tsx) 在首次渲染时导入。
- 基础 CSS 从默认入口引入。发布应用时要保留所有异步脚本、样式及其相对路径。
- [兼容文件生成脚本](../build/compat.js) 为不支持条件导出的旧工具提供转发文件。浏览器中包根入口和旧路径均指向同一份模块，避免重复创建注册中心。
- [清理脚本](../build/clean.js) 只删除当前编辑器工作区的 `dist`，避免将过期哈希分块带入下一次构建。

## 3. 富文本模块

[rich-text.config.js](../build/rich-text.config.js) 通过 `akfun build2lib` 把 BraftEditor、表格和颜色扩展编译到 `dist/rich-text`。构建时外置 React、ReactDOM 和取色器，收集实际打包依赖的许可证。富文本的 JS 和 CSS 只随对应字段加载。使用者无需自行安装 BraftEditor。

## 4. check-workspace-deps.js 检查内部依赖

[检查脚本](./check-workspace-deps.js)从根目录的 `workspaces` 列表读取各子包的 `package.json`，建立包名到实际版本的映射。

| 子包 | 当前版本 | 声明的内部依赖 |
| --- | --- | --- |
| [@wibetter/json-utils](../packages/json-utils/package.json) | `8.0.0` | 无 |
| [@wibetter/json-editor](../packages/json-editor/package.json) | `8.1.0` | 运行时依赖 json-utils，开发时依赖 json-schema-editor |
| [@wibetter/json-schema-editor](../packages/json-schema-editor/package.json) | `8.1.0` | 运行时依赖 json-editor 和 json-utils |

脚本逐一检查 `dependencies`、`devDependencies`、`peerDependencies`、`optionalDependencies`。当依赖名称属于当前工作区时，使用 `semver.satisfies(实际版本, 声明范围)` 判断是否兼容。

| 声明范围 | 实际版本 | 结果 |
| --- | --- | --- |
| `^8.0.0` | `8.0.0`、`8.1.0` 或 `8.9.9` | 通过 |
| `^8.0.0` | `9.0.0` | 失败 |
| `~8.0.0` | `8.1.0` | 失败 |
| `8.0.0` | `8.0.1` | 失败 |

```bash
npm run check:workspace-deps
```

检查通过时脚本本身不打印信息。假设 json-utils 升到了 `9.0.0`，而 json-editor 仍要求 `^8.0.0`，终端会看到类似信息。

```text
@wibetter/json-editor: dependencies requires @wibetter/json-utils@^8.0.0, workspace is 9.0.0
```

脚本会继续列出其他不匹配项，最终以退出码 `1` 结束，发布任务随之停止。

**检查范围仅限内部版本关系。** 三个子包可以使用不同版本。第三方依赖兼容性、锁文件、实际安装版本、npm 上的可用版本和 API 行为需要通过安装、类型检查及测试分别确认。

## 5. release.js 验证与发布 npm 包

[发布脚本](./release.js)提供两种模式，均通过根目录的 npm 命令启动。它使用 npm 注入的 `npm_execpath` 运行后续命令。

| 根目录命令 | 构建、测试、打包、消费端验证 | 查询同版本发布内容 | 向公共 npm 发布 |
| --- | --- | --- | --- |
| `npm run release:verify` | 执行 | 跳过 | 否 |
| `npm run publish` | 执行 | 执行 | 对缺失版本执行 |

```text
当前工作区的启动脚本
└── 浏览器预检 → 记录本地 HEAD → 创建临时源码副本
    └── npm ci → 检查内部依赖 → 清理旧产物
        └── 构建三个库 → 类型检查 → 自动化测试 → 构建在线 Demo
            └── 检查发布配置 → npm pack → 记录压缩包摘要
                └── 在独立项目安装并测试 → 再次校验摘要
                    ├── 默认模式       → 验证结束
                    └── 带 --publish  → 核对远端版本 → 依次发布缺失版本
最终清理临时目录
```

### 5.1 浏览器预检与源码选择

当前工作区的 `release.js` 先运行 [consumer-chrome.js](./consumer-chrome.js) 的 `--check` 模式。若浏览器无法启动，脚本会在克隆、安装和编译之前退出。通过预检后，脚本记录浏览器绝对路径，在消费端测试时通过 `CHROME_BIN` 传入。

随后，脚本通过 `git rev-parse HEAD` 记录本地提交，在系统临时目录执行本地克隆，并以分离 HEAD 的方式检出该提交。

| 本地文件状态 | 是否进入临时源码副本 |
| --- | --- |
| 已提交到当前 HEAD，包括尚未推送的提交 | 是 |
| 已暂存、尚未提交 | 只包含 HEAD 中已有的版本 |
| 已修改、尚未暂存 | 只包含 HEAD 中已有的版本 |
| 新增但未跟踪，或被忽略且未跟踪 | 否 |

**排查“本地测试通过，发布验证却没用上新改动”时，先核对日志里的 `Release source`。** 启动脚本和首次浏览器预检来自当前工作区，临时目录中的子包、测试、构建脚本及版本配置取自该提交。可以用以下命令确认待验证内容。

```bash
git status --short
git log -1 --oneline
git diff HEAD -- scripts tests packages package.json package-lock.json
```

### 5.2 安装、清理、构建与测试

| 顺序 | 操作 | 用途 |
| --- | --- | --- |
| 1 | `npm ci --no-audit --no-fund` | 在临时副本中依据锁文件重新安装依赖 |
| 2 | `npm run check:workspace-deps` | 确认子包版本满足内部引用范围 |
| 3 | 清空临时副本中 json-utils 的 `dist/` 和两个编辑器的 `lib/` | 防止历史构建产物混入发布包 |
| 4 | 如果缺少 `lean.flf`，建立指向 `Lean.flf` 的符号链接 | 处理 akfun 与 figlet 在区分文件名大小写的系统上的路径差异 |
| 5 | `npm run build:packages` | 按 json-utils → json-editor → json-schema-editor 的顺序构建，包含富文本模块 |
| 6 | `npm run typecheck` | 对三个子包执行 TypeScript 类型检查 |
| 7 | `npm test` | 运行 [项目测试](../tests/run.cjs) 和 [Demo CSS 检查](../tests/demo-css.cjs) |
| 8 | `npm run build:demo` | 复用已经验证的工作区库，构建在线 Demo |

以上操作在临时副本内完成，某一步失败时，后续流程停止。构建在线 Demo 用于验证构建结果，脚本不会部署网站。

### 5.3 检查目标仓库并打包

每个子包都要满足以下 `publishConfig` 配置。即便只运行 `release:verify`，这项检查也会执行。

```json
{
  "publishConfig": {
    "registry": "https://registry.npmjs.org/",
    "access": "public"
  }
}
```

脚本通过 `npm pack --ignore-scripts -w <包名> --pack-destination <临时目录>` 打包已验证的文件，避免重复编译。单独对编辑器执行 `npm pack` 时，`prepack` 会重新构建对应的包。

```text
json-editor-release-<随机后缀>/
├── source/
├── wibetter-json-utils-8.0.0.tgz
├── wibetter-json-editor-8.1.0.tgz
└── wibetter-json-schema-editor-8.1.0.tgz
```

脚本对每个 `.tgz` 的实际字节计算 SHA-512 摘要，保存为 npm `dist.integrity` 使用的 `sha512-<Base64>` 格式。消费端测试完成后会再次计算，若文件发生变化则中止。

### 5.4 从使用方的角度验证压缩包

[tests/consumer.sh](../tests/consumer.sh) 创建独立临时项目。发布验证和 CI 将待检查的三个压缩包所在目录传给脚本。单独执行 `npm run test:consumer` 时，脚本先运行 `npm run build:packages`，再用 `npm pack --ignore-scripts --workspaces` 打包本次构建结果。

1. 使用 `npm init` 初始化项目，安装三个本地压缩包、React、ReactDOM 和对应的类型包。
2. 检查 React 与 ReactDOM 各自只有一份，确认没有额外安装 moment、braft-editor 和 braft-extensions，再执行[运行时依赖检查](../tests/check-runtime-deps.cjs)。
3. 用 TypeScript 严格模式编译[使用方示例](../tests/consumer.tsx)，检查公共 API 和类型声明。
4. 通过 [AKFun 测试配置](../tests/bundle-consumer.cjs)构建测试页面。[浏览器检查脚本](../tests/consumer-pages.cjs)逐页等待 `data-verified` 标记，捕获页面错误，并在超时时报告对应的用例。

| 测试入口 | 覆盖内容 |
| --- | --- |
| `cjs` | 在浏览器中直接渲染 CommonJS 产物，检查开关、JSON 与富文本 |
| `main`、`lazy`、`retry`、`renderers` | 高级配置、模块懒加载、失败重试、注册中心共享 |
| `formula`、`visibility` | 公式编辑、字段显示联动 |
| `styles`、`inputTable`、`events` | 样式控件、表格配置、事件动作 |
| `theme`、`color`、`compatibility` | 主题、颜色、默认入口与兼容路径的交互兼容性 |

消费端默认使用 React `16.14.0`，可通过 `REACT_VERSION` 切换。单次发布验证只运行所选版本。[GitHub Actions 工作流](../.github/workflows/verify.yml)另行覆盖 `16.9.0`、`16.11.0`、`16.14.0`、`17.0.2` 和 `18.3.1`，其中 `16.14.0` 还使用嵌套安装策略。

```bash
# 验证当前工作区打出的包能否在 React 18 中使用
REACT_VERSION=18.3.1 npm run test:consumer
```

### 5.5 决定哪些版本需要发布

仅当命令带有 `--publish` 时，脚本才会查询公共 npm 仓库中各个 `包名@版本` 的 `dist.integrity`。例如，可单独查询某个包的摘要。

```bash
npm view @wibetter/json-editor@8.0.0 dist.integrity --json --registry https://registry.npmjs.org/
```

| npm 查询结果 | 脚本行为 |
| --- | --- |
| 指定版本不存在，返回 `E404` | 加入待发布列表 |
| 同版本已存在，摘要相同 | 跳过该包 |
| 同版本已存在，摘要不同 | 报错并中止本次发布 |
| 其他查询错误 | 中止发布并输出查询错误 |

三个包都完成远端检查后，脚本按 json-utils、json-editor、json-schema-editor 的顺序，依次对待发布的压缩包执行 `npm publish`。上传的文件就是本次消费端测试通过并再次校验过的文件。

**三个包分别发布，无法整体回滚。** 如果第二个包上传失败，第一个包仍会留在 npm 上。重新执行时会重新构建和打包，只有同版本摘要一致的包才会跳过。若摘要不同，应先核对提交、版本号和构建结果。

### 5.6 清理与职责范围

`finally` 在流程正常结束或抛出异常时清理发布临时目录，消费端测试也会自行清理临时项目。因此 `release:verify` 结束后不会留下可供后续手动上传的 `.tgz` 文件。再次执行 `npm run publish` 会重新跑完整流程。

发布脚本不会自动修改版本、同步内部依赖范围、生成 CHANGELOG、提交代码、创建 Git Tag、推送 GitHub、创建 GitHub Release 或部署文档与 Demo。准备新版本时，应将需要发布的源码和版本配置一并提交到本地 Git。

## 6. consumer-chrome.js 浏览器预检与页面运行

[浏览器脚本](./consumer-chrome.js)由发布流程和独立消费端测试共用，只使用 Node.js 内置模块。可以单独执行预检，及早发现浏览器路径、执行权限或无头模式启动问题。

```bash
# 自动查找可用的浏览器，成功时输出可执行文件的绝对路径
node scripts/consumer-chrome.js --check

# macOS 上显式指定 Chrome，含空格的路径需要引号
CHROME_BIN="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  node scripts/consumer-chrome.js --check
```

- **查找浏览器。** 设置 `CHROME_BIN` 时，只检查指定的命令名、相对路径或绝对路径。未指定时，优先在 `PATH` 中寻找 Chrome Headless Shell，再尝试 Chrome、Chromium 等命令及 macOS、Linux 常用安装位置。
- **预检可用性。** 脚本启动独立浏览器进程，在本地页面执行 JavaScript，确认 DOM 中出现 `ready` 后输出绝对路径。单纯找到可执行文件还不足以通过检查。
- **运行页面。** [浏览器用例](../tests/consumer-pages.cjs) 在独立的临时用户目录中启动无头 Chrome，通过进程管道逐页检查实际控件的通过标记。页面使用真实时钟，便于同步动态下载与浏览器绘制。
- **定位失败。** 预检失败时先检查 `CHROME_BIN` 和具体启动错误。若浏览器已成功返回 DOM，但用例缺少通过标记，应查看 `tests/consumer.sh` 输出的用例名和页面记录的 `data-error`。

## 7. 日常命令速查

| 目标 | 在项目根目录执行 |
| --- | --- |
| 检查内部依赖版本 | `npm run check:workspace-deps` |
| 按依赖顺序构建三个子包 | `npm run build:packages` |
| 单独构建 JSONEditor 和富文本 | `npm run build2lib -w @wibetter/json-editor` |
| 首次启动本地 Demo | `npm run dev` |
| 监听三个子包源码，重新构建并启动 Demo | `npm run dev:source` |
| 从基础库开始构建在线 Demo | `npm run build` |
| 检查类型并运行项目测试 | `npm run typecheck && npm test` |
| 单独检查浏览器环境 | `node scripts/consumer-chrome.js --check` |
| 测试当前工作区打出的包 | `npm run test:consumer` |
| 在临时副本验证已提交的版本 | `npm run release:verify` |
| **正式发布到公共 npm 仓库** | **`npm run publish`** |

## 8. 维护建议

新增重型控件时在统一注册清单中声明动态导入，避免从基础字段反向静态引入。调整依赖或样式时，用真实发布包运行消费端测试，检查 React 单实例、许可证、主题样式、首次请求与异常重试。示例代码见[性能与按需加载](../docs/guide/performance.md)。
