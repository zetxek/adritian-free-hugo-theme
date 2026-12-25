#!/usr/bin/env node
'use strict';

/**
 * Regression test for stale colour literals: PR #689 (v1.14.1) moved the
 * theme primary colour for contrast, but the docs, the exampleSite config
 * and the theme-color fallbacks in two templates kept the old hex.
 *
 * data/colorSchemes.yaml is the source of truth. This test checks that the
 * SCSS defaults, the README table, the colour schemes blog post, the
 * template fallbacks and exampleSite/hugo.toml all agree with it.
 *
 * Every parser asserts how many matches it found before comparing values,
 * so a format change cannot turn a check into a silent no-op.
 *
 * No browser or Hugo required — suitable for CI/CD pre-e2e checks.
 */

const fs = require('fs');
const path = require('path');

const themeDir = path.resolve(__dirname, '../..');
const SCHEME_COUNT = 7;
const STALE_HEX = '#478079';

const read = (file) => fs.readFileSync(path.join(themeDir, file), 'utf8');

function fail(file, what, expected, actual) {
  console.error(`❌ ${file}: ${what} — expected ${expected}, got ${actual}`);
  process.exit(1);
}

function check(file, what, expected, actual) {
  if (actual !== expected) fail(file, what, expected, actual);
}

/** Returns the capture group of the only match of `regex` in `content`. */
function single(file, content, what, regex) {
  const matches = [...content.matchAll(new RegExp(regex, 'gm'))];
  check(file, `number of ${what} matches`, 1, matches.length);
  return matches[0][1];
}

// --- data/colorSchemes.yaml: flat "key:" blocks with quoted string fields. ---

const yamlFile = 'data/colorSchemes.yaml';
const schemes = {};
let current = null;
for (const line of read(yamlFile).split(/\r?\n/)) {
  const key = line.match(/^([\w-]+):\s*$/);
  const field = line.match(/^\s+(name|light|dark):\s*"([^"]*)"\s*$/);
  if (key) {
    current = schemes[key[1]] = {};
  } else if (field && current) {
    current[field[1]] = field[2];
  }
}

const entries = Object.entries(schemes);
check(yamlFile, 'number of schemes', SCHEME_COUNT, entries.length);
for (const [key, scheme] of entries) {
  for (const field of ['name', 'light', 'dark']) {
    if (!scheme[field]) fail(yamlFile, `${key}.${field}`, 'a quoted value', 'nothing');
  }
}
if (!schemes.default) fail(yamlFile, 'default scheme', 'present', 'missing');
const { light, dark } = schemes.default;
console.log(`ok - ${yamlFile} has ${entries.length} schemes`);

// --- SCSS defaults ---

const scssFile = 'assets/scss/_variables.scss';
const scss = read(scssFile);
for (const [variable, expected] of [['base-color', light], ['dark-primary', dark]]) {
  const actual = single(scssFile, scss, `$${variable}`, `^\\$${variable}:\\s*(#[0-9a-fA-F]{6})\\b`);
  check(scssFile, `$${variable}`, expected, actual);
  console.log(`ok - SCSS $${variable} ${actual}`);
}

// --- README table ---

const readmeFile = 'README.md';
const rows = [
  ...read(readmeFile).matchAll(
    /^\| `([\w-]+)` \| `(#[0-9a-fA-F]{6})` \| `(#[0-9a-fA-F]{6})` \|.*\|\s*$/gm,
  ),
];
check(readmeFile, 'number of color scheme table rows', entries.length, rows.length);
for (const [key, scheme] of entries) {
  const matching = rows.filter((row) => row[1] === key);
  check(readmeFile, `number of table rows for ${key}`, 1, matching.length);
  check(readmeFile, `${key} light color`, scheme.light, matching[0][2]);
  check(readmeFile, `${key} dark color`, scheme.dark, matching[0][3]);
  console.log(`ok - README ${key} table ${scheme.light} ${scheme.dark}`);
}

// --- Color schemes blog post: one "### <name>" section per scheme ---

const postFile = 'exampleSite/content/blog/color-schemes.md';
// Split before every heading so a row can't be borrowed from a later section.
const sections = read(postFile).split(/^(?=#{1,3} )/m);
for (const [, scheme] of entries) {
  const matching = sections.filter((s) => s.split(/\r?\n/)[0].trim() === `### ${scheme.name}`);
  check(postFile, `number of "### ${scheme.name}" headings`, 1, matching.length);
  for (const [mode, expected] of [['Light', scheme.light], ['Dark', scheme.dark]]) {
    const actual = single(
      postFile,
      matching[0],
      `${scheme.name} ${mode} row`,
      `^\\| ${mode} \\| \`(#[0-9a-fA-F]{6})\` \\|`,
    );
    check(postFile, `${scheme.name} ${mode} color`, expected, actual);
  }
  console.log(`ok - blog post ${scheme.name} ${scheme.light} ${scheme.dark}`);
}

// --- Template fallbacks ---

for (const file of ['layouts/partials/head.html', 'layouts/partials/head-favicons.html']) {
  const template = read(file);
  if (template.includes(STALE_HEX)) fail(file, 'fallback color', light, STALE_HEX);
  if (!template.includes(light)) fail(file, 'fallback color', light, 'no occurrence');
  console.log(`ok - ${file} fallback ${light}`);
}

// --- exampleSite config ---

const configFile = 'exampleSite/hugo.toml';
const themeColor = single(
  configFile,
  read(configFile),
  'themeColor',
  `^\\s*themeColor\\s*=\\s*['"]([^'"]*)['"]`,
);
check(configFile, 'themeColor', light, themeColor);
console.log(`ok - ${configFile} themeColor ${themeColor}`);

console.log('✅ color-scheme-docs test passed (docs, config and fallbacks match data/colorSchemes.yaml)');
