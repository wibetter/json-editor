const path = require('node:path');
const webpack = require('webpack');

webpack({
  context: process.cwd(),
  mode: 'development',
  entry: './consumer-browser.js',
  output: { path: path.resolve('dist') },
  devtool: false,
  module: { rules: [{ test: /\.css$/, type: 'asset/source' }] },
}, (error, stats) => {
  if (error || stats.hasErrors()) {
    console.error(error || stats.toString({ all: false, errors: true }));
    process.exitCode = 1;
  }
});
