const path = require('node:path');
const webpack = require('webpack');

webpack({
  context: process.cwd(),
  mode: 'development',
  entry: { renderers: './consumer-renderers.js', compatibility: './consumer-compatibility.js', color: './consumer-color.js', theme: './consumer-theme.js', main: './consumer-browser.js', basic: './consumer-basic.js', formula: './consumer-formula.js', visibility: './consumer-visibility.js', styles: './consumer-style.js', inputTable: './consumer-input-table.js', events: './consumer-event-action.js' },
  plugins: [new webpack.DefinePlugin({
    USE_CREATE_ROOT: JSON.stringify(require(path.resolve('node_modules/react/package.json')).version.startsWith('18.')),
  })],
  output: { path: path.resolve('dist') },
  devtool: false,
  module: {
    rules: [{
      test: /\.css$/,
      oneOf: [
        // 开关的基础样式必须由编辑器入口自行引入。
        { test: /[\\/]rc-switch[\\/]/, use: require.resolve('./inject-css.cjs') },
        { type: 'asset/source' },
      ],
    }],
  },
}, (error, stats) => {
  if (error || stats.hasErrors()) {
    console.error(error || stats.toString({ all: false, errors: true }));
    process.exitCode = 1;
  }
});
