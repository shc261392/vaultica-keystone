/**
 * Read Keystone tokens from JavaScript. Run: node examples/use-tokens.mjs (or pnpm example)
 *
 * In a consumer repo, change the import to "./vaultica-keystone/dist/tokens.js".
 * Only dist/ is needed: no install and no build.
 */
import { readFileSync } from 'node:fs';
import { cssVar, tokens } from '../dist/tokens.js';

// 1. Design scale (spacing, type, effects): a raw value, and a reference to its CSS variable.
console.log('spacing_4      ', tokens.spacing_4);
console.log('spacing_0_5    ', cssVar('spacing_0_5'));

// 2. App theme, the colors BlinkVault renders. dist/tokens.js does not contain these: use the
//    --color-vault-* CSS variables from dist/theme.css, or read the source where CSS cannot
//    reach (emails, OG images, native apps).
const { theme } = JSON.parse(
  readFileSync(new URL('../tokens/vault-theme.json', import.meta.url), 'utf8')
);
console.log('accent (blink) ', theme.blink['--color-cta-primary']);
console.log('accent (paper) ', theme.paper['--color-cta-primary']);
