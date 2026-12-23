# Website languages

English is the source language and the first-visit default. Pages load shared styles and a deferred language control. On English visits the browser skips the translation dictionaries, custom script fonts and translation observer. Visitors can switch at the top of the page without losing entered values; `?lang=ur` and `?lang=en` work on any page and override the stored preference.

The Urdu copy follows the professionally edited Urdu manuscript of **آئیے پیسے کے معاملات سنواریں** by Abdullah Mohiuddin. It covers the site, all nine course modules, activities, games, calculators, checklists, Money Snapshot and generated human-readable exports. Proper names, banking identifiers, raw transaction descriptions, user notes and machine-readable plan files retain their original values. External websites and existing videos retain their original language.

## Loading and switching

Use the shared `i18n.css` and deferred `i18n.js` tags from a page at the same folder depth. The current script URL anchors all asset paths, even inside the Android offline bundle. Keep the catalog files and Urdu fonts in that bundle.

- `?lang=` takes priority over a remembered choice. Selecting a language requests the appropriate catalog, preserves the page and updates the URL. Only the latest choice can take effect. English restores the source text and stops translation observation.
- Add `data-punjabi` on the runtime script for pages with full Punjabi copy. Use `data-video-copy` on the course and Explore pages. The additional video labels extend `ur.js` only after it loads.
- The menu uses system fonts for unselected scripts. A dotted underline indicates a pending language. If a request fails, the page stays usable and the reader can select the language again. Successful requests are shared for the lifetime of the page.
- Use `await window.LFM.setLanguage('ur')` when calling from JavaScript. Await `window.LFM.ready` after page load or menu actions. A failed or superseded request resolves to false.
- The homepage test checks the combined size of the compressed HTML, CSS and JavaScript. The Chrome suite also verifies actual requests, form preservation and retries.

## Punjabi introductions

Readers can open `/?lang=pa-Guru` for Gurmukhi or `/?lang=pa-Arab` for Shahmukhi. The homepage (including the animated banner), all seven stage introductions, Explore, book and author pages load `pa.js` and `pa.css` together when either Punjabi script is requested. Each English key in the catalog has an authored Gurmukhi and Shahmukhi pair in that order. The script determines text direction. Gurmukhi uses locally hosted Noto Sans Gurmukhi and Shahmukhi uses Noto Naskh Arabic. Both are distributed under the bundled font licence.

Only pages with a Punjabi catalog offer the two Punjabi choices. Other pages open in English with a Punjabi availability notice and an Urdu switch. Internal links retain the preferred script, including the stage query and lesson fragment, so returning to a translated page restores Punjabi. This also works with preference storage blocked when following language links. Choosing English or Urdu explicitly sets a new preference.

When adding coverage, translate visible text, metadata, accessibility attributes and dynamic renderer messages. Add the page to the navigation checks in `tests/punjabi-browser.py`. With the repo served at port 8010, run `CHROMIUM_EXECUTABLE=/usr/bin/chromium python3 assets/i18n/tests/punjabi-browser.py` on a machine with Playwright and Chromium installed. The course browser workflow uses Google Chrome.

## Maintaining copy

- Add exact English text and its edited Urdu counterpart to `ur.js`. Whitespace is normalized for lookup.
- Dynamic messages use `{{0}}`, `{{1}}`, etc. Preserve every placeholder, figure, currency and qualification. Patterns translate the presentation only; calculation engines stay language-neutral.
- Use `window.LFM.t(text)` for canvas text and authored plain-text exports. DOM text and accessibility attributes update automatically, including after renderers insert new results.
- Mark raw/user data with `translate="no"` or `data-lfm-private`. Editable values are never translated. Options without explicit values have their original values frozen before their display text changes.
- `window.LFM.source(element)` returns source labels where older presentation code needs them. Prefer stable data attributes for application logic.
- Listen for `lfmlanguagechange` only where redraw is needed (canvas, date formatting, search). Use `window.LFM.refresh()` before synchronous exports/printing.
- Urdu uses locally hosted Noto Naskh Arabic, with the font copyright and SIL Open Font License in `FONT-LICENSE.txt`. Numeric inputs, charts and equations keep their appropriate direction.

Run `node --test assets/i18n/tests/i18n.test.cjs`, the existing engine tests, and check the changed screens in both languages. Keep catalog URLs in the loader. Bump the version of any changed catalog there and update the shared script version on public pages.

In browser navigation tests, wait for the deferred loader to create `window.LFM.ready` before awaiting its result. An early read can fail just after a link opens the book or a stage. Keep the success, translation, layout and course destination assertions in `tests/punjabi-browser.py`.
