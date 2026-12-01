#!/usr/bin/env python3
"""Pulse CRM: parcours Playwright (navigation, glisser-déposer, formulaires, palette, tri, thème, historique).

Install : python -m pip install playwright && python -m playwright install chromium
Lancer  : python collections/themes/pulse-crm/files/tests/flows.py
Options : CHROMIUM_PATH=/chemin/chrome ; PULSE_SHOTS=/tmp/pulse/ pour enregistrer des captures.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
URL = (Path(__file__).resolve().parents[1] / "prototype.html").as_uri()
out = os.environ.get("PULSE_SHOTS", "")
R=[]; errs=[]
def ok(name, cond): R.append((name, bool(cond)))
def shot(pg, path):
    if out: Path(out).mkdir(parents=True, exist_ok=True); pg.screenshot(path=path)
with sync_playwright() as p:
    exe = os.environ.get("CHROMIUM_PATH")
    b = p.chromium.launch(**({"executable_path": exe} if exe else {}))
    ctx = b.new_context(viewport={"width":1440,"height":900}, accept_downloads=True)
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type=="error" else None)
    pg.goto(URL); pg.wait_for_timeout(2600)
    ok("intro removed", pg.evaluate("!document.documentElement.classList.contains('intro-on') && getComputedStyle(document.getElementById('intro')).display==='none'"))
    ok("hero words split", pg.locator("#heroTitle .word").count() > 5)
    # assignments carousel + status
    pg.click('[data-slide="1"]'); pg.wait_for_timeout(700)
    ok("carousel moved", "translateX(-100%)" in pg.get_attribute("#assignSlides","style"))
    pg.click('[data-status="1"]'); ok("status cycles", pg.text_content('[data-status="1"]')=="In progress")
    # calendar
    pg.click('#week [data-day="2026-11-10"]'); ok("agenda day", "Juniper" in pg.text_content("#agenda"))
    pg.click('[data-week="1"]'); ok("next week", "16" in pg.text_content("#week"))
    # notifications clear
    pg.click("#clearNotifs"); pg.wait_for_timeout(800); ok("notifs cleared", "caught up" in pg.text_content("#notifList"))
    # navigate pipeline + pill moved
    pill0 = pg.get_attribute("#railPill","style")
    pg.click('.rail-btn[data-go="pipeline"]'); pg.wait_for_timeout(300)
    shot(pg, out+"transition-loader.png")
    pg.wait_for_timeout(1500)
    ok("pill moved", pg.get_attribute("#railPill","style")!=pill0)
    ok("aria-current", pg.get_attribute('.rail-btn[data-go="pipeline"]',"aria-current")=="page")
    ok("hash", pg.evaluate("location.hash")=="#pipeline")
    # drag d1 (Treasury, new) to won column
    src = pg.locator('[data-deal="d1"]'); sb = src.bounding_box()
    tgt = pg.locator('.col[data-stage="negotiation"] .col-list'); tb = tgt.bounding_box()
    pg.mouse.move(sb["x"]+60, sb["y"]+40); pg.mouse.down()
    for i in range(1,21):
        pg.mouse.move(sb["x"]+60+(tb["x"]+80-sb["x"]-60)*i/20, sb["y"]+40+(tb["y"]+20-sb["y"]-40)*i/20); pg.wait_for_timeout(16)
    pg.wait_for_timeout(200); shot(pg, out+"drag-mid.png")
    pg.mouse.up(); pg.wait_for_timeout(700)
    ok("drag moved DOM", pg.locator('.col[data-stage="negotiation"] [data-deal="d1"]').count()==1)
    ok("drag data", pg.evaluate("PulseCRM.deals.find(d=>d.id==='d1').stage")=="negotiation")
    ok("prob updated", pg.text_content('[data-deal="d1"] .deal-v span')=="75%")
    ok("col count", pg.text_content('.col[data-stage="negotiation"] .cnt')=="4")
    ok("no drawer after drag", not pg.evaluate("document.getElementById('drawer').open"))
    # menu move to won (keyboard)
    pg.focus('[data-deal-menu="d2"]'); pg.keyboard.press("Enter"); pg.wait_for_timeout(200)
    ok("menu open", pg.locator(".menu").count()==1)
    pg.click('.menu [data-to="won"]'); pg.wait_for_timeout(600)
    ok("menu move", pg.evaluate("PulseCRM.deals.find(d=>d.id==='d2').stage")=="won")
    # open drawer by click
    pg.click('[data-deal="d5"] .deal-t'); pg.wait_for_timeout(600)
    ok("drawer open", pg.evaluate("document.getElementById('drawer').open"))
    shot(pg, out+"drawer.png")
    pg.keyboard.press("Escape"); pg.wait_for_timeout(400)
    ok("drawer closed", not pg.evaluate("document.getElementById('drawer').open"))
    # filters
    pg.fill("#dealSearch","grid"); ok("search filter", pg.locator(".deal:not(.hide)").count()==1)
    pg.fill("#dealSearch","")
    pg.select_option("#dealOwner","jl"); n=pg.locator(".deal:not(.hide)").count(); ok("owner filter", 0<n<22); pg.select_option("#dealOwner","")
    pg.select_option("#dealSort","value"); pg.wait_for_timeout(500)
    ok("sort value", pg.evaluate("document.querySelector('.col[data-stage=qualified] .deal').dataset.deal")=="d6")
    # new board
    pg.click("#boardBtn"); pg.fill('input[name="name"]',"Legal review"); pg.click('#modal button[type="submit"]'); pg.wait_for_timeout(700)
    ok("board added", pg.locator('.col', has_text="Legal review").count()==1)
    # new deal (validation then success)
    pg.click('[data-action="new-deal"]'); pg.click('#modal button[type="submit"]')
    ok("validation", "required" in pg.text_content("#formErr"))
    pg.fill('input[name="title"]',"Test deal"); pg.fill('input[name="company"]',"Acme"); pg.fill('input[name="value"]',"5000"); pg.click('#modal button[type="submit"]'); pg.wait_for_timeout(600)
    ok("deal created", pg.locator(".deal", has_text="Test deal").count()==1)
    # export
    with pg.expect_download() as d: pg.click('[data-action="export-deals"]')
    ok("csv export", d.value.suggested_filename=="pulse-deals.csv")
    # palette
    pg.keyboard.press("Control+k"); pg.wait_for_timeout(300); ok("palette", pg.evaluate("document.getElementById('palette').open"))
    pg.keyboard.type("henry"); pg.wait_for_timeout(100); shot(pg, out+"palette.png")
    pg.keyboard.press("Enter"); pg.wait_for_timeout(1500)
    ok("palette -> contact drawer", pg.evaluate("location.hash")=="#contacts" and pg.evaluate("document.getElementById('drawer').open"))
    pg.keyboard.press("Escape"); pg.wait_for_timeout(400)
    # contacts
    pg.click('[data-filter="Churned"]'); ok("chip filter", pg.locator("tbody tr").count()==2)
    pg.click('[data-filter="All"]')
    pg.click('[data-sort="score"]'); first=pg.text_content("tbody tr:first-child .score span")
    ok("sort score desc", int(first)==max(pg.evaluate("PulseCRM.contacts.map(c=>c.score)")))
    pg.click('[data-sort="score"]'); first=pg.text_content("tbody tr:first-child .score span")
    ok("sort score asc", int(first)==min(pg.evaluate("PulseCRM.contacts.map(c=>c.score)")))
    pg.check("#selAll"); ok("bulk bar", "28 selected" in pg.text_content("#bulk"))
    pg.click('[data-action="clear-sel"]')
    pg.click('[data-tab="companies"]'); ok("companies tab", pg.locator("tbody tr").count()==12)
    pg.click('[data-tab="people"]')
    pg.fill("#cSearch","zzz"); pg.wait_for_timeout(300); ok("empty state", "No contact" in pg.text_content("#cTable"))
    pg.click('[data-action="reset-contacts"]'); pg.wait_for_timeout(300); ok("reset", pg.locator("tbody tr").count()==28)
    # analytics hover + range
    pg.click('.rail-btn[data-go="analytics"]'); pg.wait_for_timeout(2300)
    box=pg.locator("#revChart").bounding_box(); pg.mouse.move(box["x"]+box["width"]*.7, box["y"]+100); pg.wait_for_timeout(300)
    ok("tooltip", pg.evaluate("document.getElementById('revChart').classList.contains('hovering')"))
    shot(pg, out+"analytics-hover.png")
    pg.click('[data-range="6"]'); pg.wait_for_timeout(200); ok("range 6", pg.locator("#revX span").count()==6)
    # integrations
    pg.click('#topnav [data-go="integrations"]'); pg.wait_for_timeout(1500)
    pg.click('[data-int="pay"]'); ok("switch", pg.get_attribute('[data-int="pay"]',"aria-checked")=="true")
    # module page
    pg.click('.rail-btn[data-go="inbox"]'); pg.wait_for_timeout(1500); ok("module page", "not reconstructed" in pg.text_content("#view"))
    # bell + settings
    pg.click("#bellBtn"); ok("bell pop", pg.is_visible("#bellPop")); pg.click('#bellPop [data-action="read-all"]')
    ok("dot off", "off" in pg.get_attribute("#bellDot","class")); pg.mouse.click(700,500); ok("pop closes outside", not pg.is_visible("#bellPop"))
    pg.click("#setBtn"); pg.click('#setPop [data-action="replay"]'); pg.wait_for_timeout(500); shot(pg, out+"replay.png"); pg.wait_for_timeout(1800)
    ok("replay ok", not pg.evaluate("document.documentElement.classList.contains('intro-on')"))
    # keyboard rail
    pg.focus('.rail-btn[data-go="dashboard"]'); pg.keyboard.press("ArrowDown"); ok("rail arrow", pg.evaluate("document.activeElement.dataset.go")=="pipeline")
    # back button
    pg.go_back(); pg.wait_for_timeout(1200); ok("history back", pg.evaluate("location.hash")=="#integrations")
    # theme
    pg.click('[data-theme-set="dark"]'); pg.wait_for_timeout(900); ok("dark", pg.evaluate("document.documentElement.dataset.theme")=="dark")
    pg.reload(); pg.wait_for_timeout(2500); ok("theme persisted", pg.evaluate("document.documentElement.dataset.theme")=="dark")
    b.close()
fails=[r for r in R if not r[1]]
print(f"{len(R)-len(fails)}/{len(R)} passed"); print("FAILS:", fails); print("ERRS:", errs)
if fails or errs:
    raise SystemExit(1)
