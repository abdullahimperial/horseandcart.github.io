/* Household spending suggestions for explicit statement MCCs. See MERCHANT-SOURCES.md. */
(function (root) {
  'use strict';
  const interac = 'https://www.interac.ca/en/payments/business/understanding-fees/';
  const tangerine = 'https://www.tangerine.ca/en/personal/spend/credit-cards/merchant-category-codes';
  const visa = 'https://www.visa.ca/content/dam/VCOM/download/merchants/visa-merchant-data-standards-manual.pdf';
  const groups = [
    // Each reference identifies the merchant type. The household categories are ours.
    ['Groceries', interac, '5411 5451 5462 5499'],
    ['Transport', interac, '4111 4112 4121 4131 4784 5552 7523 7542'],
    ['Dining & shopping', interac, '5811 5814'],
    ['Shopping', interac, '5300 5310 5331 5611 5621 5631 5641 5651 5661 5691 5994'],
    ['Recreation', interac, '7832'],
    ['Health & care', interac, '8050 8062'],
    ['Giving', interac, '8398'],
    ['Taxes', interac, '9311'],
    ['Dining & shopping', tangerine, '5812'],
    ['Transport', tangerine, '5541 5542'],
    ['Health & care', tangerine, '5912'],
    ['Shopping', tangerine, '5712 5719'],
    ['Home renovation', tangerine, '5200 5231 5251 5261 5713 5714 5718'],
    ['Recreation', tangerine, '5816 7032 7922 7929 7941 7991 7996 7997 7998'],
    ['Utilities', visa + '#page=57', '4814 4900'],
    ['Insurance', visa + '#page=89', '6300'],
    ['Housing', visa + '#page=89', '6513'],
    ['Health & care', visa + '#page=105', '8011 8021 8031 8041 8042 8043 8049 8099'],
    ['Education & training', visa + '#page=107', '8211 8220 8241 8244 8249 8299'],
    ['Childcare', visa + '#page=108', '8351'],
  ];
  const codes = new Map();
  for (const [category, sourceUrl, group] of groups) {
    for (const code of group.split(' ')) codes.set(code, { category, sourceUrl });
  }
  function read(value) {
    const code = String(value ?? '').trim();
    return /^\d{4}$/.test(code) ? code : null;
  }
  root.ResetMerchantCodes = { read, lookup: code => codes.get(code) };
})(typeof window !== 'undefined' ? window : globalThis);
