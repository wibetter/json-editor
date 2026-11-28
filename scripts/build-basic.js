'use strict';

const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { rollup } = require('rollup');
const { transform } = require('@svgr/core');

async function build() {
  const cwd = process.cwd();
  const config = ts.readConfigFile('tsconfig.json', ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, cwd);
  const src = path.join(cwd, 'src');
  const bundle = await rollup({
    input: path.join(src, 'main.tsx'),
    plugins: [{
      name: 'workspace-source',
      resolveId(id, importer) {
        if (!importer) return id;
        if (importer.startsWith('\0cjs-default:')) return { id, external: true };
        if (['react-ace', 'braft-editor', 'braft-extensions/dist/color-picker', 'braft-extensions/dist/table'].includes(id)) {
          return '\0cjs-default:' + (id.startsWith('braft-extensions/') ? id + '.js' : id);
        }
        if (id === '@wibetter/json-editor') return { id: id + '/esm/basic.mjs', external: true };
        if (/^(lodash|ace-builds|braft-extensions)\//.test(id) && !path.extname(id)) id += '.js';
        if (!id.startsWith('.') && !id.startsWith('$')) return { id, external: true };
        // Local renderer styles are already in lib/index.css.
        if (id.endsWith('.scss')) return '\0local-styles';
        if (id === '$renderers/index') return path.join(src, 'renderers/basic.ts');
        if (/^\$components\/JsonView(?:\/index)?$/.test(id)) return path.join(src, 'components/JsonView/lazy.tsx');
        if (id.startsWith('$assets/') && id.endsWith('.svg')) return path.join(src, id.slice(1));
        const found = ts.resolveModuleName(id, importer, options, ts.sys).resolvedModule;
        if (!found) this.error('Cannot resolve ' + id + ' from ' + importer);
        return found.resolvedFileName;
      },
      load(id) {
        if (id.startsWith('\0cjs-default:')) {
          const name = JSON.stringify(id.slice('\0cjs-default:'.length));
          return `import value from ${name}; export default value && value.__esModule ? value.default : value;`;
        }
        if (id === '\0local-styles') return '';
        if (id.endsWith('.svg')) return transform.sync(fs.readFileSync(id, 'utf8'), { plugins: ['@svgr/plugin-jsx'] }, { componentName: 'Icon' });
      },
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
      banner: (chunk) => chunk.isEntry ? "import '../lib/index.css';" : '',
    });
    fs.writeFileSync(path.join(dir, 'basic.d.mts'), "export * from '../index.js';\nexport { default } from '../index.js';\n");
  } finally {
    await bundle.close();
  }
}
build().catch((error) => { console.error(error); process.exitCode = 1; });
