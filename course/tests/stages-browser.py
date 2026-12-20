"""Run against the static site using fictional data and a fresh browser context per test."""
import os
from playwright.sync_api import expect, sync_playwright

COURSE = os.environ.get("SITE_TEST_URL", "http://localhost:8010").rstrip("/") + "/course/index.html"
ANSWERS = (0, 2, 1, 0, 1, 2, 0)  # Independent key for the seven fresh cases.
DATE = "2030-03-21"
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
            expect(el("#mc-exit")).to_contain_text("prediction")
            expect(el(".mc-progress progress")).to_have_attribute("value", "0")
            el('#mc-exit [data-phase="0"]').press("Enter")
        expect(el("#mc-discover")).to_be_hidden()
        el('[data-question="guess"] button').first.press("Enter")
        expect(el(".mc-answer")).not_to_be_empty()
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
        check_width(page)
        el('.mc-steps [data-phase="2"]').click()
        el(f'[data-question="check"] [data-choice="{(answer+1)%3}"]').click()
        previous = el(".mc-answer").inner_text()
        expect(el(".mc-answer.mc-right")).to_have_count(0)
        el("#mc-action").fill(f"{ACTION} {n}")
        el("#mc-date").fill(DATE)
        el("#mc-finish").click()
        expect(el("#mc-exit")).to_contain_text("feedback")
        el(f'[data-question="check"] [data-choice="{answer}"]').click()
        expect(el(".mc-answer.mc-right")).to_be_visible()
        expect(el(".mc-answer.mc-right")).not_to_have_text(previous)
        if n == 1:
            for lang in ("ur", "en"):
                el(f'[data-language="{lang}"]').press("Enter")
                expect(el("#stages")).to_have_attribute("lang", lang)
                expect(el("#mc-action")).to_have_value(f"{ACTION} 1")
                expect(el("#mc-date")).to_have_value(DATE)
                expect(el(".mc-answer.mc-right")).to_be_visible()
        el("#mc-finish").click()
        expect(el(".mc-progress progress")).to_have_attribute("value", str(n))
        el("#mc-exit a").press("Enter")
    page.wait_for_url("**#plan")
    expect(el(".mc-note")).to_have_count(7)
    expect(el(".mc-note discount")).to_have_count(0)
    for n in (3, 1, 7):
        el(f'[data-star="{n}"]').check()
    expect(el('[data-star="2"]')).to_be_disabled()
    el("#review-3").fill("Payment arrived on Tuesday.")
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
            page.locator('.mc-steps [data-phase="1"]').press("Enter")
            phone(page)
        assert not errors, errors
        context.close()
        print(f"PASS seven-stage course at {width}px")
    browser.close()
