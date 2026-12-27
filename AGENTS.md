# AGENTS.md — Vaultica Keystone

Canonical, tool-agnostic instructions for **every** AI coding agent working in this
repository. Harness entry points all resolve here:

| Harness | Entry point |
| --- | --- |
| OpenCode | auto-loads this `AGENTS.md`; config in [`opencode.jsonc`](opencode.jsonc) |
| Claude Code | [`CLAUDE.md`](CLAUDE.md) imports this file |
| GitHub Copilot | [`.github/copilot-instructions.md`](.github/copilot-instructions.md) points here |

Claude Code and OpenCode are the **must-support** harnesses. If a harness-specific file
conflicts with this one, **this file wins**.

---

## Project

Vaultica Keystone is the design system and single source of truth (SSoT) for brand tokens,
AI context and design assets. It is consumed as a **git submodule** by `vaultica-forge`,
`vaultica-site`, `vaultica-web` (GitHub: `blinkvault-web`) and `blinkvault-mobile`, so every change
here ships to all four.

- **Stack:** TypeScript 7 (strict) · Node 24 or newer (Volta pins 24) · pnpm 10 · token build via
  `tsx`.
- **Quality:** Biome (exact version pinned in `package.json`) · markdownlint-cli2 · cspell (manual,
  not in the gate) · husky pre-commit (commitlint is installed but no `commit-msg` hook runs it).
- **Brand:** BlinkVault (product, by Vaultica) — "Dump anything. Ask anything. See the source."
  Design: "Quiet instrument" — Geist / Geist Mono, dark **blink** + light **paper** themes, sparse
  1px borders, no glow or neon, shadows only on overlays, 8px radius family. Voice: calm, clear,
  intentional. Avoid playful language, tech jargon, bulk-dump messaging and vibe-app aesthetics.
  Terms: **Vault** = user's centralized repository · **AI-ready** = the core
  promise · **Sync / Send / Drop** = the three ingestion models. Full context:
  [`ai/brand-context.md`](ai/brand-context.md).

## Setup

```bash
pnpm install && pnpm preview:install        # two lockfiles: / and /preview
pnpm check                                  # should pass on a clean clone
```

## Using the tokens

Only `dist/` is needed to consume Keystone; it is committed, so no install or build.

| You need | Use |
| --- | --- |
| Styles in a Tailwind v4 app (what the three web apps do) | `@import "…/dist/theme.css"`, then classes like `bg-vault-surface-primary`, `text-vault-accent` |
| Colors where CSS cannot reach (email, OG image, native app) | Read `tokens/vault-theme.json` (`blink` = dark, `paper` = light) |
| Spacing, type or effect values in JavaScript | `import { tokens, cssVar } from "…/dist/tokens.js"` |
| A Tailwind v3 config | `require("…/dist/tailwind.config.js")` |

Runnable examples: [`examples/use-tokens.mjs`](examples/use-tokens.mjs) (`pnpm example`) and
[`examples/tailwind-v4/`](examples/tailwind-v4/) (`pnpm example:tailwind`). Full guide:
[`docs/INTEGRATION-GUIDE.md`](docs/INTEGRATION-GUIDE.md).

Common tasks:

- **Change an app color:** edit `tokens/vault-theme.json` (both `blink` and `paper`) → `pnpm build`
  → `pnpm check` → commit `tokens/` and `dist/` together.
- **Change spacing, type or effects:** same, in the matching `tokens/*.json`.
- **Change a logo:** edit the script (`pnpm build:app-logo`, `build:logo`, `build:social`), never
  the output files.

Gotchas:

- There are two color sets. `--color-vault-*` (from `vault-theme.json`) is the current brand.
  `--color-brand-*`, `--color-semantic-*` and everything in `tokens.js` come from the older
  `tokens/colors.json`; do not use those colors in new UI.
- Consumers hash `theme.css`, `tailwind.config.js` and `tokens.js` byte for byte. `pnpm build` keeps
  unchanged files identical. `pnpm clean` followed by a build writes new timestamps and changes the
  hash, so do not commit that.
- The preview app imports `dist/theme.css` and `tokens/vault-theme.json`. `pnpm check:tokens` fails
  on hardcoded colors, retired color names or retired fonts in `preview/src/`.

## Non-negotiable rules

1. **Tokens are the source.** Change styles only in `tokens/`, then run `pnpm build`.
   Never hand-edit `dist/`.
2. **No hardcoded colors.** Use CSS variables / functional names (`vault-surface`,
   `vault-accent`); define colors in OKLCH. Meet WCAG AA contrast (4.5:1). Never use glow, neon or
   gradient fills; focus uses `--color-vault-accent-ring`.
3. **Use `pnpm`**, never npm or yarn. Biome config lives in `biome.jsonc` only — no
   separate ESLint/Prettier files.
4. **Truth docs stay in sync.** Truth docs (`docs/truth/`, mapped in `manifest.json`) must
   match the code. When `pnpm truth check` or a hook reports STALE, edit the listed sections,
   then run the printed `pnpm truth stamp ... --reason`. Never edit `truth.lock.json` and never
   stamp a doc you didn't re-read. Tooling lives in `tools/truth/`; repos carry a copy at
   `scripts/truth.mjs`.
5. **Config changes need approval** (Biome, tsconfig, commitlint).
6. **Git needs approval.** Never `git commit` or `git push` without explicit approval.
   Conventional Commits, header ≤ 100 chars: `feat | fix | docs | style | refactor | perf |
   test | build | ci | chore | revert`, e.g. `feat(tokens): add accent scale`.
7. **Ask when ambiguous** with your harness's question tool; never guess.
8. **Downstream impact.** Token or asset changes affect all four consumers — call that out, and
   remind the human that consumers must bump the submodule and their token hash.
9. **No invented facts.** Never infer business facts (legal entity, jurisdiction, location,
   currency, team, customers, prices) from language, names or terminology. Write only what the
   owner stated or a source confirms; otherwise ask, or mark it **[DECIDE]**. Vaultica's
   contracting entity is **Vaultica LLC (Wyoming, USA)**.

## Quality gates

`pnpm verify`, run locally, is the full gate. Run it before declaring a task complete (fix
failures, do not skip). GitHub Actions only runs quick checks (2-minute cap) and never deploys.
Details and release steps:
[`docs/guide/testing-and-deployment.md`](docs/guide/testing-and-deployment.md).

```bash
pnpm check           # ~15 s, offline: the steps below down to `pnpm test`
pnpm verify          # ~1 min, needs network: check + audit + build + preview app
```

| Step | Checks |
| --- | --- |
| `pnpm lint` | Biome + markdownlint |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm validate`, `pnpm check:tokens` | Token structure, required files, no copied values in the preview app |
| `pnpm check:dist` | `dist/` matches `tokens/` (writes nothing) |
| `pnpm check:truth` | Truth docs vs sources (also: `pnpm truth ...`) |
| `pnpm test` | `dist/` as consumers load it, build script, hash script, example |
| `pnpm check:audit` | Known vulnerabilities, root and preview |
| `pnpm build` | Validate + regenerate `dist/` |
| `pnpm preview:typecheck`, `example:tailwind`, `preview:build` | Preview app and Tailwind example |

There is nothing to deploy: consumers pick up a change when they bump the submodule.

Auto-fix: `pnpm lint:fix`. Prefer your harness's task runner for these checks when
available.

## Documentation layout (`docs/`)

| Folder | Purpose |
| --- | --- |
| `truth/` | Source of truth (must sync with code) |
| `plans/` | Approved plans (immutable) |
| `progress/` | Implementation tracking |
| `guide/` | How-to guides |
| `backlog/` | Future proposals |

## Agent assets

Agent-facing brand context lives in [`ai/`](ai/) (`brand-context.md`,
`component-patterns.md`, `personality.md`, …). Read the relevant file on demand; do not
load all of them.

## Model routing (cost-balanced)

Use the cheapest tier that does the job reliably; escalate on failure, not by default.

| Tier | Use for | Claude Code | OpenCode |
| --- | --- | --- | --- |
| **Opus** | Token-system and brand architecture decisions; changes that ripple into all consumers | `opus` | `anthropic/claude-opus-5-5` |
| **Sonnet** (default) | Token edits, scripts, docs, reviews, everyday implementation | `sonnet` | `anthropic/claude-sonnet-5-5` |
| **Haiku** | Read-only exploration, grep, summaries, contrast/lint triage, mechanical edits | `haiku` | `anthropic/claude-haiku-5-5` |

Run the main session on Sonnet. Opus decides, Sonnet builds. Escalate once: thin Haiku
result → Sonnet; Sonnet fails twice → Opus with a failure summary. Claude Code: pass
`model` on the Agent tool. OpenCode: `explore` is pinned to Haiku in `opencode.jsonc`.
