## 本地源码联调

在根目录运行 `npm ci` 按仓库锁文件安装依赖，然后运行 `npm run dev:source`。首次启动和修改子包源码后，命令会依次构建 JSONUtils、JSONEditor、SchemaEditor，再启动根 Demo。构建会更新子包的本地发布产物。

要验证已有的打包产物，运行 `npm run dev`。

## 发布校验

在仓库根目录运行 `npm run release:verify`。命令在临时目录检出当前 `HEAD`，按锁文件安装依赖，重新构建三个库和 Demo，再用相同的 tarball 执行消费者编译与浏览器回归。需要 Chrome，可通过 `CHROME_BIN` 指定可执行文件。输出包含源码提交、包版本及各 tarball 的 SHA-512 摘要。

确认待发布的版本与源码已提交后，运行 `npm run publish`。命令重新执行上述验证，检查 npm 上已有版本的摘要，并按 JSONUtils、JSONEditor、SchemaEditor 的顺序发布已验证的 tarball。
