# JSON Editor 构建、测试与 npm 发布脚本说明

本文根据 2026-12-24 的本地工作区整理。所有命令均从仓库根目录执行，入口见 [package.json](../package.json)。文中的版本号和压缩包文件名以三个子包的 `8.0.0` 为例。

> **只想验证发布流程时，执行 `npm run release:verify`。** `npm run publish` 会在验证通过后向公共 npm 仓库发布符合条件的包。两条命令都从本地 Git 的 `HEAD` 提取待构建源码。

## 1. 脚本分工与调用关系

| 脚本 | 主要作用 | 主要技术 | 执行时机 |
| --- | --- | --- | --- |
| [build-basic.js](./build-basic.js) | 为两个编辑器生成支持按需加载的 ESM 入口 | Rollup、TypeScript、SVGR | 构建在线 Demo、打包编辑器 |
| [build-rich-text.js](./build-rich-text.js) | 单独打包 BraftEditor，隔离旧版富文本依赖 | Webpack | 构建 JSONEditor 库 |
| [check-workspace-deps.js](./check-workspace-deps.js) | 核对子包版本与内部依赖范围 | semver | 本地检查、发布验证 |
| [release.js](./release.js) | 在临时目录构建、测试、打包，按参数决定是否发布 | Node.js、Git、npm | 发布验证、正式发布 |
| [consumer-chrome.js](./consumer-chrome.js) | 查找并验证无头浏览器，运行消费端测试页面 | Node.js、Chrome 或 Chromium | 发布预检、消费端测试 |

```text
npm run build:demo-libs
├── @wibetter/json-utils          → build2lib、build2esm
├── @wibetter/json-editor         → akfun build2lib → build-rich-text.js
└── @wibetter/json-schema-editor  → akfun build2lib

npm run build
├── prebuild → 两个编辑器的 build:basic → build-basic.js
└── akfun build → 在线 Demo

npm pack（任一编辑器子包）
└── prepack → build:types → build:basic → build-basic.js

npm run check:workspace-deps → check-workspace-deps.js
npm run test:consumer        → tests/consumer.sh → consumer-chrome.js

npm run release:verify       → release.js
npm run publish              → release.js --publish
```

**第一次构建时，先运行 `npm run build:demo-libs`。** 根目录的 `npm run build` 会生成轻量入口和在线 Demo，轻量入口还需要前一步产生的样式与富文本模块。

## 2. build-basic.js 生成轻量版编辑器

[构建脚本](./build-basic.js)由 [JSONEditor](../packages/json-editor/package.json) 和 [JSONSchemaEditor](../packages/json-schema-editor/package.json) 共用。它沿用各自的 `src/main.tsx`，在解析模块时切换到按需加载的实现。

### 完整版和轻量版的区别

假设一个配置面板只有姓名和年龄两个字段。

```js
const schemaData = {
  type: 'object',
  properties: {
    name: { type: 'input', title: '姓名' },
    age: { type: 'number', title: '年龄' }
  }
};
```

这个面板可以直接使用基础控件。轻量版把富文本、代码编辑等功能留到对应组件首次渲染时加载，减少初始入口需要引入的 JavaScript。

| 对比项 | 完整版 | 轻量版 |
| --- | --- | --- |
| 构建工具 | akfun / Webpack | Rollup |
| 入口 | `lib/index.js` | `esm/basic.mjs` |
| 较大的字段组件 | 多数在入口直接引入 | 通过动态 `import()` 加载 |
| 编辑器基础样式 | 使用方引入 `lib/index.css` | 入口自动引入同一份 CSS |
| 类型声明 | 包根目录的 `index.d.ts` | `esm/basic.d.mts` 转发公共类型 |

[本地开发 Demo](../demo/index.jsx) 使用完整入口，接入方式如下。

```js
import JSONEditor from '@wibetter/json-editor';
import '@wibetter/json-editor/lib/index.css';
import JSONSchemaEditor from '@wibetter/json-schema-editor';
import '@wibetter/json-schema-editor/lib/index.css';
```

[在线 Demo](../demo/basic.jsx) 使用轻量入口。

```js
import JSONEditor from '@wibetter/json-editor/esm/basic.mjs';
import JSONSchemaEditor from '@wibetter/json-schema-editor/esm/basic.mjs';
```

两套入口共用公共 API 和基础样式。实际请求数量、分块大小与首屏收益还取决于业务项目的打包配置及页面首次展示的字段。

### 如何切换到按需加载

脚本从 `process.cwd()` 读取子包的 `tsconfig.json`，用 TypeScript 解析 `$store`、`$core`、`$components` 等路径别名。Rollup 插件 `workspace-source` 在 `resolveId` 中处理以下替换。

| 原始引用 | 轻量构建实际使用的模块 | 作用 |
| --- | --- | --- |
| `$renderers/index` | [renderers/basic.ts](../packages/json-editor/src/renderers/basic.ts) | 基础字段直接注册，六种字段延迟加载 |
| `$customRenderers/EventAction` | [EventAction/lazy.ts](../packages/json-editor/src/customRenderers/EventAction/lazy.ts) | 首次展示事件面板时加载实现 |
| `$components/JsonView` 或其 `/index` 路径 | [JSONEditor 源码视图](../packages/json-editor/src/components/JsonView/lazy.tsx)、[SchemaEditor 源码视图](../packages/json-schema-editor/src/components/JsonView/lazy.tsx) | 延后加载 Ace 和 JSON 模式 |
| `@wibetter/json-editor` | `@wibetter/json-editor/esm/basic.mjs` | 让轻量版 SchemaEditor 内部也使用轻量版 JSONEditor |
| `./braft` | `../lib/rich-text.js` | 共用预构建的富文本模块 |

以富文本为例，[完整注册入口](../packages/json-editor/src/renderers/index.ts)直接导入组件。

```js
import TextEditor from './TextEditor';
registerRenderer({ type: 'text-editor', component: TextEditor });
```

[轻量注册入口](../packages/json-editor/src/renderers/basic.ts)保留加载函数，首次渲染时再执行。

```js
registerLazyRenderer('text-editor', () => import('./TextEditor'), 'input');
registerLazyRenderer('color', () => import('./ColorFormV3'), 'input');
registerLazyRenderer('json', () => import('./JsonForm'));
registerLazyRenderer('codearea', () => import('./CodeAreaForm'));
registerLazyRenderer('htmlarea', () => import('./HtmlAreaForm'));
registerLazyRenderer('input-formula', () => import('./InputFormula'), 'input');
```

[shared/lazyControl.tsx](../shared/lazyControl.tsx) 用 `React.lazy` 启动加载，用 `React.Suspense` 显示输入框或面板骨架屏。加载或渲染失败时，错误边界在当前控件位置显示提示。字段实现加载完成后，注册函数使用 MobX 的 `observer` 订阅数据变化。

### 模块解析、资源处理与输出

| Rollup 钩子 | 处理内容 |
| --- | --- |
| `resolveId` | 大部分第三方包保留外部导入。对缺少扩展名的 `lodash/*`、`ace-builds/*` 补上 `.js`，对 `react-ace` 使用默认导出适配模块 |
| `load` | 处理 CommonJS 默认导出，通过 SVGR 将 SVG 转为 React 图标组件，用空模块替代已包含在基础样式中的本地 SCSS |
| `transform` | 用 `ts.transpileModule` 转译 TS、TSX 和转换后的 SVG，保留 ES 模块，目标为 ES2017。完整类型检查由 `npm run typecheck` 执行 |

写入前，脚本会清空当前子包的 `esm/`。Rollup 使用 `[name]-[hash].mjs` 命名分块，仅在主入口注入 `import '../lib/index.css'`，最后关闭 bundle。以下为 JSONEditor 的典型目录结构，分块名仅作示例。

```text
packages/json-editor/
├── index.d.ts
├── lib/
│   ├── index.js
│   ├── index.css
│   ├── rich-text.js
│   └── rich-text.css
└── esm/
    ├── basic.mjs
    ├── basic.d.mts
    ├── TextEditor-<hash>.mjs
    └── InputFormula-<hash>.mjs
```

`basic.d.mts` 只转发公共入口的类型，声明本身由 `build:types` 生成。

```ts
export * from '../index.js';
export { default } from '../index.js';
```

**单独复制 `esm/` 会缺少依赖。** 两个编辑器需要各自的 `lib/index.css`，JSONEditor 的富文本分块还会引用 `lib/rich-text.js`。通过 npm workspace 命令执行脚本，可确保当前工作目录指向正确的子包。

```bash
# 单独构建某个编辑器的轻量入口
npm run build:basic -w @wibetter/json-editor
npm run build:basic -w @wibetter/json-schema-editor

# 构建所有声明了 build:basic 的子包
npm run build:basic --workspaces --if-present
```

## 3. build-rich-text.js 独立打包富文本

[构建脚本](./build-rich-text.js)只服务于 JSONEditor。[子包配置](../packages/json-editor/package.json)将 `braft-editor` 和 `braft-extensions` 放在 `devDependencies` 中。旧版 Braft 和 Draft.js 对 React 的 peer 依赖有限制，而 JSONEditor 声明支持 React 16.9、17 和 18 对应的版本范围。预构建富文本实现可以避免使用方安装旧版编辑器依赖树。

### 构建过程

1. Webpack 以生产模式读取 [TextEditor/braft.ts](../packages/json-editor/src/renderers/TextEditor/braft.ts)。入口注册取色器和表格扩展，默认表格为 3 行 3 列。
2. 将 BraftEditor 及相关实现打包到 `lib/rich-text.js`，使用 `commonjs2` 导出默认值。
3. 将 React、ReactDOM 及其子路径和 `react-color` 留作外部依赖，让两个入口共用运行环境中的依赖。
4. 将取色器、表格、BraftEditor 的三份 CSS 按顺序合并到 `lib/rich-text.css`，并将原来的样式引用指向该文件。
5. 从 Webpack 编译模块收集第三方包名、版本、许可证标识以及找到的 LICENSE、PATENTS 文件，按包名排序后写入 `lib/rich-text.NOTICE.txt`。

| 产物 | 用途 |
| --- | --- |
| `lib/rich-text.js` | 富文本编辑器与扩展实现 |
| `lib/rich-text.css` | 富文本及扩展样式 |
| `lib/rich-text.NOTICE.txt` | 脚本汇总的第三方许可证信息 |
| `lib/rich-text.js.LICENSE.txt` | Webpack 压缩时可能额外提取的许可证注释 |

完整版由 [akfun.config.js](../packages/json-editor/akfun.config.js) 将 `./braft` 映射到 `commonjs ./rich-text.js`，轻量版由 [build-basic.js](./build-basic.js) 映射到 `../lib/rich-text.js`。两条路径最终指向同一文件。

```bash
npm run build2lib -w @wibetter/json-editor
```

这个命令先执行 `akfun build2lib`，成功后再运行 `build-rich-text.js`。只执行前半段会缺少独立富文本产物。

## 4. check-workspace-deps.js 检查内部依赖

[检查脚本](./check-workspace-deps.js)从根目录的 `workspaces` 列表读取各子包的 `package.json`，建立包名到实际版本的映射。

| 子包 | 当前版本 | 声明的内部依赖 |
| --- | --- | --- |
| [@wibetter/json-utils](../packages/json-utils/package.json) | `8.0.0` | 无 |
| [@wibetter/json-editor](../packages/json-editor/package.json) | `8.0.0` | 运行时依赖 json-utils，开发时依赖 json-schema-editor |
| [@wibetter/json-schema-editor](../packages/json-schema-editor/package.json) | `8.0.0` | 运行时依赖 json-editor 和 json-utils |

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
| 5 | `npm run build:demo-libs` | 按 json-utils → json-editor → json-schema-editor 的顺序构建，包含富文本模块 |
| 6 | `npm run typecheck` | 对三个子包执行 TypeScript 类型检查 |
| 7 | `npm test` | 运行 [项目测试](../tests/run.cjs) 和 [Demo CSS 检查](../tests/demo-css.cjs) |
| 8 | `npm run build` | 通过 `prebuild` 构建轻量入口，再由 akfun 打包在线 Demo |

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

脚本依次执行 `npm pack -w <包名> --pack-destination <临时目录>`。两个编辑器的 `prepack` 会再次执行 `npm run build:types && npm run build:basic`，确保压缩包包含类型声明和轻量入口。

```text
json-editor-release-<随机后缀>/
├── source/
├── wibetter-json-utils-8.0.0.tgz
├── wibetter-json-editor-8.0.0.tgz
└── wibetter-json-schema-editor-8.0.0.tgz
```

脚本对每个 `.tgz` 的实际字节计算 SHA-512 摘要，保存为 npm `dist.integrity` 使用的 `sha512-<Base64>` 格式。消费端测试完成后会再次计算，若文件发生变化则中止。

### 5.4 从使用方的角度验证压缩包

[tests/consumer.sh](../tests/consumer.sh) 创建独立临时项目。由发布脚本启动时，它会复制刚生成的三个压缩包。单独执行 `npm run test:consumer` 时，它会先在当前工作区执行 `npm pack --workspaces`，因此本地需要准备好基础库产物。

1. 使用 `npm init` 初始化项目，安装三个本地压缩包、React、ReactDOM 和对应的类型包。
2. 检查 React 与 ReactDOM 各自只有一份，确认没有额外安装 moment、braft-editor 和 braft-extensions，再执行[运行时依赖检查](../tests/check-runtime-deps.cjs)。
3. 用 TypeScript 严格模式编译[使用方示例](../tests/consumer.tsx)，检查公共 API 和类型声明。
4. 通过 [Webpack 测试配置](../tests/bundle-consumer.cjs)构建测试页面，启动无头浏览器，在返回的 DOM 中检查各个用例的 `data-verified` 标记。

| 测试入口 | 覆盖内容 |
| --- | --- |
| `main`、`basic`、`renderers` | 高级配置面板、轻量版组件懒加载、渲染器 |
| `formula`、`visibility` | 公式编辑、字段显示联动 |
| `styles`、`inputTable`、`events` | 样式控件、表格配置、事件动作 |
| `theme`、`color`、`compatibility` | 主题、颜色、完整入口与轻量入口的交互兼容性 |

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
- **运行页面。** 消费端脚本为每个用例提供浏览器路径、HTML 文件和虚拟时间预算。浏览器使用独立的用户目录，通过 `--dump-dom` 输出页面内容，单个进程设置了 30 秒实际超时。
- **定位失败。** 预检失败时先检查 `CHROME_BIN` 和具体启动错误。若浏览器已成功返回 DOM，但用例缺少通过标记，应查看 `tests/consumer.sh` 输出的用例名和页面记录的 `data-error`。

## 7. 日常命令速查

| 目标 | 在项目根目录执行 |
| --- | --- |
| 检查内部依赖版本 | `npm run check:workspace-deps` |
| 按依赖顺序构建三个子包 | `npm run build:demo-libs` |
| 单独构建 JSONEditor 和富文本 | `npm run build2lib -w @wibetter/json-editor` |
| 单独构建 JSONEditor 轻量版 | `npm run build:basic -w @wibetter/json-editor` |
| 单独构建 JSONSchemaEditor 轻量版 | `npm run build:basic -w @wibetter/json-schema-editor` |
| 构建两个轻量入口 | `npm run build:basic --workspaces --if-present` |
| 首次启动本地 Demo | `npm run build:demo-libs && npm run dev` |
| 监听三个子包源码，重新构建并启动 Demo | `npm run dev:source` |
| 从基础库开始构建在线 Demo | `npm run build:demo-libs && npm run build` |
| 检查类型并运行项目测试 | `npm run typecheck && npm test` |
| 单独检查浏览器环境 | `node scripts/consumer-chrome.js --check` |
| 测试当前工作区打出的包 | `npm run test:consumer` |
| 在临时副本验证已提交的版本 | `npm run release:verify` |
| **正式发布到公共 npm 仓库** | **`npm run publish`** |

## 8. 维护建议

建议保留这五个脚本。新增较大的字段控件时，对照完整和轻量入口检查加载方式。调整富文本依赖时，验证两个入口能否共用预构建模块。升级子包版本时，先检查内部版本范围，再用已提交的源码执行完整发布验证。浏览器环境问题可以通过独立预检查明，避免反复运行整个构建流程。
