#!/usr/bin/env node
/**
 * Brand check: the whole brand lives in apps/web/src/brand.config.ts.
 * This script fails if a raw colour, a font family name or a px radius
 * appears anywhere else in the web app's source.
 *
 * Usage: node scripts/check-brand.mjs [folder ...]   (default: apps/web/src)
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const ROOT = process.cwd();
const ALLOWED = new Set([join('apps', 'web', 'src', 'brand.config.ts')]);
const EXTENSIONS = /\.(tsx?|mts|scss|css)$/;
const FONT_NAMES = [
  'Newsreader',
  'Manrope',
  'Noto Naskh Arabic',
  'Noto Sans Arabic',
  'Noto_Naskh_Arabic',
  'Noto_Sans_Arabic',
];

const RULES = [
  {
    name: 'raw hex colour',
    pattern: /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b(?![-\w])/g,
  },
  { name: 'raw rgb/hsl colour', pattern: /\b(?:rgba?|hsla?)\(\s*\d/g },
  { name: 'font name', pattern: new RegExp(`\\b(?:${FONT_NAMES.join('|')})\\b`, 'g') },
  { name: 'px radius', pattern: /border(?:-[a-z]+)*-radius\s*:\s*[^;]*\d+px/g },
];

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      if (entry !== 'node_modules' && !entry.startsWith('.')) walk(path, files);
    } else if (EXTENSIONS.test(entry)) {
      files.push(path);
    }
  }
  return files;
}

const targets = process.argv.slice(2).length ? process.argv.slice(2) : [join('apps', 'web', 'src')];
const problems = [];

for (const target of targets) {
  for (const file of walk(resolve(ROOT, target))) {
    const rel = relative(ROOT, file);
    if (ALLOWED.has(rel) || ALLOWED.has(rel.split('/').join(sep))) continue;
    const lines = readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, index) => {
      for (const rule of RULES) {
        for (const match of line.matchAll(rule.pattern)) {
          problems.push(`${rel}:${index + 1}  ${rule.name}: ${match[0]}`);
        }
      }
    });
  }
}

if (problems.length) {
  console.error(
    `Brand check failed: ${problems.length} problem(s). Move these values to apps/web/src/brand.config.ts.\n`,
  );
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log('Brand check passed: no raw colours, font names or px radii outside brand.config.ts.');
