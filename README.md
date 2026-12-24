# ocisail.github.io

English | [简体中文](./README.zh-CN.md)

Official website, interactive OCI target & `gh` dispatch Command Studio, and `/llms.txt` host for **[`ocisail/ocisail`](https://github.com/ocisail/ocisail)**.

- **Live Website**: https://ocisail.github.io/
- **AI Specification (`llms.txt`)**: https://ocisail.github.io/llms.txt
- **CLI & Action Repository**: https://github.com/ocisail/ocisail

## Stack & Highlights

- **Modern Developer Template Architecture**: Built with **Vite 6 + React 19 + TypeScript + Tailwind CSS v4 + Lucide Icons**, outputting content-hashed production bundles (`dist/assets/index-[hash].css` & `js`) so GitHub Pages deployments never suffer from stale browser CSS caches.
- **Interactive OCI Command Studio**: Client-side TypeScript mirror of `ocisail` `src/reference.rs` supporting all 9 cloud registry presets, inline `=>` shorthands, hierarchy validation, and readable long-flag command generation (`gh Dispatch`, `gh-sync.sh`, `Local CLI`, `images.txt`, `Actions UI`).
- **Zero-Reflow 8-Language Dropdown**: Top-layer Popover + CSS Anchor Positioning language switcher supporting **简体中文 (default fallback)**, **繁體中文**, **English**, **日本語**, **한국어**, **Español**, **Français**, and **Deutsch**, with automatic `navigator.languages` detection and zero layout shift.
- **Single Standard `/llms.txt`**: Consolidated AI assistant system prompt and CLI specification served at `/llms.txt`.

## Local Development

```bash
npm install
npm run dev
npm run build
```

## License

[MIT](./LICENSE)
