#!/usr/bin/env python3
"""Playwright E2E & CSS sync suite for Gazette UI."""
import re
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

HERE = Path(__file__).resolve().parents[1]
PROTO = HERE / "prototype.html"


def sync_inline_css(check_only: bool = False):
    combined = "\n\n".join((HERE / n).read_text(encoding="utf-8").rstrip() for n in ("tokens.css", "components.css", "motion.css"))
    html = PROTO.read_text(encoding="utf-8")
    assert 'style="' not in html
    start, end = "/* GAZETTE:INLINE:START */", "/* GAZETTE:INLINE:END */"
    updated, count = re.subn(re.escape(start) + r"[\s\S]*?" + re.escape(end), lambda _: f"{start}\n{combined}\n{end}", html)
    assert count == 1
    if check_only: assert html == updated
    elif html != updated: PROTO.write_text(updated, encoding="utf-8")


def _launch(pw):
    try: return pw.chromium.launch(args=["--no-sandbox", "--disable-dev-shm-usage"])
    except Exception: return pw.chromium.launch(executable_path=shutil.which("google-chrome"), args=["--no-sandbox", "--disable-dev-shm-usage"])


def main():
    sync_inline_css(False); sync_inline_css(True)
    with sync_playwright() as pw:
        b = _launch(pw); p = b.new_page(viewport={"width": 1440, "height": 900})
        errs = []; p.on("pageerror", lambda e: errs.append(str(e))); p.goto(PROTO.as_uri())
        p.get_by_role("button", name="Les archives sonores des radios libres numérisées").click()
        expect(p.locator("#gaz-count")).to_have_text("2 articles affichés")
        p.get_by_role("tab", name="Grand entretien").click()
        p.get_by_role("button", name="S'abonner à la lettre").click()
        expect(p.locator("#sub-err")).to_be_visible()
        p.get_by_label("Adresse électronique").fill("claire@gazette.org")
        p.get_by_role("button", name="S'abonner à la lettre").click()
        expect(p.locator("#sub-receipt")).to_be_visible()
        p.get_by_role("button", name="Édition nuit").click()
        expect(p.locator("html")).to_have_attribute("data-theme", "dark")
        assert not errs, errs
        b.close(); print("Gazette UI E2E & sync suite passed")


if __name__ == "__main__": main()
