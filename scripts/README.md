# JSON Editor 构建、测试与 npm 发布脚本说明

两个编辑器从 8.1 起默认按需加载。请在仓库根目录运行命令，构建环境建议使用 Node.js 20 或 22。前端编译与打包统一由 AKFun 5.3.5 完成。

> **只验证发布流程时，执行 `npm run release:verify`。** `npm run publish` 会先将每个子包的补丁版本加一，再构建并发布到公共 npm 仓库。两条命令默认从本地 Git 的 `HEAD` 提取源码。要包含尚未提交的改动，给两条命令都加上 `-- --worktree`。

## 1. 开发与构建

```bash
# 安装工作区依赖，按顺序生成库、类型声明和在线 Demo。
npm install --no-package-lock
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
- 编辑器的组件和注册方法只从包名导入。`exports` 根据宿主选择模块格式，并允许工具读取 `package.json`。构建目录和分块文件均为内部实现。下载工程按各包的 `files` 清单收录文件。
- [清理脚本](../build/clean.js) 只删除当前编辑器工作区的 `dist`，避免将过期哈希分块带入下一次构建。

## 3. 富文本模块

[rich-text.config.js](../build/rich-text.config.js) 通过 `akfun build2lib` 把 BraftEditor、表格和颜色扩展编译到 `dist/rich-text`。构建时外置 React、ReactDOM 和取色器，收集实际打包依赖的许可证。富文本的 JS 和 CSS 只随对应字段加载。使用者无需自行安装 BraftEditor。

## 4. check-workspace-deps.js 检查内部依赖

[检查脚本](./check-workspace-deps.js)从根目录的 `workspaces` 列表读取各子包的 `package.json`，建立包名到实际版本的映射。

| 子包 | 声明的内部依赖 |
| --- | --- |
| [@wibetter/json-utils](../packages/json-utils/package.json) | 无 |
| [@wibetter/json-editor](../packages/json-editor/package.json) | 运行时依赖 json-utils，开发时依赖 json-schema-editor |
| [@wibetter/json-schema-editor](../packages/json-schema-editor/package.json) | 运行时依赖 json-editor 和 json-utils |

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

| 根目录命令 | 构建、测试、打包使用的版本 | 查询同版本发布内容 | 向公共 npm 发布 |
| --- | --- | --- | --- |
| `npm run release:verify` | 当前版本，保持不变 | 跳过 | 否 |
| `npm run publish` | 各子包的补丁版本加一 | 执行 | 对缺失版本执行 |

```text
当前工作区的启动脚本
└── 记录本地 HEAD → 创建临时源码副本 → 按需应用工作区改动
    └── 仅发布时递增版本并同步内部依赖 → 安装依赖 → 检查内部依赖 → 清理旧产物
        └── 构建三个库 → 类型检查 → 自动化测试 → 构建在线 Demo
            └── 检查发布配置 → npm pack → 校验压缩包摘要
                ├── 默认模式       → 验证结束
                └── 带 --publish  → 核对远端版本 → 依次发布缺失版本 → 写回本地版本
最终清理临时目录
```

### 5.1 源码选择

默认从本地 `HEAD` 构建，无需推送到远端。如果工作区和 `HEAD` 中任一子包的版本号不同，脚本会在安装依赖前列出差异并停止，避免误发旧版本。

若要在提交前发布，先验证工作区，再用相同的参数发布。保留 npm 命令中的 `--`，让 npm 把后面的参数传给脚本。

```bash
# 在临时目录验证，不上传
npm run release:verify -- --worktree

# 确认版本和改动后发布到公共 npm 仓库
npm run publish -- --worktree
```

| 本地文件状态 | 默认模式 | `--worktree` 模式 |
| --- | --- | --- |
| 已提交，包括尚未推送的提交 | 当前 HEAD | 当前 HEAD |
| 已跟踪文件的修改或删除，含已暂存和未暂存的改动 | HEAD 中的内容 | 工作区当前内容 |
| 已用 `git add` 暂存的新增文件 | 不包含 | 工作区当前内容 |
| 未跟踪的文件，包括被忽略的未跟踪文件 | 不包含 | 不包含 |

脚本在临时目录克隆仓库并检出本地 `HEAD`。`--worktree` 模式还会将 `git diff HEAD` 生成的二进制补丁应用到临时副本，保留原工作区和暂存区的状态。新文件需要先用 `git add <文件路径>` 加入跟踪。两次命令各自读取执行时的文件，验证后如有改动，请重新验证。

核对日志中的 `Release source`。默认模式显示提交号，工作区模式在提交号后加上 `+worktree`。可以用以下命令确认待发布的内容。

```bash
git status --short
git log -1 --oneline
git diff HEAD -- scripts tests packages package.json package-lock.json npm-shrinkwrap.json
```

### 5.2 安装、清理、构建与测试

执行 `npm run publish` 时，脚本先在临时源码副本中分别递增三个子包的 `x.y.z` 版本，例如 `8.1.2` 升为 `8.1.3`，`8.1.9` 升为 `8.1.10`。无需提前手动改版本。脚本同步更新子包间的固定版本引用、带 `^` 或 `~` 的版本引用，以及已有根锁文件中的工作区记录。第三方依赖声明保持不变。

`release:verify` 和 `publish` 都按临时源码副本根目录中的文件选择安装命令。存在 `npm-shrinkwrap.json` 或 `package-lock.json` 时使用 `npm ci`，前者优先。锁文件与依赖声明不一致时停止。两者都不存在时使用 `npm install --no-package-lock`，按依赖范围解析版本，不生成根锁文件。此时不同时间构建的第三方依赖版本可能不同。`docs/package-lock.json` 仅供手册工程使用。

| 顺序 | 操作 | 用途 |
| --- | --- | --- |
| 1 | `npm ci` 或 `npm install --no-package-lock` | 在临时副本中安装依赖，两种命令都带 `--no-audit --no-fund` |
| 2 | `npm run check:workspace-deps` | 确认子包版本满足内部引用范围 |
| 3 | 清空临时副本中 json-utils 的 `dist/` | 两个编辑器在各自的构建任务中清理输出目录 |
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

脚本通过 `npm pack --ignore-scripts -w <包名> --pack-destination <临时目录>` 打包。实测 npm 10.9.8 会跳过 `prepack`，直接打包已验证的文件。npm 8.3.1 在此步骤仍会执行两个编辑器的 `prepack`，额外构建一次。建议使用 npm 10.9.8。

```text
json-editor-release-<随机后缀>/
├── source/
├── wibetter-json-utils-8.1.3.tgz
├── wibetter-json-editor-8.1.3.tgz
└── wibetter-json-schema-editor-8.1.3.tgz
```

脚本对每个 `.tgz` 的实际字节计算 SHA-512 摘要，保存为 npm `dist.integrity` 使用的 `sha512-<Base64>` 格式。三个包全部打包后再次计算摘要，若文件发生变化则中止。

### 5.4 决定哪些版本需要发布

仅在发布时，脚本先查询各包的版本列表，再对已发布的版本查询 `dist.integrity`。这样可以兼容 npm 8 查询不存在的特定版本时返回空输出的情况。可单独核对版本和摘要。

```bash
npm view @wibetter/json-editor versions --json --registry https://registry.npmjs.org/
npm view @wibetter/json-editor@8.1.0 dist.integrity --json --registry https://registry.npmjs.org/
```

| npm 查询结果 | 脚本行为 |
| --- | --- |
| 版本列表中没有目标版本，或查询包的版本列表时返回 `E404` | 加入待发布列表 |
| 同版本已存在，摘要相同 | 跳过该包 |
| 同版本已存在，摘要不同 | 报错并中止本次发布 |
| 已发布版本缺少摘要、查询返回空内容或出现其他错误 | 中止发布并输出查询错误 |

三个包都完成远端检查后，脚本按 json-utils、json-editor、json-schema-editor 的顺序，依次对待发布的压缩包执行 `npm publish`。上传的是本次构建并校验过的压缩包。

全部发布成功或确认同版本摘要一致后，脚本将新版本和内部依赖写回工作区的三个 `package.json` 和现有的根锁文件。请将这些改动一起提交，下一次默认发布将以新提交的版本为起点。如果发布期间修改了这些文件，脚本会停止写回并提示核对。

**三个包分别发布，无法整体回滚。** 构建、校验或上传失败时，工作区保留原版本。如果第二个包上传失败，第一个包仍会留在 npm 上。以相同源码重试时会重新构建和打包相同的目标版本，只有同版本摘要一致的包才会跳过。若摘要不同，应先核对提交、版本号和构建结果。

### 5.5 清理与职责范围

`finally` 在流程正常结束或抛出异常时清理发布临时目录。因此 `release:verify` 结束后不会留下可供后续手动上传的 `.tgz` 文件。再次执行 `npm run publish` 会重新跑完整流程。

发布脚本不会自动生成 CHANGELOG、提交代码、创建 Git Tag、推送 GitHub、创建 GitHub Release 或部署文档与 Demo。

## 6. 日常命令速查

| 目标 | 在项目根目录执行 |
| --- | --- |
| 检查内部依赖版本 | `npm run check:workspace-deps` |
| 按依赖顺序构建三个子包 | `npm run build:packages` |
| 单独构建 JSONEditor 和富文本 | `npm run build2lib -w @wibetter/json-editor` |
| 首次启动本地 Demo | `npm run dev` |
| 监听三个子包源码，重新构建并启动 Demo | `npm run dev:source` |
| 从基础库开始构建在线 Demo | `npm run build` |
| 检查类型并运行项目测试 | `npm run typecheck && npm test` |
| 在临时副本验证已提交的版本 | `npm run release:verify` |
| 在临时副本验证工作区改动 | `npm run release:verify -- --worktree` |
| **发布本地 HEAD 到公共 npm 仓库** | **`npm run publish`** |
| **发布工作区版本到公共 npm 仓库** | **`npm run publish -- --worktree`** |

## 7. 维护建议

新增重型控件时在统一注册清单中声明动态导入，避免从基础字段反向静态引入。调整依赖或样式时，可以在 Demo 中检查主题样式、首次请求与异常重试。示例代码见[部署与故障排查](../docs/guide/performance.md)。
