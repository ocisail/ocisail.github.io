# docker-sync-site

English | [简体中文](./README.zh-CN.md)

Official bilingual documentation website, interactive OCI mapping & `gh` dispatch command builder, and `/llm.txt` host for **[`coinwive/docker-sync`](https://github.com/coinwive/docker-sync)**.

- **Live Website**: https://coinwive.github.io/docker-sync-site/
- **AI Prompt (`llm.txt`)**: https://coinwive.github.io/docker-sync-site/llm.txt
- **CLI & Action Repository**: https://github.com/coinwive/docker-sync

## Features

- **Interactive Target & Shorthand Builder**: Live client-side OCI reference parser matching `docker-sync` v0.2 (`dockerhub`, `ghcr`, `swr:<region>`, `acr:<region>`, `ecr:<account>.<region>`, `gar:<location>`, custom Harbor/Registry domains) with real-time hierarchy validation and one-click copyable `docker-sync dispatch` (`gh`), local CLI, `images.txt`, and GitHub Actions inputs.
- **Full Bilingual Support**: Instant English / 简体中文 switching (`?lang=en` / `?lang=zh`).
- **Zero-Dependency Static Architecture**: Pure semantic HTML, modern Baseline CSS (`light-dark()`, `@container` responsive tables, Invoker Commands progressive copy), and vanilla ES module JavaScript—deploys to GitHub Pages in seconds.

## Local Preview

Serve the root directory with any static HTTP server:

```bash
python3 -m http.server 8080
```

## License

[MIT](./LICENSE)
