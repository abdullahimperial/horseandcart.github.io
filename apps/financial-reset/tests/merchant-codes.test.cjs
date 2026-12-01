const {test} = require('node:test');
const assert = require('node:assert/strict');
require('../merchant-extra.js');
require('../merchant-rules.js');
require('../merchant-codes.js');
require('../engine.js');
const E = globalThis.ResetEngine;
const codes = globalThis.ResetMerchantCodes;

function importRows(rows, account = 'card', mcc = 0) {
  const csv = 'MCC,Date,Description,Amount\n' + rows.map(([code, text, amount = 10]) =>
    [code, '2026-11-01', text, amount].join(',')
  ).join('\n');
  return E.normalize(E.parseCSV(csv), {mcc, date:1, description:2, amount:3, mode:'signed', positive:account==='card'?'out':'in'}, account).transactions;
}

test('71 exact MCCs have a source and one of the 14 supported household categories', () => {
  const categories = new Set();
  let count = 0;
  for (let i = 0; i <= 9999; i++) {
    const code = String(i).padStart(4,'0');
    const row = codes.lookup(code);
    if (!row) continue;
    assert.ok(E.categories.includes(row.category),code);
    assert.match(new URL(row.sourceUrl).hostname, /^www\.(interac\.ca|visa\.ca|tangerine\.ca)$/);
    categories.add(row.category);
    count++;
  }
  assert.equal(count,71);
  assert.equal(categories.size,14);
});
test('explicit codes suggest categories for unfamiliar merchants without inventing an identity', () => {
  const pairs = [[' 5411 ','Groceries'],['5552','Transport'],['8351','Childcare'],['8021','Health & care'],['6300','Insurance'],['8211','Education & training'],['4900','Utilities'],['9311','Taxes']];
  const rows = importRows(pairs.map(([code])=>[code,'Fictional vendor']));
  rows.forEach((row,i)=>{
    assert.equal(row.category,pairs[i][1]);
    assert.equal(row.categorySource,'MCC');
    assert.equal(row.mcc,pairs[i][0].trim());
    assert.equal(row.merchantName,null);
    assert.equal(row.merchantSourceUrl,null);
  });
});
test('only a mapped four-digit field identifies a code, even beside a number in the description', () => {
  const rows = importRows(['','541','54111','5411.0','MCC 5411','54x1','0011','9999','6011'].map(code=>[code,'Shop #5411']));
  assert.deepEqual(rows.map(t=>t.mcc),[null,null,null,null,null,null,'0011','9999','6011']);
  for(const row of rows) assert.equal(row.category,'Other');
  assert.equal(importRows([['5411','Fictional']], 'card', -1)[0].category,'Other');
  assert.throws(()=>importRows([['5411','Fictional']], 'card', 3),/separate column/);
});
test('MCC refines a general retailer while protecting specific departments and financial context', () => {
  const rows = importRows([['5411','WALMART'],['5300','COSTCO PHARMACY'],['5411','VISA PAYMENT RECEIVED',-10],['5411','VISA PAYMENT LATE FEE'],['5411','PURCHASE INTEREST'],['5411','E-TRANSFER'],['5411','ATM'],['5411','MoneyGram'],['5411','BILL PAYMENT'],['5411','RRSP CONTRIBUTION'],['5411','LYFT TEMP AUTH HOLD']]);
  assert.deepEqual(rows.map(t=>t.category),['Groceries','Health & care','Transfer / card payment','Bank fees','Financing charges','Other','Other','Other','Other','Investments','Transport']);
  assert.equal(rows[0].merchantName,'Walmart');
  assert.equal(rows[0].categorySource,'MCC');
  const incoming = importRows([['5411','PAYROLL'],['5411','Unknown deposit'],['5411','BC Hydro'],['5411','FICTIONAL REFUND']], 'chequing');
  assert.deepEqual(incoming.map(t=>t.category),['Income','Other','Other','Groceries']);
});
test('a refund offsets the purchase and a manual category change survives summarization', () => {
  const rows=importRows([['5411','DEMO VENDOR',20],['5411','DEMO VENDOR REFUND',-3],['5411','PAYMENT RECEIVED',-20]]);
  const summarize=()=>E.summarize(rows,'2026-11-01','2026-11-01');
  assert.equal(summarize().expenses,17);
  assert.equal(summarize().refunds,3);
  for(const row of rows.slice(0,2))row.category='Shopping';
  assert.equal(summarize().totals.Shopping,17);
});
test('published descriptors and payees match across punctuation without a code', () => {
  const cases=[
    ['PRESTO UNPAID FARE AB123','official:presto_contactless','Transport'],
    ['HOTSPOT PARKING','official:hotspot_parking','Transport'],
    ['BC HYDRO','official:bc_hydro','Utilities'],
    ['HydroOneNetworks','official:hydro_one_networks','Utilities'],
    ['Freedom Mobile','official:freedom_mobile','Utilities'],
    ['Encor Commercial','official:encor','Utilities'],
    ['TORONTO (CITY OF) PROPERTY TAX','official:toronto_property_tax','Taxes'],
    ['CITY OF TORONTO - UTILITY','official:toronto_utility','Utilities'],
    ['University of Alberta - Tuition Fees','official:ualberta_tuition','Education & training'],
    ['University of Alberta - Residence and Meal Plan','official:ualberta_room_board','Other'],
    ['University of Calgary – Tuition','official:ucalgary_tuition','Education & training'],
    ['Univ of Calgary Residence Fee','official:ucalgary_residence','Housing'],
    ['UBC TUITION FEES','official:ubc_tuition','Education & training'],
    ['GOOGLE *Devices','official:google_devices','Shopping'],
    ['GOOGLE *Play Credit','official:google_play_credit','Other']
  ];
  for(const [text,id,category] of cases){
    const row=E.categorySuggestion(text,'out','chequing');
    assert.equal(row.merchantId,id,text);
    assert.equal(row.category,category,text);
    assert.match(row.sourceUrl,/^https:/);
  }
  for(const text of ['Presto Pizza','HOTSPOT WIFI','City of Toronto','UBC','GOOGLE *Fictional','Encor Interiors'])assert.equal(globalThis.ResetMerchants.match(text),null,text);
});
