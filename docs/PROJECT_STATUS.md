# Current project checkpoint

Updated 27 December 2026 (Edmonton).

## 27 December 2026 — Workshop exercises in all seven chapters

Adapted the Markaz ul Islam slides for English and Urdu. The car comparison and coffee example lead into seven short interactive exercises. Learners can see how a confirmed $37 monthly saving becomes $444 and why a $450 repair still needs $6. See [course implementation notes](../course/README.md#workshop-exercises). Existing routes, scored work and saved records remain unchanged.

Verification on the course subset passed 13 Node tests and syntax checks. Local Qt WebEngine exercised all seven sliders and discussion panels in both languages at 320, 390 and 1280 pixels without page overflow. Only the preview supplied Object.hasOwn for the older engine. The full check stopped at Android discovery because the partial checkout lacks android/tests. Chromium was missing, so the Playwright walkthrough remains to run on a full checkout. Next, confirm the Pages release serves the versioned workshop script and run the full repository and browser suites.

## First community workshop at Markaz ul Islam

The free session took place after Maghrib on December 26. The author supplied the photograph and described the discussion. [Workshop history](../workshops.html#december-26-2026) now presents the event in the past tense and keeps the original poster and future inquiries available. The photo and WebP poster preview live alongside the PNG in `images/workshops/`. The recap, responsive styles, Urdu catalog, loader version and regression tests changed together from main `f71affc`. See the [workshop notes](../README.md#community-workshops).

Local checks passed before and after the edit. The final run of `python3 scripts/check.py` passed 192 JavaScript tests, six Android bundle tests and four narration tests. Verified image dimensions, source photo and poster bytes, local links, fragment targets and both languages at widths of 320, 390, 970 and 1280 pixels. Local Qt WebEngine needed an `Object.hasOwn` compatibility helper in the preview only. No physical device was used.

Check the exact publication commit in [Actions](https://github.com/abdullahimperial/horseandcart.github.io/actions) and verify the [published recap](https://www.letsfixmoney.com/workshops.html#december-26-2026) in both languages after Pages deploys. For the next workshop, add a distinct dated entry without replacing this one.

## Teach the concepts before the examples

Branch `course/concepts-before-examples` starts from `e7fe761`. Each of the seven chapters explains the book’s concepts, works through a standalone example and explains the result before the first check. The [course guide](../course/README.md) covers lesson and exercise assets, optional readings, language loading and saved answers. The course pages, shared Urdu dictionary and loader, tests and documentation changed together. Answer positions, storage, workbook links and chapter URLs are unchanged.

Local verification passed 48 course, navigation and language tests. The 42 Qt WebEngine walkthroughs covered seven chapters in English and Urdu at 320, 390 and 1280 pixels, including question order, progress, practice and review links. The harness uses compatibility helpers for its older engine. Use [GitHub Actions](https://github.com/abdullahimperial/horseandcart.github.io/actions) on the exact commit for the repository checks, Chromium tests and Pages deployment.

GitHub Pages deployed `f6e7672`. Both English and Urdu course walkthroughs passed. Two runs of the separate Punjabi navigation check read `window.LFM.ready` before the deferred loader ran on the book page. The test-only branch `course/wait-for-language-loader` starts at `f6e7672` and waits for the promise to exist before checking the result. The language guide and test changed. Confirm the browser workflow for both scripts at all three widths. This follow-up leaves the course and production scripts unchanged.

Next, follow the small learner pilot in the course guide. Ask learners to explain each idea and work a fresh example without coaching. No learner score has been measured.

## Seven practical course chapters

Work on `course/seven-practical-chapters` started from `e090d66`. The [course guide](../course/README.md) documents all seven exercises, readiness checks, language support and local plan storage. The site entry points now open the selected stage. Existing workbooks, bookmarked readings and lesson videos remain accessible. Games and the extended personal story are optional.

Local verification covered the repository suite and all seven chapters in English and Urdu at 320, 390 and 1280 pixels using Qt WebEngine with compatibility shims. Cases included wrong answers, a reset without practice, reload, review dates, two open tabs and plan export. Use the repository and Chrome workflow results for the exact commit, followed by the Pages run on main. No learner outcome study has been run.

Next, try a small learner pilot. Ask participants to explain the phone plan choice with $200 and $400 on hand, then revisit one action on the chosen review date. Track where an explanation or decision needs help without collecting financial details.

## On-demand languages

Branch `perf/on-demand-languages` started at `1ee7298`. All 40 HTML entry points now defer the shared control. The [language guide](../assets/i18n/README.md) describes catalog selection, video labels and retries. The homepage also avoids rebuilding the canvas mask for duplicate resize events and skipped intros.

Local `python3 scripts/check.py` passed 173 JavaScript tests, six Android bundle tests and four narration tests. The homepage HTML plus initial CSS and JavaScript measured 14,500 bytes with gzip, down from 290,530. These are compressed file sizes, independent of live hosting and browser timing.

The local Chromium binary was unavailable. Verify the repository, Chrome and Android workflows on the change, then check the Pages deployment for the merged commit. The Chrome suite runs the new request checks through `assets/i18n/tests/punjabi-browser.py`.

## Punjabi web introductions

The Gurmukhi and Shahmukhi versions cover the homepage animation, all seven stage introductions, Explore, the book and the author. See [the language guide](../assets/i18n/README.md) for scope and deep links. Course lessons, apps, games, legal pages, videos and the book manuscript have separate language coverage.

The change started from main `4b8490b`. Local repository checks passed (171 JavaScript tests, six Android bundle tests and four narration tests). The browser preview showed both scripts and confirmed navigation from the Shahmukhi homepage into the savings stage. The repeatable Punjabi browser suite covers both scripts at 320, 390 and 1280 pixels, every stage, navigation, persistence, fallback and switching back to Urdu/English. Chrome passed all six script/viewport combinations in the [browser run for PR #10](https://github.com/abdullahimperial/horseandcart.github.io/actions/runs/46548690728) on `348dbfb`. The [repository checks](https://github.com/abdullahimperial/horseandcart.github.io/actions/runs/46548690874) also passed. The published commit’s **pages build and deployment** run records the hosting result.

To expand Punjabi coverage, begin with the course overview and lesson text in the course renderer. Add authored copy and expand the coverage tests before enabling the Punjabi selector on a new page.

## YouTube videos in the lessons

The homepage introduces the seven stages and links to the channel through a small footer icon. The course overview and Explore link to [Video lessons](../course/index.html#videos), a compact topic list generated from the publication registry. Each link opens its lesson, where **Load video** opens the embedded player. Old homepage video bookmarks lead to the course list.

Four Shorts are registered in lessons 2.1, 2.6, 3.5 and 3.6. The [course video guide](../course/VIDEOS.md) records the public URLs and explains how to add the next confirmed publication.

Local repository checks passed. The **Course video browser checks** workflow exercises the homepage, the course list and each lesson player in English and Urdu at 320, 390 and 1280 pixels. It uses an intercepted player. Actual YouTube streaming requires a separate playback check.

## Initial course-video checkpoint (17 November)

Work branch: `course-youtube-shorts`, based on main `c6d7b33d0440be41c19fa866fa5e97f81a28cfcc`. The user asked when scheduled Shorts will appear and to connect relevant Shorts to course lessons.

Implemented in [PR #6](https://github.com/abdullahimperial/horseandcart.github.io/pull/6): 62 planned video-to-lesson mappings across 51 lessons, an empty confirmed-publication registry, optional portrait players and direct YouTube links, channel link on course home, English/Urdu controls, regression tests and `course/VIDEOS.md`. No live YouTube IDs were available from Metricool analytics; the first scheduled video was still PENDING at the 17 November check. No video is represented as already live. The registry needs verified public IDs before lesson players appear.

Validation passed for code/workflow commit `df7dc63262adf6f070aee104ff0269c3193f3806`: [Repository checks](https://github.com/abdullahimperial/horseandcart.github.io/actions/runs/44215935902) (165 JavaScript tests, six Android bundle tests, three narration tests passed and one existing narration test skipped); [Course video browser checks](https://github.com/abdullahimperial/horseandcart.github.io/actions/runs/44215935881) (320/390/1280-pixel layouts in both English and Urdu, keyboard loading, no pre-click YouTube request, title escaping, navigation cleanup and channel link). Local course/language tests also passed (23). Local Chromium was blocked by socket policy, so browser verification ran in GitHub CI using the preinstalled Chrome, consistent with existing Android CI. Real YouTube playback still requires the first published ID.

Next concrete action: check the first narrated publication, verify its voice and embed availability, and add its actual YouTube ID as O11 for module 3 lesson 5. Follow `course/VIDEOS.md`; preserve private publication records separately. The new integration does not depend on or merge the separate narration work branch/PR.

## Earlier narration checkpoint (historical)

Continue all-video narration without losing work at chat limits. The production entry point is [media/video-production/README.md](../media/video-production/README.md), its [queue](../media/video-production/queue.json), and [checkpoint](../media/video-production/CHECKPOINT.md). Merged into `main` through [PR #4](https://github.com/abdullahimperial/horseandcart.github.io/pull/4), commit `fe6647fe04ff53cd2f73e03ffda39710a7934552`. Resume from current main. [Repository checks](https://github.com/abdullahimperial/horseandcart.github.io/actions/runs/43817688949) passed for the merge.

The queue contains 12 numbered shorts, two teasers and the two completed narrated versions. The 49-second original horse/cart is separate from the finished 42.905-second version. Heart (`af_heart`) is the selected voice. Existing work is preserved; only missing/stale phrases regenerate.

The phrase-resume pipeline, first-three timed scripts, recoverable Actions build, source register and tests are implemented. Local baseline passed: 162 JavaScript tests, six Android bundle tests, and four video-resume tests. The integration test deliberately fails after one phrase and confirms that phrase is reused. Real Kokoro build 43815645652 succeeded, and the original 49-second short is now narrated and saved with its durable phrase checkpoint. All ten phrases fit at speed 0.98; full decode and unchanged picture-stream checks passed. See the media checkpoint for exact filenames; human listening review remains separate.

Source video public upload was rejected by automatic review even after explicit permission. The queue records the saved originals and checksums. No source MP4 upload completed, so a completely self-contained Git clone remains blocked at that media boundary. Code/checkpoints can continue independently.

## Next action

Continue 02–03 from their saved scripts, then inspect later scenes before scripting. Job 01 and its permanent audio checkpoint are saved; retrieve them through the exact filenames in the media checkpoint. Never claim all 12 videos have narration until each has verified output.

## Website / Android status

The previous verified workflow checkpoint, CI links and known limitations are preserved in [WORKFLOW_STATUS_2026-11-14.md](WORKFLOW_STATUS_2026-11-14.md). Website product behavior and Android code were not changed in this media task. See `AGENTS.md` for the owner's standing repository-first instruction.

