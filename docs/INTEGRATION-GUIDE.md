# Vaultica Keystone Integration Guide

How to use Keystone's design tokens, logos and icons in another project. `dist/` is committed, so a
consumer never has to install or build Keystone.

## Quick start (Tailwind CSS v4)

This is how `vaultica-site`, `vaultica-forge` and `vaultica-web` use it.

```bash
git submodule add https://github.com/shc261392/vaultica-keystone.git
```

```css
/* src/app/globals.css: adjust the path to where the submodule is */
@import "tailwindcss";
@import "../../vaultica-keystone/dist/theme.css";
```

That is all. `theme.css` contains a Tailwind `@theme` block, so classes such as these work with no
`tailwind.config` file:

```html
<div class="rounded-md border border-vault-border-default bg-vault-surface-secondary p-6">
  <p class="text-vault-text-secondary">Card text</p>
  <button class="bg-vault-accent text-vault-accent-fg hover:bg-vault-accent-hover">Save</button>
</div>
```

A complete version that the checks compile is in [`examples/tailwind-v4/`](../examples/tailwind-v4/).

### Themes

Dark **blink** is the default. For the light **paper** theme set `<html data-theme="paper">`. To make
Tailwind's `dark:` follow the active theme, set `data-theme="blink"` for dark and add:

```css
@custom-variant dark (&:where([data-theme='blink'], [data-theme='blink'] *));
```

### Which variables to use

| Prefix | Source | Use |
| --- | --- | --- |
| `--color-vault-*`, `--color-cta-*`, `--color-cite-*` | `tokens/vault-theme.json` | Current brand colors, both themes |
| `--radius-*`, `--shadow-*`, `--font-*` (in `@theme`) | `tokens/vault-theme.json` | Current radius, shadow and font |
| `--spacing-*`, `--typography-*`, `--effects-*`, `--sizing-*` | other `tokens/*.json` | Scales |
| `--color-brand-*`, `--color-semantic-*`, `--color-primitive-*` | `tokens/colors.json` | Older colors, kept so existing code works. Not for new UI |

Fonts are named, not loaded: the app loads Geist and Geist Mono itself.

## Tokens in JavaScript

```js
import { cssVar, tokens } from "./vaultica-keystone/dist/tokens.js";

tokens.spacing_4; // "1rem"
cssVar("spacing_0_5"); // "var(--spacing-0_5)"
```

Types are in `dist/tokens.d.ts` (`import type { TokenName } from ".../dist/tokens.js"`).

`tokens.js` does not contain the current `--color-vault-*` colors. Where CSS cannot reach (email, OG
images, native apps) read them from `tokens/vault-theme.json`, as
[`examples/use-tokens.mjs`](../examples/use-tokens.mjs) does.

## Tailwind CSS v3

```js
// tailwind.config.js, plus an @import of dist/theme.css before the @tailwind directives
const vaultica = require("./vaultica-keystone/dist/tailwind.config.js");

module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { ...vaultica.theme.extend } },
};
```

This config uses the older `--color-semantic-*` colors. Prefer Tailwind v4.

## Logos and icons

All files are in `assets/logos/`; see its [README](../assets/logos/README.md) for the full list and
the usage rules.

| File | Use |
| --- | --- |
| `mark.svg`, `mark-mono.svg` | BlinkVault mark |
| `wordmark-light.svg`, `wordmark-dark.svg` | BlinkVault name, for light and dark backgrounds |
| `favicon.ico`, `favicon.svg` | Browser tab |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | iOS and PWA icons |
| `vaultica-logo.svg`, `vaultica-logo-white.svg` | Company logo, for light and dark backgrounds |

```bash
mkdir -p public/logos
cp vaultica-keystone/assets/logos/*.{svg,png,ico} public/logos/
```

## Updating Keystone and checking the version

Add `tsx` as a dev dependency and these scripts to the consumer's `package.json`:

```json
{
  "scripts": {
    "check:keystone": "tsx vaultica-keystone/scripts/check-keystone.ts",
    "check:tokens": "tsx vaultica-keystone/scripts/verify-token-hash.ts",
    "check:tokens:update": "tsx vaultica-keystone/scripts/verify-token-hash.ts --update"
  }
}
```

- `check:keystone` compares the submodule with `origin/main` and checks that `dist/` exists.
- `check:tokens` compares `dist/` with the hash saved in `.keystone-hash`, so a token change is
  always a visible commit.

Both only warn about a difference locally and fail when `CI=true`. To take a new version:

```bash
git submodule update --remote vaultica-keystone
pnpm check:tokens:update
git add vaultica-keystone .keystone-hash
```

Public repos can run the same checks in GitHub Actions with the template in
[`docs/github-workflows/keystone-check.yml`](github-workflows/keystone-check.yml). Private repos
should run them by hand.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The `vaultica-keystone` folder is empty | `git submodule update --init --recursive` |
| A `*-vault-*` class has no effect | Check the `theme.css` import path, and that Tailwind is v4 |
| `Token hash mismatch` | Expected after an update: `pnpm check:tokens:update`, then commit the file |
| `Missing token file` | `cd vaultica-keystone && pnpm install && pnpm build` |
