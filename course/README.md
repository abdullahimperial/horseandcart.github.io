# Let’s Fix Money course

[Start the course](index.html) or [open the action plan](index.html#plan). Learners can start anywhere. The book, games and videos are optional. The seven chapters follow the framework on page 72 of the English print edition. The plan follows the prompt on page 74 to pick three next actions.

| Chapter | Decision to practise | Evidence to look for |
| --- | --- | --- |
| [1 · Understand](index.html#chapter-1) | Compare take-home pay and payments due. Test a $100 cut against a $200 shortfall. | A monthly balance and the next purchase to plan for |
| [2 · Save](index.html#chapter-2) | Close the gap using four kinds of changes. Compare monthly and upfront phone bills. | A recurring saving separated from a one-time credit |
| [3 · Build Resilience](index.html#chapter-3) | Move an income payment on a calendar. Find the first uncovered bill. | The amount needed on the due date |
| [4 · Preserve](index.html#chapter-4) | Test a repair kit in a slow month. Include the cost of running it. | A decision to buy, borrow or wait |
| [5 · Grow](index.html#chapter-5) | Fit a yearly goal into a weekly budget and try a market loss. | A contribution the household can sustain |
| [6 · Transfer](index.html#chapter-6) | Practise helping a relative get to interviews within a limit. | A skill or introduction the learner can offer |
| [7 · Give](index.html#chapter-7) | Try a community commitment with less time and money available. | A useful offer and a way to check its impact |

## Learning and assessment

1. Predict what happens in a fictional situation. Each choice has an explanation. Any first guess reveals a short story or principle from the book.
2. Change a value or choice and observe the result. The phone example in Save uses the book’s historical prices and 32 GB yearly allowance (pp. 31, 43–45). Cash on hand and tomorrow’s bill are invented for practice. Resetting an untouched exercise earns no credit.
3. Apply the idea to a fresh situation. Correct the answer if needed, write one action and set a valid review date. The completion button checks these requirements. It cannot assess the quality of free text or verify what happened outside the course.

Choose up to three priorities on the plan, print or download a copy, and record what happened on the review dates. Use fictional details throughout. All amounts in the seven examples are CAD. They illustrate decisions and do not quote current offers. Future income, prepayments and available cash are separate. A negative balance represents an unfunded gap. Contributions, conditional support and market changes are shown separately.

## Maintenance

The site runs without a build step. Serve the repository root with `python3 -m http.server 8010` and open `/course/index.html`.

- `assets/chapters.js` and the on-demand `assets/chapters-ur.js` hold the cases. Keep the seven positions, question keys and answer order stable across languages. The site handles the surrounding language controls.
- `assets/stages.js` handles routes, feedback, keyboard focus, chapter navigation and plan export. `assets/stage-model.js` handles restoring, completion, priorities and edits across tabs.
- `assets/stage-early.js`, `assets/stage-later.js` and `assets/phone-plan.js` render the interactive examples with their companion styles. When changing starting values, update the practice check and tests as needed.
- The shared stage pages link straight to `index.html#chapter-1` through `#chapter-7`. Preserve `#chapters`, `#plan`, `#videos` and the seven reading links in the no-script fallback.

## Saved work and optional material

The new browser key `pf-course-stages-v1` stores answers, exercise settings, actions, review dates, notes and up to three priorities. The browser is the only store. Other devices do not synchronize. Changes to separate fields in other tabs are retained. For simultaneous edits to the same field, the last edit wins. A storage warning recommends downloading the plan when a write fails. Clearing browser data removes this work.

Earlier marks and notes stay under their original keys. A link to earlier workbooks appears when prior work is detected. These marks describe different tasks and remain separate from the seven chapter checks. Keep the `module-N.html#slide-N` and `#activities` URLs usable for existing bookmarks. Underlying module IDs 2–8 correspond to chapters 1–7. IDs 1 and 9 preserve the former game and personal story material as optional references.

The 102 original readings and 55 activities use `assets/course-data.js`, `course.js`, `learning-data.js`, `learning-lab.js` and `learning-math.js`. Keep the original activity IDs when updating feedback or rendering choices. [Video lessons](index.html#videos) link to the corresponding reading. The YouTube player loads only on request. See [VIDEOS.md](VIDEOS.md).

## Checks

Run `python3 scripts/check.py` from the repository root. For the browser suite, serve the site on port 8010 with Playwright and Chromium available. Run `python3 course/tests/videos-browser.py` for the video fixtures and the seven-chapter walkthrough, or `python3 course/tests/stages-browser.py` for the latter alone. Run `python3 assets/i18n/tests/punjabi-browser.py` to check stage links and language boundaries. Set `CHROMIUM_EXECUTABLE` if using system Chrome. All tests use fictional entries.
