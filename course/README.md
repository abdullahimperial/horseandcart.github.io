# Let’s Fix Money course

## Workshop exercises

The December 26 Markaz ul Islam workshop supplies a short experiment after each complete solution in Learn. Compare car payment timing, price headphones in hours, confirm $37 monthly savings, cover a $450 repair, change the Money Bucket, model an education grant, shop with a child and plan a donation. Each chapter restates its own assumptions. The annual phone payment must be affordable upfront before counting its average monthly saving.

Keep the five fields in each chapter’s `workshop` array aligned in both languages (title, setup, control labels, discussion question and answer). The Urdu chapter file still loads on demand. `assets/workshop.js` owns the ranges and calculations. Its controls survive navigation and language changes within the page, reset on reload and never award progress. The bucket shows a year of net deposits from zero on a fixed $3,600 scale. The RESP assumes eligibility and sufficient basic grant room. See [Canada Education Savings Grant amounts](https://www.canada.ca/en/services/benefits/education/education-savings/estimating-amounts.html). Run `node --test course/tests/workshop.test.cjs course/tests/stages.test.cjs`.

[Start the course](index.html) or [open the action plan](index.html#plan). Learners can start anywhere. The book, games and videos are optional. The seven chapters follow the framework on page 72 of the English print edition. The plan follows the prompt on page 74 to pick three next actions.

| Chapter | Decision to practise | Evidence to look for |
| --- | --- | --- |
| [1 · Understand](index.html#chapter-1) | Compare take-home pay and payments due. Test a $100 cut against a $200 shortfall. | A monthly balance and the next purchase to plan for |
| [2 · Save](index.html#chapter-2) | Close the gap using four kinds of changes. Compare monthly and upfront phone bills. | A recurring saving separated from a one-time credit |
| [3 · Build Resilience](index.html#chapter-3) | Move an income payment on a calendar. Find the first uncovered bill. | The amount needed on the due date |
| [4 · Preserve](index.html#chapter-4) | Test a repair kit in a slow month, a washer repair and a bicycle purchase. | A decision to buy, borrow or wait |
| [5 · Grow](index.html#chapter-5) | Fit a yearly goal into a tight week. Test the employer’s cap and a market loss. | A contribution the household can sustain |
| [6 · Transfer](index.html#chapter-6) | Limit help with fares and teach a skill before a scholarship deadline. | A skill or introduction the learner can offer |
| [7 · Give](index.html#chapter-7) | Adapt an offer as needs change. Decide when bus tickets would help. | A useful offer and a way to check its impact |

## Learning and assessment

Start each stage with the book’s basic concepts. Keep examples independent so someone opening any chapter can follow it without knowing an earlier story. Use the same sequence in both languages.

The seven worked examples cover saving for a car, fixing a water leak, paying a bill before payday, recovering the cost of a sewing machine, separating an employer match from an investment loss, teaching unit prices and planning a regular donation.

1. **Learn.** Read the principle and short definitions. Follow a worked example and the explanation of its result. Both are visible before the first question. Each answer has its own feedback.
2. **Try it.** Change a value and follow the comparison. Resetting an untouched exercise earns no credit. A second example is available in Save, Preserve and Grow. The phone prices and 32 GB annual allowance come from the book (pp. 31, 43–45). The household cash balances, bill due tomorrow, washer and employer match are illustrative.
3. **Apply.** Tackle a fresh case. The first five chapters accept a dollar answer in Western, Persian or Arabic-Indic numerals. Three choices are available on request. The last two ask for a decision under competing constraints. A correct answer reveals a takeaway. Write a specific action, a distinct way to check it and a review date. Short writing checks catch empty, repeated or common vague responses. Only the learner can assess the quality and real outcome.

Choose up to three priorities on the plan, print or download a copy, and record what happened on the review dates. A due action without notes is highlighted on return. Each priority links to the corresponding review field. No email or system notification is sent. Use fictional details throughout. The text download includes the explanations and worked examples before the learner’s answers for each stage. All amounts in the seven examples are CAD. They illustrate decisions and do not quote current offers. Future income, prepayments and available cash are separate. A negative balance represents an unfunded gap. Contributions, conditional support and market changes are shown separately.

## Maintenance

The site runs without a build step. Serve the repository root with `python3 -m http.server 8010` and open `/course/index.html`.

- `assets/chapters.js` and the on-demand `assets/chapters-ur.js` hold the principles, definitions, examples and checks. Keep the seven positions, question keys and answer order stable across languages. The site handles the surrounding language controls.
- `assets/stages.js` handles routes, feedback, keyboard focus, chapter navigation and plan export. `assets/stage-model.js` handles restoring, completion, priorities and edits across tabs.
- `assets/stage-early.js`, `assets/stage-later.js` `assets/phone-plan.js` and `assets/new-cases.js` render the interactive examples with their companion styles. When changing starting values, update the practice check and tests as needed.
- The shared stage pages link straight to `index.html#chapter-1` through `#chapter-7`. Preserve `#chapters`, `#plan`, `#videos` and the seven reading links in the no-script fallback.

## Saved work and optional material

The browser key `pf-course-stages-v1` stores answers, exercise settings, actions, review dates, notes and up to three priorities. The browser is the only store. Other devices do not synchronize. Changes to separate fields in other tabs are retained. For simultaneous edits to the same field, the last edit wins. A storage warning recommends downloading the plan when a write fails. Clearing browser data removes this work.

Chapter records now carry version 2. Valid awards earned in the first edition stay visible. Preserve, Transfer and Give open their replacement checks unanswered. Existing actions, review notes, dates and eligible priorities remain. Completing the new version replaces the earlier award for that stage. Keep version handling in `stage-model.js` in sync with question changes.

Earlier marks and notes stay under their original keys. A link to earlier workbooks appears when prior work is detected. These marks describe different tasks and remain separate from the seven chapter checks. Keep the `module-N.html#slide-N` and `#activities` URLs usable for existing bookmarks. Underlying module IDs 2–8 correspond to chapters 1–7. IDs 1 and 9 preserve the former game and personal story material as optional references.

The 102 original readings and 55 activities use `assets/course-data.js`, `course.js`, `learning-data.js`, `learning-lab.js` and `learning-math.js`. Readings that used to open with an example now use a short introduction from `learning-data.js` on screen and in print. The key points precede the optional video and exercise. Keep the original activity IDs when updating feedback or rendering choices. [Video lessons](index.html#videos) link to the corresponding reading. The YouTube player loads only on request. See [VIDEOS.md](VIDEOS.md).

## Evaluating usefulness with learners

Ask first-time readers to work individually without coaching. Use only the fictional examples. Record which question needed help, whether each person could explain the choice in their own words and whether they could apply it when a condition changed. For example, ask why the annual phone plan could be cheaper yet leave tomorrow’s bill unpaid. Then change the starting cash. Ask what happens to the washer decision if a second repair is needed. Ask how the niece can pass on the skill she practised.

At the chosen review date, ask whether one action was tried, what the learner checked and what they would change. Do not collect identifying or financial details. Report learner ratings of usefulness and clarity separately from independent decisions and follow-through. Automated tests cannot measure those outcomes.

## Checks

Run `python3 scripts/check.py` from the repository root. For the browser suite, serve the site on port 8010 with Playwright and Chromium available. Run `python3 course/tests/videos-browser.py` for the video fixtures and the seven-chapter walkthrough, or `python3 course/tests/stages-browser.py` for the latter alone. Run `python3 assets/i18n/tests/punjabi-browser.py` to check stage links and language boundaries. Set `CHROMIUM_EXECUTABLE` if using system Chrome. All tests use fictional entries.
