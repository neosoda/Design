from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PROTO = ROOT / "prototype.html"


def sync_inline_css(write: bool = True) -> str:
    css = "\n\n".join((ROOT / f).read_text(encoding="utf-8") for f in ("tokens.css", "components.css", "motion.css"))
    html = PROTO.read_text(encoding="utf-8")
    assert 'style="' not in html
    s, e = "/* OPALINE:INLINE:START */", "/* OPALINE:INLINE:END */"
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

        # 1. Material filter
        page.click('[data-mat="Grès"]')
        assert "2 pièces exposées" in page.text_content("#mat-status")
        page.click('[data-mat="all"]')

        # 2. Dark theme toggle
        page.click("#toggle-theme")
        assert page.evaluate("document.documentElement.getAttribute('data-theme')") == "dark"
        page.click("#toggle-theme")

        # 3. Multi-item configurator & dynamic price in bag
        page.click('[data-open-fiche="ligne"]')
        assert "Carafe Ligne" in page.text_content("#cfg-title")
        page.click('[data-finish="basalte"]')
        assert "185 € TTC" in page.text_content("#cfg-price")
        page.click("#btn-add-bag")
        assert page.text_content("#bag-count-tab").strip() == "2"

        # 4. Bag total reflects 240 + 185 = 425 €
        page.click("#tab-panier")
        assert "425 €" in page.text_content("#bag-total")
        page.click('[data-remove="1"]')
        assert "240 €" in page.text_content("#bag-total")
        page.click('[data-remove="0"]')
        assert not page.locator("#bag-empty").is_hidden()

        # 5. Checkout validation
        page.click(".opa-submit-btn")
        assert not page.locator("#order-err").is_hidden()
        assert page.get_attribute("#order-email", "aria-invalid") == "true"
        page.fill("#order-email", "atelier@exemple.org")
        page.click(".opa-submit-btn")
        assert not page.locator("#order-receipt").is_hidden()

        assert not errs, f"Browser errors: {errs}"
        browser.close()
    print("Opaline UI E2E & sync suite passed")


if __name__ == "__main__":
    main()
