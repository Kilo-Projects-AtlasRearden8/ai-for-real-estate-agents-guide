import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';

const ROOT = process.cwd();

function read(rel) {
  return readFileSync(join(ROOT, rel), 'utf8');
}

function wordCount(text) {
  return text.split(/\s+/).filter((t) => t.length > 0).length;
}

test('all markdown guides have 3000+ words and 3+ guides exist', () => {
  const guides = [
    'docs/listing-descriptions.md',
    'docs/client-followup.md',
    'docs/open-house.md',
    'docs/market-update.md',
    'docs/privacy.md',
  ];
  assert.ok(guides.length >= 3, 'expected at least 3 guide docs');
  for (const guide of guides) {
    const text = read(guide);
    assert.ok(wordCount(text) >= 3000, `${guide} should have 3000+ words, got ${wordCount(text)}`);
  }
});

test('README has Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^## Usage$/m.test(readme), 'README must have a Usage section');
  assert.ok(/```/.test(readme), 'README must contain copy-paste command blocks');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README must credit Asdale Dynamics, LLC');
});

test('LICENSE contains exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(
    license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE must contain exact copyright line',
  );
});

test('HTML site files exist and local links resolve', () => {
  const pages = [
    'site/index.html',
    'site/listing-descriptions.html',
    'site/client-followup.html',
    'site/open-house.html',
    'site/market-update.html',
    'site/privacy.html',
    'site/style.css',
  ];
  for (const page of pages) {
    const text = read(page);
    assert.ok(text.length > 0, `${page} must exist and be non-empty`);
  }

  const linkRe = /href="([^"]+)"/g;
  for (const page of pages.filter((p) => p.endsWith('.html'))) {
    const html = read(page);
    const baseDir = dirname(join(ROOT, page));
    let m;
    while ((m = linkRe.exec(html)) !== null) {
      const href = m[1];
      if (href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:')) {
        continue;
      }
      const target = join(baseDir, href);
      assert.ok(existsSync(target), `broken local link "${href}" in ${page}`);
    }
  }
});

test('no incomplete markers or filler text in source files', () => {
  const files = [
    'README.md',
    'docs/listing-descriptions.md',
    'docs/client-followup.md',
    'docs/open-house.md',
    'docs/market-update.md',
    'docs/privacy.md',
    'site/listing-descriptions.html',
    'site/client-followup.html',
    'site/open-house.html',
    'site/market-update.html',
    'site/privacy.html',
  ];
  const flags = [/TODO/i, /FIXME/i, /Lorem ipsum/i];
  for (const file of files) {
    const text = read(file);
    for (const flag of flags) {
      assert.ok(!flag.test(text), `${file} contains incomplete marker: ${flag}`);
    }
  }
});
