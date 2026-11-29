from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PROTO = ROOT / "prototype.html"


def sync_inline_css(write: bool = True) -> str:
    css = "\n\n".join((ROOT / f).read_text(encoding="utf-8") for f in ("tokens.css", "components.css", "motion.css"))
    html = PROTO.read_text(encoding="utf-8")
    assert 'style="' not in html
    s, e = "/* HABITAT:INLINE:START */", "/* HABITAT:INLINE:END */"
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

        # 1. Thermostat stepper & room filter
        page.click("#temp-up")
        assert "20,0 °C" in page.text_content("#temp-val")
        page.click('[data-room="Salon"]')
        assert page.locator(".hab-switch-card:visible").count() == 2
        page.click('[data-room="all"]')

        # 2. Switch toggle updates wattage
        page.click('.hab-switch-card[data-dev-room="Atelier"]')
        assert "3 appareils actifs" in page.text_content("#devices-summary")

        # 3. Dark theme toggle
        page.click("#toggle-theme")
        assert page.evaluate("document.documentElement.getAttribute('data-theme')") == "dark"
        page.click("#toggle-theme")

        # 4. Scene preset
        page.click("#tab-scenes")
        page.click('[data-scene="Absence"]')
        assert "Scène : Absence" in page.text_content("#active-scene-badge")
        assert "0 appareil actif" in page.text_content("#devices-summary")

        assert not errs, f"Browser errors: {errs}"
        browser.close()
    print("Habitat UI E2E & sync suite passed")


if __name__ == "__main__":
    main()
