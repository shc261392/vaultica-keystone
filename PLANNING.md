# Vaultica Keystone - Status

> Single Source of Truth for BlinkVault brand assets

## What's Done

| Directory  | Purpose                                     | Status |
| ---------- | ------------------------------------------- | ------ |
| `tokens/`  | Design tokens (colors, typography, spacing) | ✅     |
| `ai/`      | AI context files for consistent generation  | ✅     |
| `assets/`  | Logo and brand assets                       | ✅     |
| `scripts/` | Build and validation tools                  | ✅     |
| `dist/`    | Generated CSS/JS outputs                    | ✅     |
| `preview/` | Next.js preview app                         | ✅     |
| `.github/` | Quick CI checks                             | ✅     |

## Quick Reference

```bash
pnpm install        # Install dependencies
pnpm run build      # Build tokens → dist/
pnpm run validate   # Validate tokens
pnpm run preview    # Start preview app
```

## Brand Decisions

See [`HUMAN-REVIEW.md`](HUMAN-REVIEW.md) (decisions) and [`ai/brand-context.md`](ai/brand-context.md).

---

Last updated: 2026-03-27
