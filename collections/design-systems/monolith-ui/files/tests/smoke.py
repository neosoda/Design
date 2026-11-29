#!/usr/bin/env python3
"""Playwright E2E & CSS sync suite for Monolith UI."""
import re
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

HERE = Path(__file__).resolve().parents[1]
PROTO = HERE / "prototype.html"


def sync_inline_css(check_only: bool = False):
    combined = "\n\n".join(
        (HERE / name).read_text(encoding="utf-8").rstrip()
        for name in ("tokens.css", "components.css", "motion.css")
    )
    html = PROTO.read_text(encoding="utf-8")
    assert 'style="' not in html, "Inline style attributes forbidden"
    start, end = "/* MONOLITH:INLINE:START */", "/* MONOLITH:INLINE:END */"
    pattern = re.escape(start) + r"[\s\S]*?" + re.escape(end)
    updated, count = re.subn(pattern, lambda _: f"{start}\n{combined}\n{end}", html)
    assert count == 1
    if check_only:
        assert html == updated
    elif html != updated:
        PROTO.write_text(updated, encoding="utf-8")


def _launch(pw):
    try:
        return pw.chromium.launch(args=["--no-sandbox", "--disable-dev-shm-usage"])
    except Exception:
        exe = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
        return pw.chromium.launch(executable_path=exe, args=["--no-sandbox", "--disable-dev-shm-usage"])


def main():
    sync_inline_css(check_only=False)
    sync_inline_css(check_only=True)
    with sync_playwright() as pw:
        browser = _launch(pw)
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.goto(PROTO.as_uri())

        page.get_by_role("button", name="crates/tokens.rs A").click()
        expect(page.locator("#active-file-title")).to_have_text("crates/tokens.rs")
        page.get_by_role("button", name="Indexer ce fichier (git add)").click()
        expect(page.locator("#stage-status")).to_have_text("Indexé (git add)")

        page.locator("#tab-diff").focus()
        page.keyboard.press("ArrowRight")
        expect(page.locator("#tab-console")).to_have_attribute("aria-selected", "true")
        page.get_by_label("Commande shell simulée (test, lint, build)").fill("lint")
        page.get_by_role("button", name="Exécuter").click()
        expect(page.locator("#log-count")).to_have_text("4 lignes")

        page.get_by_role("tab", name="Variables Env").click()
        page.get_by_role("button", name="Afficher les secrets").click()
        expect(page.get_by_text("demo_key_9f41_local")).to_be_visible()

        page.get_by_role("button", name="Mode albâtre").click()
        expect(page.locator("html")).to_have_attribute("data-theme", "light")
        assert not errors, errors
        browser.close()
        print("Monolith UI E2E & sync suite passed")


if __name__ == "__main__":
    main()
