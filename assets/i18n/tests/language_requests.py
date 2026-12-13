"""Check actual browser requests and page state under slow and failed transfers."""
from urllib.parse import urlsplit


def check_requests(browser, base):
    page = browser.new_page(viewport={"width": 390, "height": 844})
    requests, errors = [], []
    page.on("request", lambda r: requests.append(urlsplit(r.url).path.split("/")[-1]))
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("**/*", lambda route: route.continue_())  # Disable HTTP cache to expose duplicate requests.
    extras = {"ur.js", "pa.js", "pa.css", "video-copy.js"}

    def open_english(path):
        requests.clear()
        page.goto(base + path)
        assert page.evaluate("LFM.ready")
        page.evaluate("document.fonts.ready")
        assert page.locator("html").get_attribute("lang") == "en"
        assert not extras.intersection(requests), (path, requests)
        assert not any(name.endswith((".woff", ".woff2")) for name in requests), (path, requests)

    def choose(locale):
        page.locator(f'[data-language="{locale}"]').click()
        assert page.evaluate("LFM.ready")
        assert page.locator("html").get_attribute("lang") == locale

    for path in ("/", "/explore.html", "/stage.html?stage=save", "/course/index.html",
                 "/course/module-3.html#slide-5", "/apps/financial-reset/", "/?lang=en"):
        open_english(path)
    assert page.locator("#explore a").count() == 7
    assert page.locator("#lfm-skip").is_visible()
    choose("pa-Guru")
    choose("pa-Arab")
    assert requests.count("pa.js") == requests.count("pa.css") == 1, requests
    assert "ur.js" not in requests
    choose("ur")
    choose("en")
    choose("ur")
    assert requests.count("ur.js") == 1 and "video-copy.js" not in requests, requests
    requests.clear()
    page.goto(base + "/course/module-3.html#slide-5")
    assert page.evaluate("LFM.ready")
    assert page.locator("html").get_attribute("lang") == "ur"
    assert extras.intersection(requests) == {"ur.js", "video-copy.js"}, requests
    assert page.locator(".video-load-label").first.inner_text() == "ویڈیو لوڈ کریں"
    open_english("/contact.html?lang=en#newsletter")
    page.fill("#inquiry-message", "My test question 123")
    page.route("**/ur.js*", lambda route: route.abort(), times=1)
    page.locator('[data-language="ur"]').click()
    assert not page.evaluate("LFM.ready")
    assert page.locator(".site-language-note").is_visible()
    assert page.evaluate('LFM.lang === "en" && localStorage.getItem("lfm-language") === "en"')
    choose("ur")
    assert page.url.endswith("?lang=ur#newsletter")
    choose("en")
    assert page.input_value("#inquiry-message") == "My test question 123"
    assert requests.count("ur.js") == 2, requests
    open_english("/")
    pending = []
    page.route("**/ur.js*", lambda route: pending.append(route), times=1)
    # Keep the Urdu request open until the reader has selected English again.
    with page.expect_request("**/ur.js*"):
        page.evaluate("() => { window.slowSwitch = LFM.setLanguage('ur'); }")
    assert page.locator("#site-language").get_attribute("aria-busy") == "true"
    assert page.locator("#lfm-skip").is_visible()
    choose("en")
    pending[0].continue_()
    assert not page.evaluate("window.slowSwitch")
    assert page.evaluate('LFM.lang === "en" && localStorage.getItem("lfm-language") === "en"')
    assert not errors, errors
    page.close()
    print("PASS English requests, font loading, script reuse, saved Urdu, retry, form state and rapid switching")
