#!/usr/bin/env node
// Bosquet Estates : parcours Playwright (Node).
// Lancer  : node collections/themes/bosquet-estates/files/tests/flows.mjs
// Options : CHROMIUM_PATH=/chemin/chrome ; SHOTS=/tmp/bosquet/ pour enregistrer des captures.
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const here = path.dirname(fileURLToPath(import.meta.url));
const URL = pathToFileURL(path.resolve(here, "../prototype.html")).href;
const OUT = process.env.SHOTS || "";
const R = [], errs = [];
const ok = (n, c) => R.push([n, !!c]);
const shot = async (pg, name, opts = {}) => { if (OUT) { fs.mkdirSync(OUT, { recursive: true }); await pg.screenshot({ path: path.join(OUT, name), ...opts }); } };
const exe = process.env.CHROMIUM_PATH;
const b = await chromium.launch(exe ? { executablePath: exe } : {});
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
const pg = await ctx.newPage();
pg.on("pageerror", e => errs.push(e.message));
pg.on("console", m => m.type() === "error" && errs.push(m.text()));
const w = t => pg.waitForTimeout(t);

await pg.goto(URL);
await w(700); await shot(pg, "intro-logo.png");
await w(1750); await shot(pg, "intro-reveal.png");
await w(2200);
ok("intro hidden", await pg.evaluate(() => getComputedStyle(document.getElementById("intro")).display === "none"));
ok("dashboard title", (await pg.textContent("#title")).includes("Hello"));
ok("counter reached", (await pg.textContent(".kpi .val")) === "1,520");
ok("dashboard current", await pg.getAttribute('.rail [data-go="dashboard"]', "aria-current") === "page");
await shot(pg, "dashboard.png");
// bar chart
await pg.click('.bar[data-i="1"]'); await w(300);
ok("bar select", await pg.getAttribute('.bar[data-i="1"]', "aria-pressed") === "true");
await pg.selectOption("#salesRange", "month"); await w(1200);
ok("monthly bars", await pg.locator(".bar").count() === 12);
// donut legend toggle
await pg.click('.legend button[data-n="Saving"]'); await w(1200);
ok("donut total recomputed", (await pg.textContent("#dMid")) === "$104,490");
await pg.click('.legend button[data-n="Saving"]'); await w(300);
// popovers
await pg.click("#notifBtn"); await w(300);
ok("notif open", await pg.isVisible("#notifPop"));
await pg.keyboard.press("Escape");
ok("notif esc", !(await pg.isVisible("#notifPop")));
await pg.click("#msgBtn"); await w(200); ok("messages open", await pg.isVisible("#msgPop"));
await pg.mouse.click(700, 600); ok("outside click closes", !(await pg.isVisible("#msgPop")));
// KPI more -> properties
await pg.click('.kpi [data-go="properties"]'); await w(250); await shot(pg, "transition-skeleton.png"); await w(1600);
ok("kpi link to properties", (await pg.evaluate(() => location.hash)) === "#properties");
ok("pill moved", (await pg.getAttribute("#pill", "style")).includes("translate"));
// properties
await pg.click('.hood[data-h="Willow Park"]'); await w(200);
ok("hood filter", (await pg.locator("#ptb tr").count()) >= 1 && (await pg.textContent("#apSub")).includes("Willow Park"));
await pg.click('.hood[data-h="Willow Park"]');
await pg.click('th button[data-k="price"]'); await w(100);
const firstPrice = await pg.textContent("#ptb tr:first-child td:nth-child(4)");
ok("sort price asc", firstPrice === "$980");
const [dl] = await Promise.all([pg.waitForEvent("download"), pg.click("#csv")]);
ok("csv download", dl.suggestedFilename() === "bosquet-properties.csv");
await shot(pg, "properties.png");
// listings
await pg.click('.rail [data-go="listings"]'); await w(1800);
const n0 = await pg.locator(".lcard").count();
await pg.click('[role=tab][data-t="sale"]'); await w(500);
ok("tab filter", (await pg.locator(".lcard").count()) < n0);
await pg.click('[role=tab][data-t="all"]'); await w(400);
await pg.fill("#lq", "zzzz"); await w(200);
ok("empty state", await pg.isVisible("#clearL"));
await pg.click("#clearL"); await w(1500);
ok("cleared", (await pg.locator(".lcard").count()) === n0);
await pg.click(".lcard:first-child .fav"); await w(100);
ok("fav toggle", (await pg.getAttribute(".lcard:first-child .fav", "aria-pressed")) === "false");
await pg.click(".lcard:first-child .fav");
await pg.click(".lcard:nth-child(2) .open"); await w(600);
ok("detail dialog", await pg.evaluate(() => document.getElementById("dlg").open));
await shot(pg, "listing-detail.png");
await pg.keyboard.press("Escape"); await w(300);
ok("dialog esc", !(await pg.evaluate(() => document.getElementById("dlg").open)));
await pg.click("#newListing"); await w(300);
await pg.click('#nlf button[type="submit"]');
ok("form validation", (await pg.textContent("#ferr")).includes("address"));
await pg.fill('#nlf [name="addr"]', "4 Test Row"); await pg.fill('#nlf [name="price"]', "410000"); await pg.fill('#nlf [name="sqft"]', "1000");
await pg.click('#nlf button[type="submit"]'); await w(1800);
ok("listing created", (await pg.locator(".lcard", { hasText: "4 Test Row" }).count()) === 1);
await shot(pg, "listings.png");
// search
await pg.keyboard.press("Control+k");
ok("ctrl k focus", await pg.evaluate(() => document.activeElement.id === "q"));
await pg.fill("#q", "Lakeview"); await pg.keyboard.press("Enter"); await w(1800);
ok("search to listings", (await pg.locator(".lcard").count()) === 1);
// analytics
await pg.keyboard.press("Escape"); await pg.click("main");
await pg.keyboard.press("3"); await w(2200);
ok("key 3 analytics", (await pg.evaluate(() => location.hash)) === "#analytics");
await pg.click('.seg button[data-r="6"]'); await w(1600);
ok("6M range", (await pg.locator(".line .axis text").count()) === 4 + 6);
await shot(pg, "analytics.png");
// maintenance
await pg.click('.rail [data-go="maintenance"]'); await w(1800);
const badge0 = await pg.textContent('[data-badge="maintenance"]');
await pg.click('[data-adv]'); await w(400);
ok("advance request", (await pg.textContent('[data-badge="maintenance"]')) !== badge0);
await pg.click("#newReq"); await w(300); await pg.click('#mrf button[type="submit"]');
ok("request validation", (await pg.textContent("#ferr")).length > 0);
await pg.fill('#mrf [name="t"]', "Window draught"); await pg.click('#mrf button[type="submit"]'); await w(1800);
ok("request created", (await pg.locator(".rows li", { hasText: "Window draught" }).count()) === 1);
// calendar
await pg.click('.rail [data-go="calendar"]'); await w(1800);
await pg.click(".ev"); await w(300); ok("event dialog", await pg.evaluate(() => document.getElementById("dlg").open));
await pg.click("#cancelEv"); await w(400);
await pg.click("#nw"); await w(300); ok("next week", (await pg.locator(".ev").count()) === 0);
await pg.click("#tw"); await w(300);
// tenants
await pg.click('.rail [data-go="tenants"]'); await w(1800);
await pg.click('#tf button[data-s="Overdue"]'); ok("tenant filter", (await pg.locator("#ttb tr").count()) === 1);
await pg.click("[data-remind]"); ok("reminder toast", (await pg.locator(".toast").count()) >= 1);
// error state
await pg.click('.rail [data-go="settings"]'); await w(1800);
ok("settings pill visible", await pg.evaluate(() => getComputedStyle(document.querySelector('.rail [data-go="settings"]')).backgroundColor !== "rgba(0, 0, 0, 0)"));
await pg.click("#neS"); await pg.click('.rail [data-go="dashboard"]'); await w(1800);
ok("error state", await pg.isVisible("#retry"));
await shot(pg, "error.png");
await pg.click("#retry"); await w(1800);
ok("retry recovers", await pg.isVisible("#bars"));
// theme
await pg.click('.rail [data-go="settings"]'); await w(1800);
await pg.click('#thSeg [data-th="dark"]'); await w(900);
ok("dark theme", (await pg.getAttribute("html", "data-theme")) === "dark");
await pg.click('.rail [data-go="dashboard"]'); await w(2600); await shot(pg, "dark.png");
await pg.reload(); await w(300);
ok("theme persisted", (await pg.getAttribute("html", "data-theme")) === "dark");
await pg.click("#skipIntro"); await w(1600);
await pg.evaluate(() => { document.querySelector('#thSeg') ; localStorage.setItem("bosquet:theme", '"light"'); });
// history
await pg.goBack(); await w(100);
// sign out
await pg.click('[data-act="logout"]'); ok("lock screen", await pg.isVisible("#lock"));
await pg.click("#signin"); await w(4000);
ok("signed back in", !(await pg.isVisible("#lock")) && (await pg.evaluate(() => location.hash)) === "#dashboard");
// help
await pg.click('[data-act="help"]'); await w(300); ok("help dialog", await pg.evaluate(() => document.getElementById("dlg").open)); await pg.keyboard.press("Escape");
// keyboard rail
await pg.focus('.rail [data-go="dashboard"]'); await pg.keyboard.press("ArrowDown");
ok("rail arrow", await pg.evaluate(() => document.activeElement.dataset.go === "listings"));
// unnamed controls
ok("no unnamed controls", await pg.evaluate(() => [...document.querySelectorAll("button,a,input,select")].filter(e => !(e.getAttribute("aria-label") || e.textContent.trim() || e.labels?.length || e.title)).length === 0));

// layouts
for (const [wd, ht, tag] of [[1280, 720, "1280"], [1024, 768, "tablet"], [390, 844, "mobile"]]) {
  await pg.setViewportSize({ width: wd, height: ht });
  for (const r of ["dashboard", "listings", "properties", "analytics", "tenants", "calendar", "maintenance", "settings"]) {
    await pg.evaluate(r => Bosquet.go(r), r); await w(1500);
    const ov = await pg.evaluate(() => { const m = document.getElementById("main"); return document.documentElement.scrollWidth > innerWidth + 1 || m.scrollWidth > m.clientWidth + 1; });
    ok(`no overflow ${tag} ${r}`, !ov);
    if (tag !== "1280" && ["dashboard", "listings"].includes(r)) await shot(pg, `${tag}-${r}.png`);
  }
}
// reduced motion
const ctx2 = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const p2 = await ctx2.newPage(); p2.on("pageerror", e => errs.push(e.message));
await p2.goto(URL); await p2.waitForTimeout(200);
ok("reduced: no intro", await p2.evaluate(() => getComputedStyle(document.getElementById("intro")).display === "none"));
ok("reduced: values final", (await p2.textContent(".kpi .val")) === "1,520");
await ctx2.close();

ok("no JS errors", errs.length === 0);
await b.close();
const fail = R.filter(r => !r[1]);
R.forEach(([n, c]) => console.log(`${c ? "PASS" : "FAIL"}  ${n}`));
if (errs.length) console.log("errors:", errs);
console.log(`\n${R.length - fail.length} / ${R.length} vérifications`);
process.exit(fail.length ? 1 : 0);
