# DevOps Configuration

## Pinned Versions

| Package | Pinned Version | Reason | Issue Link |
|---------|----------------|--------|------------|
| pnpm | 10.34.10 | Newest 10.x. pnpm 11+ stops reading the `pnpm` field of `package.json`, and the consumer repos are on 10 | — |
| katex (override, `package.json` `pnpm.overrides`) | ^0.18.2 | Fixes a low advisory in `markdownlint-cli2`'s dependency tree; remove it once `pnpm audit` is clean without it | — |

## CI/CD

None. `.github/workflows/ci.yml` is a manual no-op. The gate is `pnpm verify`, run locally; see
`docs/guide/testing-and-deployment.md`.

## Tool Versions

| Tool | Version | Notes |
|------|---------|-------|
| Node.js | 24.24.0 | Via Volta. `engines` allows 24 and newer |
| Biome | latest | System binary |
| TypeScript | ^7.1.2 | Type check only; `tsx` runs the scripts |
| Markdownlint | cli2 ^0.25.0 | Markdown linting |
| @resvg/resvg-js | 2.6.2 | Renders the social kit PNGs (`pnpm build:social`) and the Vaultica logo, icon and Stripe PNGs (`pnpm build:logo`), and the BlinkVault app mark and icons (`pnpm build:app-logo`) |

## Git Hooks

Husky (`prepare` runs `husky`) installs `.husky/pre-commit`, which runs `lint-staged` and then
`node scripts/truth.mjs check --staged`. The second step blocks a commit that stages a source
change without the matching `docs/truth/truth.lock.json` update. Agent hooks for the same check
live in `.claude/settings.json` and `.opencode/plugins/truth.ts`.

There is no `commit-msg` hook (removed upstream in af610a2 and b58c351). Conventional Commits are by
convention; `commitlint.config.ts` stays available via `pnpm exec commitlint`.
