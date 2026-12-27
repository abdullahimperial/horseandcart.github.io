const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const page = read('workshops.html');
const recap = page.match(/<article[^>]*id="december-26-2026"[^>]*>[\s\S]*?<\/article>/)?.[0];

test('the Markaz ul Islam link keeps its photo and original poster after the event', () => {
  assert.ok(recap, 'Preserve the published event fragment');
  assert.match(recap, /datetime="2026-12-26"/);
  assert.match(recap, /Markaz ul Islam Mosque/);
  assert.doesNotMatch(recap, /Scheduled workshop/);
  const images = [...recap.matchAll(/<img\b[^>]*>/g)];
  assert.equal(images.length, 2);
  for (const [tag] of images) assert.match(tag, /alt="[^"]+"/);
  const poster = recap.match(/href="([^"]+\.png)" download=/)?.[1];
  assert.equal(poster, 'images/workshops/lets-fix-money-markaz-dec-26-2026.png');
  for (const [, file] of recap.matchAll(/(?:src|href)="(images\/workshops\/[^"]+)"/g)) {
    assert.ok(fs.statSync(path.join(root, file)).size > 0, file);
  }
  assert.match(page, /href="contact\.html\?topic=workshop"/);
});

test('the workshop recap, image labels and description have Urdu copy', () => {
  const context = { window: {} };
  vm.runInNewContext(read('assets/i18n/ur.js'), context);
  const texts = [...recap.matchAll(/>([^<>]+)</g)].map(m => m[1].trim());
  const labels = [...recap.matchAll(/(?:alt|aria-label)="([^"]+)"/g)].map(m => m[1]);
  const description = page.match(/name="description" content="([^"]+)"/)[1];
  for (const source of [...texts, ...labels, description]) {
    if (/[a-z]/i.test(source)) assert.match(context.window.LFM_UR[source] || '', /\p{Script=Arabic}/u, source);
  }
});
