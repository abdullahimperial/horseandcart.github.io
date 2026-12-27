const {test} = require('node:test');
const assert = require('node:assert/strict');
const {calculate,ranges} = require('../assets/workshop.js');
const fs = require('node:fs');
const vm = require('node:vm');

test('one bilingual workshop exercise per chapter with the same control count',()=>{
  const window={};
  for(const file of ['chapters','chapters-ur'])
    vm.runInNewContext(fs.readFileSync(require.resolve('../assets/'+file+'.js'),'utf8'),{window});
  for(const chapters of [window.MoneyChapters,window.UrduChapters]){
    assert.equal(chapters.length,7);
    chapters.forEach(({workshop},i)=>{
      assert.equal(workshop.length,5);
      assert.equal(workshop[2].length,ranges[i].length);
      assert.ok(workshop.flat().every(s=>s.trim() && !/[<>]/.test(s)));
    });
  }
});

test('starting examples and boundary decisions match the workshop',()=>{
  const results=ranges.map((group,i)=>calculate(i+1,group.map(row=>row[3])));
  assert.deepEqual(results,[[6,150],[444,6],[6,0],[70,840],[20,120],[2,-7],[120]]);
  assert.deepEqual(calculate(2,[0]),[0,450]);
  assert.deepEqual(calculate(3,[400]),[0,44]);
  assert.deepEqual(calculate(3,[444]),[0,0]);
  assert.deepEqual(calculate(4,[0,0]),[100,1200]);
  assert.deepEqual(calculate(4,[200,0]),[300,3600]);
  assert.deepEqual(calculate(4,[0,100]),[0,0]);
  assert.deepEqual(calculate(5,[0]),[0,0]);
  assert.deepEqual(calculate(6,[17]),[9,0]);
  assert.deepEqual(calculate(7,[0]),[0]);
});
