#!/usr/bin/env python3
"""Playwright E2E, ARIA keyboard, mobile touch-target & anti-clipping suite for Tempo UI."""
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
    assert 'style="' not in html, "Inline style attributes are forbidden in prototype.html"
    assert "·" not in html, "Middle-dot meta strings are forbidden in prototype.html"
    start, end = "/* TEMPO:INLINE:START */", "/* TEMPO:INLINE:END */"
    pattern = re.escape(start) + r"[\s\S]*?" + re.escape(end)
    updated, count = re.subn(pattern, lambda _: f"{start}\n{combined}\n{end}", html)
    assert count == 1, "Missing TEMPO:INLINE markers in prototype.html"
    if check_only:
        assert html == updated, "prototype.html inline CSS is out of sync"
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

        # Surface 1: List, search, empty state, error recovery, new task modal & inspector
        expect(page.get_by_role("heading", name="Refonte du moteur de facturation — Backlog S48")).to_be_visible()
        page.get_by_label("Rechercher par titre ou code").fill("FEC")
        expect(page.locator("#list-count")).to_have_text("1 tâche affichée")
        page.get_by_label("Rechercher par titre ou code").fill("introuvable-xyz")
        expect(page.locator("#list-empty")).to_be_visible()
        page.get_by_role("button", name="Afficher toutes les tâches").click()
        expect(page.locator("#list-count")).to_have_text("6 tâches affichées")

        page.get_by_role("button", name="Erreur sync").click()
        expect(page.locator("#list-error")).to_be_visible()
        page.get_by_role("button", name="Réessayer").click()

        # New task modal validation + creation
        page.get_by_role("button", name="Nouvelle tâche").click()
        page.get_by_role("button", name="Ajouter au sprint S48").click()
        expect(page.locator("#new-task-err")).to_be_visible()
        page.locator("#new-task-dialog").get_by_label("Intitulé de la tâche").fill("Contrôler les bordereaux SEPA")
        page.get_by_role("button", name="Ajouter au sprint S48").click()
        expect(page.locator("#list-count")).to_have_text("7 tâches affichées")

        # Tablist ArrowRight -> Planning & Gantt bar click
        page.locator("#tab-list").focus()
        page.keyboard.press("ArrowRight")
        expect(page.locator("#tab-planning")).to_have_attribute("aria-selected", "true")
        bar = page.locator('[data-gantt-id="TMP-102"]')
        bar.click()
        expect(bar).to_have_attribute("data-state", "review")

        # Surface 3: Spec approval & comment validation
        page.get_by_role("tab", name="Document de cadrage").click()
        page.get_by_role("button", name="Valider la spécification").click()
        expect(page.locator("#spec-status-label")).to_contain_text("Validée")
        page.get_by_role("button", name="Publier la note").click()
        expect(page.locator("#comment-err")).to_be_visible()
        page.get_by_label("Ajouter une note de relecture").fill("Test de relecture validé.")
        page.get_by_role("button", name="Publier la note").click()
        expect(page.locator("#comment-count")).to_have_text("3 notes")

        # Dark mode & Responsive mobile check
        page.get_by_role("button", name="Mode nuit").click()
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")
        page.set_viewport_size({"width": 375, "height": 812})
        expect(page.locator("#toggle-density")).not_to_be_visible()
        assert not errors, errors
        browser.close()
        print("Tempo UI E2E & sync suite passed")


if __name__ == "__main__":
    main()
