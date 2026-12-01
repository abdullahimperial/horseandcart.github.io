const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFixtures} = require('../../../scripts/measure_merchant_coverage.cjs');
require('../merchant-extra.js');
require('../merchant-rules.js');
require('../merchant-codes.js');
require('../engine.js');
require('../bank-files.js');
const M = globalThis.ResetMerchants;
const E = globalThis.ResetEngine;

test('fictional Canadian descriptors resolve to the expected identity and editable category', () => {
  for (const row of readFixtures()) {
    const match = E.categorySuggestion(row.description, 'out', 'card');
    if (row.expectation === 'match') {
      assert.equal(match.merchantName, row.merchant, row.description);
      assert.equal(match.category, row.category, row.description);
      assert.ok(match.merchantId && match.sourceUrl.startsWith('https://'), row.description);
    } else {
      assert.ok(['negative', 'review'].includes(row.expectation));
      assert.equal(match.merchantName, null, row.description);
    }
  }
});

test('all catalog IDs are unique and each bounded alias resolves to its owner', () => {
  const ids = new Set();
  for (const rule of M.allRules) {
    const id = rule.id || rule.nsi;
    assert.ok(id && !ids.has(id), id);
    ids.add(id);
    for (const alias of rule.aliases) {
      assert.equal(M.match(alias)?.merchantId, id, alias);
    }
    for (const alias of rule.numberedAliases || []) {
      assert.equal(M.match('POS ' + alias + ' STORE #0321')?.merchantId, id, alias);
      assert.equal(M.match(alias), null, alias);
    }
  }
});

test('financial context and explicit transaction codes take precedence where appropriate', () => {
  const cases = [
    ['Canadian Tire Mastercard Payment', 'out', 'chequing', '5411', 'Transfer / card payment'],
    ['Canadian Tire Gas+ monthly account fee', 'out', 'chequing', '5411', 'Bank fees'],
    ['Canadian Tire #412', 'out', 'card', '5411', 'Groceries'],
    ['Canadian Tire Gas+ #412', 'out', 'card', '5411', 'Transport'],
    ['Canadian Tire Auto Centre #412', 'out', 'card', '5411', 'Transport'],
    ['NorthMart #412', 'out', 'card', '5912', 'Health & care'],
    ['Metro Plus PAYROLL', 'in', 'chequing', '5411', 'Income'],
    ['Manitoba Hydro PAD', 'out', 'chequing', '', 'Utilities'],
    ['Manitoba Hydro deposit', 'in', 'chequing', '4900', 'Other'],
    ['Interac E-Transfer London Drugs', 'out', 'chequing', '5411', 'Other'],
    ['Virement Interac Canadian Tire', 'out', 'chequing', '5411', 'Other'],
    ['Sport Chek deposit', 'in', 'chequing', '', 'Other'],
    ['Sport Chek purchase refund', 'in', 'chequing', '', 'Shopping'],
    ['PAIEMENT DE LA CARTE DE CRÉDIT CANADIAN TIRE', 'out', 'chequing', '5411', 'Transfer / card payment'],
    ['FRAIS DE RETARD DE PAIEMENT CARTE VISA CANADIAN TIRE', 'out', 'card', '5411', 'Bank fees'],
    ["FRAIS D’INTÉRÊTS CANADIAN TIRE MASTERCARD", 'out', 'card', '5411', 'Financing charges'],
    ['PAIEMENT PAR CARTE DE CRÉDIT METRO PLUS', 'out', 'card', '', 'Groceries'],
    ["REMBOURSEMENT D’ACHAT METRO PLUS", 'in', 'chequing', '', 'Groceries'],
  ];
  for (const [description,flow,account,mcc,category] of cases) {
    const result = E.categorySuggestion(description, flow, account, mcc);
    assert.equal(result.category, category, description);
    assert.ok(result.merchantId, description);
  }
});

test('OFX-family exports retain Canadian identity and SIC independently of the suggested category', () => {
  const record = '<STMTTRN><TRNTYPE>DEBIT</TRNTYPE><DTPOSTED>20261101</DTPOSTED><TRNAMT>-20</TRNAMT>' +
    '<FITID>fiction-01</FITID><NAME>KAL TIRE</NAME><MEMO>Edmonton</MEMO><SIC>5411</SIC></STMTTRN>';
  const body = '<?xml version="1.0"?><OFX><CCSTMTRS><CURDEF>CAD</CURDEF><CCACCTFROM><ACCTID>fiction</ACCTID>' +
    '</CCACCTFROM><BANKTRANLIST>' + record + '</BANKTRANLIST></CCSTMTRS></OFX>';
  for (const ext of ['ofx','qfx','qbo']) {
    const parsed = ResetBankFiles.parse(body, 'fiction.' + ext);
    const [row] = ResetBankFiles.normalize(parsed, 0, 'card').transactions;
    assert.equal(row.merchantName, 'Kal Tire');
    assert.equal(row.category, 'Transport');
    assert.equal(row.sic, '5411');
    assert.equal(row.mcc, undefined);
    const fee = ResetBankFiles.parse(body.replace('>DEBIT<','>FEE<'), 'fiction.' + ext);
    const [charge] = ResetBankFiles.normalize(fee, 0, 'card').transactions;
    assert.equal(charge.merchantName, 'Kal Tire');
    assert.equal(charge.category, 'Bank fees');
    assert.equal(charge.categorySource, 'OFX transaction type');
    row.category = 'Other';
    assert.equal(E.summarize([row], row.date, row.date).totals.Other, 20);
  }
});
