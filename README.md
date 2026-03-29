# Obsidian Plugin Starter

一个最小可用的 Obsidian 插件脚手架（TypeScript）。

## 开始

```bash
cd obsidian-plugin-starter
npm install
npm run build
```

构建后会生成：
- `main.js`
- `manifest.json`

## 开发模式

```bash
npm run dev
```

## 安装到 Obsidian

把以下文件复制到你的 vault：

```text
<Vault>/.obsidian/plugins/obsidian-plugin-starter/
```

需要的文件：
- `main.js`
- `manifest.json`

如果你要发布插件，通常还会补一个：
- `styles.css`（可选）

## 当前功能

插件加载后会：
- 弹一个 loaded 提示
- 注册一个命令：`Say hello`

你可以在 Obsidian 的命令面板里执行它。

## Notes

Initial scaffold generated locally.
