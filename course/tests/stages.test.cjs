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

test('the basics and worked examples are available before any answer', () => {
  const src=read('assets/stages.js');
  const learn=src.slice(src.indexOf('if(p===0) panel='),src.indexOf('if(p===1) panel='));
  let last=-1;
  for (const field of ['c.principle','c.concepts','c.exampleTitle','c.exampleIntro','worked(c)','c.explanation','c.case','question(c,item,true)','mc-discover']) {
    const at=learn.indexOf(field);
    assert.ok(at>last,field);
    last=at;
  }
  for(const asset of ['chapters','chapters-ur','stages','stage-early','stage-later','new-cases','course','learning-data','learning-lab']) {
    assert.doesNotMatch(read('assets/'+asset+'.js'),/\bNoors?\b|نور خاندان|خاندانِ نور/i,asset);
  }
});

test('each prediction and new situation has three distinct explanations in each language', () => {
  for (const rows of [en,ur]) {
    assert.deepEqual(rows.map(c=>c.key),[2,0,1,1,2,0,2]);
    assert.deepEqual(rows.map(c=>c.answer),[0,2,1,0,1,2,0]);
    assert.equal(new Set(rows.map(c=>c.task)).size,7);
    for (const c of rows) {
      for (const k of ['principle','proofPrompt','proof','takeaway','goal','case','predict','exampleTitle','exampleIntro','explanation','task','check','action','example','evidence']) assert.ok(c[k].trim(),k);
      for (const group of [c.picks,c.options,c.feedback,c.why]) {
        assert.equal(group.length,3);
        assert.equal(new Set(group.map(s=>s.trim())).size,3);
      }
      assert.notEqual(c.predict,c.check);
      assert.equal(c.worked.length,3);
      assert.ok(c.concepts.length >= 3);
      for(const pair of [...c.concepts,...c.worked]) {
        assert.equal(pair.length,2);
        assert.ok(pair.every(s=>s.trim()));
      }
    }
  }
  const money = v => (JSON.stringify(v).match(/\$\d+(?:,\d{3})*/g)||[]).sort();
  for (const [i,c] of en.entries()) {
    assert.match(ur[i].name,/[\u0600-\u06ff]/);
    assert.equal(ur[i].concepts.length,c.concepts.length);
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
    item.action='Save more!';
    assert.equal(missing(),'action');
    item.action='Check a sample bill';
    assert.equal(missing(),'proof');
    item.proof=item.action;
    assert.equal(missing(),'proof');
    item.proof='Compare the next two statements';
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
  assert.deepEqual(model.restore({priority:[1,2]}).priority,[]);
  data.chapters.forEach((r,i)=>{r.action='Sample '+i});
  for (const n of [3,1,7]) assert.ok(model.prioritize(data,n));
  assert.equal(model.prioritize(data,2),false);
  assert.deepEqual(model.restore(data).priority,[3,1,7]);
  assert.ok(model.prioritize(data,1));
  assert.ok(model.prioritize(data,2));
  assert.deepEqual(data.priority,[3,7,2]);
  assert.deepEqual(model.restore({chapters:data.chapters,priority:[1,1,-1,null,8,3,2,6]}).priority,[1,3,2]);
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

test('new amounts are answerable before seeing choices in either script', () => {
  for(const rows of [en,ur]) {
    for(const [i,n] of [10,15,250,240,900].entries()) {
      const c=rows[i];
      assert.equal(model.answerFor(String(n),c),c.answer);
      assert.equal(model.answerFor('$'+n+'.00',c),c.answer);
      assert.equal(model.answerFor('99',c),-1);
      for(const [j,v] of c.options.entries()) assert.equal(model.answerFor(v,c),j);
    }
    assert.equal(model.answerFor('۲۵۰',rows[2]),1);
    assert.equal(model.answerFor('٩٠٠',rows[4]),1);
    assert.equal(model.answerFor('۱٬۰۰۰',rows[4]),2);
    for(const invalid of ['  ','99abc','-15','0.95','1,0','9e2','<b>10</b>']) {
      assert.equal(model.answerFor(invalid,rows[0]),null);
    }
  }
});

test('prior awards and plans survive the new cases, which start unanswered', () => {
  const old={chapters:en.map(c=>({
    guess:c.key,practised:true,check:c.answer,action:'Save more',review:'Older notes',
    date:'2026-12-02',finished:true
  })),priority:[5,7]};
  const restored=model.restore(model.restore(old));
  assert.equal(model.summary(restored,ur).count,7);
  assert.deepEqual(restored.priority,[5,7]);
  assert.deepEqual(restored.chapters.map(c=>c.check),[0,2,1,null,1,null,null]);
  assert.ok(restored.chapters.every(r=>r.earlier && r.review==='Older notes' && r.action==='Save more'));
  assert.equal(model.restore({chapters:[{finished:true}]}).chapters[0].earlier,false);
  const inProgress=model.restore({chapters:[{guess:2,check:0}]});
  assert.equal(inProgress.chapters[0].choices,true);
  assert.equal(model.summary(inProgress,en).count,0);
});

test('each bilingual sample satisfies the two prompts and keeps optional practice and notes',()=>{
  for(const rows of [en,ur]) {
    const state=model.restore();
    rows.forEach((c,i)=>{
      const row=state.chapters[i];
      Object.assign(row,{guess:0,practised:true,check:c.answer,action:c.example,proof:c.proof,
        date:'2027-03-31',extra:{cash:600},amount:'۲۵۰',finished:true});
      assert.equal(model.missing(row,c),'');
    });
    assert.deepEqual(model.restore(state),state);
    assert.equal(model.summary(state,en).count,7);
  }
});

test('later chapters draw scaled comparisons including zero time or money in both languages',()=>{
  const context={window:{}};
  vm.runInNewContext(read('assets/stage-later.js'),context);
  const examples=[
    [4,{sales:1},30/140,40/140],
    [5,{budget:1,goal:0},15/25,20/25],
    [5,{budget:2,goal:2},0,0],
    [6,{fare:1,reply:3},1,20/30],
    [7,{offer:2,room:2},0,15/60],
    [7,{offer:0},1,0]
  ];
  for(const urdu of [true,false]) for(const [n,state,a,b] of examples) {
    const output={};
    const lab={querySelectorAll:()=>[],querySelector:()=>output};
    output.addEventListener=()=>{};
    context.window.StageLabs[n](lab,urdu,state,()=>{throw Error('unexpected save')});
    const values=[...output.innerHTML.matchAll(/style="width:([^%]+)%"/g)].map(m=>Number(m[1]));
    assert.equal(values.length,2);
    for(const [i,fraction] of [a,b].entries()) assert.ok(Math.abs(values[i]-100*fraction)<1e-6);
    assert.doesNotMatch(output.innerHTML,/NaN|undefined|Infinity/);
  }
});
