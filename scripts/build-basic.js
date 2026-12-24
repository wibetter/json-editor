'use strict';
/**
 * 构建支持按需加载的轻量版编辑器。
 * 使用阶段：构建、发布
 * 核心作用是为 JSONEditor 和 JSONSchemaEditor 构建一套支持按需加载的轻量版 ESM 产物，减少编辑器首次加载时需要引入的 JavaScript 代码。
 */
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { rollup } = require('rollup');
const { transform } = require('@svgr/core');

/**
 * 读取当前工作区的 TypeScript 配置并构建轻量 ESM 入口。
 * 输出主入口、按需加载分块及类型转发声明，结束时关闭 Rollup bundle。
 */
async function build() {
  const cwd = process.cwd();
  const config = ts.readConfigFile('tsconfig.json', ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, cwd);
  const src = path.join(cwd, 'src');
  const bundle = await rollup({
    input: path.join(src, 'main.tsx'),
    plugins: [{
      name: 'workspace-source',
      /**
       * 解析工作区别名和本地资源，对轻量入口使用按需渲染器。
       * 外部依赖保留包导入，部分 CommonJS 控件通过虚拟模块适配默认导出。
       */
      resolveId(id, importer) {
        if (!importer) return id;
        if (importer.startsWith('\0cjs-default:')) return { id, external: true };
        if (id === './braft') return { id: '../lib/rich-text.js', external: true };
        if (id === 'react-ace') return '\0cjs-default:' + id;
        if (id === '@wibetter/json-editor') return { id: id + '/esm/basic.mjs', external: true };
        if (/^(lodash|ace-builds)\//.test(id) && !path.extname(id)) id += '.js';
        if (!id.startsWith('.') && !id.startsWith('$')) return { id, external: true };
        // Local renderer styles are already in lib/index.css.
        if (id.endsWith('.scss')) return '\0local-styles';
        if (id === '$renderers/index') return path.join(src, 'renderers/basic.ts');
        if (id === '$customRenderers/EventAction') return path.join(src, 'customRenderers/EventAction/lazy.ts');
        if (/^\$components\/JsonView(?:\/index)?$/.test(id)) return path.join(src, 'components/JsonView/lazy.tsx');
        if (id.startsWith('$assets/') && id.endsWith('.svg')) return path.join(src, id.slice(1));
        const found = ts.resolveModuleName(id, importer, options, ts.sys).resolvedModule;
        if (!found) this.error('Cannot resolve ' + id + ' from ' + importer);
        return found.resolvedFileName;
      },
      /**
       * 按虚拟模块标记返回 CommonJS 默认导出适配或空样式模块。SVG 文件转换为 React 图标源码。
       */
      load(id) {
        if (id.startsWith('\0cjs-default:')) {
          const name = JSON.stringify(id.slice('\0cjs-default:'.length));
          return `import value from ${name}; export default value && value.__esModule ? value.default : value;`;
        }
        if (id === '\0local-styles') return '';
        if (id.endsWith('.svg')) return transform.sync(fs.readFileSync(id, 'utf8'), { plugins: ['@svgr/plugin-jsx'] }, { componentName: 'Icon' });
      },
      /**
       * 把 TypeScript、TSX 和已转换的 SVG 源码转成 Rollup 可处理的 ES 模块。
       * 其余文件交给 Rollup 按常规方式处理。
       */
      transform(code, id) {
        if (!/\.(?:tsx?|svg)$/.test(id)) return null;
        return ts.transpileModule(code, {
          fileName: id.endsWith('.svg') ? id + '.tsx' : id,
          compilerOptions: { ...options, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2017 },
        }).outputText;
      },
    }],
  });
  try {
    const dir = path.join(cwd, 'esm');
    fs.rmSync(dir, { recursive: true, force: true });
    await bundle.write({
      dir, format: 'es', entryFileNames: 'basic.mjs', chunkFileNames: '[name]-[hash].mjs',
      /**
       * 仅为主入口注入已有的全量样式，供轻量入口和按需控件共用。
       */
      banner: (chunk) => chunk.isEntry ? "import '../lib/index.css';" : '',
    });
    fs.writeFileSync(path.join(dir, 'basic.d.mts'), "export * from '../index.js';\nexport { default } from '../index.js';\n");
  } finally {
    await bundle.close();
  }
}
build().catch((error) => { console.error(error); process.exitCode = 1; });
