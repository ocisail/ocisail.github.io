# ocisail.github.io

[English](./README.md) | 简体中文

**[`ocisail/ocisail`](https://github.com/ocisail/ocisail)** 官方网站、交互式目标仓库与 `gh` 加密触发命令工作台，以及 `/llms.txt` AI 上下文规范站点。

- **在线官网**：https://ocisail.github.io/
- **AI 规范文件（`llms.txt`）**：https://ocisail.github.io/llms.txt
- **核心工具仓库**：https://github.com/ocisail/ocisail

## 技术架构与亮点

- **成熟现代开发者模板架构**：基于 **Vite 6 + React 19 + TypeScript + Tailwind CSS v4 + Lucide Icons** 构建，编译产出带内容哈希的静态包（`dist/assets/index-[hash].css` 与 `js`），彻底杜绝 GitHub Pages 浏览器旧缓存导致的样式错乱。
- **交互式 OCI 命令工作台**：与核心引擎 `src/reference.rs` 1:1 对齐的解析器，支持 9 类主流仓库预设、行内 `=>` 简写、实时层级规范校验与可读长参数命令一键复制。
- **右上角零重排 8 语种下拉切换**：基于原生 Top-Layer Popover 与 CSS Anchor Positioning 实现，自动探测用户浏览器语言并默认回退展示**简体中文**，支持**简体中文、繁體中文、English、日本語、한국어、Español、Français、Deutsch** 切换且页面零重排。
- **统一标准 `/llms.txt`**：仅保留唯一的标准 `/llms.txt` AI 编程助手规范文件。

## 本地开发与构建

```bash
npm install
npm run dev
npm run build
```

## 开源协议

[MIT](./LICENSE)
