#!/usr/bin/env python3
"""Parcours navigateur de Teera Canvas (aucun service externe).

Installer : python -m pip install playwright && python -m playwright install chromium
Lancer : python collections/themes/teera-canvas/files/tests/flows.py [--shots /tmp/teera]
Optionnel : CHROMIUM_PATH=/chemin/vers/chrome
"""
import argparse
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = (Path(__file__).resolve().parents[1] / "prototype.html").as_uri()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--shots", type=Path)
    args = ap.parse_args()
    if args.shots:
        args.shots.mkdir(parents=True, exist_ok=True)
    errors, checks = [], []

    def ok(name, cond):
        checks.append((name, bool(cond)))
        print(("PASS " if cond else "FAIL ") + name)

    def shot(pg, name):
        if args.shots:
            pg.screenshot(path=str(args.shots / f"{name}.png"))

    exe = os.environ.get("CHROMIUM_PATH")
    with sync_playwright() as p:
        browser = p.chromium.launch(**({"executable_path": exe} if exe else {}))

        def page(w, h, **kw):
            pg = browser.new_page(viewport={"width": w, "height": h}, **kw)
            pg.on("pageerror", lambda e: errors.append(str(e)))
            pg.on("console", lambda m: m.type == "error" and errors.append(m.text))
            return pg

        pg = page(1440, 900)
        pg.goto(URL)
        pg.wait_for_timeout(2600)
        shot(pg, "canvas")
        ok("deux blocs au chargement", pg.locator("#blocks .block").count() == 2)
        ok("curseurs live visibles", "off" not in pg.get_attribute("#curL", "class"))
        ok("barre Teera remplie", "inset(0px 43" in pg.eval_on_selector('.bar-row.is-you .fill', "e => getComputedStyle(e).clipPath"))

        pg.click('[data-block="tbl"] [data-act="refine"]')
        ok("Refine sélectionne le bloc", pg.locator(".block.selected").count() == 1)
        pg.fill("#ask", "Also show credits per dollar")
        pg.keyboard.press("Enter")
        pg.wait_for_timeout(1700)
        ok("le bloc raffiné garde sa place", pg.locator("#blocks .block").count() == 2)

        pg.fill("#ask", "What if we charged $20?")
        pg.keyboard.press("Enter")
        pg.wait_for_timeout(1700)
        ok("une question ajoute « Team plan at a glance »", pg.locator('[aria-label="Team plan at a glance"]').count() == 1)

        pg.click('[data-sort="price"]')
        ok("tri par prix", pg.get_attribute('th[aria-sort]', "aria-sort") == "ascending")

        for v in ("board", "doc", "stream"):
            pg.click(f'#layoutSeg [data-v="{v}"]')
            pg.wait_for_timeout(450)
            ok(f"disposition {v}", "layout-" + v in pg.get_attribute("#main", "class"))

        pg.click('[data-block="bar"] [data-act="more"]')
        pg.click("#pop button.danger")
        pg.wait_for_timeout(300)
        n = pg.locator("#blocks .block").count()
        pg.click(".toast .btn")
        pg.wait_for_timeout(300)
        ok("suppression puis annulation", pg.locator("#blocks .block").count() == n + 1)

        pg.click("#shareBtn")
        pg.wait_for_timeout(400)
        ok("focus dans la modale", pg.evaluate("document.activeElement.id") == "inviteIn")
        pg.fill("#inviteIn", "sam")
        pg.keyboard.press("Enter")
        ok("e-mail invalide signalé", pg.get_attribute("#inviteIn", "aria-invalid") == "true")
        pg.fill("#inviteIn", "sam.rivera@bayfi.studio")
        pg.keyboard.press("Enter")
        ok("invitation ajoutée", pg.locator("#people .person").count() == 5)
        pg.click("#tExpire")
        ok("interrupteur expiration", pg.get_attribute("#tExpire", "aria-checked") == "true")
        shot(pg, "share")
        pg.click("#publishBtn")
        pg.wait_for_timeout(1900)
        ok("page publiée affichée", pg.is_visible("#pub"))
        shot(pg, "published")
        pg.keyboard.press("Escape")
        pg.wait_for_timeout(500)
        ok("Échap revient au canvas", not pg.is_visible("#pub"))

        for nid in ("home", "compare", "library", "boards", "models", "usage", "integrations", "team", "settings", "space-ops", "c:funnel"):
            pg.click(f'.nav-item[data-nav="{nid}"]')
            pg.wait_for_timeout(250)
        ok("toutes les rubriques s'ouvrent", pg.inner_text("#title") == "Onboarding funnel review")

        pg.focus("#modelPick")
        pg.keyboard.press("Enter")
        pg.wait_for_timeout(200)
        ok("menu au clavier", pg.evaluate("!!document.activeElement.closest('#pop')"))
        pg.keyboard.press("Escape")
        pg.close()

        pg = page(1440, 900)
        pg.goto(URL)
        pg.wait_for_timeout(600)
        ok("thème sombre par défaut", pg.evaluate("document.documentElement.dataset.theme") == "dark")
        pg.click("#themeBtn")
        pg.wait_for_timeout(350)
        ok("bascule vers le thème clair", pg.evaluate("document.documentElement.dataset.theme") == "light")
        ok("fond clair appliqué", pg.evaluate("getComputedStyle(document.querySelector('.app')).backgroundColor") == "rgb(250, 250, 248)")
        pg.reload()
        pg.wait_for_timeout(600)
        ok("thème clair mémorisé", pg.evaluate("document.documentElement.dataset.theme") == "light")
        shot(pg, "light")
        pg.click('.nav-item[data-nav="settings"]')
        pg.wait_for_timeout(400)
        pg.click('#themeSeg [data-v="system"]')
        pg.wait_for_timeout(300)
        ok("option Système", pg.evaluate("localStorage.getItem('teera-theme')") == "system")
        pg.click('#themeSeg [data-v="dark"]')
        pg.close()

        pg = page(390, 844)
        pg.goto(URL)
        pg.wait_for_timeout(2200)
        ok("mobile sans défilement horizontal", pg.evaluate("document.documentElement.scrollWidth") <= 390)
        pg.click("#menuBtn")
        pg.wait_for_timeout(400)
        ok("tiroir mobile", "drawer" in pg.get_attribute("#app", "class"))
        shot(pg, "mobile")
        pg.close()

        pg = page(1440, 900, reduced_motion="reduce")
        pg.goto(URL)
        pg.wait_for_timeout(400)
        ok("mouvement réduit : contenu visible tout de suite", pg.locator("[data-in].shown").count() > 20)
        pg.close()
        browser.close()

    ok("aucune erreur console", not errors)
    for e in errors:
        print("  ", e)
    failed = [c for c, v in checks if not v]
    print(f"\n{len(checks) - len(failed)}/{len(checks)} PASS")
    raise SystemExit(1 if failed else 0)


if __name__ == "__main__":
    main()
