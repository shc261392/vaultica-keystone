# Vaultica Keystone

Single Source of Truth for the **BlinkVault** brand. Design tokens, AI context, and assets.

## Brand Architecture

| Entity          | Role                                      | Example                        |
| --------------- | ----------------------------------------- | ------------------------------ |
| **Vaultica**    | The company/team name                    | "© 2026 Vaultica"                |
| **BlinkVault** | The product name (official, legal, SEO)  | "Welcome to BlinkVault"         |
| **Blink**       | Brand shorthand in the product promise   | "AI-ready in a Blink"            |

## Quick Start

```bash
npm install -g @biomejs/biome@2.6.12   # Linter, installed as a system binary
pnpm install && pnpm preview:install   # Node 24 or newer, pnpm 10
pnpm check                             # Quick checks, about 15 seconds
pnpm build                             # Build tokens
pnpm preview                           # Preview brand assets
```

Coding agents: read [`AGENTS.md`](AGENTS.md) first. Runnable examples are in [`examples/`](examples/).

## Structure

```text
tokens/         Design tokens (colors, typography, spacing)
ai/             AI context files for consistent generation
assets/logos/   Brand logos (SVG)
dist/           Generated CSS and JS
preview/        Next.js preview app
scripts/        Build and validation scripts (truth.mjs checks docs/truth)
examples/       Runnable consumer examples
tests/          Tests for dist/ and the scripts
tools/truth/    Canonical truth-docs tooling, synced to the other repos
```

## Usage

### In a Project

Add as a Git submodule:

```bash
git submodule add https://github.com/shc261392/vaultica-keystone.git
```

Import the CSS:

```css
@import "vaultica-keystone/dist/theme.css";
```

**See [Integration Guide](docs/INTEGRATION-GUIDE.md)** for complete setup instructions including:

- Tailwind CSS v4 (and v3) setup
- Tokens in JavaScript
- Logos, favicon and app icons
- Checking the submodule version and token hash

### For AI Assistants

Point Copilot/Cursor to `ai/brand-context.md` for styling context.

## Commands

| Command             | Description              |
| ------------------- | ------------------------ |
| `pnpm run build`    | Build tokens to dist/    |
| `pnpm run validate` | Validate token structure |
| `pnpm run preview`  | Start preview app        |
| `pnpm check`        | Quick checks, offline    |
| `pnpm verify`       | Full gate, run by hand   |

Testing and release steps: [Testing and Deployment](docs/guide/testing-and-deployment.md).

## Brand Summary

- **Product**: BlinkVault. Tagline: "Dump anything. Ask anything. See the source." (source:
  `vaultica-web/src/lib/brand.ts`)
- **Design**: "Quiet instrument" - calm and tool-like. Sparse 1px borders, no glow or neon,
  shadows only on overlays, an 8px radius family.
- **Type**: Geist and Geist Mono.
- **Themes**: dark **blink** (surface `#0E1013`, accent `#3CC8D0`) and light **paper**
  (accent `#0A7C86`). Users choose System, Blink or Paper.
- **Focus**: a text field owns its focus ring - accent border plus a 3px halo
  (`--color-vault-accent-ring`).
- **Patterns**: see [`ai/component-patterns.md`](ai/component-patterns.md).
- **Social kit**: [`assets/social/`](assets/social/README.md) (avatar, X header, Reddit banner and
  icon, link card), rebuilt with `pnpm build:social`.
