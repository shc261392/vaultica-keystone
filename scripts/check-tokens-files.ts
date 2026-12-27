#!/usr/bin/env tsx
/**
 * Vaultica Keystone - Token files check
 *
 * 1. Every tokens/*.json parses as JSON.
 * 2. Every required token / AI context file exists.
 * 3. The preview app takes its colors and fonts from dist/ and tokens/, never from copied values.
 *
 * Replaces the former CI steps "Check JSON syntax" and "Check required files".
 */
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';

const TOKENS_DIR = 'tokens';

const REQUIRED_FILES = [
  'tokens/colors.json',
  'tokens/typography.json',
  'tokens/effects.json',
  'tokens/spacing.json',
  'tokens/semantic.json',
  'ai/brand-context.md',
  'ai/personality.md',
];

let failed = false;

for (const name of readdirSync(TOKENS_DIR)
  .filter((f) => f.endsWith('.json'))
  .sort()) {
  const file = join(TOKENS_DIR, name);
  try {
    JSON.parse(readFileSync(file, 'utf8'));
    console.log(`✓ Valid JSON: ${file}`);
  } catch (error) {
    console.error(`❌ Invalid JSON: ${file} (${(error as Error).message})`);
    failed = true;
  }
}

for (const file of REQUIRED_FILES) {
  if (existsSync(file)) {
    console.log(`✓ Found ${file}`);
  } else {
    console.error(`❌ Missing required file: ${file}`);
    failed = true;
  }
}

const PREVIEW_SRC = 'preview/src';
const COPIED_VALUES: [RegExp, string][] = [
  [/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b/i, 'hardcoded color'],
  [/\b(?:rgba?|hsla?|oklch|oklab)\(/i, 'hardcoded color'],
  [
    /\b(?:brand|bootstrap)-(?:black|white|blue|light|dark|primary|secondary)\b/,
    'retired color name',
  ],
  [/\bInter\b|JetBrains/, 'retired font'],
];

const previewErrors = readdirSync(PREVIEW_SRC, { recursive: true, encoding: 'utf8' })
  .filter((name) => /\.(css|tsx?)$/.test(name))
  .flatMap((name) => {
    const file = join(PREVIEW_SRC, name);
    return readFileSync(file, 'utf8')
      .split('\n')
      .flatMap((line, index) =>
        COPIED_VALUES.filter(([pattern]) => pattern.test(line)).map(
          ([pattern, problem]) =>
            `${file}:${index + 1}: ${problem} "${line.match(pattern)?.[0]}"; use a vault token`
        )
      );
  });

if (previewErrors.length > 0) {
  for (const error of previewErrors) console.error(`❌ ${error}`);
  failed = true;
} else {
  console.log('✓ Preview app uses only Keystone tokens');
}

if (failed) process.exit(1);
console.log('✅ Token files check passed');
