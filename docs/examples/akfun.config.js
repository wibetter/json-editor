// 下载工程的工作区已经包含编译后的编辑器。仅对示例源码执行 Babel，避免再次编译
// node_modules 中的 CommonJS 模块，导致同一个文件混用 ESM 导入和 module.exports。
const fs = require('node:fs');
const path = require('node:path');
const entry = { index: './main.jsx' };
const projectDir = fs.readdirSync(__dirname)
  .filter(file => /\.jsx?$/.test(file) && file !== 'akfun.config.js')
  .map(file => path.join(__dirname, file));

// 开发服务器注入调试脚本，生产页面通过相对路径加载资源，方便部署在子目录。
module.exports = {
  webpack: {
    template: path.resolve(__dirname, 'index.html'),
    projectDir,
    // AKFun 的开发服务器默认只按 require 查找模块。保留浏览器条件，让开发和生产
    // 都使用可分块的编辑器入口，并让 React 18 选用无需 Node.js 内置模块的 HTML 序列化器。
    resolve: { conditionNames: ['browser', '...'] },
  },
  dev: { entry, port: 8080, assetsPublicPath: '/', autoOpenBrowser: true },
  build: { entry, assetsPublicPath: './', assetsRoot: path.resolve(__dirname, 'dist') },
};
