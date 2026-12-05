module.exports = {
  // demo 也会转译 node_modules。让 Babel 按源文件的模块语法选择 helper 的导入方式，
  // 使 PostCSS 等 CommonJS 依赖可以继续用 module.exports 导出，ESM 入口则保留 import。
  sourceType: 'unambiguous',
};
