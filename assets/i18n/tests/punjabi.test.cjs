const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const directory = path.resolve(__dirname, '..');
const core = fs.readFileSync(path.join(directory, 'i18n.js'), 'utf8');
const punjabi = fs.readFileSync(path.join(directory, 'pa.js'), 'utf8');
const scripts = [['pa-Guru', /\p{Script=Gurmukhi}/u], ['pa-Arab', /\p{Script=Arabic}/u]];

function openPage(query, saved, { supported = true, blocked = false } = {}) {
  const context = {
    URL, location: { href: 'https://example.com/stage.html?stage=save' + query },
    localStorage: {
      getItem() { if (blocked) throw Error('Storage unavailable'); return saved; },
      setItem(key, value) { if (blocked) throw Error('Storage unavailable'); saved = value; }
    }
  };
  context.window = context;
  vm.createContext(context);
  if (supported) vm.runInContext(punjabi, context);
  vm.runInContext(core, context);
  return context;
}

for (const [locale, script] of scripts) {
  test(locale + ' supports direct links, saved preferences and English fallback', () => {
    const direct = openPage('&lang=' + locale, 'en', { blocked: true });
    assert.equal(direct.LFM.lang, locale);
    assert.match(direct.LFM.t('Replay'), script);
    assert.equal(openPage('', locale).LFM.lang, locale);
    assert.equal(openPage('&lang=en', locale).LFM.lang, 'en');
    assert.equal(openPage('&lang=' + locale, 'ur', { supported: false }).LFM.lang, 'en');
  });
  test(locale + ' translates every catalog entry and preserves placeholder identifiers', () => {
    const { LFM, LFM_PA } = openPage('&lang=' + locale);
    for (const key of Object.keys(LFM_PA)) {
      const translated = LFM.t(key);
      assert.match(translated, script, key);
      assert.deepEqual(translated.match(/\{\{\d+\}\}/g), key.match(/\{\{\d+\}\}/g));
    }
    assert.match(LFM.t('Stage 02 · Your learning journey'), /02/);
    assert.ok(LFM.t('Resource Library · Save').includes(LFM.t('Save')));
    assert.equal(LFM.t('CAD -1,245.00'), 'CAD -1,245.00');
    assert.equal(LFM.t('My private note 4837'), 'My private note 4837');
  });
}
