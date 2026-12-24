'use strict';
/**
 * 检查三个子包之间的版本依赖关系。
 * 使用阶段：依赖检查、发布
 */
const path = require('path');
const { satisfies } = require('semver');
const root = path.resolve(__dirname, '..');
const packages = require('../package.json').workspaces.map((workspace) =>
  require(path.join(root, workspace, 'package.json'))
);
const versions = new Map(packages.map(({ name, version }) => [name, version]));

for (const pkg of packages) {
  for (const section of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
    for (const [name, range] of Object.entries(pkg[section] || {})) {
      if (versions.has(name) && !satisfies(versions.get(name), range)) {
        console.error(`${pkg.name}: ${section} requires ${name}@${range}, workspace is ${versions.get(name)}`);
        process.exitCode = 1;
      }
    }
  }
}
