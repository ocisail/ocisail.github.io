# Design System — ocisail.github.io

## Visual World: Machined Blueprint & Dual-Engine Telemetry Deck

Inspired by Tailwind CSS v4's structural drafting rails and modern Product Hunt flagship engineering tools (`conjuro.app`, `grindapp.io`, `playyy.ai`), `ocisail.github.io` treats the landing surface as an **architectural drafting blueprint housing live machined execution consoles**.

## Structural Grammar

- **Full-Bleed Horizontal Datum Lines**: Every section band is bounded by crisp `1px` edge-to-edge horizontal hairlines (`--grid-line`), grounding the vertical rhythm across the full viewport width.
- **Flanking Blueprint Hatch Rails (`.bp-shell` / `.bp-gutter`)**: On `>= 48rem` viewports, content locks inside continuous `1px` vertical structural rails flanked by `16px–22px` 315° diagonal hatched gutters (`--hatch-line`) with precision `+` intersection crosshairs at primary datum crossings. Below `48rem`, gutters collapse cleanly so `320px` mobile viewports receive 100% content width with zero horizontal overflow.
- **Double-Bezel Stage Chambers (`.bezel-frame`)**: Interactive terminals, mode switchers, and split workbenches sit inside a `6px` machined outer bezel (`--bezel-bg`, `1px` `--border-subtle`, subtle top highlight) framing a dark obsidian inner chamber (`.terminal-surface`) with a fine radial dot-matrix field.
- **Flush Hairline Feature Matrix**: Architecture capabilities render inside a flush shared-border 12-column blueprint matrix (`1px` internal hairlines) with embedded topology and manifest diagrams rather than repetitive floating icon cards.

## Typography

- **Primary UI & Display**: Self-hosted `Geist Variable` WOFF2 paired with CJK system fallbacks (`PingFang SC`, `Noto Sans CJK SC`, `Noto Sans JP`, `Noto Sans KR`) and `font-size-adjust: from-font` for visually stable zero-CLS rendering.
- **Code, Flags & OCI References**: Self-hosted `Geist Mono Variable` WOFF2 with `font-variant-numeric: tabular-nums` and `font-size-adjust: from-font`.
- **Hierarchy Discipline**: Headings lead directly via scale (`clamp()` bounded within 2.5× min-to-max for WCAG 1.4.4 200% zoom) and weight (`800` tracking `-0.038em`), with zero eyebrow/kicker pills above headings and zero gradient text.

## Dual-Theme OKLCH Color System

- **Light Mode (Optical Drafting Paper)**: Cool alabaster ground (`oklch(98.5% 0.003 248)`), pure elevated drafting sheet (`oklch(100% 0 0)`), deep slate ink (`oklch(16.2% 0.026 256)`), high-contrast cobalt-cyan primary accent (`oklch(45.5% 0.182 250)`), warm amber mapping signal (`oklch(48% 0.145 54)`).
- **Dark Mode (Obsidian Telemetry Deck)**: Deep slate-obsidian canvas (`oklch(11.6% 0.018 258)`), machined surface (`oklch(15.2% 0.021 258)`), ice-cyan primary signal (`oklch(77.5% 0.145 220)`), warm amber (`oklch(80% 0.152 72)`), verified digest emerald (`oklch(81.5% 0.14 162)`).
- **Zero-Reflow 8-Language Top-Layer Picker**: Fixed-width header trigger (`108px` mobile / `122px` desktop) anchored via CSS Anchor Positioning (`position-area: block-end span-inline-start`) in the browser Top Layer (`popover="auto"`), guaranteeing `0.00px` layout shift across all 8 languages.
