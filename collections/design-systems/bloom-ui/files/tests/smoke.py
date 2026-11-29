from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PROTO = ROOT / "prototype.html"


def sync_inline_css(write: bool = True) -> str:
    css = "\n\n".join((ROOT / f).read_text(encoding="utf-8") for f in ("tokens.css", "components.css", "motion.css"))
    html = PROTO.read_text(encoding="utf-8")
    assert 'style="' not in html
    s, e = "/* BLOOM:INLINE:START */", "/* BLOOM:INLINE:END */"
    i, j = html.index(s) + len(s), html.index(e)
    out = html[:i] + "\n" + css + "\n" + html[j:]
    if write and out != html:
        PROTO.write_text(out, encoding="utf-8")
    return out


def main():
    sync_inline_css(False)
    sync_inline_css(True)
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        page.goto(PROTO.as_uri(), wait_until="load")

        # 1. Switch module & mark complete
        page.click('[data-mod="1"]')
        assert "Rythme spatial" in page.text_content("#lesson-title")
        page.click("#btn-complete-mod")
        assert "2 / 3 modules validés" in page.text_content("#progress-label")

        # 2. Dark theme toggle
        page.click("#toggle-theme")
        assert page.evaluate("document.documentElement.getAttribute('data-theme')") == "dark"
        page.click("#toggle-theme")

        # 3. Interactive exercises
        page.click("#btn-go-quiz")
        page.click('[data-qcm="correct"]')
        assert "Exact" in page.text_content("#qcm-feedback")
        page.fill("#calc-input", "3")
        page.click('#calc-form button[type="submit"]')
        assert page.get_attribute("#calc-input", "aria-invalid") == "true"
        page.fill("#calc-input", "4.5")
        page.click('#calc-form button[type="submit"]')
        assert "Correct" in page.text_content("#calc-feedback")

        # 4. Glossary filter
        page.click("#tab-carnet")
        page.fill("#glossary-q", "focus")
        assert page.locator(".blm-glossary-item:visible").count() == 1

        assert not errs, f"Browser errors: {errs}"
        browser.close()
    print("Bloom UI E2E & sync suite passed")


if __name__ == "__main__":
    main()
