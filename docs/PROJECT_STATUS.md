# Current project checkpoint

Updated 30 November 2026 (Edmonton).

## Canadian merchant catalog

[PR #11](https://github.com/abdullahimperial/horseandcart.github.io/pull/11) extends the earlier 137-rule head `6c3d5d0` to 373 shared merchant, department and payee rules. Main had 122. The [source register and results](../apps/financial-reset/MERCHANT-SOURCES.md#canadian-merchant-catalog) document the selection, upstream verification commands, six deliberate misses and 37 negative controls. Reviewers can compare releases against the same fictional inputs using `scripts/measure_merchant_coverage.cjs`.

The 195 newly generated NSI entries passed verification against the pinned upstream blobs. Local repository checks passed 181 JavaScript tests, six Android bundle tests and four narration tests. The offline bundle built from the shared sources. The Android workflow exercises a numbered RCSS description in the bundled review table before native compilation. For device acceptance, import a fictional purchase and a repayment on the Preview APK for this PR head.

## Earlier Money Snapshot merchant codes

[PR #11](https://github.com/abdullahimperial/horseandcart.github.io/pull/11) started from main `4b8490b` and incorporates the Punjabi introduction update at `1ee7298`. The [source register](../apps/financial-reset/MERCHANT-SOURCES.md#statement-mccs-and-canadian-payees-30-november-2026) documents the 71-code CSV lookup, review precedence and 15 new merchant/payee identities. The website and Android load the same data. No live lookup or private examples are used.

Local verification: `python3 scripts/check.py` passed 177 JavaScript tests, six Android bundle tests and four narration tests after integration. The unmodified baseline had 167 JavaScript tests. `python3 android/scripts/bundle_web.py` generated the offline site. The local browser launcher lacks its Chromium executable. The first CI browser run closed the open review table before inspecting a link. The corrected smoke test waits for the visible table. The [Android workflow](https://github.com/abdullahimperial/horseandcart.github.io/actions/workflows/android.yml) exercises the actual MCC column selection, manual correction, Urdu evidence link and offline bundle before native compilation. Use the matching commit's successful Preview artifact for device acceptance with a fictional CSV. The source register lists the boundaries for extending coverage.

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

