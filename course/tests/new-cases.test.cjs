const test = require('node:test');
const assert = require('node:assert/strict');
const {washer, payroll, MorePractice} = require('../assets/new-cases.js');

test('washer compares equal periods and charges only the first repair today', () => {
  for (const cash of [220,600]) {
    const once = washer({months:24, cash}), twice = washer({months:12, cash});
    assert.deepEqual([once.repairCost, twice.repairCost, once.newCost, twice.newCost], [612,792,732,732]);
    assert.deepEqual([once.saving, twice.saving], [120,-60]);
    for (const data of [once,twice]) {
      assert.equal(data.afterRepair, cash-180);
      assert.equal(data.afterPurchase, cash-540);
    }
  }
});

test('payroll caps the match, excludes pending money and applies a loss to all invested money', () => {
  for (const [deposit,possible] of [[20,10],[40,20],[60,20]]) {
    for (const confirmed of [true,false]) for (const fall of [true,false]) {
      const result = payroll({deposit, confirmed, fall});
      const invested = deposit + (confirmed ? possible : 0);
      assert.equal(result.possible, possible);
      assert.equal(result.invested, invested);
      assert.equal(result.value, fall ? invested * 0.9 : invested);
      assert.equal(result.cash, 40-deposit);
    }
  }
});

test('saved controls accept only known options and never trust restored totals', () => {
  assert.deepEqual(washer({cash:'600',months:0,newCost:1}), washer());
  assert.deepEqual(payroll({deposit:-5,confirmed:'true',fall:1,invested:100}), payroll());
});

// Exercise the rendering contract without a browser. Chrome tests also cover layout and navigation.
function mount(n, ur, state) {
  const buttons = [], result = {}, saved = [];
  const root = {
    querySelector: () => result,
    querySelectorAll() {
      for (const [,nc,value] of this.innerHTML.matchAll(/data-nc="(\w+)" data-value="(\w+)"/g)) {
        buttons.push({dataset:{nc,value}, setAttribute(k,v) { this[k]=v; }, addEventListener(k,f) { this[k]=f; }});
      }
      return buttons;
    }
  };
  MorePractice(n,root,ur,state, data => saved.push(data));
  return {
    saved, result,
    choose(key, val) {
      const button = buttons.find(b=>b.dataset.nc===key && b.dataset.value===String(val));
      button.click();
      assert.equal(button['aria-pressed'], 'true');
    }
  };
}

test('both languages keep choices on remount and only save a change', () => {
  for (const ur of [false,true]) {
    const repair = mount(4,ur);
    repair.choose('months',24);
    assert.equal(repair.saved.length,0);
    repair.choose('months',12);
    repair.choose('cash',600);
    assert.deepEqual(repair.saved.at(-1),{months:12,cash:600});
    assert.match(repair.result.innerHTML,/\$792/);
    assert.match(repair.result.innerHTML,/\$420/);
    const match = mount(5,ur);
    assert.equal(match.saved.length,0);
    match.choose('confirmed',true);
    match.choose('fall',true);
    assert.match(match.result.innerHTML,/\$54/);
    match.choose('deposit',60);
    assert.match(match.result.innerHTML,/\$72/);
    const restored = mount(5,!ur,match.saved.at(-1));
    assert.equal(restored.saved.length,0);
    assert.match(restored.result.innerHTML,/\$72/);
    restored.choose('confirmed',false);
    assert.match(restored.result.innerHTML,/\$54/);
    assert.deepEqual(restored.saved[0],{deposit:60,confirmed:false,fall:true});
  }
});
