/**
 * Checks dist/ the way consumers use it, plus the build script itself. Run: pnpm test
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const read = (file, root = ROOT) => readFileSync(join(root, file), 'utf8');
const run = (args, env = {}) =>
  spawnSync(process.execPath, args, {
    encoding: 'utf8',
    env: { ...process.env, CI: '', ...env },
    timeout: 20_000,
  });

const tempDirs = [];
after(() => {
  for (const dir of tempDirs) rmSync(dir, { recursive: true, force: true });
});

/** Temp copy of tokens/, dist/ and scripts/, so tests never write to the repo. */
function copyKeystone() {
  const parent = mkdtempSync(join(tmpdir(), 'keystone-test-'));
  tempDirs.push(parent);
  const root = join(parent, 'vaultica-keystone');
  for (const dir of ['tokens', 'dist', 'scripts']) {
    cpSync(join(ROOT, dir), join(root, dir), { recursive: true });
  }
  const setColor = (path, value) => {
    const file = join(root, 'tokens/colors.json');
    const colors = JSON.parse(readFileSync(file, 'utf8'));
    path.split('.').reduce((node, key) => node[key], colors).value = value;
    writeFileSync(file, JSON.stringify(colors));
  };
  const build = (...args) => run([join(root, 'scripts/build-tokens.ts'), ...args]);
  const hash = (args, env) => run([join(root, 'scripts/verify-token-hash.ts'), ...args], env);
  return { root, setColor, build, hash };
}

const themeCss = read('dist/theme.css');
const cssNames = new Set([...themeCss.matchAll(/^\s+(--[\w-]+):/gm)].map((match) => match[1]));

test('dist/tokens.js is plain JavaScript and matches tokens.d.ts', async () => {
  const { tokens, default: defaultExport } = await import('../dist/tokens.js');
  const block = read('dist/tokens.d.ts').match(/const tokens: \{([\s\S]*?)\n\};/)[1];
  const typed = [...block.matchAll(/^ {2}(\w+): string;$/gm)].map((match) => match[1]);
  assert.deepEqual(typed, Object.keys(tokens));
  assert.equal(defaultExport, tokens);
});

test('cssVar() returns a variable that theme.css defines, for every token', async () => {
  const { tokens, cssVar } = await import('../dist/tokens.js');
  const missing = Object.keys(tokens).filter((name) => !cssNames.has(cssVar(name).slice(4, -1)));
  assert.deepEqual(missing, []);
});

test('dist/tailwind.config.js loads with require() and uses only defined variables', () => {
  const config = createRequire(import.meta.url)('../dist/tailwind.config.js');
  const used = [...JSON.stringify(config).matchAll(/var\((--[\w-]+)\)/g)].map((match) => match[1]);
  assert.ok(used.length > 0);
  assert.deepEqual(
    used.filter((name) => !cssNames.has(name)),
    []
  );
});

test('theme.css carries every blink and paper value from vault-theme.json', () => {
  const { theme } = JSON.parse(read('tokens/vault-theme.json'));
  const blocks = { blink: '\n@theme {\n', paper: "\nhtml[data-theme='paper'] {\n" };
  for (const [name, opening] of Object.entries(blocks)) {
    const block = themeCss.split(opening)[1].split('\n}')[0];
    for (const [key, value] of Object.entries(theme[name])) {
      assert.ok(block.includes(`  ${key}: ${value};`), `${name}: ${key}`);
    }
  }
});

test('rebuilding unchanged tokens leaves dist/ byte-identical', () => {
  const { root, build } = copyKeystone();
  assert.equal(build().status, 0);
  for (const file of ['theme.css', 'tailwind.config.js', 'tokens.js', 'tokens.d.ts']) {
    assert.equal(read(`dist/${file}`, root), read(`dist/${file}`), file);
  }
});

test('--check fails on a token edit without writing, and a build fixes it', () => {
  const { root, setColor, build } = copyKeystone();
  setColor('color.brand.black', '#123456');
  assert.equal(build('--check').status, 1);
  assert.equal(read('dist/theme.css', root), themeCss);
  assert.equal(build().status, 0);
  assert.match(read('dist/theme.css', root), /--color-brand-black: #123456;/);
  assert.equal(build('--check').status, 0);
});

test('one token may be used twice in a value; a circular reference fails the build', () => {
  const { root, setColor, build } = copyKeystone();
  setColor('color.brand.black', '{color.brand.white} {color.brand.white}');
  setColor('color.brand.white', '#ffffff');
  assert.equal(build().status, 0);
  assert.match(read('dist/theme.css', root), /--color-brand-black: #ffffff #ffffff;/);

  setColor('color.brand.white', '{color.brand.black}');
  const circular = build();
  assert.equal(circular.status, 1);
  assert.match(circular.stderr, /Circular token reference/);
});

test('verify-token-hash.ts records a hash and fails in CI after a token change', () => {
  const { setColor, build, hash } = copyKeystone();
  assert.equal(hash(['--update']).status, 0);
  assert.equal(hash([], { CI: 'true' }).status, 0);
  setColor('color.brand.black', '#123456');
  assert.equal(build().status, 0);
  assert.equal(hash([], { CI: 'true' }).status, 1);
});

test('examples/use-tokens.mjs runs', () => {
  const result = run([join(ROOT, 'examples/use-tokens.mjs')]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /var\(--spacing-0_5\)/);
});
