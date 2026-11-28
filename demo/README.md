## 本地源码联调

在根目录运行 `npm ci` 按仓库锁文件安装依赖，然后运行 `npm run dev:source`。首次启动和修改子包源码后，命令会依次构建 JSONUtils、JSONEditor、SchemaEditor，再启动根 Demo。构建会更新子包的本地发布产物。

要验证已有的打包产物，运行 `npm run dev`。
