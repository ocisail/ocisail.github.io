# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers, DevOps engineers, and platform teams migrating multi-architecture OCI container images across public cloud and private registries—frequently from laptops or workstations without a local Docker daemon or with restricted upstream network connectivity, as well as from intranet bastions or CI runners with Docker installed.

## Product Purpose

`ocisail` eliminates repetitive manual GitHub Secret editing, architecture mismatch failures (`no matching manifest for linux/arm64`), and local Docker dependencies when synchronizing container images across Docker Hub, GHCR, Quay, Harbor, Alibaba Cloud ACR, Huawei Cloud SWR, Tencent TCR, AWS ECR, Google Artifact Registry, and private registries.

## Positioning

A dual-engine multi-architecture OCI image migrator uniting zero-local-Docker GitHub Actions cloud execution (`ocisail dispatch` and pure `gh` CLI) with a single zero-dependency Rust binary capable of direct local/intranet transfers (`ocisail sync`), backed by strict 4-tuple OCI normalization and `=>` shorthand inheritance.

## Operating Context

- Laptops without local Docker running: trigger cloud transfers via `ocisail dispatch` (1-line prebuilt binary install, auto-forking `<user>/ocisail` and encrypting secrets via `gh`) or zero-install `gh workflow run` / GitHub Actions web UI.
- Servers, CI runners, and air-gapped intranet bastions with Docker: execute direct multi-arch `manifest inspect` + `--amend` transfers via `ocisail sync`.
- AI coding assistants consume `/llms.txt` to generate environment-appropriate commands.

## Capabilities and Constraints

- Zero external Rust crates (`std` only); precompiled binaries published on GitHub Releases and installable via `/install.sh`.
- Client-side LibSodium secret encryption via `gh secret set`; passwords piped via `stdin`.
- Official website hosts interactive 1:1 OCI reference validation, 8-language zero-reflow localization (browser language detection defaulting to `zh-CN`), `/llms.txt`, and `/install.sh`.

## Brand Commitments

- Name: `ocisail` (`https://github.com/ocisail/ocisail`, `https://ocisail.github.io/`).
- Readable long CLI flags by default across docs, Command Studio, and `/llms.txt`.
- Only `/llms.txt` is exposed for AI assistants (no legacy `/llm.txt`).

## Evidence on Hand

- Live Rust engine (`src/reference.rs`, `src/manifest.rs`, `src/sync.rs`, `src/gh.rs`, `src/config.rs`) with 16 deterministic unit tests.
- Hardened GitHub Actions workflows (`.github/workflows/sync.yml`, `.github/workflows/release.yml`, `.github/workflows/ci.yml`).
- No fabricated customer logos, testimonials, pricing tiers, or throughput benchmarks.

## Product Principles

1. Cloud-first when local Docker is absent; direct single-binary execution when local or intranet Docker is present.
2. Strict OCI 4-tuple validation before any network or workflow side effect.
3. Zero-UI credential switching with cryptographic hygiene (`gh secret set` + `stdin`).
4. Self-explanatory long flags paired with concise `=>` target inheritance.
