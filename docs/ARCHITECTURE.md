# Architecture and decisions

GitHub Pages serves static HTML/CSS/JavaScript and local images/fonts. There is no application server, database, bank integration or LLM dependency. Preserve relative paths between nested pages and shared assets; `CNAME` contains the domain name, not DNS credentials.

| Area | Main source | Ownership |
| --- | --- | --- |
| Shared website | Root HTML, `assets/experience.js`, `assets/journey.js` and shared CSS | Navigation, homepage experience, shell |
| Seven chapters | `course/index.html`, `course/assets/chapters*.js`, `stages.js`, `stage-model.js` | Scenarios, progress, priorities, reviews and export |
| Chapter exercises | `stage-early.js`, `stage-later.js`, `phone-plan.js`, `new-cases.js` under course assets | Editable examples and visual consequences |
| Optional readings | `course/assets/course-data.js`, `course.js` | Existing links, quizzes, activities, workbooks and exports |
| Visual teaching | `learning-data.js`, `learning-lab.js`, `learning-math.js` under course assets | Activity mappings, standalone examples, scenes and pure arithmetic |
| Snapshot import/totals | `apps/financial-reset/engine.js`, `bank-files.js` | Imports, classification, coverage, income/spending/transfers |
| Snapshot reports/plans | `guidance.js`, `resilience.js`, `intelligence.js`, `planner.js`, `plan-ui.js`, `dashboard.js` in that app | Assumptions, readiness, saved schema, action planning and reports |
| Snapshot interaction | `app.js`, `journey.js`, `explore-engine.js`, `explore-ui.js`, `review-chart.js` | Five steps, editable review, charts and optional scenarios |
| Merchant evidence | `merchant-extra.js`, `merchant-rules.js`, `MERCHANT-SOURCES.md` | Suggestions, source attribution and editable classification |
| Website languages | `assets/i18n/` | English source, site-wide Urdu, opt-in Punjabi script catalogs, shared runtime and local fonts |
| Currency | `assets/currency.js`, `assets/CURRENCY.md` | Scenario/display currency; never converts Snapshot CAD records |
| Games | `games/assets/life-engine.js`, `life.js`, `board-geometry.js`, `snakes.js` | Arithmetic, interaction and artwork positioning |
| Android | `android/app/src/`, `android/web/`, `android/scripts/bundle_web.py` | Restricted local WebView, native import/export/print and generated bundle |

## Decisions to preserve

**One engine for web and Android.** Android copies runtime files during its build. Its explicit dependency allowlist avoids bundling unrelated/private files. Add dependencies and tests when shared pages change, including dependent fonts/licences.

**Languages load on demand.** The deferred control uses the requested or remembered language to fetch only the necessary local resources. English pages avoid a translation pass. The control shares ongoing downloads and checks request order before changing the visible language. It resolves asset URLs relative to its own script so nested pages and the Android bundle use the same implementation.

**Language changes presentation, not data.** English is the source language. Urdu changes authored labels/explanations; dynamic placeholders remain intact. Raw/user data is isolated with `translate="no"` or `data-lfm-private`. Input/category values stay stable. Canvas and some exports call `window.LFM.t` explicitly. See [localization instructions](../assets/i18n/README.md).

**Repayments are not new spending.** Purchases count once. Settlements stay visible as transfers, fees/interest as expenses and refunds as reductions. Classification uses account/description/type, not amount-only deduplication. Preserve coverage/review gates and `card-payments.test.cjs`.

**Learning state differs from financial records.** Course answers/progress and site preferences may use browser storage. Snapshot records/context stay in memory; users explicitly export reports/plans. Validate plan imports, retain compatibility, and mark reports stale after data changes.

**The course stands alone.** One chapter per stage, in book order. Each begins with the basic concepts from the book, followed by a worked example, practice and a new application with a dated action. Keep games and personal stories optional. The [course guide](../course/README.md) maps the seven URL fragments to decisions. Keep fictional cases separate from the author’s experiences.

**Teach before checking.** Chapter data owns each principle, definitions, three worked rows, interpretation and questions. Render the full example before asking for input. The existing `guess` field records the first check and never controls access to the example. The numeric entry and optional choices share a single answer key in both languages. The later charts derive labels and bar lengths from the same amounts. The two supplementary cases recompute results from saved choices. Dates are compared to the local calendar when rendering the plan. No reminder service or external storage is involved.

**Retain earlier work.** New progress lives in `pf-course-stages-v1`. Old module IDs and browser keys still serve the original reading, video and workbook links. Prior completion marks cannot certify the new exercises. English and Urdu share answer indices, user text and dates. The new Urdu content loads on demand.

**Continuity is source-controlled.** `AGENTS.md` defines the workflow, `DEVELOPMENT.md` its commands, `PROJECT_STATUS.md` the current checkpoint and `CHANGELOG.md` the history. Component READMEs explain local assumptions. Editorial originals have a separate source register.


## Video production

`media/video-production/queue.json` owns job identities and source checksums; `plans/` owns timed scripts. `pipeline.py` separates speech synthesis from picture mixing so Actions can generate audio without source-video access. Cached phrases are keyed by text, model/voice hashes, speed, sample rate, synthesis version and available duration. Only validated entries are reused. State updates are atomic; source/audio checksums prevent stale mixing. Existing speech/animation generators are preserved in sibling folders. Media bytes currently remain in owner-accessible saved files because public-upload approval review blocked transfer; exact references and restore steps are documented.


## Lesson video integration

`course/assets/lesson-videos.js` separates planned topic-to-lesson associations from verified public YouTube IDs. Only valid published entries render. The existing course renderer mounts the optional video block without changing progress keys or lesson hashes. The player is created only after a learner click, uses the privacy-enhanced YouTube domain and retains a direct Shorts link. When Urdu is requested on Explore or a course page, `video-copy.js` extends the Urdu catalog before the first translation pass. Private scheduling receipts are not website data. See `course/VIDEOS.md` for how to add a publication and check it.
