/* English source text stays intact when readers switch language or script. */
(function (root) {
  'use strict';
  const doc = root.document;
  const normalize = value => String(value ?? '').replace(/\s+/g, ' ').trim();
  const escapeRE = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const languages = {
    en: { name: 'English', dir: 'ltr', label: 'Language', status: 'Website language is English.' },
    ur: { name: 'اردو', dir: 'rtl', label: 'زبان', status: 'ویب سائٹ کی زبان اردو ہے۔' },
    'pa-Guru': { name: 'ਪੰਜਾਬੀ (ਗੁਰਮੁਖੀ)', dir: 'ltr', label: 'ਬੋਲੀ ਤੇ ਲਿਪੀ', status: 'ਤੁਸੀਂ ਪੰਜਾਬੀ ਗੁਰਮੁਖੀ ਲਿਪੀ ਵਿੱਚ ਪੜ੍ਹ ਰਹੇ ਹੋ।',
      fallback: 'ਇਹ ਪੰਨਾ ਅੰਗਰੇਜ਼ੀ ਤੇ ਉਰਦੂ ਵਿੱਚ ਮਿਲਦਾ ਹੈ।', scope: 'ਕੋਰਸ ਦੇ ਸਬਕ ਅਤੇ ਸੰਦ ਅੰਗਰੇਜ਼ੀ ਤੇ ਉਰਦੂ ਵਿੱਚ ਮਿਲਦੇ ਹਨ।' },
    'pa-Arab': { name: 'پنجابی (شاہ مکھی)', dir: 'rtl', label: 'بولی تے لپی', status: 'تسی پنجابی شاہ مکھی لپی وچ پڑھ رہے او۔',
      fallback: 'ایہہ صفحہ انگریزی تے اردو وچ ملدا اے۔', scope: 'کورس دے سبق تے اوزار انگریزی تے اردو وچ ملدے نیں۔' }
  };
  // Capture this while the deferred script is executing. Nested pages and the
  // offline Android bundle both keep the same paths relative to this file.
  const entry = doc?.currentScript;
  const punjabi = entry ? entry.hasAttribute('data-punjabi') : !!root.LFM_PA;
  const available = punjabi ? Object.keys(languages) : ['en', 'ur'];
  const loading = new Map();
  function asset(path, valid) {
    if (loading.has(path)) return loading.get(path);
    const task = new Promise((resolve, reject) => {
      const url = new URL(path, entry.src).href;
      const style = path.includes('.css?');
      const node = doc.createElement(style ? 'link' : 'script');
      if (style) { node.rel = 'stylesheet'; node.href = url; }
      else node.src = url;
      node.onerror = () => {
        node.remove();
        reject(new Error('Could not load ' + path));
      };
      node.onload = () => valid && !valid() ? node.onerror() : resolve();
      doc.head.append(node);
    }).catch(error => {
      loading.delete(path); // Allow a new click to retry a failed transfer.
      throw error;
    });
    loading.set(path, task);
    return task;
  }
  async function loadLanguage(locale) {
    if (locale === 'ur') {
      await asset('ur.js?v=20261220-workshop', () => root.LFM_UR?.Income);
      // Video labels extend the Urdu object, so load them after its definition.
      if (entry.hasAttribute('data-video-copy')) {
        await asset('../../course/assets/video-copy.js?v=20261120-gallery', () => root.LFM_UR['Load video']);
      }
    } else {
      await Promise.all([
        asset('pa.js?v=20261130', () => root.LFM_PA?.Replay),
        asset('pa.css?v=20261213')
      ]);
    }
  }
  const catalogs = new Map();
  function getCatalog(locale) {
    if (catalogs.has(locale)) return catalogs.get(locale);
    const column = locale === 'pa-Guru' ? 0 : 1;
    const entries = locale === 'ur' ? Object.entries(root.LFM_UR || {}) :
      Object.entries(root.LFM_PA).map(([key, pair]) => [key, pair[column]]);
    const catalog = new Map(entries.map(([key, value]) => [normalize(key), value]));
    const patterns = [];
    for (const [source, target] of catalog) {
      if (!/\{\{\d+\}\}/.test(source)) continue;
      const ids = [], parts = source.split(/(\{\{\d+\}\})/g);
      const literalLength = source.replace(/\{\{\d+\}\}/g, '').length;
      if (literalLength < 3) continue;
      const expression = parts.map(part => {
        const match = part.match(/^\{\{(\d+)\}\}$/);
        if (!match) return escapeRE(part);
        ids.push(match[1]); return '([\\s\\S]*?)';
      }).join('');
      patterns.push({ regex: new RegExp('^' + expression + '$'), ids, target, literalLength });
    }
    patterns.sort((a, b) => b.literalLength - a.literalLength);
    const data = { catalog, patterns };
    catalogs.set(locale, data);
    return data;
  }
  const explicit = new URL(root.location.href).searchParams.get('lang');
  let remembered = null;
  try {
    remembered = root.localStorage.getItem('lfm-language');
    if (Object.hasOwn(languages, explicit)) root.localStorage.setItem('lfm-language', explicit);
  } catch (_) { /* Keep direct language links usable without storage. */ }
  const initial = Object.hasOwn(languages, explicit) ? explicit :
    Object.hasOwn(languages, remembered) ? remembered : 'en';
  let preferred = doc ? 'en' : initial;
  let language = available.includes(preferred) ? preferred : 'en';
  function translate(value, depth = 0) {
    const original = String(value ?? '');
    if (language === 'en' || !/[A-Za-z]/.test(original)) return original;
    const { catalog, patterns } = getCatalog(language);
    const key = normalize(original);
    if (catalog.has(key)) return catalog.get(key);
    if (depth < 3) {
      const affix = key.match(/^([/\[\]0-9\s·:()]*)([A-Za-z][\s\S]*?)([\s:()→←↗↖]*)$/);
      if (affix && (affix[1] || affix[3]) && affix[2] !== key) {
        const body = translate(affix[2], depth + 1);
        if (body !== affix[2]) return affix[1] + body + affix[3];
      }
    }
    if (depth < 3 && key.length < 6000) {
      for (const pattern of patterns) {
        const match = key.match(pattern.regex);
        if (!match) continue;
        const values = {};
        pattern.ids.forEach((id, i) => { values[id] = translate(match[i + 1], depth + 1); });
        return pattern.target.replace(/\{\{(\d+)\}\}/g, (all, id) => values[id] ?? all);
      }
      // Renderers sometimes join several separately authored messages.
      const sentences = original.split(/(?<=[.!?])\s+(?=[A-Z])|\n/);
      if (sentences.length > 1) {
        const translated = sentences.map(sentence => translate(sentence, depth + 1));
        if (translated.some((sentence, i) => sentence !== sentences[i])) return translated.join(' ');
      }
    }
    return original;
  }
  const API = {
    get lang() { return language; },
    t: translate,
    source: node => !node ? undefined : node.nodeType === 3 ? (language === 'en' ? node.nodeValue : sources.get(node)?.source ?? node.nodeValue) : [...node.childNodes].map(child => API.source(child)).join(''),
    refresh: () => { if (mounted && preferred !== 'en') { observer.disconnect(); walk(doc.documentElement); observe(); } },
    setLanguage,
    // Search labels can be matched in the selected language without changing stored values.
    searchText: value => normalize(String(value) + ' ' + translate(value)).toLocaleLowerCase(),
    ready: null
  };
  root.LFM = API;
  if (!doc) return;
  function setDirection() {
    doc.documentElement.lang = language;
    doc.documentElement.dir = languages[language].dir;
    doc.documentElement.dataset.siteLanguage = language;
  }
  setDirection();
  const sources = new WeakMap(), attributes = new WeakMap(), linkSources = new WeakMap();
  const skip = 'script,style,code,pre,[contenteditable="true"],[translate="no"],[data-lfm-private],#site-language';
  const attributeNames = ['title', 'placeholder', 'aria-label', 'aria-valuetext', 'alt'];
  let observer, pending = new Set(), frame = 0, mounted = false;
  function applyText(node) {
    if (!node.parentElement || node.parentElement.closest(skip + ',textarea')) return;
    if (node.parentElement.matches('option') && !node.parentElement.hasAttribute('value')) node.parentElement.setAttribute('value', node.parentElement.value);
    const current = node.nodeValue;
    let record = sources.get(node);
    if (!record || current !== record.output) record = { source: current, output: current };
    const translated = translate(record.source);
    const whitespace = record.source.match(/^(\s*)[\s\S]*?(\s*)$/);
    const next = translated === record.source ? record.source : whitespace[1] + translated + whitespace[2];
    record.output = next; sources.set(node, record);
    if (node.nodeValue !== next) node.nodeValue = next;
  }
  function applyAttributes(element) {
    if (element.closest(skip)) return;
    const names = element.matches('meta[name="description"],meta[property="og:title"],meta[property="og:description"]') ? [...attributeNames, 'content'] : attributeNames;
    let records = attributes.get(element);
    if (!records) { records = {}; attributes.set(element, records); }
    for (const name of names) {
      const current = element.getAttribute(name);
      if (current === null) continue;
      let record = records[name];
      if (!record || current !== record.output) record = { source: current, output: current };
      const next = translate(record.source);
      record.output = next; records[name] = record;
      if (current !== next) element.setAttribute(name, next);
    }
    if (element.matches('a[href]')) updateLink(element);
  }
  function updateLink(element) {
    if (element.closest('#site-language') || element.hasAttribute('download')) return;
    const current = element.getAttribute('href');
    let record = linkSources.get(element);
    if (!record || current !== record.output) record = { source: current, output: current };
    if (!record.source || record.source.startsWith('#')) return;
    try {
      const url = new URL(record.source, root.location.href);
      if (url.origin !== root.location.origin || !/^https?:$/.test(url.protocol)) return;
      if (!url.pathname.endsWith('/') && !/\.html?$/.test(url.pathname)) return;
      if (preferred !== 'en') url.searchParams.set('lang', preferred);
      else url.searchParams.delete('lang');
      record.output = url.pathname + url.search + url.hash;
      linkSources.set(element, record);
      if (current !== record.output) element.setAttribute('href', record.output);
    } catch (_) { /* Preserve a link if it is not a normal website destination. */ }
  }
  function walk(scope) {
    if (!scope || !scope.isConnected) return;
    if (scope.nodeType === 3) { applyText(scope); return; }
    if (scope.nodeType !== 1 && scope.nodeType !== 9) return;
    if (scope.nodeType === 1 && scope.closest(skip)) return;
    if (scope.nodeType === 1) applyAttributes(scope);
    const walker = doc.createTreeWalker(scope, root.NodeFilter.SHOW_ELEMENT | root.NodeFilter.SHOW_TEXT, {
      acceptNode: node => node.nodeType === 1 && node.matches(skip) ? root.NodeFilter.FILTER_REJECT : root.NodeFilter.FILTER_ACCEPT
    });
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) applyText(node); else applyAttributes(node);
    }
  }
  function observe() {
    if (preferred === 'en') return;
    observer?.observe(doc.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...attributeNames, 'href', 'content'] });
  }
  function flush() {
    frame = 0; observer?.disconnect();
    const scopes = [...pending]; pending.clear();
    for (const scope of scopes) walk(scope);
    observe();
  }
  function schedule(scope) {
    if (scope) pending.add(scope);
    if (!frame) frame = root.requestAnimationFrame(flush);
  }
  function refreshControl() {
    const bar = doc.getElementById('site-language');
    if (!bar) return;
    const info = languages[language];
    const label = bar.querySelector('.site-language-label');
    label.textContent = info.label;
    label.lang = language;
    label.dir = info.dir;
    bar.setAttribute('aria-label', info.label);
    const note = bar.querySelector('.site-language-note');
    const request = languages[preferred];
    const notice = preferred !== language ? request.fallback : doc.body.hasAttribute('data-course-links') ? request.scope : '';
    note.textContent = notice || '';
    note.hidden = !notice;
    note.lang = preferred;
    note.dir = request.dir;
    bar.querySelectorAll('[data-language]').forEach(link => {
      const value = link.dataset.language;
      const url = new URL(root.location.href); url.searchParams.set('lang', value);
      link.href = url.pathname + url.search + url.hash;
      link.setAttribute('aria-current', value === language ? 'true' : 'false');
    });
  }
  let generation = 0;
  function setLanguage(value, updateHistory = true) {
    if (!Object.hasOwn(languages, value)) return Promise.resolve(false);
    API.ready = selectLanguage(value, updateHistory, ++generation);
    return API.ready;
  }
  async function selectLanguage(value, updateHistory, request) {
    const next = available.includes(value) ? value : 'en';
    const bar = doc.getElementById('site-language');
    const status = doc.getElementById('site-language-status');
    bar.removeAttribute('aria-busy');
    bar.removeAttribute('data-loading');
    if (next !== 'en' && !catalogs.has(next)) {
      bar.setAttribute('aria-busy', 'true');
      bar.dataset.loading = next;
      status.textContent = languages[next].name + '…';
      try {
        await loadLanguage(next);
      } catch (_) {
        if (request !== generation) return false;
        bar.removeAttribute('aria-busy');
        bar.removeAttribute('data-loading');
        const note = bar.querySelector('.site-language-note');
        note.lang = 'en'; note.dir = 'ltr'; note.hidden = false;
        note.textContent = 'Could not load ' + languages[next].name + '. Select the language again to retry.';
        status.lang = 'en'; status.textContent = note.textContent;
        return false;
      }
      // A slower download must never undo a more recent selection.
      if (request !== generation) return false;
      bar.removeAttribute('aria-busy');
      bar.removeAttribute('data-loading');
      getCatalog(next);
    }
    const changed = preferred !== value;
    preferred = value;
    language = next;
    setDirection();
    try { root.localStorage.setItem('lfm-language', value); } catch (_) {}
    if (updateHistory) {
      const url = new URL(root.location.href); url.searchParams.set('lang', value);
      root.history.replaceState(root.history.state, '', url.pathname + url.search + url.hash);
    }
    refreshControl();
    if (changed) {
      observer.disconnect();
      pending.clear();
      walk(doc.documentElement);
      observe();
      root.dispatchEvent(new root.CustomEvent('lfmlanguagechange', { detail: { language } }));
    }
    status.lang = language;
    status.dir = languages[language].dir;
    status.textContent = languages[language].status;
    return true;
  }
  function mount() {
    if (mounted) return; mounted = true;
    const bar = doc.createElement('nav');
    bar.id = 'site-language'; bar.className = 'site-language'; bar.dir = 'ltr';
    if (punjabi) bar.classList.add('has-punjabi');
    bar.innerHTML = '<div class="site-language-inner"><span class="site-language-label"></span><div class="site-language-options"></div><span id="site-language-status" class="language-sr-only" aria-live="polite"></span></div><p class="site-language-note" hidden></p>';
    const options = bar.querySelector('.site-language-options');
    for (const locale of available) {
      const link = doc.createElement('a');
      link.dataset.language = locale;
      link.lang = locale;
      link.hreflang = locale;
      link.dir = languages[locale].dir;
      link.textContent = languages[locale].name;
      options.append(link);
    }
    doc.body.prepend(bar);
    bar.addEventListener('click', event => {
      const link = event.target.closest('[data-language]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault(); setLanguage(link.dataset.language);
    });
    refreshControl();
    observer = new root.MutationObserver(mutations => {
      for (const mutation of mutations) {
        if (mutation.type === 'childList') mutation.addedNodes.forEach(schedule);
        else schedule(mutation.target);
      }
    });
    doc.documentElement.classList.add('lfm-i18n-ready');
    // English already exists in the HTML. No scanning or observing the
    // document is necessary until a reader asks for a different language.
    if (initial === 'en') API.ready = Promise.resolve(true);
    else setLanguage(initial, false);
  }
  root.addEventListener('popstate', () => {
    const selected = new URL(root.location.href).searchParams.get('lang');
    if (Object.hasOwn(languages, selected)) setLanguage(selected, false);
  });
  // Browser dialogs are authored UI too. User-entered form values are never changed.
  for (const name of ['alert', 'confirm']) {
    if (typeof root[name] !== 'function') continue;
    const native = root[name].bind(root);
    root[name] = message => native(translate(message));
  }
  const nativePrint = typeof root.print === 'function' ? root.print.bind(root) : null;
  if (nativePrint) root.print = () => { API.refresh(); nativePrint(); };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', mount); else mount();
})(typeof window === 'undefined' ? globalThis : window);
