const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const model = require('../assets/stage-model.js');
const read = p => fs.readFileSync(path.resolve(__dirname, '..', p), 'utf8');
const ctx = {window:{}};
for (const file of ['chapters','chapters-ur']) vm.runInNewContext(read('assets/' + file + '.js'),ctx);
const {MoneyChapters:en, UrduChapters:ur} = JSON.parse(JSON.stringify(ctx.window));
const names = ['Understand','Save','Build Resilience','Preserve','Grow','Transfer','Give'];

test('only the seven stages appear in the course and its reading fallback', () => {
  assert.deepEqual(en.map(c => c.name),names);
  const html = read('index.html');
  const fallback = html.split('<noscript>')[1].split('</noscript>')[0];
  assert.deepEqual([...fallback.matchAll(/<li><a [^>]*>([^<]+)<\/a>/g)].map(m=>m[1]),names);
  const scripts = [...html.matchAll(/<script src="assets\/([^?"]+)\?[^"]+" defer>/g)].map(m=>m[1]);
  assert.equal(scripts.at(-1),'stages.js');
  for (const name of ['chapters','stage-early','stage-later','stage-model','phone-plan']) assert.ok(scripts.includes(name+'.js'));
  assert.ok(!scripts.includes('chapters-ur.js'));
  assert.match(read('assets/stages.js'),/pf-course-stages-v1/);
});

test('each prediction and new situation has three distinct explanations in each language', () => {
  for (const rows of [en,ur]) {
    assert.deepEqual(rows.map(c=>c.key),[2,0,1,1,2,0,2]);
    assert.deepEqual(rows.map(c=>c.answer),[0,2,1,0,1,2,0]);
    assert.equal(new Set(rows.map(c=>c.task)).size,7);
    for (const c of rows) {
      for (const k of ['goal','case','predict','story','lesson','task','check','action','example','evidence']) assert.ok(c[k].trim(),k);
      for (const group of [c.picks,c.options,c.feedback,c.why]) {
        assert.equal(group.length,3);
        assert.equal(new Set(group.map(s=>s.trim())).size,3);
      }
      assert.notEqual(c.predict,c.check);
    }
  }
  const money = v => (JSON.stringify(v).match(/\$\d+(?:,\d{3})*/g)||[]).sort();
  for (const [i,c] of en.entries()) {
    assert.match(ur[i].name,/[\u0600-\u06ff]/);
    for (const k of Object.keys(c)) assert.deepEqual(money(c[k]),money(ur[i][k]),c.name+' '+k);
  }
});

test('loading or resetting an example alone cannot satisfy practice', () => {
  const defaults = [{income:3600,outflows:3800,cut:0},{leaks:false,bills:false,support:false,habits:false},
    {cash:1050,arrival:0},{sales:0},{goal:0,change:0,budget:0,extra:0},{reply:0,fare:0},{room:0,offer:0}];
  const edits = [{cut:100},{bills:true},{arrival:20},{sales:1},{goal:1},{reply:2},{offer:1}];
  defaults.forEach((s,i) => {
    assert.equal(model.changed(i+1,s),false);
    assert.ok(model.changed(i+1,{...s,...edits[i]}));
  });
});

test('completion needs an attempt, practice, a correct new decision and a dated action', () => {
  const data = model.restore();
  for (const [i,c] of en.entries()) {
    const item=data.chapters[i], missing=()=>model.missing(item,c);
    assert.equal(missing(),'guess');
    item.guess=(c.key+1)%3;
    assert.equal(missing(),'practice');
    item.practised=true;
    item.check=(c.answer+1)%3;
    assert.equal(missing(),'check');
    item.check=c.answer;
    item.action='  ';
    assert.equal(missing(),'action');
    item.action='Check a sample bill';
    item.date='2027-02-29';
    assert.equal(missing(),'date');
    item.date='2028-02-29';
    assert.equal(missing(),'');
    assert.equal(model.complete(item,c),false);
    item.finished=true;
    assert.ok(model.complete(item,ur[i]));
    assert.equal(model.summary(data,en).count,i+1);
  }
  assert.equal(model.summary(data,en).next,0);
  data.chapters[3].action='';
  assert.equal(model.summary(model.restore(data),en).next,4);
});

test('restore handles damaged fields, limits priorities and resumes the current chapter', () => {
  const data = model.restore({last:6,chapters:[{guess:9,date:'2027-13-32',action:123,finished:true},null]});
  assert.equal(data.chapters.length,7);
  assert.equal(data.chapters[0].guess,null);
  assert.equal(data.chapters[0].date,'');
  assert.equal(model.summary(data,en).next,6);
  assert.equal(model.summary(data,en).count,0);
  assert.equal(model.prioritize(data,1),false);
  data.chapters.forEach((r,i)=>{r.action='Sample '+i});
  for (const n of [3,1,7]) assert.ok(model.prioritize(data,n));
  assert.equal(model.prioritize(data,2),false);
  assert.deepEqual(model.restore(data).priority,[3,1,7]);
  assert.ok(model.prioritize(data,1));
  assert.ok(model.prioritize(data,2));
  assert.deepEqual(data.priority,[3,7,2]);
  assert.deepEqual(model.restore({priority:[1,1,-1,null,8,3,2,6]}).priority,[1,3,2]);
});

test('an open lesson and an open plan retain edits to independent fields', () => {
  const base=model.restore(), here=model.restore(), other=model.restore();
  here.chapters[0].action='Compare bills';
  here.last=1;
  other.chapters[0].review='Review in March';
  other.chapters[4].action='Try a smaller weekly goal';
  other.priority=[5];
  model.reconcile(here,base,other);
  assert.equal(here.chapters[0].review,'Review in March');
  assert.equal(here.chapters[0].action,'Compare bills');
  assert.equal(here.chapters[4].action,other.chapters[4].action);
  assert.deepEqual(here.priority,[5]);
  assert.equal(here.last,1);
  model.reconcile(here,model.restore(here),model.restore());
  assert.deepEqual(here,model.restore());
});
