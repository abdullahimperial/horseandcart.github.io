// Run the same fictional inputs against this checkout or an earlier app directory.
const fs = require('node:fs');
const path = require('node:path');

const fixture = path.join(__dirname, '../apps/financial-reset/tests/fixtures/canadian-descriptors.tsv');
function readFixtures() {
  return fs.readFileSync(fixture, 'utf8').trimEnd().split('\n').slice(1).map(line => {
    const [expectation, description, merchant, category] = line.split('\t');
    return {expectation, description, merchant, category};
  });
}
module.exports = {readFixtures};

if (require.main === module) {
  const app = path.resolve(process.argv[2] || path.join(__dirname, '../apps/financial-reset'));
  for (const file of ['merchant-extra.js', 'merchant-rules.js', 'engine.js']) require(path.join(app, file));
  const result = {rules: ResetMerchants.allRules.length, positives: 0, correctIdentity: 0, wrongIdentity: 0,
    unresolvedIdentity: 0, correctCategory: 0, negatives: 0, falseIdentities: 0};
  for (const row of readFixtures()) {
    const prediction = ResetEngine.categorySuggestion(row.description, 'out', 'card');
    if (row.expectation === 'negative') {
      result.negatives++;
      if (prediction.merchantName) result.falseIdentities++;
    } else {
      result.positives++;
      if (row.merchant === prediction.merchantName) result.correctIdentity++;
      else if (prediction.merchantName) result.wrongIdentity++;
      else result.unresolvedIdentity++;
      if (prediction.category === row.category) result.correctCategory++;
    }
  }
  console.log(JSON.stringify(result, null, 2));
}
