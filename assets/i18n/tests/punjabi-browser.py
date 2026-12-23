"""Exercise both Punjabi scripts using the locally served website."""
import os
import re
from urllib.parse import parse_qs, urlparse
from playwright.sync_api import sync_playwright
from language_requests import check_requests

BASE = os.environ.get("SITE_TEST_URL", "http://localhost:8010").rstrip("/")
STAGES = ("understand", "save", "resilience", "preserve", "grow", "transfer", "give")
LATIN = re.compile(r"[A-Za-z]{2,}")


def wait_for_language(page):
    # A link click can commit navigation before the deferred loader has run.
    # Wait for the promise to exist, then still require it to resolve successfully.
    page.wait_for_function("() => window.LFM?.ready != null")
    assert page.evaluate("window.LFM.ready")


def check_translated_page(page, locale):
    wait_for_language(page)
    assert page.locator("html").get_attribute("lang") == locale
    assert page.locator("html").get_attribute("dir") == ("rtl" if locale == "pa-Arab" else "ltr")
    assert page.locator(f'[data-language="{locale}"]').get_attribute("aria-current") == "true"
    page.evaluate("document.fonts.ready")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url
    # Language names, a business email and the terms CSV and JavaScript may stay in Latin.
    values = page.locator("main, body > header, footer, .site-notice").all_inner_texts()
    values += [page.title(), page.locator('meta[name=description]').get_attribute("content")]
    for value in values:
        rest = value.replace("abdullah@letsfixmoney.com", "").replace("CSV", "").replace("JavaScript", "")
        assert not LATIN.search(rest), (page.url, LATIN.search(rest).group(), value)


def check_journey(browser, width, locale, other):
    page = browser.new_page(viewport={"width": width, "height": 850}, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(f"{BASE}/?lang={locale}")
    check_translated_page(page, locale)
    assert page.locator("#explore li").count() == len(STAGES)
    page.locator("#lfm-replay").press("Enter")
    assert page.locator("#lfm-status").inner_text().strip()
    for number, slug in enumerate(STAGES, 1):
        page.locator(f'#explore a[href*="stage={slug}"]').click()
        check_translated_page(page, locale)
        query = parse_qs(urlparse(page.url).query)
        assert query == {"stage": [slug], "lang": [locale]}
        # Icon colours are shared by some tools. Verify the actual course destination.
        link = page.locator('main a[href*="course/index.html"][href*="#chapter-"]')
        assert link.count() == 1
        assert urlparse(link.get_attribute("href")).fragment == f"chapter-{number}"
        page.go_back()
    page.locator("#lfm-skip").click()
    check_translated_page(page, locale)
    page.locator('main a[href*="book.html"]').click()
    check_translated_page(page, locale)
    page.locator('main a[href*="about.html"]').click()
    check_translated_page(page, locale)
    page.locator(f'[data-language="{other}"]').press("Enter")
    check_translated_page(page, other)
    page.goto(f"{BASE}/")
    check_translated_page(page, other)
    page.locator('#explore a[href*="stage=save"]').click()
    page.locator('main a[href$="#chapter-2"]').click()
    wait_for_language(page)
    assert page.locator("html").get_attribute("lang") == "en"
    assert page.locator(".site-language-note").is_visible()
    assert page.locator(".site-language-note").get_attribute("lang") == other
    page.go_back()
    check_translated_page(page, other)
    page.locator('[data-language="ur"]').press("Enter")
    wait_for_language(page)
    assert page.locator("html").get_attribute("dir") == "rtl"
    page.locator('[data-language="en"]').press("Enter")
    wait_for_language(page)
    assert page.locator("h1").inner_text() == "Save"
    assert not errors, errors
    page.close()


if __name__ == "__main__":
    with sync_playwright() as driver:
        browser = driver.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE") or None)
        check_requests(browser, BASE)
        for width in (320, 390, 1280):
            for chosen, other in (("pa-Guru", "pa-Arab"), ("pa-Arab", "pa-Guru")):
                check_journey(browser, width, chosen, other)
                print(f"PASS {width}px {chosen}")
        browser.close()
