// Keep application state independent of the optional readings and their saved IDs.
// A first guess can be wrong. The fresh case and a dated action are the exit check.
(function(root) {
  'use strict';
  const record = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const text = value => typeof value === 'string' ? value.slice(0, 1500) : '';
  const pick = value => [0,1,2].includes(value) ? value : null;
  function date(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(value)) return '';
    const day = new Date(value + 'T00:00:00Z');
    return Number.isFinite(day.valueOf()) && day.toISOString().slice(0,10) === value ? value : '';
  }
  function restore(input) {
    const v = record(input);
    const chapters = Array.from({length:7}, (_,i) => {
      const item = record(v.chapters?.[i]);
      return {
        phase: pick(item.phase) || 0, guess: pick(item.guess), check: pick(item.check),
        lab: record(item.lab), phone: record(item.phone), practised: item.practised === true,
        action: text(item.action), date: date(item.date), review: text(item.review),
        finished: item.finished === true
      };
    });
    const priority = [...new Set(Array.isArray(v.priority) ? v.priority : [])]
      .filter(n => Number.isInteger(n) && n >= 1 && n <= 7).slice(0,3);
    const last = Number.isInteger(v.last) && v.last >= 1 && v.last <= 7 ? v.last : 0;
    return {chapters, priority, last};
  }
  // A reset or reselecting the current default is not a practice attempt.
  // Later exercises store the zero-based index of each selected option.
  function changed(n, state) {
    const defaults = {1:{income:3600, outflows:3800, cut:0}, 3:{cash:1050, arrival:0}};
    return Object.entries(record(state)).some(([key,value]) =>
      n === 2 ? value === true : Number.isFinite(value) && value !== (defaults[n]?.[key] ?? 0));
  }
  function missing(item, chapter) {
    if (pick(item.guess) === null) return 'guess';
    if (!item.practised) return 'practice';
    if (item.check !== chapter.answer) return 'check';
    if (!item.action.trim()) return 'action';
    if (!date(item.date)) return 'date';
    return '';
  }
  function complete(item, chapter) { return item.finished && !missing(item,chapter); }
  function summary(model, chapters) {
    const done = model.chapters.map((c,i)=>complete(c,chapters[i]));
    const next = model.last && !done[model.last-1] ? model.last : done.indexOf(false)+1;
    return {done, count: done.filter(Boolean).length, next};
  }
  function prioritize(model, n) {
    if (model.priority.includes(n)) model.priority = model.priority.filter(p=>p!==n);
    else if (model.priority.length < 3 && model.chapters[n-1]?.action.trim()) model.priority.push(n);
    else return false;
    return true;
  }
  // A learner can have the plan and a lesson open at once. Retain another
  // tab's changes to untouched fields, even if its storage event is pending.
  function reconcile(current, base, latest) {
    const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
    current.chapters.forEach((row,i)=>{
      for (const k of Object.keys(row)) {
        if (same(row[k],base.chapters[i][k])) row[k]=latest.chapters[i][k];
      }
    });
    for (const k of ['priority','last']) {
      if (same(current[k],base[k])) current[k]=latest[k];
    }
    current.priority = current.priority.filter(n=>current.chapters[n-1].action.trim());
  }
  const api = {restore,reconcile,changed,missing,complete,summary,prioritize};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.StageModel = api;
})(typeof window === 'undefined' ? globalThis : window);
