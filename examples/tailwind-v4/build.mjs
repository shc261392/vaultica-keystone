/**
 * Compile the Tailwind v4 consumer example and check that every vault utility used in
 * index.html got real CSS. Run: pnpm preview:install && pnpm example:tailwind
 *
 * Pass a file path to also write the compiled CSS: pnpm example:tailwind /tmp/app.css
 * Tailwind comes from preview/node_modules, so the root package needs no extra dependency.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(new URL('../../preview/package.json', import.meta.url));
const postcss = require('postcss');
const tailwind = require('@tailwindcss/postcss');

const from = fileURLToPath(new URL('app.css', import.meta.url));
// app.css imports "tailwindcss" by name; resolve it from preview/ as a consumer app would.
const source = readFileSync(from, 'utf8').replace(
  '"tailwindcss"',
  JSON.stringify(require.resolve('tailwindcss/index.css'))
);
const { css } = await postcss([tailwind()]).process(source, { from });

const html = readFileSync(new URL('index.html', import.meta.url), 'utf8');
const classes = [...html.matchAll(/class="([^"]+)"/g)]
  .flatMap((match) => match[1].split(/\s+/))
  .filter((name) => name.includes('-vault-'));
const missing = classes.filter((name) => !css.includes(`.${name.replace(':', '\\:')}`));

if (classes.length === 0 || missing.length > 0) {
  console.error(`❌ No CSS generated for: ${missing.join(', ') || '(no vault classes found)'}`);
  process.exit(1);
}
if (!css.includes("html[data-theme='paper']")) {
  console.error('❌ The paper (light) theme is missing from the compiled CSS');
  process.exit(1);
}

const out = process.argv[2];
if (out) writeFileSync(out, css);
console.log(`✅ Compiled ${classes.length} vault utilities, blink and paper themes`);
