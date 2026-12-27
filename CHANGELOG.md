# Changelog

## 27 December 2026 — Seven workshop exercises

Adapted the December 26 workshop for English and Urdu. Added a car financing comparison, coffee costs and a hands-on exercise after the worked example in every Learn step. Learners explore working time, recurring savings, repair costs, the Money Bucket, an RESP grant, unit prices and giving. Added calculation and translation structure tests. Existing saved progress and practice checks are unchanged.

## 26 December 2026 — First community workshop

- Replace the invitation for Markaz ul Islam Mosque in Edmonton with Abdullah’s account of the free workshop and the discussion after Maghrib, in English and Urdu.
- Pair the workshop photograph with an uncropped preview of the original poster. Keep the event link, PNG download and future workshop inquiries.
- Check the dated link, workshop media and Urdu text in the repository test suite.

## 22 December 2026 — Browser test timing

- Wait for the deferred language loader before checking Punjabi navigation and the course language fallback. Keep the existing translation and layout checks.

## 22 December 2026 — Concepts before examples

- Open each of the seven English and Urdu chapters with the main idea and its terms. Show a complete example and what the result means before asking a question.
- Remove the recurring fictional family throughout the course. Use independent practice cases and explain the principle first in 44 optional readings and their print views.
- Include the definitions, worked examples and question context in the plan download. Retain existing progress and links.
- Check that the teaching sequence is visible before any answer and that both languages retain matching amounts and answer keys.

## 20 December 2026 — Seven stages in practice

- Follow one fictional household from the monthly shortfall to passing on a skill. Add a principle, a worked example, a new decision and a takeaway in English and Urdu in each chapter.
- Compare repairing a washer with replacing it, test an employer match and practise the tradeoffs in helping someone. Correct the scales in the last four chapters’ comparison bars.
- Offer unaided numeric entry before optional choices. Keep earlier awards, ask how each action will be checked and show due reviews in the browser.
- Extend tests for bilingual calculations, valid chart widths, mobile layouts, review notes, saved progress and exports.

## 20 December 2026 — December 26 workshop poster

- Add the supplied December 26 poster to the Workshops page with a full-size download and a stable event link.
- List the confirmed Saturday date, after-Maghrib timing, Markaz ul Islam Mosque venue, Abdullah Mohiuddin as host and free admission in accessible English and Urdu text.
- Replace page-wide proposed/unconfirmed wording and retain the inquiry path for future workshops.
- Keep the original poster intact and make its presentation responsive without cropping.

## 19 December 2026 — Seven practical course chapters

- Open the selected stage directly from the site. Move the games and extended personal story outside chapter progress.
- Add seven household decisions, interactive exercises, new cases and choice-specific feedback in English and Urdu. Include the phone-plan comparison from the book.
- Require practice and a dated action for completion. Save a printable plan with three priorities, review notes and a text download.
- Retain earlier reading, video and workbook links. Preserve previous entries and marks separately. Improve optional examples and quiz feedback.
- Add tests for chapter order, completion, language consistency, older entries, cross-tab changes, the action plan and the stage navigation.

## 13 December 2026 — Faster English startup

- Defer language controls across the website. Fetch Urdu and Punjabi on demand and reuse successful requests. Keep the current page available during loading and allow retries.
- Skip translation scans in English and avoid repeated homepage banner processing, including for visitors using reduced motion.
- Check the homepage download size and exercise browser requests, saved choices, retry, rapid changes and retained form values.

## 30 November 2026 — Punjabi introductions

- Added Gurmukhi and Shahmukhi to the homepage animation, seven stages, Explore directory, book page and author page. Readers can share a script-specific URL and switch scripts on the current page.
- Preserved the selected script through English-only fallback display on pages that also offer Urdu. Added local font support, catalog tests and browser checks at 320, 390 and 1280 pixels.

## 22 November 2026 — watch videos inside the course

- Restore the framework introduction on the homepage with a small YouTube channel link in the footer. Existing video bookmarks open the course video list.
- Replace the course overview gallery with topic links to matching lessons. Each lesson offers its embedded player below the opening explanation.
- Exercise the path from Explore to the video list and into each lesson in the bilingual browser suite.

## 20 November 2026 — visible video lessons

- Add a shared video gallery to the homepage and course index, with title cards based on the public videos and links to the relevant lessons.
- Register the horse-and-cart, true-cost and repair-or-replace publications alongside cashback. Show the player immediately below the introduction in each matching lesson.
- Cover video discovery, selection, mobile layout and lesson navigation in both interface languages.

## 18 November 2026 — activate the first course video

- Register the published cashback-versus-interest Short in module 3, lesson 5, enabling its existing player and direct YouTube link.
- Refresh the catalog asset version on lesson pages and adapt browser tests to validate published links while testing empty catalogs separately.
- Record the confirmed public ID and the remaining playback-verification limitation in the course handover. Pending uploads remain hidden.

## 17 November 2026 — lesson-specific YouTube Shorts

- Map 62 planned narrated Shorts to existing course lessons, with an initially empty registry for confirmed public YouTube IDs.
- Add a channel link to the course homepage and optional click-to-load portrait players with direct Shorts links. Pending videos remain hidden.
- Translate controls and explanatory text into Urdu; preserve original English video titles, existing lesson URLs, activities and saved progress.
- Add mapping/registry tests and a browser fixture workflow for keyboard loading and phone/desktop layouts. Record publication activation steps in `course/VIDEOS.md`.

## 16 November 2026 — resumable video production

- Register 12 numbered shorts, two teasers, and two existing Heart-narrated videos with exact source filenames and SHA-256 checks.
- Recover previous narration code; preserve the separate 49-second and 42.905-second horse/cart versions.
- Add first-three timed scripts, atomic phrase checkpoints, checksum-based reuse, natural timing limits, stream-copy mixing and full decode verification.
- Add interrupted-run tests and a recoverable Actions speech build; document expiring artifacts and mandatory durable backups.
- Rendered and saved original 49-second short 01 with Heart narration and a durable reusable audio checkpoint; actual synthesis, timing, full decode and unchanged picture stream verified.
- Public video upload remains blocked by automatic approval review despite owner permission. Source MP4s are not committed.


Meaningful changes belong here; Git commits hold the full diff and `docs/PROJECT_STATUS.md` holds the current handover.

## 2026-11-14 — Repository-based continuation

- Record the owner’s standing requirement: repository instructions, decisions, verification and unfinished-work context must support continuation without chat history.
- Replace the outdated root README; add AGENTS, development/architecture guides, current status and an editorial source register. Mark historical book-sync instructions as historical.
- Add `python3 scripts/check.py` and the **Repository checks** workflow for source JavaScript and Android-bundle tests. Ignore local outputs and signing material.
- Repair Urdu-related test regressions: merchant assertions include untranslatable RTL-isolated names; the board fixture models window/language events. Existing financial/game assertions remain.
- Include Urdu runtime, styles, fonts and licence in the offline Android bundle. Add byte-equality coverage and browser checks preserving categories across language changes.
- Local verification: 162 JavaScript and six Python bundle tests passed. Local Chromium is blocked; GitHub verified the mobile browser flow including offline Urdu, native unit tests, lint and debug/release APK compilation at `41ff28a3`. Repository checks and Pages deployment also succeeded. Run links are in the project checkpoint; physical-device testing remains pending.

## Earlier milestones

- `0116c3f`: English/Urdu site and manuscript-based copy; Pages succeeded, Android CI failed on a stale renderer assertion.
- `9020f194`: earlier successful Android build, predating Urdu.
- Course and historical manuscript work are documented in `course/README.md` and `docs/BOOK_SYNC_STATUS.md`; these are not new verification claims.


