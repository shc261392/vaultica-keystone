# Testing and deployment

Checks and releases are done by hand with `package.json` scripts. GitHub Actions
(`.github/workflows/ci.yml`) only runs quick checks, each job capped at 2 minutes. It never deploys.

## Prerequisites

- Node 24 or newer (Volta pins 24.24.0) and pnpm 10 (`packageManager` in `package.json`).
- Biome 2.6.12 as a system binary (`npm install -g @biomejs/biome@2.6.12` or
  `brew install biome`); it is not an npm dependency.
- Dependencies: `pnpm install` and, for the preview app, `pnpm preview:install`.
- Network access for `pnpm check:audit`.

## Quick check

```bash
pnpm check
```

About 15 seconds, offline, writes nothing. Run it while working.

## Full test gate

```bash
pnpm verify
```

About a minute. It runs, in order and stopping at the first failure:

1. `pnpm check`:
   1. `pnpm lint` (Biome and markdownlint)
   2. `pnpm typecheck`
   3. `pnpm validate` (token structure)
   4. `pnpm check:tokens` (token JSON syntax and required files)
   5. `pnpm check:dist` (`dist/` matches `tokens/`)
   6. `pnpm check:truth` (`node scripts/truth.mjs check`: truth docs vs sources via
      `manifest.json` and `truth.lock.json`; fix a STALE doc, then
      `pnpm truth stamp <doc> --reason "..."`)
   7. `pnpm test` (`dist/` as consumers load it, the build and hash scripts, the example)
2. `pnpm check:audit` (root and preview, moderate and above, needs network). Use this name:
   `pnpm audit` runs pnpm's own command and covers only the root.
3. `pnpm build` (validate, then regenerate `dist/`)
4. `pnpm preview:typecheck` (preview app `tsc --noEmit`)
5. `pnpm example:tailwind` (compiles the Tailwind v4 consumer example)
6. `NODE_ENV=production pnpm preview:build`, then confirms `preview/.next` exists

Run any step on its own while iterating. Auto-fix lint with `pnpm lint:fix`.

## Deployment

Keystone has no deploy target. It is consumed as a git submodule by `vaultica-forge`,
`vaultica-site`, `vaultica-web` (GitHub: `blinkvault-web`) and `blinkvault-mobile`.

Release here:

1. `pnpm verify`
2. Commit `tokens/` and the rebuilt `dist/` together, and push.

Then in each consumer repo:

```bash
git submodule update --remote vaultica-keystone
pnpm check:tokens:update        # only where a .keystone-hash file exists
git add vaultica-keystone .keystone-hash
```

## Database migrations

None. This repo has no database.

## Secrets

None. No script here needs credentials. `pnpm check:audit` uses the public npm registry.

## What GitHub Actions runs

| Job in `ci.yml` | Same as running |
| --- | --- |
| `check` (Node 24 and 26) | `pnpm check` |
| `preview` | `pnpm preview:typecheck`, `pnpm example:tailwind`, `pnpm preview:build` |

`pnpm check:audit` is not in CI: a new advisory would fail every pull request without any code
change. Run it by hand through `pnpm verify`.

`docs/github-workflows/keystone-check.yml` is a template for public consumer repos, not a workflow
of this repo. Private repos run the two scripts by hand instead.
