const path = require('node:path');
const webpack = require('webpack');

webpack({
  context: process.cwd(),
  mode: 'development',
  entry: { color: './consumer-color.js', theme: './consumer-theme.js', main: './consumer-browser.js', basic: './consumer-basic.js', formula: './consumer-formula.js', visibility: './consumer-visibility.js', styles: './consumer-style.js', inputTable: './consumer-input-table.js', events: './consumer-event-action.js' },
  output: { path: path.resolve('dist') },
  devtool: false,
  module: { rules: [{ test: /\.css$/, type: 'asset/source' }] },
}, (error, stats) => {
  if (error || stats.hasErrors()) {
    console.error(error || stats.toString({ all: false, errors: true }));
    process.exitCode = 1;
  }
});
