# BlinkVault Logo Assets

> Logo and icon assets for **BlinkVault** by **Vaultica**. Mirrored in
> `vaultica-web/public/logos/` — keep both in sync.

## Brand Architecture

| Entity         | Role                                     | Usage Example                                   |
| -------------- | ---------------------------------------- | ----------------------------------------------- |
| **Vaultica**   | The company / legal entity               | "© 2026 Vaultica"                               |
| **BlinkVault** | The product name (one word, camel-case)  | "Welcome to BlinkVault"                         |
| Tagline        | Product promise                          | "Dump anything. Ask anything. See the source."  |

Never write the name as two words ("Blink Vault"). The assistant is referred to as BlinkVault.

## The mark — "Orbit"

A rounded-square tile with an open ring and a dot resting in its gap: the moment
something is caught and kept. Chosen 2026-12-05 (replaced the "Stacked B", which
replaced the lens/eye "slot" mark on 2026-10-12). Legible at 16px.

**Source of truth:** `scripts/build-app-logo.ts` (`pnpm build:app-logo`). It writes every
SVG below and renders the PNG/ICO icons; never hand-edit those files.

```svg
<!-- 32×32 grid: ring centre 16,16, r 7.5, stroke 3, gap 12→3 o'clock, drawn as a filled outline -->
<rect x="2" y="2" width="28" height="28" rx="8" fill="#0A7C86"/>
<path d="M25 16A9 9 0 1 1 16 7A1.5 1.5 0 0 1 16 10A6 6 0 1 0 22 16A1.5 1.5 0 0 1 25 16Z" fill="#FFFFFF"/>
<path d="M23.55 10.7A2.25 2.25 0 1 1 19.05 10.7A2.25 2.25 0 1 1 23.55 10.7Z" fill="#FFFFFF"/>
```

| Variant  | Tile      | Ring + dot |
| -------- | --------- | ---------- |
| Light UI | `#0A7C86` | `#FFFFFF`  |
| Dark UI  | `#3CC8D0` | `#0E1013`  |
| Mono     | `currentColor`, ring and dot cut out with `fill-rule="evenodd"` | |

Rules: never animate the mark spinning (it would read as a loading spinner), keep the
dot separate from the ring, no glow. "Orbit" is an internal name only: an iOS app in
the same category is called Orbit, so never use it publicly.

## Files

| File                    | Description                                    | Format |
| ----------------------- | ---------------------------------------------- | ------ |
| `mark.svg`              | Mark, light-UI colors                          | SVG    |
| `mark-mono.svg`         | Single-color mark (`currentColor`)             | SVG    |
| `wordmark-light.svg`    | Mark + "BlinkVault" for light backgrounds      | SVG    |
| `wordmark-dark.svg`     | Mark + "BlinkVault" for dark backgrounds       | SVG    |
| `favicon.svg`           | Favicon               | SVG    |
| `favicon.ico`           | Multi-size favicon                             | ICO    |
| `icon-32.png`           | 32px icon                                      | PNG    |
| `apple-touch-icon.png`  | 180px iOS icon                                 | PNG    |
| `icon-192.png`          | 192px PWA icon                                 | PNG    |
| `icon-512.png`          | 512px PWA icon                                 | PNG    |
| `icon-maskable-512.png` | 512px maskable PWA icon (20% safe zone)        | PNG    |
| `bot-avatar.svg` / `.png` | Full-bleed chat-bot avatar (circle-safe)     | SVG/PNG |

## Vaultica company mark — "Chevron shield"

The company (Vaultica LLC) mark, separate from the product's Stacked B. A closed, flat-topped
shield (the outline is never broken, so it reads as intact protection) with a V chevron cut
through it. It evolves the earlier shield-and-lock mark. One even-odd path: the chevron is a real
hole, so transparent and one-colour versions show the background through it. Adopted 2026-10-31.

```svg
<!-- 64×64 grid; visible bounds x 10.5–53.5, y 7.5–56.5; corners r = 1.5 -->
<path fill="#0A7C86" fill-rule="evenodd"
  d="M10.5 9A1.5 1.5 0 0 1 12 7.5H52A1.5 1.5 0 0 1 53.5 9V28C53.5 42.8 44.6 51.6 32.55 56.3Q32 56.5 31.45 56.3C19.4 51.6 10.5 42.8 10.5 28Z
     M16.61 19H24.39L32 30.58L39.61 19H47.39L32 42.42Z"/>
```

| Variant  | Tile      | Shield    | Lockup text |
| -------- | --------- | --------- | ----------- |
| Light UI | `#0A7C86` | `#FFFFFF` | `#141619` (shield `#0A7C86`) |
| Dark UI  | `#3CC8D0` | `#0E1013` | `#ECEDF0` (shield `#3CC8D0`) |
| Mono     | —         | `currentColor` | — |

The tile is the same 56/64 rounded square (radius 16) as the Stacked B, so the two marks sit
together as a family. The lockup uses the wordmark ratios below; "Vaultica" is outlined from Geist
SemiBold ([`src/vaultica-wordmark.json`](src/vaultica-wordmark.json)), so it renders the same in
`<img>` and email.

| File                          | Description                                        | Format |
| ----------------------------- | -------------------------------------------------- | ------ |
| `vaultica-mark.svg`           | App tile, light-UI colours                         | SVG    |
| `vaultica-mark-dark.svg`      | App tile, dark-UI colours                          | SVG    |
| `vaultica-mark-mono.svg`      | Shield only, `currentColor`                        | SVG    |
| `vaultica-white-icon.svg`     | Shield only, white (dark backgrounds)              | SVG    |
| `vaultica-logo.svg`           | Shield + "Vaultica", light backgrounds (504×107)   | SVG    |
| `vaultica-logo-white.svg`     | Shield + "Vaultica", dark backgrounds (504×107)    | SVG    |
| `vaultica/vaultica-mark-*.png`| App tile at 16, 32, 48, 64, 128, 180, 192, 256, 512, 1024 px | PNG |
| `vaultica/vaultica-mark-maskable-512.png` | Full-bleed maskable icon (shield in the 80% safe zone) | PNG |
| `vaultica/vaultica-logo-1200.png`, `vaultica-logo-white-1200.png` | Lockups, 1200 px wide | PNG |

Rebuild with `pnpm build:logo` (`scripts/build-company-logo.ts`, also writes
[`../stripe/`](../stripe/)). Do not hand-edit the outputs.

## Wordmark

"BlinkVault" in Geist SemiBold (600), tracking −0.02em, one color
(`text-primary`). The camel-case separates the halves; no two-tone treatment.
Lockup: mark height = 1.5× cap height, gap = 0.4× mark width.

The current wordmark SVGs use a system font stack with no `@import` (webfonts
don't load inside `<img>`). Follow-up: convert the text to outlines.

## Brand Colors

Single source of truth is `tokens/vault-theme.json` (calm tool-like palette, v2).

| Token                  | Light     | Dark      |
| ---------------------- | --------- | --------- |
| Accent                 | `#0A7C86` | `#3CC8D0` |
| Surface (app bg)       | `#FAFAFB` | `#0E1013` |
| Text primary           | `#141619` | `#ECEDF0` |
| Success                | `#1F8A4C` | `#3FB871` |
| Warning                | `#A65A06` | `#E5A13A` |
| Critical               | `#C93A3A` | `#F06A6A` |

## Usage Guidelines

### Minimum Sizes

| Asset     | Minimum Width | Minimum Height |
| --------- | ------------- | -------------- |
| Wordmark  | 120px         | 24px           |
| Mark      | 16px          | 16px           |

### Which Logo to Use

| Context            | Recommended File                       |
| ------------------ | -------------------------------------- |
| App icon / favicon | `favicon.svg`, `favicon.ico`, PNG set  |
| Light UI header    | `wordmark-light.svg`                   |
| Dark UI header     | `wordmark-dark.svg`                    |
| Inline / monochrome| `mark-mono.svg`                        |
| Footer copyright   | Text: "© 2026 Vaultica"                |

### Clear Space

Keep clear space equal to half the mark's width on all sides.

### Don'ts

- Don't rotate, stretch, or recolor the mark outside the palette above
- Don't add glows, gradients, or drop shadows
- Don't write the name as two words
- Don't place on busy or low-contrast backgrounds
