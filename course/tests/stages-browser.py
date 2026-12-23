"""Run against the static site using fictional data and a fresh browser context per test."""
import os
from playwright.sync_api import expect, sync_playwright

COURSE = os.environ.get("SITE_TEST_URL", "http://localhost:8010").rstrip("/") + "/course/index.html"
ANSWERS = (0, 2, 1, 0, 1, 2, 0)  # Independent key for the seven fresh cases.
AMOUNTS = ("10", "15", "250", "240", "900")
DATE = "2030-03-21"
PROOF = "Compare the next two statements for <fees> & recurring costs"
ACTION = "Check the next fictional bill for a <discount> & compare the total"


def check_width(page):
    page.evaluate("document.fonts.ready.then(() => true)")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url


def phone(page):
    el = page.locator
    expect(el(".pp-reveal")).to_be_empty()
    el('[data-plan="annual"]').press("Enter")
    expect(el(".pp-short")).to_contain_text("$68")
    expect(el(".pp-left")).to_contain_text("$74")
    expect(el(".pp-reveal")).to_contain_text("$144")
    el("[data-phone-switch]").click()
    expect(el(".pp-prompt")).to_contain_text("$400")
    expect(el(".pp-reveal")).to_be_empty()
    el('[data-plan="annual"]').click()
    expect(el(".pp-reveal")).to_contain_text("$132")
    check_width(page)


def extra_cases(page, n):
    el = page.locator
    if n == 4:
        el('[data-nc="months"][data-value="12"]').press("Enter")
        expect(el(".nc-result")).to_contain_text("$792")
        expect(el(".nc-result")).to_contain_text("$732")
        el('[data-nc="cash"][data-value="600"]').click()
        expect(el(".nc-result")).to_contain_text("$420")
    if n == 5:
        el('[data-nc="confirmed"][data-value="true"]').press("Enter")
        el('[data-nc="fall"][data-value="true"]').click()
        expect(el(".nc-result")).to_contain_text("$54")
        el('[data-nc="deposit"][data-value="60"]').click()
        expect(el(".nc-result")).to_contain_text("$72")
    check_width(page)


def check_lesson_order(page):
    # A learner must be able to read the complete solution without guessing.
    selectors = ['.mc-principle', '.mc-terms', '.mc-example h2', '.mc-work dd', '.mc-explanation', '.mc-case', '[data-question="guess"]']
    expect(page.locator(".mc-work dd")).to_have_count(3)
    expect(page.locator("#mc-discover")).to_be_hidden()
    for selector in selectors:
        expect(page.locator(selector).last).to_be_visible()
    tops = [page.locator(selector).last.bounding_box()["y"] for selector in selectors]
    assert all(a < b for a, b in zip(tops, tops[1:])), tops
    check_width(page)


def walkthrough(page):
    el = page.locator
    page.goto(COURSE)
    expect(el(".mc-contents li")).to_have_count(7)
    page.evaluate("""() => {
        localStorage.setItem('pf-course-module-3','complete');
        localStorage.setItem('pf-course-workbook-v2-m3', JSON.stringify({fields:{action:'Earlier action'}}));
    }""")
    page.reload()
    expect(el(".mc-progress progress")).to_have_attribute("value", "0")
    el(".mc-old summary").click()
    el('.mc-old a[href*="module-3.html"]').click()
    expect(el('[data-note="action"]')).to_have_value("Earlier action")
    page.goto(COURSE)
    el(".mc-start").press("Enter")
    for n, answer in enumerate(ANSWERS, 1):
        page.wait_for_url(f"**#chapter-{n}")
        expect(el('[data-question="guess"]')).to_be_visible()
        if n == 1:
            el('.mc-steps [data-phase="2"]').click()
            el("#mc-finish").click()
            expect(el("#mc-exit")).to_contain_text("worked example")
            expect(el(".mc-progress progress")).to_have_attribute("value", "0")
            el('#mc-exit [data-phase="0"]').press("Enter")
        check_lesson_order(page)
        el('[data-question="guess"] button').first.press("Enter")
        expect(el(".mc-answer")).not_to_be_empty()
        expect(el(".mc-work dd")).to_have_count(3)
        check_width(page)
        el('#mc-discover [data-phase="1"]').click()
        if n == 1:
            el(".ef-reset").click()
            el('.mc-steps [data-phase="2"]').click()
            el("#mc-finish").click()
            expect(el("#mc-exit")).to_contain_text("changing a value")
            el('#mc-exit [data-phase="1"]').click()
            el('[data-amount="cut"]').fill("100")
            expect(el(".ef-balance")).to_contain_text("$100")
        elif n == 2:
            for key in ("leaks", "bills", "habits", "support"):
                el(f'[data-pillar="{key}"]').check()
            expect(el(".ef-balance")).to_contain_text("$150")
            phone(page)
            page.reload()
            expect(el(".pp-reveal")).to_contain_text("$132")
            expect(el('[data-pillar="support"]')).to_be_checked()
        elif n == 3:
            el('#mc-lab input[type="range"]').press("ArrowRight")
        else:
            el('#mc-lab [data-later][aria-pressed="false"]').first.click()
        if n >= 4:
            ratios = el(".sl-track > div").evaluate_all(
                "els=>els.map(e=>parseFloat(e.style.width))")
            assert len(ratios) == 2 and all(x is not None and 0 <= x <= 100 for x in ratios)
            if n == 6:
                assert abs(ratios[1] - 100 * 20 / 30) < 0.01
        if n in (4, 5):
            extra_cases(page, n)
            page.reload()
            expect(el(".nc-result")).to_contain_text("$420" if n == 4 else "$72")
        if n == 6:
            el('[data-later="fare"][data-n="1"]').click()
            el('[data-later="reply"][data-n="3"]').click()
            expect(el(".sl-live")).to_contain_text("still $5")
        if n == 7:
            el('[data-later="need"][data-n="2"]').click()
            expect(el(".sl-live")).to_contain_text("request has changed")
        check_width(page)
        el('.mc-steps [data-phase="2"]').click()
        if n <= 5:
            expect(el(".mc-answers")).to_be_hidden()
            el("#mc-amount").fill("99")
            el("#mc-amount").press("Enter")
            expect(el(".mc-answer")).to_be_visible()
            expect(el("#mc-takeaway")).to_be_hidden()
            el("#mc-amount").fill(AMOUNTS[n-1])
            el("#mc-amount").press("Enter")
            expect(el(".mc-answer.mc-right")).to_be_visible()
            expect(el("#mc-takeaway")).to_be_visible()
            el(".mc-choice-help").click()
        el(f'[data-question="check"] [data-choice="{(answer+1)%3}"]').click()
        previous = el(".mc-answer").inner_text()
        expect(el(".mc-answer.mc-right")).to_have_count(0)
        el("#mc-action").fill(f"{ACTION} {n}")
        el("#mc-date").fill("2020-01-01" if n == 3 else DATE)
        el("#mc-finish").click()
        expect(el("#mc-exit")).to_contain_text("feedback")
        el(f'[data-question="check"] [data-choice="{answer}"]').click()
        expect(el(".mc-answer.mc-right")).to_be_visible()
        expect(el(".mc-answer.mc-right")).not_to_have_text(previous)
        if n == 1:
            el("#mc-action").fill("Save more")
            el("#mc-finish").click()
            expect(el("#mc-exit")).to_contain_text("specific")
            el("#mc-action").fill(f"{ACTION} {n}")
            el("#mc-finish").click()
            expect(el("#mc-proof")).to_be_focused()
        el("#mc-proof").fill(f"{PROOF} {n}")
        if n == 1:
            for lang in ("ur", "en"):
                el(f'[data-language="{lang}"]').press("Enter")
                expect(el("#stages")).to_have_attribute("lang", lang)
                expect(el("#mc-action")).to_have_value(f"{ACTION} 1")
                expect(el("#mc-date")).to_have_value(DATE)
                expect(el("#mc-proof")).to_have_value(f"{PROOF} 1")
                expect(el(".mc-answer.mc-right")).to_be_visible()
        el("#mc-finish").click()
        expect(el(".mc-progress progress")).to_have_attribute("value", str(n))
        el("#mc-exit a").press("Enter")
    page.wait_for_url("**#plan")
    expect(el(".mc-note")).to_have_count(7)
    expect(el(".mc-note discount")).to_have_count(0)
    expect(el(".mc-proof")).to_have_count(7)
    expect(el(".mc-proof fees")).to_have_count(0)
    check_width(page)
    for n in (3, 1, 7):
        el(f'[data-star="{n}"]').check()
    expect(el('[data-star="2"]')).to_be_disabled()
    expect(el('[data-due="3"]')).to_be_visible()
    el('[data-jump="3"]').press("Enter")
    expect(el("#review-3")).to_be_focused()
    el("#review-3").fill("Payment arrived on Tuesday.")
    expect(el('[data-due="3"]')).to_be_hidden()
    page.reload()
    expect(el("#mc-top li")).to_have_count(3)
    expect(el("#mc-top li").first).to_contain_text(f"{ACTION} 3")
    expect(el(".mc-progress progress")).to_have_attribute("value", "7")
    second = page.context.new_page()
    second.goto(COURSE + "#chapter-4")
    second.locator("#mc-action").fill("Compare two sample orders.")
    expect(el(".mc-note").nth(3)).to_have_text("Compare two sample orders.")
    el("#review-5").fill("Try a smaller goal.")
    second.close()
    page.reload()
    expect(el("#review-5")).to_have_value("Try a smaller goal.")
    expect(el(".mc-note").nth(3)).to_have_text("Compare two sample orders.")
    with page.expect_download() as event:
        el("#mc-download").click()
    text = event.value.path().read_text(encoding="utf-8-sig")
    assert text.index("Monthly cash flow") < text.index("Saving for a car") < text.index("If one monthly bill")
    assert f"{PROOF} 3" in text
    assert f"{ACTION} 7" in text and DATE in text and "Payment arrived on Tuesday." in text


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE", pw.chromium.executable_path))
    for width in (390, 320, 1280):
        context = browser.new_context(viewport={"width": width, "height": 900}, reduced_motion="reduce")
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        if width == 390:
            walkthrough(page)
        else:
            page.goto(COURSE + "?lang=ur#chapter-2")
            expect(page.locator("#stages")).to_have_attribute("dir", "rtl")
            check_lesson_order(page)
            page.locator('.mc-steps [data-phase="1"]').press("Enter")
            phone(page)
            for n in (4, 5):
                page.goto(COURSE + f"?lang=ur#chapter-{n}")
                expect(page.locator("#stages")).to_have_attribute("dir", "rtl")
                check_lesson_order(page)
                page.locator('[data-question="guess"] button').first.press("Enter")
                expect(page.locator(".mc-work dd")).to_have_count(3)
                check_width(page)
                page.locator('.mc-steps [data-phase="1"]').press("Enter")
                extra_cases(page, n)
                page.locator('.mc-steps [data-phase="2"]').press("Enter")
                page.locator("#mc-amount").fill("۲۴۰" if n == 4 else "۹۰۰")
                page.locator("#mc-amount").press("Enter")
                expect(page.locator("#mc-takeaway")).to_be_visible()
                check_width(page)
        assert not errors, errors
        context.close()
        print(f"PASS seven-stage course at {width}px")
    browser.close()
