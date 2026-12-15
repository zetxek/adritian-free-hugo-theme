#!/usr/bin/env node
'use strict';

/**
 * Regression test: Hugo 0.169.0 changed `.Params.<reserved>` lookups (title,
 * description, lastmod, date, ...) to be redirected to the matching Page
 * method and logged as deprecated — the redirect will be removed in a future
 * release. Read the field with its method instead (`.Title`, `.Description`,
 * `.Lastmod`, `.Date`, ...).
 *
 * The theme's CI pins Hugo 0.163.1, which predates the deprecation, so the
 * build never prints the warning there — this static scan over layouts/ is
 * what CI can enforce. `exampleSite/` has no layouts of its own.
 *
 * No browser required — suitable for CI/CD pre-e2e checks.
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const layoutsDir = path.resolve(__dirname, '../../layouts');

// Reserved front-matter fields Hugo 0.169.0 deprecated on `.Params.<field>`;
// see the "Deprecations" table in the Hugo 0.169.0 release notes.
const RESERVED = [
  'date',
  'description',
  'draft',
  'expirydate',
  'keywords',
  'lastmod',
  'layout',
  'linktitle',
  'publishdate',
  'slug',
  'summary',
  'title',
  'translationkey',
  'type',
  'weight',
];
const pattern = new RegExp(`\\.Params\\.(${RESERVED.join('|')})\\b`, 'g');

function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
}

const files = [];
walk(layoutsDir, files);

// Floor so a broken glob/root cannot turn this into a silent no-op.
assert.ok(
  files.length >= 50,
  `expected to scan at least 50 layout templates, scanned ${files.length}`,
);

const hits = [];
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  let m;
  pattern.lastIndex = 0;
  while ((m = pattern.exec(text)) !== null) {
    // `.Site.Params.title` is site configuration, not page front matter.
    if (text.slice(Math.max(0, m.index - 5), m.index) === '.Site') continue;
    const line = text.slice(0, m.index).split('\n').length;
    hits.push(`${path.relative(layoutsDir, file)}:${line} ${m[0]}`);
  }
}

assert.strictEqual(
  hits.length,
  0,
  'Layouts read reserved front-matter fields via .Params (deprecated in Hugo ' +
    '0.169.0; use .Title/.Description/.Lastmod/.Date instead):\n' +
    hits.join('\n'),
);

console.log(
  `✅ no-deprecated-frontmatter-params test passed (${files.length} layout templates scanned, 0 hits)`,
);
