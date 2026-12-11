/* Bascule Dashboards : logique (source, injectée par build.py). Aucune dépendance. */
(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (n, d = 2) => Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const reduced = () => document.documentElement.classList.contains("rm") || matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = ms => new Promise(r => setTimeout(r, reduced() ? 0 : ms));

/* ---------- Icônes (tracés maison, trait 1,8) ---------- */
const P = {
  home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  chart: "M5 20V11M12 20V5M19 20v-7",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M22 21a7 7 0 0 0-4-6.3",
  sliders: "M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4",
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  plus: "M12 5v14M5 12h14",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  task: "M7 3h7l5 5v13H7zM14 3v5h5M10 14l2 2 4-4",
  upRight: "M7 17L17 7M8 7h9v9",
  right: "M5 12h14M13 6l6 6-6 6",
  left: "M19 12H5M11 6l-6 6 6 6",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5v.01",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  down: "M12 4v11M7 10l5 5 5-5M5 20h14",
  up: "M12 20V9M7 14l5-5 5 5M5 4h14",
  swap: "M7 7h13l-4-4M17 17H4l4 4",
  refresh: "M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4",
  smile: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 14a4 4 0 0 0 7 0M9 9.5v.01M15 9.5v.01",
  wallet: "M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l13-3v3M16 13.5h.01",
  trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
  filter: "M4 5h16l-6 8v6l-4-2v-4z",
  chev: "M6 9l6 6 6-6",
  pencil: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
  check: "M5 12l5 5L20 7",
  x: "M6 6l12 12M18 6L6 18",
  cloud: "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z",
  play: "M8 5l11 7-11 7z",
  pause: "M8 5v14M16 5v14",
  music: "M9 18V6l11-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  cart: "M3 4h2l2.4 11h10.2L20 8H6.2M9 20h.01M17 20h.01",
  box: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5",
  chat: "M4 5h16v11H9l-5 4z",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  bank: "M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18",
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  moon: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z",
  dots: "M12 6h.01M12 12h.01M12 18h.01"
};
const ic = (n, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* ---------- État persistant ---------- */
const KEY = "bascule:v1";
let stored = {};
try { stored = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { stored = {}; }
const DEFAULTS = () => ({
  widget: null, premium: false, accent: "lime", rm: false,
  notes: [
    { id: 1, type: "Design", c: "lime", date: "2026-05-28", status: 43, dur: 12 },
    { id: 2, type: "Development", c: "orange", date: "2026-05-29", status: 86, dur: 18 },
    { id: 3, type: "Marketing", c: "violet", date: "2026-05-30", status: 92, dur: 6 }
  ],
  done: [],
  balance: 70147.41, invest: 254.32, month: 3,
  tx: [
    { id: 1, name: "App subscription", ic: "grid", col: "#2f5fe0", price: 24.99, date: "2026-04-12T10:41", note: "", st: "bad" },
    { id: 2, name: "Live concert", ic: "music", col: "#d92745", price: 320, date: "2026-04-10T20:32", note: "Tickets for the riverside open-air", st: "ok" },
    { id: 3, name: "Grocery purchase", ic: "cart", col: "#17894a", price: 76.2, date: "2026-04-14T19:33", note: "Weekly market basket", st: "wait" },
    { id: 4, name: "Software license", ic: "box", col: "#c27803", price: 149.3, date: "2026-04-11T18:10", note: "Annual seat, vector editor", st: "ok" }
  ],
  read: [3, 4],
  msgs: null,
  events: null
});
const S = Object.assign(DEFAULTS(), stored);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
document.documentElement.dataset.accent = S.accent;
document.documentElement.classList.toggle("rm", !!S.rm);

/* ---------- Données fictives ---------- */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WEEKS = {
  now: { focus: [3.6, 5.4, 4.2, 2, 3.1, 1.8, 1], meet: [1.2, 2.1, 6.1, 4.4, 2.6, 2.4, 1.6] },
  last: { focus: [5, 4.1, 2.6, 4.8, 5.6, 1.2, .6], meet: [2.2, 3.4, 2.1, 1.6, 3.9, .8, .4] }
};
const MONTHS = [
  { m: "February", pct: 64, done: 38, all: 59 },
  { m: "March", pct: 81, done: 47, all: 58 },
  { m: "April", pct: 42, done: 21, all: 50 }
];
const TEAM = [
  { k: "IN", name: "Inès N.", role: "Product design", c: "#c8f04a", tasks: [3, 2, 1], h: 38 },
  { k: "LO", name: "Lior O.", role: "Front-end", c: "#ff6a2c", tasks: [2, 4, 2], h: 41 },
  { k: "KA", name: "Kaito A.", role: "Back-end", c: "#0d0d0f", tasks: [4, 1, 3], h: 36 },
  { k: "RM", name: "Rania M.", role: "Marketing", c: "#c9b8ff", tasks: [1, 3, 1], h: 29 }
];
const PROJECTS = [
  { n: "Onboarding revamp", c: "lime", p: 72, due: "Jun 12", team: ["IN", "LO"], st: "active" },
  { n: "Billing API v3", c: "orange", p: 48, due: "Jun 20", team: ["KA", "LO"], st: "active" },
  { n: "Spring campaign", c: "violet", p: 100, due: "May 30", team: ["RM", "IN"], st: "done" },
  { n: "Design tokens audit", c: "lime", p: 91, due: "Jun 05", team: ["IN"], st: "active" },
  { n: "Status page", c: "orange", p: 100, due: "May 22", team: ["KA"], st: "done" },
  { n: "Field interviews", c: "violet", p: 18, due: "Jul 02", team: ["RM", "LO", "IN"], st: "active" }
];
const PLAN = [
  { d: "Mon", b: [["n", "Sprint planning", "09:00 · 45 min"], ["o", "Deep work: flows", "10:00 · 3 h"]] },
  { d: "Tue", b: [["l", "Design review", "11:00 · 1 h"], ["o", "Prototype tests", "14:00 · 2 h"]] },
  { d: "Wed", b: [["p", "Campaign sync", "09:30 · 30 min"], ["l", "Pairing: tokens", "13:00 · 2 h"], ["n", "1:1 Lior", "16:00 · 30 min"]] },
  { d: "Thu", b: [["o", "Deep work: billing", "09:00 · 4 h"]] },
  { d: "Fri", b: [["l", "Demo day", "15:00 · 1 h"], ["p", "Retro", "16:30 · 45 min"]] }
];
const TICKERS = {
  NRDQ: { name: "Nordique Grid", price: 114.72, open: 112.9, high: 116.05, low: 110.37, vol: "32.6M", pe: 21.4, cap: "184.2B" },
  HLX: { name: "Helix Bioworks", price: 48.31, open: 49.02, high: 49.8, low: 47.66, vol: "8.1M", pe: 34.9, cap: "22.7B" },
  SOLA: { name: "Solara Index", price: 312.08, open: 309.4, high: 313.6, low: 308.2, vol: "4.4M", pe: 18.2, cap: "Fund" }
};
const SERIES = {
  "7D": { labels: ["Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue"], v: [18, 19, 22, 22, 31, 31, 28, 28, 34, 46, 23, 21, 20, 20] },
  "1M": { labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"], v: [12, 15, 14, 20, 24, 22, 29, 33, 31, 30, 38, 41, 37, 39] }
};
const DEF_MSGS = [
  { id: 1, ic: "trend", bg: "#e7eaff", fg: "#3346c7", t: "Trade executed: BUY 15 NRDQ @ $114.72", p: "Your limit order of 15 shares of Nordique Grid filled at $114.72. Order ID #ORD-48210. Cash settlement cleared.", time: "12 mins ago" },
  { id: 2, ic: "chat", bg: "#fff0d6", fg: "#8f5400", t: "Mara Lindqvist (Wealth advisor)", p: "“Hi Tomás, I finished the quarterly rebalancing review for your Growth portfolio. Shall we book a 15-minute call?”", time: "1 hour ago" },
  { id: 3, ic: "doc", bg: "#f6f6f8", fg: "#3d3f46", t: "March 2026 consolidated statement ready", p: "Your monthly valuation statement is available in the documents center.", time: "Yesterday" },
  { id: 4, ic: "bank", bg: "#e2f5e9", fg: "#157a3d", t: "Deposit received: $10,000.00", p: "Wire transfer from your current account settled into the high-yield cash reserve.", time: "3 days ago" }
];
const DEF_EVENTS = [
  { id: 1, m: "APR", d: "24", t: "Nordique Grid (NRDQ) · Q2 cash dividend", p: "$164.50 credited to the cash reserve automatically", st: "ok", sl: "Confirmed", more: "Ex-dividend date passed on Apr 17. Payout of $0.47 per share on 350 shares." },
  { id: 2, m: "APR", d: "28", t: "Solara Index (SOLA) · recurring buy", p: "$1,500.00 auto-debit from the current account", st: "wait", sl: "Scheduled", more: "Monthly plan since Jan 2025. Skip or edit it before Apr 27, 18:00." },
  { id: 3, m: "MAY", d: "02", t: "Central bank rate decision", p: "Macro event, monetary policy statement and press conference", st: "info", sl: "Macro event", more: "Markets expect rates to hold. Volatility alerts are on for this window." },
  { id: 4, m: "MAY", d: "10", t: "Helix Bioworks (HLX) · Q3 earnings call", p: "Live audio webcast and quarterly results release", st: "vio", sl: "Earnings", more: "Consensus EPS $0.62. You hold 80 shares (2.7% of the portfolio)." }
];
if (!S.msgs) S.msgs = DEF_MSGS.map(m => ({ ...m }));
if (!S.events) S.events = DEF_EVENTS.map(e => ({ ...e }));

/* ---------- Routes ---------- */
const ROUTES = {
  projects: { dash: "focus", icon: "folder", label: "Projects" },
  focus: { dash: "focus", icon: "home", label: "Home" },
  planner: { dash: "focus", icon: "calendar", label: "Planner" },
  team: { dash: "focus", icon: "users", label: "Team" },
  ledger: { dash: "ledger", icon: "layers", label: "Portfolio overview", tab: "Portfolio overview" },
  activity: { dash: "ledger", icon: "chart", label: "Activity", tab: "Activity", pill: "Activity" },
  calendar: { dash: "ledger", icon: "calendar", label: "Calendar", tab: "Calendar", pill: "Financial calendar" },
  inbox: { dash: "ledger", icon: "mail", label: "Inbox", tab: "Inbox", pill: "Messages & alerts" }
};
const routeOf = () => { const h = location.hash.slice(1); return ROUTES[h] ? h : "focus"; };
let current = null, dash = null, navToken = 0;
const UI = { week: "now", unit: "h", off: {}, sel: null, sort: null, edit: false, picker: false, timer: null, proj: "all", ticker: "NRDQ", side: "buy", range: "7D", pin: 4, txf: "all", period: "week", picked: new Set(), q: "", aq: "" };

/* ---------- Utilitaires d'interface ---------- */
function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast"; el.innerHTML = ic("check") + esc(msg);
  $("#toasts").append(el);
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 260); }, 2400);
}
function countUp(root = document) {
  $$("[data-count]", root).forEach(el => {
    const to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    const from = el.dataset.from != null ? parseFloat(el.dataset.from) : to * .55;
    el.removeAttribute("data-count");
    if (reduced() || from === to) { el.textContent = pre + fmt(to, dec) + suf; return; }
    const t0 = performance.now(), dur = 1100;
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = pre + fmt(from + (to - from) * e, dec) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
const counter = (v, dec = 0, pre = "", suf = "", from) => `<span class="num" data-count="${v}" data-dec="${dec}" data-pre="${pre}" data-suf="${suf}"${from != null ? ` data-from="${from}"` : ""}>${pre}${fmt(v, dec)}${suf}</span>`;
function stagger(root) { $$(":scope > *", root).forEach((el, i) => { el.classList.add("rise"); el.style.setProperty("--i", i); }); }
function knob(group, btn) {
  const k = $(".knob", group); if (!k || !btn) return;
  k.style.left = btn.offsetLeft + "px"; k.style.width = btn.offsetWidth + "px";
}
function pagePill(text) {
  const el = $("#pagepill"); if (!text) { el.classList.remove("on"); return; }
  el.textContent = text; el.classList.add("on");
  clearTimeout(pagePill.t); pagePill.t = setTimeout(() => el.classList.remove("on"), 1600);
}
const dlg = $("#dlg"), dlgf = $("#dlgf");
let dlgSubmit = null;
function openDialog(html, onSubmit, onReady) {
  dlgf.innerHTML = html; dlgSubmit = onSubmit;
  dlg.showModal(); onReady && onReady(dlgf);
  const f = $("input,select,button:not([value=cancel])", dlgf); f && f.focus();
}
dlgf.addEventListener("submit", e => {
  e.preventDefault();
  if (e.submitter && e.submitter.value === "cancel") { dlg.close(); return; }
  if (!dlgSubmit || dlgSubmit(dlgf) !== false) dlg.close();
});
const unread = () => S.msgs.filter(m => !S.read.includes(m.id)).length;
const dmy = iso => { const [y, m, d] = iso.split("-"); return `${d}.${m}.${y}`; };

/* ---------- Rail ---------- */
function renderRail() {
  const rail = $("#rail");
  const items = Object.entries(ROUTES).filter(([, r]) => r.dash === dash);
  const isF = dash === "focus";
  rail.innerHTML = `
    <button class="logo" type="button" data-go="${isF ? "focus" : "ledger"}" aria-label="${isF ? "Focus home" : "Ledger overview"}" data-tip="${isF ? "Focus" : "Ledger"}">${ic(isF ? "dots" : "grid")}</button>
    <span class="notch" aria-hidden="true"><svg viewBox="0 0 58 120" preserveAspectRatio="none"><path d="M58 0C58 26 2 28 2 60C2 92 58 94 58 120Z"/></svg></span>
    <nav>${items.map(([k, r]) => `<button class="rbtn" type="button" data-go="${k}" aria-label="${r.label}" data-tip="${r.label}">${ic(r.icon)}${k === "inbox" && unread() ? '<span class="dot"></span>' : ""}</button>`).join("")}</nav>
    <div class="foot">
      <button class="rbtn" type="button" data-act="settings" aria-label="Settings" data-tip="Settings">${ic("sliders")}</button>
      <span class="me" aria-label="${isF ? "Inès N." : "Tomás R."}" role="img">${isF ? "IN" : "TR"}</span>
    </div>`;
}
function markRail() {
  $$("#rail [data-go]").forEach(b => b.classList.contains("rbtn") && (b.getAttribute("data-go") === current ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current")));
  const act = $(`#rail .rbtn[data-go="${current}"]`), notch = $("#rail .notch");
  if (act && notch) notch.style.transform = `translateY(${act.offsetTop + act.offsetHeight / 2 - 60}px)`;
}
function markSwitch() {
  const g = $(".switch .opts");
  $$("button", g).forEach(b => b.setAttribute("aria-pressed", b.dataset.dash === dash));
  knob(g, $(`button[data-dash="${dash}"]`, g));
}

/* ---------- FOCUS : vue d'ensemble ---------- */
function focusHeader(title, sub) {
  const now = new Date();
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const date = now.toLocaleDateString("en-US", { day: "numeric", month: "short", weekday: "long" });
  return `<header class="top">
    <div class="hello">${title}<p>${sub}</p></div>
    <span class="spacer"></span>
    <div class="pillbar"><button type="button" data-go="focus">${ic("home")}Home</button><button type="button" data-act="addTask">${ic("plus")}Add task</button></div>
    <label class="search">${ic("search")}<span class="sr">Search</span><input id="fq" type="search" placeholder="Search" value="${esc(UI.q)}" autocomplete="off"></label>
    <button class="ibtn" type="button" data-act="bell" aria-label="Notifications">${ic("bell")}</button>
    <span class="clock num" id="clock">${time}</span>
    <div class="weather"><small>${date}</small><b>Cloudy ${ic("cloud")} 8°C</b></div>
  </header>`;
}
const blob = (a, b) => `<svg class="blob" viewBox="0 0 150 130" aria-hidden="true"><path fill="${a}" d="M38 0h112v96c-18 22-40 30-60 18S58 84 40 70 0 40 14 18 30 0 38 0z"/><path fill="${b}" d="M78 0h72v58c-14 12-30 10-40-2S86 30 80 18 74 0 78 0z"/></svg>`;
function widgetCard() {
  if (S.widget === "timer") {
    const T = UI.timer || (UI.timer = { left: 25 * 60, total: 25 * 60, run: false });
    const mm = String(Math.floor(T.left / 60)).padStart(2, "0"), ss = String(T.left % 60).padStart(2, "0");
    const C = 2 * Math.PI * 42;
    return `<section class="card c3 timer" id="widget" aria-label="Focus timer">
      <button class="xbtn" type="button" data-act="rmWidget" aria-label="Remove widget">${ic("x")}</button>
      <div class="ring"><svg viewBox="0 0 96 96"><circle class="tr" cx="48" cy="48" r="42" stroke-width="9" fill="none"/><circle class="pr" cx="48" cy="48" r="42" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - T.left / T.total)}"/></svg><span class="num" id="tleft">${mm}:${ss}</span></div>
      <div><h2>Focus timer</h2><p class="muted" style="margin:2px 0 0;font-size:12.5px">One block, no notifications.</p>
      <div class="ctl"><button class="chip dark" type="button" data-act="timer" aria-pressed="${T.run}">${ic(T.run ? "pause" : "play")}${T.run ? "Pause" : "Start"}</button><button class="chip" type="button" data-act="timerReset">Reset</button></div></div>
    </section>`;
  }
  if (S.widget === "mood") {
    return `<section class="card c3 timer" id="widget" aria-label="Team mood">
      <button class="xbtn" type="button" data-act="rmWidget" aria-label="Remove widget">${ic("x")}</button>
      <div><h2>Team mood</h2><p class="muted" style="margin:2px 0 10px;font-size:12.5px">How did this week feel?</p>
      <div class="ctl" role="group" aria-label="Mood">${["Drained", "Okay", "Great"].map((m, i) => `<button class="chip ${UI.mood === i ? "lime" : ""}" type="button" data-act="mood" data-v="${i}" aria-pressed="${UI.mood === i}">${m}</button>`).join("")}</div></div>
    </section>`;
  }
  return `<section class="card c3 addw" id="widget">
    <span class="hint">${ic("info")}You can add a widget right here</span>
    <div><strong>Add new widget</strong>
    <button type="button" data-act="picker" aria-expanded="${UI.picker}" aria-label="Add new widget"><span class="plus">${ic("plus")}</span></button></div>
    ${UI.picker ? `<div class="picker" role="menu"><button role="menuitem" type="button" data-act="addWidget" data-w="timer">${ic("clock")}<span>Focus timer<small>25-minute block with a ring</small></span></button><button role="menuitem" type="button" data-act="addWidget" data-w="mood">${ic("smile")}<span>Team mood<small>Weekly pulse in one tap</small></span></button></div>` : ""}
  </section>`;
}
const topo = `<svg class="topo" viewBox="0 0 300 160" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.2">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-20 + i * 8} ${150 - i * 14}C${60 + i * 6} ${110 - i * 18} ${120 - i * 4} ${170 - i * 20} ${200 + i * 6} ${100 - i * 12}S${300} ${40 + i * 4} ${330} ${20 + i * 10}"/>`).join("")}</svg>`;
function premiumCard() {
  return `<section class="card c3 premium ${S.premium ? "on" : ""}">
    ${S.premium ? "" : topo}
    <button class="go" type="button" data-act="premium" aria-label="${S.premium ? "Manage plan" : "Go premium"}">${ic("upRight")}</button>
    <div><h2>${S.premium ? "Premium trial" : "Go premium"}</h2><p style="margin:2px 0 0;font-size:13px;font-weight:600;opacity:.85">${S.premium ? "14 days left · all widgets unlocked" : "$9.70 per month"}</p></div>
    <div class="ctl" style="display:flex;gap:6px"><span class="chip white">${S.premium ? "active" : "new"}</span><span class="chip white">${S.premium ? "team seats" : "opportunities"}</span></div>
  </section>`;
}
function smooth(pts) {
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}
const yOf = v => 228 - v / 7 * 160;
const xOf = i => (i + .5) / 7 * 700;
const unitTxt = v => UI.unit === "h" ? `${Math.round(v * 10) / 10}h` : `${Math.round(v * 60)}m`;
function weekCard() {
  const W = WEEKS[UI.week], today = new Date().getDay(), ti = (today + 6) % 7;
  const vis = k => !UI.off[k];
  const cols = DAYS.map((d, i) => {
    const vals = [vis("focus") ? W.focus[i] : 0, vis("meet") ? W.meet[i] : 0];
    const tot = vals[0] + vals[1], top = Math.max(vis("focus") ? W.focus[i] : 0, vis("meet") ? W.meet[i] : 0);
    const y = (yOf(top) - 22) / 240 * 100;
    return `<button type="button" class="col ${UI.week === "now" && i === ti ? "today" : ""} ${UI.sel === i ? "sel" : ""}" data-act="day" data-i="${i}" aria-label="${d}: ${unitTxt(W.focus[i])} focus, ${unitTxt(W.meet[i])} meetings" aria-pressed="${UI.sel === i}">
      <span class="day">${d}</span>
      <span class="tag num" style="top:${Math.max(14, y)}%">${unitTxt(tot)}</span>
      <span class="ghost" style="top:calc(${Math.max(14, y)}% + 16px)"></span><span class="ghost" style="top:calc(${Math.max(14, y)}% + 40px)"></span>
    </button>`;
  }).join("");
  const path = k => smooth(WEEKS[UI.week][k].map((v, i) => [xOf(i), yOf(v)]));
  return `<section class="card c9 week" aria-labelledby="wkT">
    <div class="head"><h2 id="wkT">Tracked time</h2>
      <div class="legend"><button type="button" data-act="series" data-k="focus" aria-pressed="${vis("focus")}"><i style="background:var(--orange)"></i>Deep work</button><button type="button" data-act="series" data-k="meet" aria-pressed="${vis("meet")}"><i style="background:var(--lime-deep)"></i>Meetings</button></div>
      <span class="spacer"></span>
      <div class="seg" role="group" aria-label="Unit"><span class="knob"></span><button type="button" data-act="unit" data-v="h" aria-pressed="${UI.unit === "h"}">Hours</button><button type="button" data-act="unit" data-v="m" aria-pressed="${UI.unit === "m"}">Minutes</button></div>
      <div class="seg" role="group" aria-label="Week"><span class="knob"></span><button type="button" data-act="week" data-v="last" aria-pressed="${UI.week === "last"}">Last week</button><button type="button" data-act="week" data-v="now" aria-pressed="${UI.week === "now"}">This week</button></div>
    </div>
    <div class="plot" id="plot">
      <svg class="reveal" viewBox="0 0 700 240" preserveAspectRatio="none" aria-hidden="true">
        <path class="curve o ${vis("focus") ? "" : "off"}" vector-effect="non-scaling-stroke" d="${path("focus")}"/>
        <path class="curve l ${vis("meet") ? "" : "off"}" vector-effect="non-scaling-stroke" d="${path("meet")}"/>
      </svg>
      <div class="cols">${cols}</div>
      <div class="ptip" id="ptip" aria-hidden="true"></div>
    </div>
  </section>`;
}
function updateWeek() {
  const W = WEEKS[UI.week];
  ["focus", "meet"].forEach((k, j) => {
    const p = $$("#plot .curve")[j];
    p.setAttribute("d", smooth(W[k].map((v, i) => [xOf(i), yOf(v)])));
    p.classList.toggle("off", !!UI.off[k]);
  });
  $$("#plot .col").forEach((c, i) => {
    const f = UI.off.focus ? 0 : W.focus[i], m = UI.off.meet ? 0 : W.meet[i];
    const y = Math.max(14, (yOf(Math.max(f, m)) - 22) / 240 * 100);
    const tag = $(".tag", c); tag.style.top = y + "%"; tag.textContent = unitTxt(f + m);
    $$(".ghost", c).forEach((g, gi) => g.style.top = `calc(${y}% + ${16 + gi * 24}px)`);
    c.setAttribute("aria-label", `${DAYS[i]}: ${unitTxt(W.focus[i])} focus, ${unitTxt(W.meet[i])} meetings`);
  });
  $$(".week .seg").forEach(g => knob(g, $('[aria-pressed="true"]', g)));
}
function showTip(i) {
  const tip = $("#ptip"), col = $$("#plot .col")[i]; if (!tip || !col) return;
  const W = WEEKS[UI.week];
  tip.innerHTML = `<b>Track time · ${DAYS[i]}</b><small>Spent at work</small><div class="row"><span style="background:var(--orange);color:var(--ink)">${unitTxt(W.focus[i])} deep</span><span style="background:var(--lime);color:var(--ink)">${unitTxt(W.meet[i])} meet</span></div>`;
  const plot = $("#plot"), pw = plot.clientWidth;
  let x = col.offsetLeft + col.offsetWidth / 2 - 85; x = Math.max(0, Math.min(pw - 175, x));
  tip.style.left = x + "px"; tip.style.top = "34%";
  tip.classList.add("on");
}
function limeCard() {
  return `<section class="card c3 limecard" aria-labelledby="ltT">
    <div class="t"><span class="badge-ic ink">${ic("trend")}</span><h2 id="ltT">Completed<br>task statistics</h2></div>
    ${MONTHS.map((m, i) => `<button type="button" class="bar" data-act="month" data-i="${i}" aria-label="${m.m}: ${m.done} of ${m.all} tasks, ${m.pct}%"><span class="lb"><span>${m.m}</span><span class="num">${m.pct}%</span></span><span class="track"><span class="fill" style="width:0" data-w="${m.pct}"></span></span></button>`).join("")}
    <p id="monthInfo" style="margin:0;font-size:12.5px;font-weight:600">Pick a month for the detail.</p>
    <button type="button" class="morebtn" data-go="projects">View more progress<span class="c">${ic("right")}</span></button>
  </section>`;
}
const SWATCH = { lime: ["var(--lime)", "var(--ink)"], orange: ["var(--orange)", "var(--ink)"], violet: ["#b9a4ff", "var(--ink)"] };
function notesRows() {
  let rows = S.notes.filter(n => !UI.q || n.type.toLowerCase().includes(UI.q.toLowerCase()));
  if (UI.sort) { const [k, dir] = UI.sort; rows = [...rows].sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * dir); }
  if (!rows.length) return `<tr><td colspan="5" class="muted">No note matches “${esc(UI.q)}”.</td></tr>`;
  return rows.map(n => `<tr data-id="${n.id}" class="${n.fresh ? "new" : ""}">
    <td><span class="who"><span class="sq" style="background:${SWATCH[n.c][0]};color:${SWATCH[n.c][1]}">${ic(n.c === "lime" ? "pencil" : n.c === "orange" ? "box" : "trend")}</span>${esc(n.type)}</span></td>
    <td class="num">${dmy(n.date)}</td>
    <td class="num"><span style="display:inline-flex;gap:5px;align-items:center">${ic("clock")}${n.status}%</span></td>
    <td class="num">${n.dur} hours</td>
    <td style="width:40px">${UI.edit ? `<button class="del" type="button" data-act="delNote" data-id="${n.id}" aria-label="Delete ${esc(n.type)}">${ic("x")}</button>` : ""}</td>
  </tr>`).join("");
}
function sortTh(k, label) {
  const s = UI.sort && UI.sort[0] === k ? (UI.sort[1] > 0 ? "ascending" : "descending") : "none";
  return `<th aria-sort="${s}"><button type="button" data-act="sort" data-k="${k}">${label}${ic("chev")}</button></th>`;
}
function notesCard() {
  return `<section class="card c9" aria-labelledby="nT">
    <div class="cardhead"><h2 id="nT">${ic("calendar")}Last notes</h2><span class="spacer"></span>
      <button class="mini" type="button" data-act="editNotes" aria-pressed="${UI.edit}" aria-label="Edit notes">${ic("pencil")}</button>
      <button class="mini" type="button" data-act="addTask" aria-label="Add a note">${ic("plus")}</button></div>
    <div class="scroll-x"><table class="tbl" id="notes"><thead><tr>${sortTh("type", "Type")}${sortTh("date", "Date")}${sortTh("status", "Status")}${sortTh("dur", "Duration")}<th><span class="sr">Actions</span></th></tr></thead><tbody>${notesRows()}</tbody></table></div>
  </section>`;
}
function teamCard() {
  const cols = ["var(--lime)", "var(--orange)", "var(--night)"];
  return `<section class="card c3 team" aria-labelledby="tmT">
    <div class="t"><span class="badge-ic ink">${ic("chart")}</span><h2 id="tmT">Teamwork<br>overview</h2></div>
    <p class="muted" style="margin:10px 0 0;font-size:12.5px;color:var(--ink-2)">Tasks shipped this week, by person.</p>
    <div class="stack">${TEAM.map((m, mi) => {
      const chips = m.tasks.flatMap((n, k) => Array(n).fill(k));
      return `<div class="member" role="img" aria-label="${m.name}: ${chips.length} tasks"><span class="tower">${chips.map((k, j) => `<i style="background:${cols[k]};animation-delay:${400 + mi * 90 + j * 50}ms"></i>`).join("")}</span>${m.k}</div>`;
    }).join("")}</div>
  </section>`;
}
function viewFocus() {
  return focusHeader(`<h1>Hi Inès <span class="wave" aria-hidden="true">👋</span></h1>`, "Glad to see you again!") +
    `<section class="card c3 stat"><span class="badge-ic lime">${ic("clock")}</span>${blob("#e3f9a6", "var(--lime)")}<div><div class="big">${counter(44)} hours</div><div class="sub">at work last week <span class="trend up">+6%</span></div></div></section>
     <section class="card c3 stat"><span class="badge-ic orange">${ic("folder")}</span>${blob("#ffd9c5", "#ffb28c")}<div><div class="big">${counter(13)} tasks</div><div class="sub">completed last week <span class="trend down">−2</span></div></div></section>
     ${widgetCard()}${premiumCard()}${weekCard()}${limeCard()}${notesCard()}${teamCard()}`;
}
function viewProjects() {
  const list = PROJECTS.filter(p => (UI.proj === "all" || p.st === UI.proj) && (!UI.q || p.n.toLowerCase().includes(UI.q.toLowerCase())));
  const bg = { lime: "var(--lime)", orange: "var(--orange)", violet: "#c9b8ff" };
  return focusHeader(`<h1>Projects</h1>`, `${PROJECTS.filter(p => p.st === "active").length} active, ${PROJECTS.filter(p => p.st === "done").length} shipped this quarter`) +
    `<div class="ptitle"><div class="seg" role="group" aria-label="Filter projects"><span class="knob"></span>${["all", "active", "done"].map(f => `<button type="button" data-act="proj" data-v="${f}" aria-pressed="${UI.proj === f}">${f[0].toUpperCase() + f.slice(1)}</button>`).join("")}</div></div>
    ${list.map(p => `<article class="card c4 proj"><div class="top2"><span class="badge-ic" style="background:${bg[p.c]};color:var(--ink)">${ic(p.st === "done" ? "check" : "folder")}</span><span class="st ${p.st === "done" ? "ok" : "wait"}">${p.st === "done" ? "Shipped" : "Due " + p.due}</span></div>
      <h2>${p.n}</h2><div class="bar"><span class="lb"><span class="muted">Progress</span><span class="num">${p.p}%</span></span><span class="track" style="background:var(--surface-2)"><span class="fill" style="width:0" data-w="${p.p}"></span></span></div>
      <div class="avs">${p.team.map(k => { const m = TEAM.find(t => t.k === k); return `<span style="background:${m.c};color:${k === "KA" ? "#fff" : "var(--ink)"}" title="${m.name}">${k}</span>`; }).join("")}</div></article>`).join("") || `<p class="c12 muted">No project matches.</p>`}`;
}
function viewPlanner() {
  return focusHeader(`<h1>Planner</h1>`, "Click a block to mark it done.") +
    `<section class="card c12"><div class="planner">${PLAN.map((d, di) => `<div class="slot"><h3>${d.d}<span class="muted num">${d.b.length}</span></h3>${d.b.map((b, bi) => { const id = `${di}-${bi}`; return `<button type="button" class="blk ${b[0]}" data-act="blk" data-id="${id}" aria-pressed="${S.done.includes(id)}">${b[1]}<small>${b[2]}</small></button>`; }).join("")}</div>`).join("")}</div></section>`;
}
function viewTeam() {
  return focusHeader(`<h1>Team</h1>`, "Hours logged this week against a 40-hour target.") +
    TEAM.map(m => `<article class="card c3 proj"><div class="people"><span class="me" style="background:${m.c};color:${m.k === "KA" ? "#fff" : "var(--ink)"}">${m.k}</span><div><h2>${m.name}</h2><span class="muted" style="font-size:12.5px">${m.role}</span></div></div>
      <div class="bar"><span class="lb"><span class="muted">Logged</span><span class="num">${m.h} h</span></span><span class="track" style="background:var(--surface-2)"><span class="fill" style="width:0" data-w="${Math.min(100, m.h / 40 * 100)}"></span></span></div>
      <p class="muted" style="margin:0;font-size:12.5px">${m.tasks.reduce((a, b) => a + b, 0)} tasks shipped · ${m.h > 40 ? "over target" : "on track"}</p></article>`).join("");
}

/* ---------- LEDGER ---------- */
function ledgerHeader() {
  const tabs = Object.entries(ROUTES).filter(([, r]) => r.tab);
  const n = unread();
  return `<header class="top">
    <span class="brand" aria-hidden="true"><i></i></span>
    <nav class="tabs" aria-label="Ledger"><span class="knob"></span>${tabs.map(([k, r]) => `<button type="button" data-go="${k}" ${k === current ? 'aria-current="page"' : ""}>${r.tab}</button>`).join("")}</nav>
    <span class="spacer"></span>
    <button class="ibtn" type="button" data-act="lsearch" aria-label="Search transactions">${ic("search")}</button>
    <button class="ibtn" type="button" data-go="inbox" aria-label="Inbox, ${n} unread">${ic("bell")}${n ? `<span class="badge num" id="bellN">${n}</span>` : ""}</button>
    <button class="ibtn" type="button" data-act="about" aria-label="About this demo">${ic("info")}</button>
  </header>`;
}
function goalCards() {
  const bars = [8, 14, 10, 20, 16, 26, 18, 30, 22, 34, 28, 40, 24, 44];
  const month = ["January", "February", "March", "April", "May", "June"][S.month % 6];
  return `
  <section class="card c3 goal"><p><b>Invest</b> for your future</p><button class="act" type="button" data-act="refreshInvest" aria-label="Refresh invested amount">${ic("refresh")}</button><span class="chip num" id="investV">$${fmt(S.invest)}</span></section>
  <section class="card c3 goal"><p><b>Early</b> for kids</p><span class="act" aria-hidden="true">${ic("smile")}</span><button class="chip" type="button" data-act="explore" data-v="Kids fund">Explore</button></section>
  <section class="card c3 goal"><p><b>Balance</b> your budget</p><span class="act" aria-hidden="true">${ic("wallet")}</span><button class="chip" type="button" data-act="month" aria-label="Budget month: ${month}. Change month">${month}</button></section>
  <section class="card c3 goal retire"><p><b>Retire</b> <span>on your terms</span></p><button class="act" type="button" data-act="explore" data-v="Retirement plan" aria-label="Retirement plan details">${ic("sparkle")}</button><button class="chip white" type="button" data-act="explore" data-v="Retirement plan">Explore</button><span class="bars" aria-hidden="true">${bars.map((h, i) => `<i style="height:${h}px;animation-delay:${300 + i * 35}ms"></i>`).join("")}</span></section>`;
}
function priceCard() {
  const t = TICKERS[UI.ticker];
  return `<section class="card c3 price" aria-labelledby="pcT">
    <div class="row1"><div><div class="lbl" id="pcT">Current price · ${t.name}</div><div class="val">${counter(t.price, 2, "", " USD")}</div></div>
      <label><span class="sr">Ticker</span><select class="sel" data-act="ticker">${Object.keys(TICKERS).map(k => `<option ${k === UI.ticker ? "selected" : ""}>${k}</option>`).join("")}</select></label></div>
    <dl class="kv"><dt>Open</dt><dd class="num">${fmt(t.open)}</dd><dt>Vol</dt><dd>${t.vol}</dd><dt>High</dt><dd class="num">${fmt(t.high)}</dd><dt>P/E</dt><dd class="num">${t.pe}</dd><dt>Low</dt><dd class="num">${fmt(t.low)}</dd><dt>Mkt cap</dt><dd>${t.cap}</dd></dl>
    <div class="sb" role="group" aria-label="Order side"><span class="knob" style="left:${UI.side === "sell" ? "4px" : "calc(50% + 2px)"}"></span><button type="button" data-act="side" data-v="sell" aria-pressed="${UI.side === "sell"}">Sell</button><button type="button" data-act="side" data-v="buy" aria-pressed="${UI.side === "buy"}">Buy</button></div>
    <button class="order" type="button" data-act="order">${UI.side === "buy" ? "Buy" : "Sell"} ${UI.ticker}…</button>
  </section>`;
}
function linePath(v) {
  const n = v.length, max = 50;
  const pts = v.map((y, i) => [i / (n - 1) * 600, 170 - y / max * 150]);
  return { pts, d: "M" + pts.map(p => p.map(x => x.toFixed(1)).join(",")).join("L") };
}
function lineCard() {
  const s = SERIES[UI.range], { d } = linePath(s.v);
  return `<section class="card c5 lchart" aria-labelledby="lcT">
    <div class="cardhead" style="margin:0"><div><h2 id="lcT">Portfolio income</h2><span class="muted" style="font-size:12px">View your income in a certain period of time</span></div><span class="spacer"></span>
      <div class="range" role="group" aria-label="Range">${Object.keys(SERIES).map(k => `<button type="button" data-act="range" data-v="${k}" aria-pressed="${UI.range === k}">${k}</button>`).join("")}</div></div>
    <div class="lplot" id="lplot">
      <svg viewBox="0 0 600 180" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0354f" stop-opacity=".16"/><stop offset="1" stop-color="#e0354f" stop-opacity="0"/></linearGradient>
        <linearGradient id="bandg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef2f4c" stop-opacity=".35"/><stop offset="1" stop-color="#ef2f4c" stop-opacity="0"/></linearGradient></defs>
        <g class="grid">${[0, 1, 2, 3].map(i => `<line x1="0" x2="600" y1="${20 + i * 50}" y2="${20 + i * 50}" vector-effect="non-scaling-stroke"/>`).join("")}</g>
        <rect class="band" id="band" y="0" height="180" width="${600 / 7}" x="0"/>
        <path class="ar" d="${d}L600,180L0,180Z"/>
        <path class="ln" d="${d}" vector-effect="non-scaling-stroke"/>
      </svg>
      <span class="vtip num" id="vtip"></span>
    </div>
    <div class="days" role="group" aria-label="Day">${s.labels.map((l, i) => `<button type="button" data-act="pin" data-i="${i}" aria-pressed="${UI.pin === i}">${l}</button>`).join("")}</div>
  </section>`;
}
function placeBand(i) {
  const s = SERIES[UI.range], plot = $("#lplot"); if (!plot) return;
  const { pts } = linePath(s.v), w = 600 / 7;
  const a = pts[i * 2], b = pts[i * 2 + 1], top = Math.min(a[1], b[1]);
  $("#band").setAttribute("x", i * w);
  const tip = $("#vtip"), val = Math.max(s.v[i * 2], s.v[i * 2 + 1]) * 3.6 + 1.2;
  tip.textContent = "$" + fmt(val, 1);
  tip.style.left = ((i + .5) * w / 600 * 100) + "%"; tip.style.top = (top / 180 * 100) + "%";
  $$(".days button").forEach((bt, k) => bt.setAttribute("aria-pressed", k === i));
}
function kpiCard() {
  return `<div class="c4 kpiwrap"><div class="kpis">
    <section class="card kpi"><span class="lbl">Portfolio type</span><span class="v">General</span></section>
    <section class="card kpi"><span class="lbl">Total investment</span><span class="delta"><b class="up">+3.20%</b>Last 7 days</span><span class="v">${counter(4389.8, 2, "$")}</span></section>
    <section class="card kpi"><span class="lbl">Net growth score</span><span class="delta"><b class="down">−1.65%</b>Last 7 days</span><span class="v">${counter(7320, 0, "$")}</span></section>
    <section class="card kpi"><span class="lbl">Strategy type</span><span class="v">Steady growth</span></section>
  </div></div>`;
}
const ST = { ok: "Successful", wait: "Pending", bad: "Failed" };
function txList(all) {
  return S.tx.filter(t => (UI.txf === "all" || t.st === UI.txf) && (all || UI.period === "month" || t.date >= "2026-04-10") && (!UI.aq || (t.name + t.note).toLowerCase().includes(UI.aq.toLowerCase())))
    .sort((a, b) => b.date.localeCompare(a.date));
}
function txRows(all) {
  const list = txList(all);
  if (!list.length) return `<tr><td colspan="6" class="muted">No transaction for this filter.</td></tr>`;
  return list.map(t => { const [d, h] = t.date.split("T"); const dt = new Date(t.date);
    return `<tr class="${UI.picked.has(t.id) ? "picked" : ""} ${t.fresh ? "new" : ""}">
    <td style="width:34px"><button class="cb" type="button" role="checkbox" data-act="pick" data-id="${t.id}" aria-checked="${UI.picked.has(t.id)}" aria-label="Select ${esc(t.name)}">${ic("check")}</button></td>
    <td><span class="who"><span class="sq" style="background:${t.col};color:#fff">${ic(t.ic)}</span>${esc(t.name)}</span></td>
    <td class="num">${t.sign === "+" ? "+" : ""}$${fmt(t.price)}</td>
    <td class="when">${dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}<small>${h}</small></td>
    <td class="muted" style="max-width:220px">${esc(t.note) || "—"}</td>
    <td style="text-align:right"><span class="st ${t.st}">${ST[t.st]}</span></td></tr>`; }).join("");
}
function txAllState() {
  const ids = txList(current === "activity").map(t => t.id), n = ids.filter(i => UI.picked.has(i)).length;
  return n === 0 ? "false" : n === ids.length ? "true" : "mixed";
}
function txCard(all) {
  return `<section class="card ${all ? "c12" : "c8"}" aria-labelledby="txT">
    <div class="cardhead"><h2 id="txT">${all ? "All activity" : "Recent transactions"}</h2><span class="muted num" id="pickN" style="font-size:12px">${UI.picked.size ? UI.picked.size + " selected" : ""}</span><span class="spacer"></span>
      ${all ? `<label class="search" style="box-shadow:none;background:var(--surface-2)">${ic("search")}<span class="sr">Search activity</span><input id="aq" type="search" placeholder="Search activity" value="${esc(UI.aq)}" autocomplete="off"></label>` : `<div class="menu"><button class="chip" type="button" data-act="menu" data-m="period" aria-haspopup="true" aria-expanded="false">${UI.period === "week" ? "This week" : "This month"}${ic("chev")}</button>
        <div class="pop" role="menu" data-pop="period">${[["week", "This week"], ["month", "This month"]].map(([v, l]) => `<button type="button" role="menuitemradio" data-act="period" data-v="${v}" aria-checked="${UI.period === v}">${l}</button>`).join("")}</div></div>`}
      <div class="menu"><button class="chip" type="button" data-act="menu" data-m="filter" aria-haspopup="true" aria-expanded="false">${UI.txf === "all" ? "Filter" : ST[UI.txf]}${ic("filter")}</button>
        <div class="pop" role="menu" data-pop="filter">${[["all", "All statuses"], ["ok", "Successful"], ["wait", "Pending"], ["bad", "Failed"]].map(([v, l]) => `<button type="button" role="menuitemradio" data-act="txf" data-v="${v}" aria-checked="${UI.txf === v}">${l}</button>`).join("")}</div></div>
    </div>
    <div class="scroll-x"><table class="tbl" id="tx"><thead><tr><th><button class="cb" type="button" role="checkbox" data-act="pickAll" aria-checked="${txAllState()}" aria-label="Select all">${ic("check")}</button></th><th>Activity</th><th>Price</th><th>Date</th><th>Note</th><th style="text-align:right">Status</th></tr></thead><tbody>${txRows(all)}</tbody></table></div>
  </section>`;
}
function balanceCol() {
  return `<div class="c4 rightcol">
    <section class="card balance" aria-labelledby="blT"><span class="lbl" id="blT">Your balance</span>
      <svg class="star" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4C54 34 66 46 96 50C66 54 54 66 50 96C46 66 34 54 4 50C34 46 46 34 50 4Z"/><circle cx="50" cy="50" r="14"/></svg>
      <div class="v" id="balV">${counter(S.balance, 2, "", " USD", S.prevBal != null ? S.prevBal : undefined)}</div>
      <div class="acts"><button type="button" data-act="money" data-v="deposit"><span>${ic("down")}</span>Deposit</button><button type="button" data-act="money" data-v="withdraw"><span>${ic("up")}</span>Withdraw</button><button type="button" class="pink" data-act="money" data-v="transfer"><span>${ic("swap")}</span>Transfer</button></div>
    </section>
    <section class="card investcard"><p>You invested <b class="num">${counter(1226.3, 1, "$")}</b> in<br><strong>the last 30 days</strong></p></section>
  </div>`;
}
function viewLedger() { return ledgerHeader() + goalCards() + priceCard() + lineCard() + kpiCard() + txCard(false) + balanceCol(); }
function viewActivity() {
  const all = S.tx, inn = all.filter(t => t.sign === "+").reduce((a, t) => a + t.price, 0), out = all.filter(t => t.sign !== "+" && t.st !== "bad").reduce((a, t) => a + t.price, 0);
  return ledgerHeader() + `<div class="ptitle"><div><h1>Activity</h1><p>Every movement on the account, newest first.</p></div><span class="spacer"></span><button class="back" type="button" data-go="ledger">${ic("left")}Back to overview</button></div>
    <section class="card c4 sum"><div class="lbl">Money in</div><div class="v" style="color:var(--ok)">${counter(inn, 2, "+$")}</div><div class="s muted">${all.filter(t => t.sign === "+").length} movements</div></section>
    <section class="card c4 sum"><div class="lbl">Money out</div><div class="v">${counter(out, 2, "−$")}</div><div class="s muted">failed payments excluded</div></section>
    <section class="card c4 sum"><div class="lbl">Pending</div><div class="v" style="color:var(--wait)">${all.filter(t => t.st === "wait").length}</div><div class="s muted">awaiting settlement</div></section>` + txCard(true);
}
function viewCalendar() {
  return ledgerHeader() + `<div class="ptitle"><div><h1>Financial calendar &amp; schedules</h1><p>Upcoming dividend payouts, earnings releases and auto-buy dates.</p></div><span class="spacer"></span><button class="back" type="button" data-go="ledger">${ic("left")}Back to overview</button></div>
    <section class="card c4 sum"><div class="lbl">Next dividend payout</div><div class="v">Apr 24, 2026</div><div class="s" style="color:var(--ok)">+$164.50 USD (NRDQ)</div></section>
    <section class="card c4 sum"><div class="lbl">Monthly expected total</div><div class="v">${counter(612.8, 2, "$", " USD")}</div><div class="s muted">Across 4 dividend assets</div></section>
    <section class="card c4 sum"><div class="lbl">Scheduled auto-invest</div><div class="v">$1,500.00 / mo</div><div class="s" style="color:var(--bad)">Next debit: Apr 28</div></section>
    <section class="card c12" aria-labelledby="evT"><div class="cardhead"><h2 id="evT">Scheduled financial events</h2><span class="spacer"></span><button class="chip" type="button" data-act="addEvent">${ic("plus")}Add reminder</button></div>
      <ul class="events">${S.events.map(e => `<li><button type="button" class="ev ${e.fresh ? "new" : ""}" data-act="ev" aria-expanded="false"><span class="date num"><small>${e.m}</small>${e.d}</span><span><b>${esc(e.t)}</b><p>${esc(e.p)}</p></span><span class="st ${e.st}">${e.sl}</span><span class="more">${esc(e.more)}</span></button></li>`).join("")}</ul></section>`;
}
function viewInbox() {
  const n = unread();
  return ledgerHeader() + `<div class="ptitle"><div><h1>Inbox &amp; market notifications</h1><p>Broker confirmations, price triggers and advisor messages.</p></div><span class="spacer"></span><button class="back" type="button" data-go="ledger">${ic("left")}Back to overview</button></div>
    <section class="card c12" aria-labelledby="ibT"><div class="cardhead"><h2 id="ibT">Broker alerts &amp; advisor inbox</h2><span class="spacer"></span><span class="newcount ${n ? "" : "zero"}" id="newN">${n ? `${n} new message${n > 1 ? "s" : ""}` : "All caught up"}</span><button class="chip" type="button" data-act="readAll">Mark all read</button></div>
      <ul class="inbox">${S.msgs.map(m => `<li><button type="button" class="msg ${S.read.includes(m.id) ? "read" : ""}" data-act="msg" data-id="${m.id}" aria-label="${esc(m.t)}${S.read.includes(m.id) ? "" : ", unread"}"><span class="ic" style="background:${m.bg};color:${m.fg}">${ic(m.ic)}</span><span><b>${esc(m.t)}</b><p>${esc(m.p)}</p></span><time>${m.time}</time></button></li>`).join("")}</ul></section>`;
}
const VIEWS = { focus: viewFocus, projects: viewProjects, planner: viewPlanner, team: viewTeam, ledger: viewLedger, activity: viewActivity, calendar: viewCalendar, inbox: viewInbox };

/* ---------- Rendu et navigation ---------- */
function afterRender(animate = true) {
  const view = $("#view");
  if (animate && !reduced()) stagger(view);
  countUp(view);
  requestAnimationFrame(() => {
    $$(".fill[data-w]", view).forEach(f => { f.style.width = f.dataset.w + "%"; });
    $$(".seg", view).forEach(g => knob(g, $('[aria-pressed="true"]', g)));
    const tabs = $(".tabs", view); if (tabs) knob(tabs, $('[aria-current="page"]', tabs));
    if ($("#lplot")) placeBand(UI.pin);
  });
  S.prevBal = undefined;
}
function paint(animate = true) {
  const view = $("#view");
  view.innerHTML = VIEWS[current]();
  afterRender(animate);
}
async function render(route) {
  const token = ++navToken;
  const r = ROUTES[route], view = $("#view");
  const dashChange = r.dash !== dash;
  closeMenus();
  if (current && !reduced()) {
    if (dashChange) { $("#veil").classList.add("on"); await wait(420); }
    else { $$(":scope > *", view).forEach(el => el.classList.add("leave")); await wait(200); }
    if (token !== navToken) return;
  }
  current = route;
  if (dashChange) {
    dash = r.dash;
    document.body.className = dash;
    renderRail();
  }
  paint();
  $("#main").scrollTop = 0;
  markRail(); markSwitch();
  $("#veil").classList.remove("on");
  pagePill(r.pill);
  document.title = `${r.label} · Bascule ${dash === "focus" ? "Focus" : "Ledger"}`;
}
function go(route) { if (location.hash.slice(1) === route) render(route); else location.hash = route; }
addEventListener("hashchange", () => render(routeOf()));
function closeMenus() { $$(".pop.on").forEach(p => { p.classList.remove("on"); const b = p.previousElementSibling; b && b.setAttribute("aria-expanded", "false"); }); }

/* ---------- Actions ---------- */
function addNoteDialog() {
  openDialog(`<h2 id="dlgT">Add a note</h2><p>Logs a work type in “Last notes”.</p>
    <label class="field">Type<input name="type" maxlength="28" placeholder="e.g. Research" required></label>
    <label class="field">Hours<input name="dur" type="number" min="1" max="60" value="4"></label>
    <label class="field">Colour<select name="c"><option value="lime">Lime</option><option value="orange">Orange</option><option value="violet">Violet</option></select></label>
    <div class="err" id="err" role="alert"></div>
    <div class="actions"><button class="btn" value="cancel">Cancel</button><button class="btn dark" value="ok">Add note</button></div>`, f => {
    const type = f.type.value.trim(), dur = +f.dur.value;
    if (!type) { $("#err").textContent = "Give the note a type."; f.type.focus(); return false; }
    if (!(dur >= 1 && dur <= 60)) { $("#err").textContent = "Hours must be between 1 and 60."; f.dur.focus(); return false; }
    S.notes.forEach(n => delete n.fresh);
    S.notes.push({ id: Date.now(), type, c: f.c.value, date: new Date().toISOString().slice(0, 10), status: 0, dur, fresh: true });
    save(); toast(`Note “${type}” added`);
    if (current !== "focus") go("focus"); else $("#notes tbody").innerHTML = notesRows();
  });
}
function moneyDialog(kind) {
  const title = { deposit: "Deposit funds", withdraw: "Withdraw funds", transfer: "Transfer funds" }[kind];
  openDialog(`<h2 id="dlgT">${title}</h2><p>Demo only: the balance changes on this page, nothing leaves it.</p>
    ${kind === "transfer" ? `<label class="field">To<select name="to"><option>Savings vault</option><option>Kids fund</option><option>Travel pot</option></select></label>` : ""}
    <label class="field">Amount (USD)<input name="amt" type="number" min="1" step="0.01" placeholder="0.00" inputmode="decimal"></label>
    <div class="opts2">${[100, 500, 1000].map(v => `<button type="button" data-fill="${v}">$${fmt(v, 0)}</button>`).join("")}</div>
    <div class="err" id="err" role="alert"></div>
    <div class="actions"><button class="btn" value="cancel">Cancel</button><button class="btn dark" value="ok">${title.split(" ")[0]}</button></div>`, f => {
    const a = Math.round(parseFloat(f.amt.value) * 100) / 100;
    if (!(a > 0)) { $("#err").textContent = "Enter an amount above zero."; f.amt.focus(); return false; }
    if (kind !== "deposit" && a > S.balance) { $("#err").textContent = "That is more than the balance."; f.amt.focus(); return false; }
    if (a > 1e6) { $("#err").textContent = "Keep it under $1,000,000 for the demo."; return false; }
    S.prevBal = S.balance;
    S.balance = Math.round((S.balance + (kind === "deposit" ? a : -a)) * 100) / 100;
    S.tx.forEach(t => delete t.fresh);
    S.tx.push({ id: Date.now(), name: kind === "deposit" ? "Deposit" : kind === "withdraw" ? "Withdrawal" : `Transfer to ${f.to.value}`, ic: kind === "deposit" ? "down" : kind === "withdraw" ? "up" : "swap", col: kind === "deposit" ? "#17894a" : "#3d3f46", price: a, sign: kind === "deposit" ? "+" : "-", date: "2026-04-14T" + new Date().toTimeString().slice(0, 5), note: "Demo movement", st: "ok", fresh: true });
    save(); toast(`${title.split(" ")[0]} of $${fmt(a)} done`); paint(false);
  }, f => $$("[data-fill]", f).forEach(b => b.addEventListener("click", () => { f.amt.value = b.dataset.fill; f.amt.focus(); })));
}
function orderDialog() {
  const t = TICKERS[UI.ticker], side = UI.side;
  let q = 5;
  openDialog(`<h2 id="dlgT">${side === "buy" ? "Buy" : "Sell"} ${UI.ticker}</h2><p>${t.name} at $${fmt(t.price)}. Simulated order, no market is reached.</p>
    <div class="stepper"><button type="button" data-q="-1" aria-label="Fewer shares">−</button><output id="qv" class="num">${q}</output><button type="button" data-q="1" aria-label="More shares">+</button><span class="muted">shares</span></div>
    <p class="num" id="qt" style="font-weight:700;color:var(--ink)">Estimated total: $${fmt(q * t.price)}</p>
    <div class="err" id="err" role="alert"></div>
    <div class="actions"><button class="btn" value="cancel">Cancel</button><button class="btn dark" value="ok">Place order</button></div>`, () => {
    const total = Math.round(q * t.price * 100) / 100;
    if (side === "buy" && total > S.balance) { $("#err").textContent = "Not enough balance for this order."; return false; }
    S.prevBal = S.balance;
    S.balance = Math.round((S.balance + (side === "buy" ? -total : total)) * 100) / 100;
    S.tx.forEach(x => delete x.fresh);
    S.tx.push({ id: Date.now(), name: `${side === "buy" ? "Buy" : "Sell"} ${q} ${UI.ticker}`, ic: "trend", col: "#121316", price: total, sign: side === "sell" ? "+" : "-", date: "2026-04-14T" + new Date().toTimeString().slice(0, 5), note: `${t.name} @ $${fmt(t.price)}`, st: "ok", fresh: true });
    const id = Date.now() + 1;
    S.msgs.unshift({ id, ic: "trend", bg: "#e7eaff", fg: "#3346c7", t: `Trade executed: ${side.toUpperCase()} ${q} ${UI.ticker} @ $${fmt(t.price)}`, p: `Simulated ${side} order filled. Total $${fmt(total)}.`, time: "Just now" });
    save(); renderRail(); markRail(); paint(false); toast(`Order filled: ${q} ${UI.ticker}`);
  }, f => $$("[data-q]", f).forEach(b => b.addEventListener("click", () => { q = Math.max(1, Math.min(500, q + +b.dataset.q)); $("#qv").textContent = q; $("#qt").textContent = `Estimated total: $${fmt(q * t.price)}`; })));
}
function settingsDialog() {
  openDialog(`<h2 id="dlgT">Settings</h2><p>Saved in this browser.</p>
    <div class="field">Focus accent<div class="swatches" role="group" aria-label="Accent">${[["lime", "#c8f04a"], ["violet", "#c9b8ff"], ["sky", "#9fe3ff"]].map(([k, c]) => `<button type="button" data-acc="${k}" style="background:${c}" aria-label="${k}" aria-pressed="${S.accent === k}"></button>`).join("")}</div></div>
    <div class="toggle"><span id="rmL">Reduce motion</span><button type="button" class="sw" role="switch" aria-labelledby="rmL" aria-checked="${!!S.rm}" data-rm></button></div>
    <div class="toggle"><span>Reset demo data</span><button type="button" class="chip" data-reset>Reset</button></div>
    <div class="actions"><button class="btn dark" value="ok">Done</button></div>`, () => {}, f => {
    $$("[data-acc]", f).forEach(b => b.addEventListener("click", () => { S.accent = b.dataset.acc; document.documentElement.dataset.accent = S.accent; $$("[data-acc]", f).forEach(x => x.setAttribute("aria-pressed", x === b)); save(); }));
    $("[data-rm]", f).addEventListener("click", e => { S.rm = !S.rm; e.currentTarget.setAttribute("aria-checked", S.rm); document.documentElement.classList.toggle("rm", S.rm); save(); });
    $("[data-reset]", f).addEventListener("click", () => { try { localStorage.removeItem(KEY); } catch (e) {} Object.assign(S, DEFAULTS()); S.msgs = DEF_MSGS.map(m => ({ ...m })); S.events = DEF_EVENTS.map(e => ({ ...e })); document.documentElement.dataset.accent = "lime"; document.documentElement.classList.remove("rm"); dlg.close(); renderRail(); markRail(); paint(); toast("Demo data reset"); });
  });
}
let tick = null;
function timerTick() {
  const T = UI.timer; if (!T || !T.run) return;
  T.left = Math.max(0, T.left - 1);
  const el = $("#tleft"); if (el) {
    el.textContent = `${String(Math.floor(T.left / 60)).padStart(2, "0")}:${String(T.left % 60).padStart(2, "0")}`;
    const c = $("#widget .pr"), C = 2 * Math.PI * 42; c && c.setAttribute("stroke-dashoffset", C * (1 - T.left / T.total));
  }
  if (!T.left) { T.run = false; clearInterval(tick); toast("Focus block done. Take five."); if (current === "focus") refreshWidget(); }
}
function refreshWidget() { const w = $("#widget"); if (!w) return; const tmp = document.createElement("div"); tmp.innerHTML = widgetCard(); w.replaceWith(tmp.firstElementChild); }

document.addEventListener("click", e => {
  const t = e.target.closest("[data-go],[data-act],[data-dash]");
  if (!e.target.closest(".menu")) closeMenus();
  if (!e.target.closest("#widget") && UI.picker) { UI.picker = false; refreshWidget(); }
  if (!t) return;
  if (t.dataset.dash) { if (t.dataset.dash !== dash) go(t.dataset.dash === "focus" ? "focus" : "ledger"); return; }
  if (t.dataset.go) { go(t.dataset.go); return; }
  const a = t.dataset.act, v = t.dataset.v;
  switch (a) {
    case "settings": settingsDialog(); break;
    case "addTask": addNoteDialog(); break;
    case "bell": toast("No new notification on Focus"); break;
    case "picker": UI.picker = !UI.picker; refreshWidget(); $('#widget [data-act="' + (UI.picker ? "addWidget" : "picker") + '"]')?.focus(); break;
    case "addWidget": S.widget = t.dataset.w; UI.picker = false; save(); refreshWidget(); $("#widget").classList.add("rise"); toast(t.dataset.w === "timer" ? "Focus timer added" : "Team mood added"); $("#widget button")?.focus(); break;
    case "rmWidget": S.widget = null; UI.timer && (UI.timer.run = false); clearInterval(tick); save(); refreshWidget(); $("#widget").classList.add("rise"); $('#widget [data-act="picker"]')?.focus(); break;
    case "timer": { const T = UI.timer; T.run = !T.run; clearInterval(tick); if (T.run) tick = setInterval(timerTick, 1000); refreshWidget(); $('#widget [data-act="timer"]').focus(); break; }
    case "timerReset": UI.timer = null; clearInterval(tick); refreshWidget(); break;
    case "mood": UI.mood = +v; refreshWidget(); toast("Thanks, mood logged"); break;
    case "premium": S.premium = !S.premium; save(); { const c = t.closest(".premium"), tmp = document.createElement("div"); tmp.innerHTML = premiumCard(); c.replaceWith(tmp.firstElementChild); $(".premium .go").focus(); } toast(S.premium ? "Premium trial started (demo)" : "Back to the free plan"); break;
    case "series": UI.off[t.dataset.k] = !UI.off[t.dataset.k]; if (UI.off.focus && UI.off.meet) UI.off[t.dataset.k === "focus" ? "meet" : "focus"] = false; $$(".legend button").forEach(b => b.setAttribute("aria-pressed", !UI.off[b.dataset.k])); updateWeek(); break;
    case "unit": UI.unit = v; $$('[data-act="unit"]').forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)); updateWeek(); if (UI.sel != null) showTip(UI.sel); break;
    case "week": UI.week = v; $$('[data-act="week"]').forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)); updateWeek(); if (UI.sel != null) showTip(UI.sel); break;
    case "day": { const i = +t.dataset.i; UI.sel = UI.sel === i ? null : i; $$("#plot .col").forEach((c, k) => { c.classList.toggle("sel", k === UI.sel); c.setAttribute("aria-pressed", k === UI.sel); }); UI.sel == null ? $("#ptip").classList.remove("on") : showTip(i); break; }
    case "month": if (dash === "focus") { const m = MONTHS[+t.dataset.i]; $("#monthInfo").textContent = `${m.m}: ${m.done} of ${m.all} tasks closed.`; } else { S.month = (S.month + 1) % 6; save(); const name = ["January", "February", "March", "April", "May", "June"][S.month]; t.textContent = name; t.setAttribute("aria-label", `Budget month: ${name}. Change month`); } break;
    case "sort": { const k = t.dataset.k; UI.sort = UI.sort && UI.sort[0] === k ? [k, -UI.sort[1]] : [k, 1]; const card = t.closest(".card"); card.querySelector("thead tr").innerHTML = `${sortTh("type", "Type")}${sortTh("date", "Date")}${sortTh("status", "Status")}${sortTh("dur", "Duration")}<th><span class="sr">Actions</span></th>`; $("#notes tbody").innerHTML = notesRows(); $(`#notes [data-k="${k}"]`).focus(); break; }
    case "editNotes": UI.edit = !UI.edit; t.setAttribute("aria-pressed", UI.edit); $("#notes tbody").innerHTML = notesRows(); break;
    case "delNote": { const n = S.notes.find(x => x.id == t.dataset.id); S.notes = S.notes.filter(x => x.id != t.dataset.id); save(); $("#notes tbody").innerHTML = notesRows(); toast(`“${n.type}” removed`); $('[data-act="editNotes"]').focus(); break; }
    case "proj": UI.proj = v; paint(false); break;
    case "blk": { const id = t.dataset.id; S.done = S.done.includes(id) ? S.done.filter(x => x !== id) : [...S.done, id]; save(); t.setAttribute("aria-pressed", S.done.includes(id)); break; }
    /* Ledger */
    case "lsearch": go("activity"); setTimeout(() => $("#aq")?.focus(), reduced() ? 50 : 700); break;
    case "about": openDialog(`<h2 id="dlgT">About Bascule</h2><p>Two dashboards in one shell, switched from the black pill at the bottom. All names, prices and messages are fictitious. Nothing is sent anywhere; changes stay in this browser.</p><div class="actions"><button class="btn dark" value="ok">Got it</button></div>`, () => {}); break;
    case "refreshInvest": S.invest = Math.round((S.invest + (Math.random() * 6 - 2)) * 100) / 100; save(); t.classList.remove("spin"); void t.offsetWidth; t.classList.add("spin"); $("#investV").textContent = "$" + fmt(S.invest); break;
    case "explore": toast(`${v}: details coming in the next sprint`); break;
    case "side": UI.side = v; $$('[data-act="side"]').forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)); $(".sb .knob").style.left = v === "sell" ? "4px" : "calc(50% + 2px)"; $(".order").textContent = `${v === "buy" ? "Buy" : "Sell"} ${UI.ticker}…`; break;
    case "order": orderDialog(); break;
    case "range": UI.range = v; UI.pin = Math.min(UI.pin, 6); { const c = t.closest(".lchart"), tmp = document.createElement("div"); tmp.innerHTML = lineCard(); c.replaceWith(tmp.firstElementChild); requestAnimationFrame(() => placeBand(UI.pin)); $(`[data-act="range"][data-v="${v}"]`).focus(); } break;
    case "pin": UI.pin = +t.dataset.i; placeBand(UI.pin); break;
    case "menu": { const pop = $(`[data-pop="${t.dataset.m}"]`), open = !pop.classList.contains("on"); closeMenus(); if (open) { pop.classList.add("on"); t.setAttribute("aria-expanded", "true"); $("[aria-checked=true]", pop)?.focus(); } break; }
    case "period": UI.period = v; UI.picked.clear(); paint(false); break;
    case "txf": UI.txf = v; UI.picked.clear(); paint(false); break;
    case "pick": { const id = +t.dataset.id; UI.picked.has(id) ? UI.picked.delete(id) : UI.picked.add(id); refreshTx(); $(`[data-act="pick"][data-id="${id}"]`).focus(); break; }
    case "pickAll": { const ids = txList(current === "activity").map(x => x.id), all = ids.every(i => UI.picked.has(i)); ids.forEach(i => all ? UI.picked.delete(i) : UI.picked.add(i)); refreshTx(); $('[data-act="pickAll"]').focus(); break; }
    case "money": moneyDialog(v); break;
    case "ev": { const open = t.getAttribute("aria-expanded") === "true"; t.setAttribute("aria-expanded", !open); break; }
    case "addEvent": openDialog(`<h2 id="dlgT">Add a reminder</h2><label class="field">Title<input name="t" maxlength="60" placeholder="e.g. Rebalance portfolio"></label><label class="field">Date<input name="d" type="date" value="2026-05-15" min="2026-04-14"></label><div class="err" id="err" role="alert"></div><div class="actions"><button class="btn" value="cancel">Cancel</button><button class="btn dark" value="ok">Add</button></div>`, f => {
      const title = f.t.value.trim(); if (!title) { $("#err").textContent = "Give the reminder a title."; f.t.focus(); return false; }
      if (!f.d.value) { $("#err").textContent = "Pick a date."; return false; }
      const d = new Date(f.d.value + "T12:00"); S.events.forEach(x => delete x.fresh);
      S.events.push({ id: Date.now(), m: d.toLocaleDateString("en-US", { month: "short" }).toUpperCase(), d: String(d.getDate()).padStart(2, "0"), iso: f.d.value, t: title, p: "Personal reminder", st: "wait", sl: "Reminder", more: "Added from the calendar. Remove it with Reset demo data in Settings.", fresh: true });
      S.events.sort((a, b) => (a.iso || "2026-" + ({ APR: "04", MAY: "05" }[a.m] || "06") + "-" + a.d).localeCompare(b.iso || "2026-" + ({ APR: "04", MAY: "05" }[b.m] || "06") + "-" + b.d));
      save(); paint(false); toast("Reminder added"); }); break;
    case "msg": { const id = +t.dataset.id; if (!S.read.includes(id)) { S.read.push(id); save(); t.classList.add("read"); t.setAttribute("aria-label", t.getAttribute("aria-label").replace(", unread", "")); updateUnread(); } break; }
    case "readAll": S.read = S.msgs.map(m => m.id); save(); $$(".msg").forEach(m => { m.classList.add("read"); m.setAttribute("aria-label", m.getAttribute("aria-label").replace(", unread", "")); }); updateUnread(); toast("All messages marked read"); break;
  }
});
document.addEventListener("change", e => {
  if (e.target.matches('[data-act="ticker"]')) { UI.ticker = e.target.value; const c = e.target.closest(".price"), tmp = document.createElement("div"); tmp.innerHTML = priceCard(); c.replaceWith(tmp.firstElementChild); countUp($(".price")); $('[data-act="ticker"]').focus(); }
});
document.addEventListener("input", e => {
  if (e.target.id === "fq") { UI.q = e.target.value; if (current === "focus") $("#notes tbody").innerHTML = notesRows(); else if (current === "projects") { const pos = e.target.selectionStart; paint(false); const i = $("#fq"); i.focus(); i.setSelectionRange(pos, pos); } }
  if (e.target.id === "aq") { UI.aq = e.target.value; $("#tx tbody").innerHTML = txRows(true); $('[data-act="pickAll"]').setAttribute("aria-checked", txAllState()); }
});
function refreshTx() {
  $("#tx tbody").innerHTML = txRows(current === "activity");
  $('[data-act="pickAll"]').setAttribute("aria-checked", txAllState());
  $("#pickN").textContent = UI.picked.size ? UI.picked.size + " selected" : "";
}
function updateUnread() {
  const n = unread(), el = $("#newN");
  if (el) { el.textContent = n ? `${n} new message${n > 1 ? "s" : ""}` : "All caught up"; el.classList.toggle("zero", !n); }
  const bell = $('.ibtn[data-go="inbox"]'); if (bell) { bell.setAttribute("aria-label", `Inbox, ${n} unread`); const b = $(".badge", bell); if (n) { if (b) b.textContent = n; else bell.insertAdjacentHTML("beforeend", `<span class="badge num" id="bellN">${n}</span>`); } else b && b.remove(); }
  const dot = $('#rail [data-go="inbox"] .dot'); if (!n && dot) dot.remove();
}

/* Survol du graphe Focus et du graphe Ledger */
document.addEventListener("mouseover", e => {
  const col = e.target.closest("#plot .col"); if (col && UI.sel == null) showTip(+col.dataset.i);
  const rb = e.target.closest("[data-tip]"); if (rb) showRailTip(rb);
});
document.addEventListener("mouseout", e => {
  const col = e.target.closest("#plot .col"); if (col && !col.contains(e.relatedTarget) && UI.sel == null) $("#ptip")?.classList.remove("on");
  const rb = e.target.closest("[data-tip]"); if (rb && !rb.contains(e.relatedTarget)) $("#tip").classList.remove("on");
});
document.addEventListener("focusin", e => { const rb = e.target.closest("[data-tip]"); rb ? showRailTip(rb) : $("#tip").classList.remove("on"); });
function showRailTip(b) {
  if (innerWidth <= 760) return;
  const r = b.getBoundingClientRect(), tip = $("#tip");
  tip.textContent = b.dataset.tip; tip.style.left = r.right + 12 + "px"; tip.style.top = r.top + r.height / 2 - 14 + "px"; tip.classList.add("on");
}
document.addEventListener("mousemove", e => {
  const plot = e.target.closest("#lplot"); if (!plot) return;
  const r = plot.getBoundingClientRect(), i = Math.max(0, Math.min(6, Math.floor((e.clientX - r.left) / r.width * 7)));
  placeBand(i);
});
document.addEventListener("mouseleave", () => {}, true);
document.addEventListener("mouseout", e => { if (e.target.closest && e.target.closest("#lplot") && !e.relatedTarget?.closest?.("#lplot")) placeBand(UI.pin); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeMenus(); if (UI.sel != null) { UI.sel = null; $$("#plot .col").forEach(c => { c.classList.remove("sel"); c.setAttribute("aria-pressed", "false"); }); $("#ptip")?.classList.remove("on"); } }
  const inMenu = e.target.closest(".pop");
  if (inMenu && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); const items = $$("button", inMenu), k = items.indexOf(e.target); items[(k + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus(); }
  if (e.target.closest(".days") && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { UI.pin = Math.max(0, Math.min(6, UI.pin + (e.key === "ArrowRight" ? 1 : -1))); placeBand(UI.pin); $$(".days button")[UI.pin].focus(); }
});
addEventListener("resize", () => { markRail(); markSwitch(); $$(".seg,.tabs").forEach(g => knob(g, $('[aria-pressed="true"],[aria-current="page"]', g))); });
setInterval(() => { const c = $("#clock"); if (c) c.textContent = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }); }, 15000);

render(routeOf());
window.__bascule = { S, UI };
})();
