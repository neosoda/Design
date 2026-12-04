#!/usr/bin/env python3
"""Orbe CRM : parcours Playwright (navigation, rail, bascules partagées, appel, factures, messages, équipe, pipeline, Ask, mises en page).

Install : python -m pip install playwright && python -m playwright install chromium
Lancer  : python collections/themes/orbe-crm/files/tests/flows.py
Options : CHROMIUM_PATH=/chemin/chrome ; ORBE_SHOTS=/tmp/orbe/ pour enregistrer des captures.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = (Path(__file__).resolve().parents[1] / "prototype.html").as_uri()
out = os.environ.get("ORBE_SHOTS", "")
R = []; errs = []
def ok(name, cond): R.append((name, bool(cond)))
def nav(pg, route): pg.click(f'.rbtn[data-go="{route}"], .tab[data-go="{route}"] >> nth=0'); pg.wait_for_timeout(1700)
ROUTES = ["overview","analytics","notifications","automations","calendar","messages","invoices","team","settings","pipeline","contacts","tasks"]

with sync_playwright() as p:
    exe = os.environ.get("CHROMIUM_PATH")
    b = p.chromium.launch(**({"executable_path": exe} if exe else {}))
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, accept_downloads=True)
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(URL); pg.wait_for_timeout(2200)

    # intro + overview
    ok("intro removed", pg.evaluate("!document.documentElement.classList.contains('intro')"))
    ok("overview rendered", pg.locator(".quota").count() == 1)
    ok("gauge counted to 72", pg.text_content(".g-v .num") == "72")
    ok("home current", pg.get_attribute('.rbtn[data-go="overview"]', "aria-current") == "page")
    # quota tiles
    pg.click('[data-qm="calls"]'); pg.wait_for_timeout(1300)
    ok("quota mode calls", pg.get_attribute('[data-qm="calls"]', "aria-pressed") == "true" and "calls of 240" in pg.text_content(".g-s"))
    pg.click('[data-qm="deals"]'); pg.wait_for_timeout(1300)
    pg.click('[data-sw="forecast"]'); ok("forecast hidden", "Forecast hidden" in pg.text_content(".g-f"))
    pg.click('[data-sw="forecast"]')
    # deal player
    t0 = pg.text_content(".deal-t"); pg.click('[data-act="next"]'); pg.wait_for_timeout(300)
    ok("next deal", pg.text_content(".deal-t") != t0)
    pg.click('[data-act="prev"]'); ok("prev deal", pg.text_content(".deal-t") == t0)
    pg.click('[data-act="call"]'); pg.wait_for_timeout(1200)
    ok("call running", pg.locator(".cbtn.call.on").count() == 1 and ":" in pg.text_content("#callT"))
    pg.click('[data-act="next"]'); ok("no deal swap during call", pg.text_content(".deal-t") == t0)
    pg.click('[data-act="call"]'); pg.wait_for_timeout(300); ok("call ended", pg.locator(".cbtn.call.on").count() == 0)
    pg.click('[data-act="owner"]'); ok("owner swapped", "owner JK" in pg.text_content(".deal-m"))
    pg.focus("#probIn"); pg.keyboard.press("ArrowUp"); pg.keyboard.press("ArrowUp")
    ok("win prob keyboard", pg.text_content("#probL") == "66%")
    # shared automations
    pg.click('[data-sw="lead"]'); pg.wait_for_timeout(200)
    ok("lead on", "on" in pg.get_attribute("#leadCard", "class"))
    pg.click('[data-sw="rec"]'); pg.wait_for_timeout(200)
    pg.click('[data-act="pause"]'); pg.wait_for_timeout(200)
    ok("email paused", "off" in pg.get_attribute("#mailCard", "class"))
    nav(pg, "automations")
    ok("rail moved", pg.get_attribute('.rbtn[data-go="automations"]', "aria-current") == "page")
    ok("hash", pg.evaluate("location.hash") == "#automations")
    ok("rule state shared", pg.get_attribute('[data-sw="lead"]', "aria-checked") == "true" and pg.get_attribute('[data-sw="email"]', "aria-checked") == "false" and pg.get_attribute('[data-sw="rec"]', "aria-checked") == "true")
    ok("run log entry", "paused for 1 hour" in pg.text_content(".log"))
    # invoices
    nav(pg, "invoices")
    try: pg.wait_for_function("document.querySelector('.kpi .v .num').textContent==='$70.9k'", timeout=3000); v = True
    except Exception: v = False
    ok("outstanding 70.9", v)
    ok("inv badge 2", pg.text_content("#bdgInv") == "2")
    pg.click('[data-inv-f="overdue"]'); ok("filter overdue", pg.locator("tbody tr").count() == 2)
    pg.click('tr[data-inv="INV-1037"]'); pg.wait_for_timeout(200)
    ok("preview follows", "Harborline" in pg.text_content("#sheet"))
    pg.click('[data-act="markPaid"]'); pg.wait_for_timeout(1300)
    ok("marked paid", pg.evaluate("Orbe.S.invoices.find(i=>i.id==='INV-1037').st") == "paid")
    try: pg.wait_for_function("document.querySelectorAll('.kpi .v .num')[1].textContent==='$9.6k'", timeout=3000); v = True
    except Exception: v = False
    ok("overdue kpi down", v)
    ok("inv badge 1", pg.text_content("#bdgInv") == "1")
    with pg.expect_download() as dl: pg.click('[data-act="download"]')
    ok("download file", dl.value.suggested_filename == "INV-1037.html")
    pg.click('[data-inv-f="all"]'); pg.focus('tr[data-inv="INV-1042"]'); pg.keyboard.press("ArrowDown")
    ok("table keyboard", pg.get_attribute('tr[data-inv="INV-1041"]', "aria-selected") == "true")
    # messages
    nav(pg, "messages")
    n0 = pg.locator(".bub").count()
    pg.fill("#msgIn", "Yes, adding 20 onboarding hours."); pg.press("#msgIn", "Enter"); pg.wait_for_timeout(200)
    ok("message sent", pg.locator(".bub.me").last.text_content().startswith("Yes, adding"))
    pg.wait_for_timeout(2400)
    ok("auto reply", pg.locator(".bub").count() == n0 + 2)
    pg.click('[data-conv="jk"]'); pg.wait_for_timeout(200)
    ok("unread cleared", pg.text_content("#bdgMsg") == "1")
    pg.fill("#convQ", "zzz"); ok("conv search empty", "No conversation" in pg.text_content("#convList")); pg.fill("#convQ", "")
    # team
    nav(pg, "team")
    ok("rings", pg.locator(".ring").count() == 3)
    ok("leader first", "Sara Ali" in pg.text_content(".lb li >> nth=0"))
    pg.click("#inviteF .btn.pri"); ok("invite validation", "name" in pg.text_content("#invErr"))
    pg.fill('#inviteF [name="name"]', "Alex Rivera"); pg.fill('#inviteF [name="email"]', "alex"); pg.click("#inviteF .btn.pri")
    ok("email validation", "valid work email" in pg.text_content("#invErr"))
    pg.fill('#inviteF [name="email"]', "alex@company.example"); pg.click("#inviteF .btn.pri"); pg.wait_for_timeout(200)
    ok("invite added", "Alex Rivera" in pg.text_content(".inv-list"))
    pg.click('[data-msg="sa"]'); pg.wait_for_timeout(1300)
    ok("message from team", pg.evaluate("location.hash") == "#messages" and "Sara Ali" in pg.text_content(".th-h"))
    # pipeline drag + advance
    nav(pg, "pipeline")
    src = pg.locator('[data-deal="d5"]'); tgt = pg.locator('.col[data-stage="negotiation"]')
    src.drag_to(tgt); pg.wait_for_timeout(400)
    ok("drag moved", pg.evaluate("Orbe.S.deals.find(d=>d.id==='d5').stage") == "negotiation")
    pg.focus('[data-adv="d5"]'); pg.keyboard.press("Enter"); pg.wait_for_timeout(300)
    ok("advance to won", pg.evaluate("Orbe.S.deals.find(d=>d.id==='d5').stage") == "won")
    # contacts
    nav(pg, "contacts")
    pg.fill("#ctQ", "kestrel"); ok("contact search", pg.locator("#ctBody tr").count() == 1)
    pg.click('tr[data-ct="c3"]'); ok("contact detail", "Owen Park" in pg.text_content(".detail"))
    pg.click('[data-act="ctTask"]'); pg.fill("#ctQ", "")
    # tasks
    nav(pg, "tasks")
    ok("task from contact", "Owen Park" in pg.text_content(".tlist"))
    pg.press("#taskIn", "Enter"); ok("empty task refused", pg.get_attribute("#taskIn", "aria-invalid") == "true")
    pg.fill("#taskIn", "Book QBR with Acme"); pg.press("#taskIn", "Enter"); pg.wait_for_timeout(200)
    ok("task added", "Book QBR" in pg.text_content(".tlist"))
    pg.locator(".tk input").first.check(); pg.wait_for_timeout(200)
    ok("task checked", pg.evaluate("Orbe.S.tasks[0].done"))
    # calendar
    nav(pg, "calendar")
    pg.click('[data-day="2026-12-01"]'); ok("agenda day", "Vela pricing" in pg.text_content(".agenda"))
    pg.click('[data-week="1"]'); ok("next week", "Vela clinic demo" in pg.text_content(".week"))
    pg.click('[data-week="0"]')
    # notifications
    nav(pg, "notifications")
    pg.click('[data-act="readAll"]'); pg.wait_for_timeout(200)
    ok("notifs read", pg.evaluate("document.getElementById('bdgNotif').hidden"))
    # analytics
    nav(pg, "analytics")
    pg.click('[data-range="12M"]'); ok("range 12M", pg.get_attribute("#plot", "data-n") == "12")
    bb = pg.locator("#plot svg").bounding_box(); pg.mouse.move(bb["x"] + bb["width"] - 4, bb["y"] + 40); pg.wait_for_timeout(200)
    ok("chart tooltip", "Dec" in pg.text_content("#ttip"))
    # ask orbe
    pg.keyboard.press("Control+k"); pg.wait_for_timeout(300)
    ok("ask opens", pg.evaluate("document.getElementById('askDlg').open"))
    pg.fill("#askIn", "which invoices are overdue?"); pg.wait_for_timeout(100)
    ok("ask answer", "Monroe Fitness" in pg.text_content("#askOut"))
    pg.fill("#askIn", "invoices"); pg.keyboard.press("Enter"); pg.wait_for_timeout(1300)
    ok("ask command", pg.evaluate("location.hash") == "#invoices")
    # create menu + form
    pg.click("#fab"); ok("create menu", pg.locator(".pop").count() == 1)
    pg.click('.pop button:has-text("New deal")'); pg.wait_for_timeout(200)
    pg.click('#formEl .btn.pri'); ok("deal validation", "required" in pg.text_content("#fErr"))
    pg.fill('#formEl [name="co"]', "Brightline Labs"); pg.fill('#formEl [name="v"]', "24"); pg.click('#formEl .btn.pri'); pg.wait_for_timeout(1400)
    ok("deal created", pg.locator('.dc:has-text("Brightline Labs")').count() == 1)
    # settings
    nav(pg, "settings")
    pg.click('[data-env="dusk"]'); ok("environment", pg.evaluate("document.documentElement.dataset.env") == "dusk")
    pg.click('[data-sw="solid"]'); ok("solid glass", pg.evaluate("document.documentElement.classList.contains('solid')"))
    pg.fill('#profF [name="name"]', "Mina"); pg.click("#profF .btn.pri"); ok("name saved", pg.text_content("#meName") == "Mina")
    pg.reload(); pg.wait_for_timeout(1500)
    ok("prefs persisted", pg.evaluate("document.documentElement.dataset.env") == "dusk" and pg.text_content("#meName") == "Mina")
    pg.evaluate("localStorage.clear()")
    # history + keyboard rail
    pg.go_back(); pg.wait_for_timeout(1300); ok("back button", pg.evaluate("location.hash") != "#settings")
    pg.focus('.rbtn[data-go="overview"]'); pg.keyboard.press("ArrowDown"); pg.keyboard.press("Enter"); pg.wait_for_timeout(1300)
    ok("rail keyboard", pg.evaluate("location.hash") == "#analytics")
    ok("tooltip on focus", pg.evaluate("document.getElementById('tip').classList.contains('on')"))
    # accessible names
    unnamed = pg.evaluate("""[...document.querySelectorAll('button,input,select,[role=switch]')].filter(e=>e.offsetParent&&!(e.getAttribute('aria-label')||e.textContent.trim()||e.labels&&e.labels.length||e.getAttribute('placeholder'))).length""")
    ok("controls named", unnamed == 0)
    ctx.close()

    # layouts : aucun débordement horizontal
    for w, h in [(1440, 900), (1280, 720), (1024, 768), (768, 1024), (390, 844)]:
        c = b.new_context(viewport={"width": w, "height": h}); q = c.new_page()
        q.on("pageerror", lambda e: errs.append(str(e)))
        bad = []
        for r in ROUTES:
            q.goto(URL + "#" + r); q.wait_for_timeout(250 if r != "overview" else 900)
            q.evaluate("Orbe.go && 0"); q.wait_for_timeout(900)
            if q.evaluate("document.documentElement.scrollWidth > innerWidth + 1"): bad.append(r)
            if w > 720 and q.evaluate("document.querySelector('.dock').getBoundingClientRect().bottom > innerHeight"): bad.append(r + ":dock")
            if out and r in ("overview", "invoices", "team"): Path(out).mkdir(parents=True, exist_ok=True); q.screenshot(path=f"{out}{r}-{w}.png", full_page=True)
        ok(f"no overflow, dock visible {w}x{h} {bad}", not bad); c.close()

    # mouvement réduit
    c = b.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce"); q = c.new_page()
    q.goto(URL + "#team"); q.wait_for_timeout(150)
    ok("reduced motion: readable at once", q.evaluate("getComputedStyle(document.querySelector('[data-in]')).opacity") == "1")
    ok("reduced motion: counters final", q.text_content(".ring b >> nth=0") == "74%")
    c.close(); b.close()

passed = sum(1 for _, v in R if v)
for n, v in R:
    if not v: print("FAIL", n)
print(f"{'PASS' if passed == len(R) and not errs else 'FAIL'} {passed}/{len(R)} ; erreurs JS/console : {len(errs)}")
for e in errs: print("  ", e)
