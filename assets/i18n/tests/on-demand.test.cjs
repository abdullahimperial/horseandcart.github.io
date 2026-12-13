const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { gzipSync } = require('node:zlib');
const root = path.resolve(__dirname, '../../..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const introductions = ['index.html', 'stage.html', 'explore.html', 'about.html', 'book.html'];

function pages(folder = '') {
  return fs.readdirSync(path.join(root, folder), { withFileTypes: true }).flatMap(item => {
    if (item.name.startsWith('.') || ['android', 'media', 'node_modules', 'test-results'].includes(item.name)) return [];
    const file = path.posix.join(folder, item.name);
    if (item.isDirectory()) return pages(file);
    return file.endsWith('.html') ? [file] : [];
  });
}

test('the entire website defers the language menu and does not preload translation assets', () => {
  const html = pages();
  assert.ok(html.length >= 40);
  for (const file of html) {
    const text = read(file);
    const entries = text.match(/<script [^>]*src="[^"]*i18n\/i18n\.js[^"]*"[^>]*>/g) || [];
    assert.equal(entries.length, 1, file);
    assert.match(entries[0], /\bdefer\b/, file);
    assert.doesNotMatch(text, /(?:src|href)="[^"]*\/(?:ur\.js|pa\.js|pa\.css|video-copy\.js|[^"]+\.woff)/, file);
    assert.equal(entries[0].includes('data-punjabi'), introductions.includes(file), file);
    assert.equal(entries[0].includes('data-video-copy'), file.startsWith('course/') || file === 'explore.html', file);
  }
});

test('homepage HTML, initial scripts and styles together stay below 20 KB gzip', () => {
  const home = read('index.html');
  const assets = Array.from(home.matchAll(/<(?:script|link) [^>]*(?:src|href)="([^"?]+)[^"]*"/g), m => m[1]);
  const bytes = ['index.html', ...assets].reduce((sum, file) => sum + gzipSync(read(file)).length, 0);
  console.log('Homepage initial text assets (gzip):', bytes, 'bytes');
  assert.ok(bytes < 20000, bytes);
});
