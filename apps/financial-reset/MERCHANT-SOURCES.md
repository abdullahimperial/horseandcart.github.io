# Merchant sources and import formats

Money Snapshot uses local, editable categorization suggestions. No transaction data is sent to a merchant lookup service. There is no subscription or paid data dependency.

## Canadian merchant catalog

The shared web and Android catalog contains **373 merchant, department and bill-payee rules**. The same chain can have separate entries for its store, gas bar and auto centre. The catalog has 248 NSI rules, 71 Merchant Studio rules and 54 rules based on publishers’ own material. The earlier main branch had 122 rules. The initial MCC update brought this to 137, and the Canadian expansion added 236 more.

| Evidence | How the app uses it |
| --- | --- |
| Published merchant or service name | Identifies a brand or department. The review table links to its source. |
| Statement description | Compared locally with reviewed spellings, including editorial abbreviations. A source page for a brand does not verify every issuer’s spelling. |
| Statement MCC | Read only from a mapped CSV column. The 71 supported values have their own references. An OFX SIC or store number never supplies this field. |
| Suggested category | An editable household budget choice. An explicit repayment, charge or payroll entry takes precedence over the store’s usual category. |

**Canadian names and payees.** The new NSI subset consists of 195 records explicitly scoped to Canada or a Canadian subdivision in 29 files of the pinned BSD-3-Clause index. Each generated row retains its source path, NSI ID and Wikidata field. The local selection controls which spellings can match. For example, Co-op Gas Bar and UFA Petroleum have transport suggestions, while the bare Co-op and UFA names lack a specific purchase purpose. Both English and French departmental forms are included. The existing [NSI licence](LICENSE-merchant-data.txt) applies.

The 14 additional Merchant Studio identities include Air Canada, food chains and car rental companies. Selected aliases were checked against the [pinned input](https://github.com/jtvargas/merchant-studio/blob/4f495fbc63a89c9ed8b9faac318d4826e29508d8/data/merchant_aliases.json). Generic terms such as “national car” were dropped. The airline rule excludes similarly named venues and vacation packages. The upstream country hints and MCC hints are not imported as transaction evidence. Attribution and terms remain in the [Merchant Studio licence](LICENSE-merchant-studio.txt).

The 27 additional official-source rules retain a link on each entry. Examples include:

| Canadian sources | Coverage |
| --- | --- |
| [METRO food banners](https://www.corpo.metro.ca/en/about-us/food.html) and [pharmacy banners](https://www.corpo.metro.ca/en/about-us/pharmacy.html) | Food Basics, Food Basics Pharmacy, Metro Pharmacy, Super C and local banners. |
| [Pattison Food Group](https://pattisonfoodgroup.com/retail-banners/), [Real Atlantic Superstore](https://www.atlanticsuperstore.ca/en), [The North West Company](https://www.northwest.ca/about-us/operations) | Western and Atlantic grocers and the Northern Store and NorthMart mixed retailers. |
| [Vancouver’s bank-specific payee list](https://vancouver.ca/home-property-development/pay-through-bank-and-credit-union.aspx), [Calgary’s sample tax bill](https://www.calgary.ca/content/dam/www/cfod/finance/documents/property-tax/tax-bill-sample.pdf#page=2), [Ottawa taxes](https://ottawa.ca/en/pay-through-financial-institution) and [Ottawa water](https://ottawa.ca/en/living-ottawa/water-utility-bills/pay-your-water-utility-bill/how-pay-your-water-utility-bill) | Specific payees including Vancouver City Prop Tax. A municipal name by itself does not identify a bill. |
| [Koodo](https://www.koodomobile.com/en/help/how-pay-your-bill), [SaskEnergy](https://www.saskenergy.com/manage-account/pay-your-bill), [Manitoba Hydro](https://www.hydro.mb.ca/account/billing/payment/), [Nova Scotia Power](https://www.nspower.ca/ways-to-pay) and [Toronto Hydro](https://www.torontohydro.com/for-home/ways-to-pay) | Telecom, energy and water services. Bill-payee wording often differs from a point-of-sale description. |

**Other references evaluated.** Statistics Canada’s [Open Database of Businesses](https://www150.statcan.gc.ca/n1/pub/21-26-0003/212600032023001-eng.htm) offers roughly 450,000 records under the Open Government Licence – Canada. Its 2022 source data cover selected businesses and contain operating names, addresses and NAICS industry fields. A bulk import would introduce many ambiguous names without evidence about bank spellings. The [Mastercard Quick Reference Booklet](https://www.mastercard.com/content/dam/mccom/shared/business/support/rules-pdfs/mastercard-quick-reference-booklet-merchant.pdf#page=304) and [Visa Canada data standards](https://www.visa.ca/content/dam/VCOM/download/merchants/visa-merchant-data-standards-manual.pdf#page=22) describe network classifications. Neither network table was redistributed for this expansion.

### Reproduce the catalog and fixture counts

Run from the repository root. The normal generator and all tests use local files.

```sh
python3 scripts/generate_canadian_merchants.py --check
node scripts/measure_merchant_coverage.cjs
python3 scripts/check.py
python3 android/scripts/bundle_web.py
```

Edit [ca-nsi.tsv](../../scripts/merchant-data/ca-nsi.tsv) to change a reviewed NSI selection, then run the generator without `--check`. The TSV lists the accepted aliases explicitly. To verify provenance, point `--verify-source` at a checkout of NSI commit `b4e8deb6e95d0508f2bca9337d96f387d995622f`. The generator checks the upstream Git blob hashes, IDs, names, Wikidata fields and Canadian scope. Application-authored payee rules and the selected CC BY 4.0 entries live in `merchant-extra.js`. The identity tests check every alias against its owner across all sources, including marked store numbers.

The [fictional fixture](tests/fixtures/canadian-descriptors.tsv) contains 87 descriptions with a known underlying merchant and 37 unrelated controls. The positives include six deliberately ambiguous descriptions whose identities the matcher should leave for review. A correct category can come from a keyword without identifying the merchant. Each release was evaluated against the same file. For an earlier checkout, run `node scripts/measure_merchant_coverage.cjs /path/to/old/apps/financial-reset`.

| Result | Main at `1ee7298` | Earlier PR at `6c3d5d0` | Expanded |
| --- | ---: | ---: | ---: |
| Catalog rules | 122 | 137 | 373 |
| Correct identities / 87 | 5 | 7 | 81 |
| Wrong identities / 87 | 2 | 2 | 0 |
| Unresolved identities / 87 | 80 | 78 | 6 |
| Correct budget suggestions / 87 | 19 | 20 | 81 |
| False identities / 37 unrelated descriptions | 3 | 3 | 0 |

The fixture emphasizes newly covered Canadian descriptions. The numbers measure this regression set only. Bank truncation, shared brands and unrelated businesses with identical names can still produce misses or incorrect matches. A store marker lets the app recognize `RCSS #0482` or `SDM STORE #051` at the start of a merchant description, including common purchase prefixes. `SDM TORONTO` and `CO-OP SASKATOON` stay unresolved. The earlier unrestricted “independent”, “landmark” and “adonis” aliases now require more identifying wording.

## Statement MCCs and Canadian payees (30 November 2026)

The initial MCC update contained 137 merchant/service identities (53 NSI, 57 Merchant Studio, 27 official) and a separate lookup for 71 MCCs in 14 spending categories. The categories assigned in Money Snapshot are editorial suggestions. None of these mappings establishes a rewards rate, tax eligibility, the specific item purchased or the merchant's identity.

### Four-digit codes

| Primary reference | Examples of codes used |
| --- | --- |
| [Interac, Understanding Fees](https://www.interac.ca/en/payments/business/understanding-fees/) | 5411 groceries, 4111 public transit, 5552 EV charging, 8062 hospitals, 9311 taxes |
| [Tangerine, Merchant Category Codes](https://www.tangerine.ca/en/personal/spend/credit-cards/merchant-category-codes) | 5542 fuel pumps, 5912 pharmacies, 5251 hardware, 7998 zoos and aquariums |
| [Visa Canada, April 2026 Merchant Data Standards Manual, section 2](https://www.visa.ca/content/dam/VCOM/download/merchants/visa-merchant-data-standards-manual.pdf#page=28) | 4900 utilities, 6300 insurance, 8021 dental care, 8220 postsecondary education, 8351 childcare |

Each group in [merchant-codes.js](merchant-codes.js) links to its originating table or manual page. The app matches exact strings in a selected CSV column. Unknown four-digit codes remain visible, including leading zeroes. Empty or malformed values fall back to the existing rules. Store or terminal numbers in descriptions, merchant IDs and OFX/QFX/QBO SIC values never supply an MCC. A bank's CSV may omit MCCs entirely.

The code fills an otherwise unclassified purchase or explicitly labelled refund. It can also refine a Walmart, Costco or Amazon parent-brand match while retaining the merchant's separate name evidence. A specific merchant or department, an explicit financial event and a user's correction retain precedence. A code alone cannot identify income, turn an unexplained deposit into a refund, or establish the purpose of a money transfer. The review row preserves the imported code after edits.

### Additional merchant and payee identities

| Source | What is matched |
| --- | --- |
| [PRESTO contactless FAQ](https://www.prestocard.ca/en/help-centre/help-by-topic/faq?type=prestoContactless) | Published fare, unpaid fare and inspection descriptors. PRESTO alone is ambiguous. |
| [City of Edmonton](https://www.edmonton.ca/programs_services/apps_mobile/hotspot-parking-app) | HotSpot Parking service name, excluding bare “HotSpot”. |
| [BC Hydro](https://app.bchydro.com/accounts-billing/bill-payment/ways-to-pay.html), [Hydro One](https://www.hydroone.com/rates-and-billing/billing-and-payments), [EPCOR sample bill](https://www.epcor.com/content/dam/epcor/encor-marketing/documents/encor-commercial-bill-example.pdf#page=2) | BC Hydro, Hydro One Networks and Encor by EPCOR payees, including the joined Hydro One code and Encor Commercial. |
| [Freedom Mobile](https://www.freedommobile.ca/en-CA/support/about-payment-options) | Published telecommunications bill payee. |
| [City of Toronto banking table](https://www.toronto.ca/services-payments/property-taxes-utilities/making-online-payments/) | Distinct property-tax and utility payees across six banks. |
| [University of Alberta, payment guide p. 14](https://www.ualberta.ca/en/registrar/media-library/registration-and-courses/2024-01-12_studentfinancialsguide.pdf#page=14), [University of Calgary](https://www.ucalgary.ca/registrar/finances/pay-your-fees), [UBC](https://students.ubc.ca/finances/tuition-fees/paying-tuition/) | Three tuition payees, Calgary residence, and a combined Alberta residence/meal-plan payee left for review. |
| [Google Payments](https://support.google.com/paymentscenter/answer/9003663) | Device purchases and Play balance funding. The latter stays in Other for review. |

Payee names support matching a description on CSV, OFX, QFX and QBO imports. Published bank-payee spellings and provider service names may appear differently in an export. The additions use factual identifiers and locally authored mappings. There is no measured bank-wide recognition rate.

## Merchant names

The original 53 curated entries are derived from the [Name Suggestion Index](https://nsi.guide/) (NSI), snapshot [b4e8deb6e95d0508f2bca9337d96f387d995622f](https://github.com/osmlab/name-suggestion-index/tree/b4e8deb6e95d0508f2bca9337d96f387d995622f), retrieved 7 November 2026 (Edmonton). NSI is an open community-maintained index of brand names, geographic scope and identifiers. It is not an authoritative bank statement descriptor database.

The subset covers Canadian and relevant international grocery, fast-food, pharmacy, home-improvement and cinema brands. Each entry in `merchant-rules.js` retains the NSI identifier, brand Wikidata identifier when supplied, and source JSON path. The source files are:

- `data/brands/shop/supermarket.json`
- `data/brands/amenity/fast_food.json`
- `data/brands/amenity/pharmacy.json`
- `data/brands/shop/doityourself.json`
- `data/brands/amenity/cinema.json`

NSI material is distributed under the BSD 3-Clause licence. See [the retained copyright notice and full terms](LICENSE-merchant-data.txt). The source and its contributors do not endorse this app.

## How suggestions work

The app maintains its own mapping from these merchant types to spending categories, plus a few normalized spelling aliases. These category decisions are not classifications provided by NSI or the bank. Accents, punctuation and apostrophes are normalized, matches use word boundaries, and longer specific names are checked first. Costco Pharmacy and Costco Food Court therefore have different suggestions from the general retailer. The original subset omitted Metro and IGA. The current catalog accepts qualified forms for both.

Explicit financial descriptions (card settlements, bank charges, investment movements and payroll) take precedence over merchant names. Existing keyword rules also remain available, including PC Express, Dollar Tree, school, INV and Edmonton taxes. INV remains a tentative investment clue because it can also be an invoice abbreviation. User category changes take precedence in calculations. A pharmacy or supermarket can sell items belonging to several categories; always review the actual purchase.

## Free bank file imports

The dependency-free reader supports OFX 1.x SGML and OFX 2.x XML, including bank-download QFX and QBO variants, alongside the existing CSV reader. It follows the [Financial Data Exchange OFX Banking Specification 2.3](https://financialdataexchange.org/common/Uploaded%20files/OFX%20files/OFX%20Banking%20Specification%20v2.3.pdf). Buying Microsoft Money, Quicken or QuickBooks is not required to read those exports here. QIF, IIF, accounting backups, investment/loan statements and non-CAD accounts are not supported.

- All processing occurs in browser memory, with the existing 5 MB and 10,000-record file limits.
- Select one card and one deposit account. Multi-account files require a selection when several compatible accounts are present.
- OFX amount signs determine direction for both account types. Posting dates retain the day written by the bank.
- Posted transactions are imported; pending records are counted and excluded. Only identical repeated FITIDs within the selected statement are omitted. Conflicting IDs and invalid rows block analysis. A transaction correction stream requires a fresh complete CSV export.
- The dated ledger balance can support the emergency cash illustration. Available balances and credit limits are not used. Card balances never count as cash. No per-transaction running balance is invented.
- Explicit bank transaction types can identify fees, interest, dividends and incoming card payments. Generic deposits and transfers do not automatically become income or internal transfers.
- OFX SIC values are preserved only as metadata. They are not treated as card-network merchant category codes (MCC).
- Currency conversion fields require a CAD CSV showing the settled amount. Unknown or malformed structures are rejected rather than silently changing the figures.

Bank-specific variants may need further compatibility work. The automated fixtures use fictional records; private development CSVs are not included in this repository. No live bank connection or institution-wide compatibility certification is claimed.

## Expanded research and curated subset (7 November 2026, Edmonton)

The November 7 pack contained **122 merchant and service entries**: the 53 NSI entries described above, 57 entries adapted from Merchant Studio, and 12 independently researched entries supported by official merchant/organization websites. Identifiers in this app identify its matching rules or the source dataset; they are **not bank-issued merchant IDs, transaction MCCs, or proof of payment purpose**.

### Merchant Studio

**[Enrichment from Merchant Studio by Jonathan Taveras](https://github.com/jtvargas/merchant-studio)**

The dataset is licensed under **CC BY 4.0**, separately from the application's MIT code licence. The data licence and disclaimer are retained in [LICENSE-merchant-studio.txt](LICENSE-merchant-studio.txt). Adapted material is identified in `merchant-extra.js` and remains subject to those attribution terms. Neither source endorses this app.

Source: [data/merchant_aliases.json at 4f495fbc63a89c9ed8b9faac318d4826e29508d8](https://github.com/jtvargas/merchant-studio/blob/4f495fbc63a89c9ed8b9faac318d4826e29508d8/data/merchant_aliases.json). The researched snapshot contains 2,912 entries and 13,946 aliases. The app bundles a reviewed **57-entry subset**, rather than loading the full database or sending transactions to its public API. There are no remote lookups.

Changes to the source subset:

- Map the source taxonomy into Money Snapshot's existing categories. This app owns these category decisions.
- Separate rides, food delivery and membership fees. The source's DoorDash aliases included DashPass in food/dining; official DoorDash evidence supports a separate subscription rule.
- Remove ambiguous short aliases, such as BK and EB, and avoid generic brand strings such as Subway, Gap and Enterprise that could name another type of purchase.
- Preserve negative aliases and meaningful plus signs. Use bounded name matches and longest matching aliases. Specific departments such as Costco Pharmacy, Food Court, Optical and Gasoline take precedence over the generic retailer.
- Permit a narrowly scoped DoorDash prefix to recognize bank descriptors that join the platform and restaurant names without spaces. This remains an app-maintained descriptor rule, not a guarantee from the bank.
- Leave money-transfer providers and generic bank payments in Other until their purpose is established. Identifying BMO or MoneyGram is not evidence of an internal transfer, debt payment or family-support payment.
- Do not assume all Apple billing is a subscription. Apple's documentation says that the descriptor can cover different purchase types. Separate explicit ChatGPT subscriptions from generic OpenAI/API charges.
- Mark explicit ride-platform authorization-hold wording for review. Do not silently delete a CSV row or decide its posted status from a name alone. OFX pending records continue to use the structured pending/posted distinction.
- Preserve explicit financial context such as salary, card settlement and bank fees ahead of merchant-based categories. Retain source identity metadata independently of that category choice.

### Official name and service evidence

These entries use factual names and independently written matching/category rules. The linked pages substantiate the organization or service, not every bank's abbreviated descriptor. Abbreviations such as CI INV SERVICES or COE EDMTAXES are app-maintained suggestions and remain reviewable.

| Entry | Evidence |
| --- | --- |
| DoorDash DashPass | [Official source](https://help.doordash.com/en-ca/consumers/article/what-is-dashpass) |
| Uber One | [Official source](https://help.uber.com/riders/article/what-is-uber-one?nodeId=301585b0-ff5b-4612-b6e8-07bf4126c833) |
| ChatGPT | [Official source](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform) |
| Apple billing | [Official source](https://support.apple.com/en-ca/120164) |
| PC Express | [Official source](https://www.pcexpress.ca/social) |
| PC Express Pass | [Official source](https://www.realcanadiansuperstore.ca/en/pc-express-pass-signup) |
| H&W Produce | [Official source](https://handwproduce.com/) |
| TELUS | [Official source](https://www.telus.com/en/support/article/how-to-pay-your-bill) |
| CI Investment Services | [Official source](https://www.cifinancial.com/ci-is/ca/en/about-us.html) |
| TD Waterhouse / TD Direct Investing | [Official source](https://www.td.com/ca/en/investing/direct-investing/direct-investing-vs-easytrade) |
| City of Edmonton property taxes | [Official source](https://www.edmonton.ca/residential_neighbourhoods/property-taxes) |
| Costco Gasoline | [Official source](https://www.costco.ca/w/-/ab/edmonton/154) |

Additional checks: [BMO's legal identity](https://www.bmo.com/en-ca/main/personal/legal/), [MoneyGram's transfer services](https://www.moneygram.com/ca/en), and [Lyft's authorization explanation](https://help.lyft.com/hc/en-us/all/articles/115012926167-Temporary-authorizations).

### Other sources researched

Large synthetic transaction datasets and open classifier repositories were reviewed as alternatives. [The transaction-classification project](https://github.com/gbadedata/transaction-classification) explicitly notes unverified provenance for its training data. [The FCS project](https://github.com/varchar-io/fcs) describes a server/model workflow using real training transactions. Neither dataset nor model was incorporated. They do not supply the same small, auditable, locally executed lookup needed here.

The final pack does not claim universal coverage or measured accuracy across banks. A sourced name match and a correct category are different measurements. Names, balances, directions and category edits from imported files are not sent to the sources, and private examples are not published as fixtures.


