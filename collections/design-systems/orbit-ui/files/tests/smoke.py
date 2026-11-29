#!/usr/bin/env python3
"""Playwright E2E & CSS sync suite for Orbit UI."""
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
    assert 'style="' not in html, "Inline style attributes are forbidden"
    start, end = "/* ORBIT:INLINE:START */", "/* ORBIT:INLINE:END */"
    pattern = re.escape(start) + r"[\s\S]*?" + re.escape(end)
    updated, count = re.subn(pattern, lambda _: f"{start}\n{combined}\n{end}", html)
    assert count == 1, "Missing ORBIT:INLINE markers"
    if check_only:
        assert html == updated, "prototype.html inline CSS out of sync"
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

        expect(page.get_by_role("heading", name="Pipeline de veille réglementaire — Run #ORB-408")).to_be_visible()
        page.get_by_role("button", name="search_corpus").click()
        expect(page.locator("#insp-name")).to_have_text("Agent Chercheur")
        page.get_by_role("button", name="human_approval").click()
        page.get_by_role("button", name="Approuver la suite").click()
        expect(page.locator("#global-run-badge")).to_contain_text("Run terminé")
        page.get_by_role("button", name="Annuler").click()
        expect(page.locator("#global-run-badge")).to_contain_text("Attente approbation")

        page.locator("#tab-dag").focus()
        page.keyboard.press("ArrowRight")
        expect(page.locator("#tab-traces")).to_have_attribute("aria-selected", "true")
        page.get_by_label("Rechercher un outil ou agent").fill("vector_lookup")
        expect(page.locator("#trace-count")).to_have_text("1 trace affichée")
        page.get_by_role("button", name="Erreur flux").click()
        expect(page.locator("#trace-error")).to_be_visible()
        page.get_by_role("button", name="Rétablir le flux").click()

        page.get_by_role("tab", name="Pipelines et politiques").click()
        pol = page.locator("[data-policy-toggle]").first
        pol.click()
        expect(pol).to_have_text("Auto-validé")

        page.get_by_role("button", name="Mode labo sombre").click()
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")
        page.set_viewport_size({"width": 375, "height": 812})
        expect(page.locator("#toggle-density")).not_to_be_visible()
        assert not errors, errors
        browser.close()
        print("Orbit UI E2E & sync suite passed")


if __name__ == "__main__":
    main()
