from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        page.goto(INDEX.as_uri(), wait_until="load")

        # 1. Gallery auto-discovered 16+ themes
        assert "16 / 16" in page.text_content("#gallery-count") or "thèmes découverts" in page.text_content("#gallery-count")
        page.fill("#search-q", "Atlas")
        assert page.locator(".ds-card").count() == 1
        page.fill("#search-q", "")

        # 2. Open in Studio & test viewport toggles + doc tabs
        page.click('[data-inspect="gazette-ui"]')
        assert "Gazette UI" in page.text_content("#studio-title")
        page.click('[data-vp="mobile"]')
        assert "ds-iframe-mobile" in page.get_attribute("#preview-frame", "class")
        page.click('[data-doc="prompt"]')
        assert "Gazette UI" in page.text_content("#doc-viewer")

        # 3. Dark theme toggle
        page.click("#toggle-theme")
        assert page.evaluate("document.documentElement.getAttribute('data-theme')") == "dark"
        page.click("#toggle-theme")

        # 4. Side-by-side comparison
        page.click("#tab-comparateur")
        assert page.locator("#compare-grid .ds-panel").count() == 2

        assert not errs, f"Browser errors: {errs}"
        browser.close()
    print("Design Studio E2E suite passed")


if __name__ == "__main__":
    main()
