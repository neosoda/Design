#!/usr/bin/env python3
"""Folio CRM : parcours Playwright (navigation, liège glisser-déposer, sélecteur d'étape, formulaire, bloc-notes, dossiers, recherche, export).

Install : python -m pip install playwright && python -m playwright install chromium
Lancer  : python collections/themes/folio-crm/files/tests/flows.py
Options : CHROMIUM_PATH=/chemin/chrome ; FOLIO_SHOTS=/tmp/folio/ pour enregistrer des captures.
"""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = (Path(__file__).resolve().parents[1] / "prototype.html").as_uri()
OUT = os.environ.get("FOLIO_SHOTS", "")
R, errs = [], []


def ok(name, cond):
    R.append((name, bool(cond)))


def shot(pg, name):
    if OUT:
        Path(OUT).mkdir(parents=True, exist_ok=True)
        pg.screenshot(path=str(Path(OUT) / name))


def stage(pg, deal_id):
    return pg.evaluate(f"__folio.deals.find(d => d.id === '{deal_id}').stage")


with sync_playwright() as p:
    exe = os.environ.get("CHROMIUM_PATH")
    b = p.chromium.launch(**({"executable_path": exe} if exe else {}))
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, accept_downloads=True)
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)

    # Dashboard
    pg.goto(URL); pg.wait_for_timeout(3000)
    ok("dashboard greeting", "Amelia" in pg.text_content(".head h1"))
    ok("four sticky notes", pg.locator(".sticky").count() == 4)
    ok("counters settled", pg.text_content(".kpi .num") == "$609.3k")
    ok("gauge needle turned", "62.4deg" in (pg.get_attribute("#needle", "style") or ""))
    ok("dashboard aria-current", pg.get_attribute('.nav a[data-v="dashboard"]', "aria-current") == "page")
    pg.click('[data-seg="series"] [data-val="Bookings"]'); pg.wait_for_timeout(300)
    ok("chart series switch", pg.text_content("#rv-name") == "Bookings")
    box = pg.locator("#hit").bounding_box()
    pg.mouse.move(box["x"] + box["width"] * .5, box["y"] + 100); pg.wait_for_timeout(200)
    ok("chart tooltip", pg.evaluate("getComputedStyle(document.getElementById('tip')).opacity") == "1")
    shot(pg, "dashboard.png")

    # Pipeline: pill moves, drag and drop, picker, keyboard
    pill0 = pg.get_attribute("#pill", "style")
    pg.click('.nav a[data-v="pipeline"]'); pg.wait_for_timeout(2400)
    ok("hash route", pg.evaluate("location.hash") == "#/pipeline")
    ok("pill moved", pg.get_attribute("#pill", "style") != pill0)
    ok("five columns", pg.locator(".col").count() == 5)
    src = pg.locator('.deal[data-id="d0"]').bounding_box()
    dst = pg.locator('.col[data-stage="negotiation"]').bounding_box()
    pg.mouse.move(src["x"] + 40, src["y"] + 30); pg.mouse.down()
    pg.mouse.move(src["x"] + 120, src["y"] + 60, steps=5)
    pg.mouse.move(dst["x"] + 60, dst["y"] + 150, steps=12)
    ok("drop target highlighted", pg.locator('.col[data-stage="negotiation"].over').count() == 1)
    shot(pg, "drag.png")
    pg.mouse.up(); pg.wait_for_timeout(600)
    ok("drag to negotiation", stage(pg, "d0") == "negotiation")
    ok("toast after move", "Negotiation" in pg.text_content("#toast-t"))
    ok("no picker after drag", pg.locator("#mv").count() == 0)
    pg.locator('.deal[data-id="d1"]').click(); pg.wait_for_timeout(250)
    ok("stage picker opens", pg.locator("#mv").count() == 1)
    pg.click('#mv [data-s="proposal"]'); pg.wait_for_timeout(300)
    ok("picker moves deal", stage(pg, "d1") == "proposal")
    pg.locator('.deal[data-id="d2"]').focus(); pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(300)
    ok("keyboard moves deal", stage(pg, "d2") == "qualified")
    pg.fill("#p-q", "redwood"); pg.wait_for_timeout(200)
    ok("board filter", pg.locator(".deal").count() == 1)
    pg.fill("#p-q", "")

    # New deal dialog with validation
    pg.click("#add"); pg.click('#add-pop [data-act="deal"]')
    pg.fill('input[name=title]', "Warehouse sensors"); pg.fill('input[name=value]', "abc")
    pg.click('#deal-form button[value=ok]'); pg.wait_for_timeout(150)
    ok("value validation", "number" in pg.text_content("#f-err") and pg.evaluate("document.getElementById('dlg').open"))
    pg.fill('input[name=value]', "42000"); pg.click('#deal-form button[value=ok]'); pg.wait_for_timeout(1500)
    ok("deal added on board", pg.locator(".deal", has_text="Warehouse sensors").count() == 1)

    # Tasks: check, jot, filter
    pg.click('.nav a[data-v="tasks"]'); pg.wait_for_timeout(2400)
    ok("ring starts at 25%", pg.text_content("#ring-n") == "25%")
    pg.locator('.task[data-id="t0"] .box').click(); pg.wait_for_timeout(1400)
    ok("task checked", pg.get_attribute('.task[data-id="t0"] .box', "aria-checked") == "true")
    ok("ring updated", pg.text_content("#ring-n") == "33%")
    pg.fill("#jot-in", "Prep Q1 forecast for Marcus"); pg.press("#jot-in", "Enter"); pg.wait_for_timeout(1300)
    ok("jotted task in Today", pg.locator('[data-list="today"] .task', has_text="Prep Q1 forecast").count() == 1)
    pg.click('[data-seg="tfilter"] [data-val="overdue"]'); pg.wait_for_timeout(200)
    ok("overdue filter", pg.locator(".task:not(.hidden)").count() == 1)
    shot(pg, "tasks.png")

    # Companies: folders, tier, ledger, export
    pg.click('.nav a[data-v="companies"]'); pg.wait_for_timeout(2600)
    ok("14 folders", pg.locator(".folder").count() == 14)
    ok("two at risk", pg.locator(".folder .risk").count() == 2)
    pg.click('[data-seg="tier"] [data-val="Starter"]'); pg.wait_for_timeout(300)
    ok("tier filter", pg.text_content("#c-count") == "3 of 14")
    pg.click('[data-seg="coview"] [data-val="ledger"]'); pg.wait_for_timeout(500)
    ok("ledger view", pg.locator(".ledger-table tbody tr").count() == 3)
    with pg.expect_download() as dl:
        pg.click("#export")
    ok("csv export", dl.value.suggested_filename == "folio-companies.csv")
    pg.click('[data-seg="coview"] [data-val="folders"]'); pg.click('[data-seg="tier"] [data-val="all"]')

    # Search palette
    pg.keyboard.press("Control+k"); pg.keyboard.type("halcyon"); pg.wait_for_timeout(200)
    ok("search results", pg.locator("#results button").count() >= 2)
    pg.keyboard.press("ArrowDown"); pg.keyboard.press("Enter"); pg.wait_for_timeout(900)
    ok("search opens company", pg.input_value("#c-q") == "Halcyon Labs" and pg.locator(".folder").count() == 1)

    # Inbox
    pg.click('.nav a[data-v="inbox"]'); pg.wait_for_timeout(1800)
    pg.click('[data-mail="1"]'); pg.wait_for_timeout(300)
    ok("letter switched", "Supplier portal" in pg.text_content("#letter h2"))
    ok("unread badge", pg.text_content("#b-inbox") == "2")

    # Collapse, empty modules, notifications
    pg.click("#collapse"); pg.wait_for_timeout(700)
    ok("sidebar collapsed", pg.evaluate("document.getElementById('app').classList.contains('collapsed')"))
    pg.click("#collapse")
    pg.click('.nav a[data-v="quotes"]'); pg.wait_for_timeout(1500)
    ok("empty state explains", "Nothing filed" in pg.text_content("#view"))
    pg.click("#bell"); ok("notifications open", pg.is_visible("#bell-pop"))
    pg.mouse.click(700, 600); ok("notifications close outside", not pg.is_visible("#bell-pop"))
    ok("all buttons named", pg.evaluate("[...document.querySelectorAll('button')].every(b => (b.innerText || b.getAttribute('aria-label') || b.title || '').trim())"))

    # Layouts
    for w, h in [(1440, 900), (1280, 720), (900, 1100), (390, 844)]:
        lp = b.new_page(viewport={"width": w, "height": h})
        lp.on("pageerror", lambda e: errs.append(str(e)))
        for v in ["dashboard", "pipeline", "tasks", "companies", "inbox", "calendar"]:
            lp.goto(URL + "#/" + v); lp.wait_for_timeout(1800)
            ok(f"no overflow {w} {v}", lp.evaluate("document.documentElement.scrollWidth <= innerWidth"))
        lp.close()

    rm = b.new_context(viewport={"width": 1280, "height": 800}, reduced_motion="reduce").new_page()
    rm.goto(URL); rm.wait_for_timeout(400)
    ok("reduced motion: content immediate", rm.text_content(".kpi .num") == "$609.3k")
    b.close()

ok("no JS errors", not errs)
failed = [n for n, c in R if not c]
print(f"{'PASS' if not failed else 'FAIL'}: {len(R) - len(failed)} / {len(R)}")
for n in failed:
    print("  ✗", n)
if errs:
    print("errors:", errs)
sys.exit(1 if failed else 0)
