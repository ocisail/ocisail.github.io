# docker-sync-site

[English](./README.md) | 简体中文

**[`coinwive/docker-sync`](https://github.com/coinwive/docker-sync)** 的官方中英双语介绍网站、交互式目标仓库简写映射与 `gh` 命令生成器，以及 `/llm.txt` AI 上下文提示词托管站点。

- **在线官网**：https://coinwive.github.io/docker-sync-site/
- **AI 提示词（`llm.txt`）**：https://coinwive.github.io/docker-sync-site/llm.txt
- **核心工具仓库**：https://github.com/coinwive/docker-sync

## 站点亮点

- **交互式目标仓库与简写生成器**：在浏览器端 1:1 还原 `docker-sync` 的 OCI 镜像引用解析、仓库预设展开（`dockerhub`、`ghcr`、`swr:<region>`、`acr:<region>`、`ecr:...`、自定义 Harbor 域名等）与层级校验，实时生成可一键复制的 `docker-sync dispatch`（`gh` 加密换仓触发）、本地 CLI、`images.txt` 规则与 GitHub Actions 表单参数。
- **中英双语与自适应明暗主题**：支持一键切换中英文（支持 `?lang=zh` / `?lang=en`）及系统级明暗色模式。
- **零构建依赖静态架构**：纯语义化 HTML5、现代 CSS（`light-dark()`、`@container` 响应式表格）与原生 ES Module，自动部署至 GitHub Pages。

## 本地预览

```bash
python3 -m http.server 8080
```

## 开源协议

[MIT](./LICENSE)
