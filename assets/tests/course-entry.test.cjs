const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const read = file => fs.readFileSync(path.join(__dirname, '..', '..', file), 'utf8');
const stageSource = read('assets/stage.js');
function render(slug) {
  const main = {};
  vm.runInNewContext(stageSource, {
    URLSearchParams, location: {search: '?stage=' + slug},
    document: {getElementById: id => id === 'stage-root' ? main : null},
  });
  return main.innerHTML;
}
const destinations = html => Array.from(html.matchAll(/href="course\/index\.html#chapter-(\d+)"/g), m => Number(m[1]));

test('Each stage offers one matching chapter before the optional activities', () => {
  const stages = ['understand', 'save', 'resilience', 'preserve', 'grow', 'transfer', 'give'];
  stages.forEach((slug, i) => {
    const html = render(slug);
    assert.deepEqual(destinations(html), [i+1], slug);
    assert.ok(html.indexOf('#chapter-') < html.indexOf('stage-resources-title'));
    assert.doesNotMatch(html, /course\/module-|nine modules/i);
  });
  assert.match(render('understand'), /games\/financial-life\.html/);
  assert.match(render('understand'), /games\/snakes-and-ladders\.html/);
  assert.match(render('constructor'), /href="course\/index\.html"/);
});

test('The guided path, book and tool directory open the seven-chapter course', () => {
  const path = read('start-here.html').split('<ol class="pc-path">')[1].split('</ol>')[0];
  assert.equal((path.match(/<li>/g) || []).length, 7);
  assert.deepEqual(destinations(path), [1,2,3,4,5,6,7]);
  assert.match(path, /course\/index\.html#plan/);
  assert.deepEqual(destinations(read('book.html')), [1,2,5]);
  assert.deepEqual(destinations(read('tools.html')), [2]);
  for (const file of ['start-here.html','stage.html','book.html','tools.html']) {
    assert.doesNotMatch(read(file), /course\/module-|nine (?:course )?modules/i, file);
  }
});
