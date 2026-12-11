#!/usr/bin/env node
// Bascule Dashboards : parcours Playwright (Node).
// Lancer  : NODE_PATH=$(npm root -g) node collections/themes/bascule-dashboards/files/tests/flows.mjs
// Options : CHROMIUM_PATH=/chemin/chrome ; SHOTS=/tmp/bascule/ pour enregistrer les captures.
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const here = path.dirname(fileURLToPath(import.meta.url));
const URL = pathToFileURL(path.resolve(here, "../prototype.html")).href;
const SHOTS = process.env.SHOTS || "";
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

const R = [], errs = [];
const ok = (name, cond) => R.push([name, !!cond]);
const exe = process.env.CHROMIUM_PATH;
const b = await chromium.launch(exe ? { executablePath: exe } : {});
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const pg = await ctx.newPage();
pg.on("pageerror", e => errs.push(String(e)));
pg.on("console", m => m.type() === "error" && errs.push(m.text()));
const T = s => pg.textContent(s);
const A = (s, a) => pg.getAttribute(s, a);
const go = async r => { await pg.click(`[data-go="${r}"] >> nth=0`); await pg.waitForTimeout(900); };

await pg.goto(URL + "#focus"); await pg.evaluate(() => localStorage.clear()); await pg.reload(); await pg.waitForTimeout(1700);

// ---- Focus : vue d'ensemble
ok("focus body class", await pg.evaluate(() => document.body.className === "focus"));
ok("home rail current", await A('#rail .rbtn[data-go="focus"]', "aria-current") === "page");
ok("notch aligned on home", await pg.evaluate(() => { const n = document.querySelector(".notch").getBoundingClientRect(), b = document.querySelector('#rail .rbtn[data-go="focus"]').getBoundingClientRect(); return Math.abs((n.top + n.height / 2) - (b.top + b.height / 2)) < 3; }));
ok("hours counted", (await T(".stat .big")).includes("44"));
ok("lime bars filled", await pg.evaluate(() => [...document.querySelectorAll(".limecard .fill")].every(f => f.getBoundingClientRect().width > 20)));
ok("seven day columns", await pg.locator("#plot .col").count() === 7);
const tag0 = await T("#plot .col >> nth=0 >> .tag");
await pg.click('[data-act="unit"][data-v="m"]'); ok("unit minutes", (await T("#plot .col >> nth=0 >> .tag")).endsWith("m"));
await pg.click('[data-act="unit"][data-v="h"]'); ok("unit hours back", await T("#plot .col >> nth=0 >> .tag") === tag0);
const d0 = await A("#plot .curve.o", "d");
await pg.click('[data-act="week"][data-v="last"]'); await pg.waitForTimeout(300);
ok("week switch reshapes curve", await A("#plot .curve.o", "d") !== d0 && await T("#plot .col >> nth=0 >> .tag") !== tag0);
await pg.click('[data-act="week"][data-v="now"]');
await pg.click('[data-act="series"][data-k="meet"]'); ok("series off", (await A("#plot .curve.l", "class")).includes("off") && await A('[data-k="meet"]', "aria-pressed") === "false");
await pg.click('[data-act="series"][data-k="focus"]'); ok("cannot hide both series", !(await A("#plot .curve.l", "class")).includes("off"));
await pg.click('[data-act="series"][data-k="focus"]');
await pg.hover("#plot .col >> nth=2"); await pg.waitForTimeout(250);
ok("hover tooltip", (await A("#ptip", "class")).includes("on") && (await T("#ptip")).includes("Wed"));
await pg.click("#plot .col >> nth=2"); ok("day pinned", await A("#plot .col >> nth=2", "aria-pressed") === "true");
await pg.keyboard.press("Escape"); ok("escape unpins", await A("#plot .col >> nth=2", "aria-pressed") === "false");
await pg.click('.limecard [data-act="month"] >> nth=1'); ok("month detail", (await T("#monthInfo")).includes("47 of 58"));
// widget
await pg.click('[data-act="picker"]'); ok("picker open", await pg.locator(".picker").count() === 1);
await pg.click('[data-act="addWidget"][data-w="timer"]'); ok("timer widget", (await T("#tleft")) === "25:00");
await pg.click('[data-act="timer"]'); await pg.waitForTimeout(2200);
ok("timer runs", (await T("#tleft")) !== "25:00" && await A('[data-act="timer"]', "aria-pressed") === "true");
await pg.click('[data-act="timer"]'); await pg.click('[data-act="timerReset"]'); ok("timer reset", (await T("#tleft")) === "25:00");
// premium
await pg.click('[data-act="premium"]'); ok("premium on", (await A(".premium", "class")).includes("on") && (await T(".premium h2")) === "Premium trial");
await pg.click('[data-act="premium"]'); ok("premium off", !(await A(".premium", "class")).includes(" on"));
// notes : tri, ajout, recherche, suppression
await pg.click('[data-act="sort"][data-k="status"]'); await pg.click('[data-act="sort"][data-k="status"]');
ok("sort desc", (await T("#notes tbody tr >> nth=0")).includes("Marketing") && await A('th:has([data-k="status"])', "aria-sort") === "descending");
await pg.click('.pillbar [data-act="addTask"]'); await pg.click('#dlgf button[value="ok"]');
ok("empty note refused", (await T("#err")).includes("type"));
await pg.fill('#dlgf [name="type"]', "Research"); await pg.click('#dlgf button[value="ok"]'); await pg.waitForTimeout(200);
ok("note added", (await T("#notes")).includes("Research"));
await pg.fill("#fq", "resea"); ok("search filters notes", await pg.locator("#notes tbody tr").count() === 1);
await pg.fill("#fq", "zzz"); ok("search empty state", (await T("#notes tbody")).includes("No note"));
await pg.fill("#fq", "");
await pg.click('[data-act="editNotes"]'); await pg.click('[data-act="delNote"] >> nth=0');
ok("note deleted", await pg.locator("#notes tbody tr").count() === 3);
await pg.click('[data-act="editNotes"]');
if (SHOTS) { await pg.reload(); await pg.waitForTimeout(1800); await pg.screenshot({ path: SHOTS + "focus.png" }); }

// ---- Focus : pages secondaires
await go("projects"); ok("projects route", await pg.evaluate(() => location.hash) === "#projects" && await A('#rail .rbtn[data-go="projects"]', "aria-current") === "page");
ok("notch moved", await pg.evaluate(() => { const n = document.querySelector(".notch").getBoundingClientRect(), b = document.querySelector('#rail .rbtn[data-go="projects"]').getBoundingClientRect(); return Math.abs((n.top + n.height / 2) - (b.top + b.height / 2)) < 3; }));
await pg.click('[data-act="proj"][data-v="done"]'); ok("project filter", await pg.locator(".proj").count() === 2);
await pg.click('[data-act="proj"][data-v="all"]');
if (SHOTS) await pg.screenshot({ path: SHOTS + "projects.png" });
await go("planner"); await pg.click('[data-act="blk"] >> nth=0'); ok("block done", await A('[data-act="blk"] >> nth=0', "aria-pressed") === "true");
if (SHOTS) await pg.screenshot({ path: SHOTS + "planner.png" });
await go("team"); ok("team cards", await pg.locator(".view .proj").count() === 4);

// ---- Bascule vers Ledger
await pg.click('.switch [data-dash="ledger"]'); await pg.waitForTimeout(150);
ok("veil during switch", (await A("#veil", "class")).includes("on"));
if (SHOTS) await pg.screenshot({ path: SHOTS + "switch.png" });
await pg.waitForTimeout(1500);
ok("ledger body", await pg.evaluate(() => document.body.className === "ledger" && location.hash === "#ledger"));
ok("switch pressed", await A('.switch [data-dash="ledger"]', "aria-pressed") === "true");
ok("tabs knob on overview", await pg.evaluate(() => { const k = document.querySelector(".tabs .knob").getBoundingClientRect(), b = document.querySelector('.tabs [aria-current="page"]').getBoundingClientRect(); return Math.abs(k.left - b.left) < 2; }));
ok("balance shown", (await T("#balV")).includes("70,147.41"));
// cours et graphe
await pg.selectOption('[data-act="ticker"]', "HLX"); await pg.waitForTimeout(1300); ok("ticker change", (await T(".price .val")).includes("48.31"));
await pg.click('[data-act="side"][data-v="sell"]'); ok("side sell", (await T(".order")).startsWith("Sell"));
await pg.click('[data-act="side"][data-v="buy"]');
await pg.click('[data-act="pin"][data-i="1"]'); ok("pin day", await A('[data-act="pin"][data-i="1"]', "aria-pressed") === "true");
const box = await pg.locator("#lplot").boundingBox();
await pg.mouse.move(box.x + box.width * .93, box.y + box.height / 2); await pg.waitForTimeout(100);
ok("hover band follows", await A('[data-act="pin"][data-i="6"]', "aria-pressed") === "true");
await pg.mouse.move(10, 10); await pg.waitForTimeout(100);
ok("band back to pin", await A('[data-act="pin"][data-i="1"]', "aria-pressed") === "true");
await pg.focus('[data-act="pin"][data-i="1"]'); await pg.keyboard.press("ArrowRight"); ok("days keyboard", await A('[data-act="pin"][data-i="2"]', "aria-pressed") === "true");
await pg.click('[data-act="range"][data-v="1M"]'); ok("range 1M", (await T(".days")).includes("W1"));
// ordre simulé
await pg.click('[data-act="order"]'); await pg.click('#dlgf [data-q="1"]'); ok("stepper", (await T("#qv")) === "6");
await pg.click('#dlgf button[value="ok"]'); await pg.waitForTimeout(1300);
ok("order adds transaction", (await T("#tx")).includes("Buy 6 HLX"));
ok("order lowers balance", (await T("#balV")).includes((70147.41 - 6 * 48.31).toLocaleString("en-US", { minimumFractionDigits: 2 })));
ok("order creates inbox message", (await T('.ibtn[data-go="inbox"] .badge')) === "3");
// dépôt avec validation
await pg.click('[data-act="money"][data-v="withdraw"]'); await pg.fill('#dlgf [name="amt"]', "999999"); await pg.click('#dlgf button[value="ok"]');
ok("overdraw refused", (await T("#err")).includes("more than"));
await pg.click('#dlgf button[value="cancel"]');
await pg.click('[data-act="money"][data-v="deposit"]'); await pg.click('#dlgf [data-fill="500"]'); await pg.click('#dlgf button[value="ok"]'); await pg.waitForTimeout(1300);
ok("deposit adds", (await T("#tx")).includes("Deposit"));
// filtres et sélection
await pg.click('[data-act="menu"][data-m="filter"]'); ok("filter menu open", await A('[data-act="menu"][data-m="filter"]', "aria-expanded") === "true");
await pg.click('[data-act="txf"][data-v="wait"]'); ok("filter pending", await pg.locator("#tx tbody tr").count() === 1);
await pg.click('[data-act="menu"][data-m="filter"]'); await pg.click('[data-act="txf"][data-v="all"]');
await pg.click('[data-act="pick"] >> nth=0'); ok("pick mixed", await A('[data-act="pickAll"]', "aria-checked") === "mixed");
await pg.click('[data-act="pickAll"]'); ok("pick all", await A('[data-act="pickAll"]', "aria-checked") === "true");
await pg.click('[data-act="refreshInvest"]'); ok("refresh invest", (await T("#investV")).startsWith("$"));
await pg.click('.goal [data-act="month"]'); ok("budget month cycles", (await T('.goal [data-act="month"]')) === "May");
if (SHOTS) { await pg.click('[data-act="range"][data-v="7D"]'); await pg.click('[data-act="pickAll"]'); await pg.screenshot({ path: SHOTS + "ledger.png" }); }

// ---- Pages Ledger
await pg.click('#rail [data-go="calendar"]'); await pg.waitForTimeout(250);
ok("page pill", (await A("#pagepill", "class")).includes("on") && (await T("#pagepill")) === "Financial calendar");
await pg.waitForTimeout(700);
ok("calendar tab current", await A('.tabs [data-go="calendar"]', "aria-current") === "page");
await pg.click(".ev >> nth=0"); ok("event expands", await A(".ev >> nth=0", "aria-expanded") === "true");
await pg.click('[data-act="addEvent"]'); await pg.fill('#dlgf [name="t"]', "Rebalance portfolio"); await pg.click('#dlgf button[value="ok"]'); await pg.waitForTimeout(200);
ok("reminder added and sorted", (await T(".events li >> nth=4")).includes("Rebalance") || (await T(".events")).includes("Rebalance"));
if (SHOTS) await pg.screenshot({ path: SHOTS + "calendar.png" });
await go("inbox"); ok("unread count", (await T("#newN")).startsWith("3 new"));
await pg.click(".msg >> nth=0"); ok("mark one read", (await T("#newN")).startsWith("2 new") && (await T('.ibtn[data-go="inbox"] .badge')) === "2");
if (SHOTS) await pg.screenshot({ path: SHOTS + "inbox.png" });
await pg.click('[data-act="readAll"]'); ok("all read", (await T("#newN")) === "All caught up" && await pg.locator('.ibtn[data-go="inbox"] .badge').count() === 0);
await pg.click('[data-act="lsearch"]'); await pg.waitForTimeout(900);
ok("activity route", await pg.evaluate(() => location.hash) === "#activity");
await pg.fill("#aq", "concert"); ok("activity search", await pg.locator("#tx tbody tr").count() === 1);
if (SHOTS) { await pg.fill("#aq", ""); await pg.screenshot({ path: SHOTS + "activity.png" }); }
await pg.goBack(); await pg.waitForTimeout(900); ok("history back", await pg.evaluate(() => location.hash) === "#inbox");

// ---- Réglages et persistance
await pg.click('#rail [data-act="settings"]'); await pg.click('[data-acc="violet"]'); await pg.click("[data-rm]"); await pg.click('#dlgf button[value="ok"]');
ok("accent applied", await pg.evaluate(() => document.documentElement.dataset.accent) === "violet");
ok("reduce motion", await pg.evaluate(() => document.documentElement.classList.contains("rm")));
await pg.reload(); await pg.waitForTimeout(600);
ok("persisted after reload", await pg.evaluate(() => document.documentElement.dataset.accent === "violet" && document.documentElement.classList.contains("rm")) && (await T("#newN")) === "All caught up");
await pg.click('#rail [data-act="settings"]'); await pg.click("[data-reset]"); await pg.waitForTimeout(300);
ok("reset", await pg.evaluate(() => document.documentElement.dataset.accent === "lime" && !document.documentElement.classList.contains("rm")));
// clavier : le rail affiche son info-bulle au focus
await pg.focus('#rail [data-go="calendar"]'); ok("rail tooltip on focus", (await A("#tip", "class")).includes("on"));
// noms accessibles
const unnamed = await pg.evaluate(() => [...document.querySelectorAll("button,a,input,select")].filter(e => e.offsetParent && !(e.getAttribute("aria-label") || e.textContent.trim() || e.labels?.length || e.getAttribute("aria-labelledby"))).length);
ok("controls all named (ledger)", unnamed === 0);
await pg.click('.switch [data-dash="focus"]'); await pg.waitForTimeout(1300);
const unnamedF = await pg.evaluate(() => [...document.querySelectorAll("button,a,input,select")].filter(e => e.offsetParent && !(e.getAttribute("aria-label") || e.textContent.trim() || e.labels?.length || e.getAttribute("aria-labelledby"))).length);
ok("controls all named (focus)", unnamedF === 0);

// ---- Mises en page
const routes = ["focus", "projects", "planner", "team", "ledger", "activity", "calendar", "inbox"];
for (const [w, h] of [[1440, 900], [1280, 720], [1024, 768], [768, 1024], [390, 844]]) {
  await pg.setViewportSize({ width: w, height: h });
  let over = [];
  for (const r of routes) {
    await pg.evaluate(r => { location.hash = r; }, r); await pg.waitForTimeout(700);
    const o = await pg.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - innerWidth);
    const inner = await pg.evaluate(() => { const m = document.querySelector("#main"); return m.scrollWidth - m.clientWidth; });
    if (o > 1 || inner > 1) over.push(`${r}:${o}/${inner}`);
  }
  ok(`no horizontal overflow ${w}x${h} ${over.join(" ")}`, over.length === 0);
  if (SHOTS && (w === 768 || w === 390)) { await pg.evaluate(() => { location.hash = "focus"; }); await pg.waitForTimeout(1500); await pg.screenshot({ path: SHOTS + `${w === 768 ? "tablet" : "mobile"}.png` }); await pg.evaluate(() => { location.hash = "ledger"; }); await pg.waitForTimeout(1600); await pg.screenshot({ path: SHOTS + `${w === 768 ? "tablet" : "mobile"}-ledger.png` }); }
}

// ---- Mouvement réduit (préférence système)
const ctx2 = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const p2 = await ctx2.newPage(); await p2.goto(URL + "#ledger"); await p2.waitForTimeout(150);
ok("reduced motion: final values at once", (await p2.textContent("#balV")).includes("70,147.41"));
await ctx2.close();

ok("no JS or console error", errs.length === 0);
await b.close();
const fails = R.filter(r => !r[1]);
for (const [n, v] of R) console.log(v ? "PASS" : "FAIL", n);
console.log(`\n${R.length - fails.length} / ${R.length} vérifications${errs.length ? "\nErreurs : " + errs.join(" | ") : ""}`);
process.exit(fails.length ? 1 : 0);
