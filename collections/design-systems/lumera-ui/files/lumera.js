/* Lumera UI V2 · comportement du prototype. Aucune dépendance. Données fictives. */
(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const NS = "http://www.w3.org/2000/svg";
const svgEl = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

/* ---------- Données (fictives) ---------- */
const CAT = {
  coral: { c: "var(--coral)", bg: "#fff4ef", ink: "var(--coral-text)", name: "Accès" },
  blue: { c: "var(--cat-blue)", bg: "var(--cat-blue-bg)", ink: "var(--cat-blue-ink)", name: "Commutation" },
  violet: { c: "var(--cat-violet)", bg: "var(--cat-violet-bg)", ink: "var(--cat-violet-ink)", name: "Sans fil" },
  amber: { c: "var(--cat-amber)", bg: "var(--cat-amber-bg)", ink: "var(--cat-amber-ink)", name: "Annuaire" },
  emerald: { c: "var(--cat-emerald)", bg: "var(--cat-emerald-bg)", ink: "var(--cat-emerald-ink)", name: "Sauvegarde" },
  teal: { c: "var(--cat-teal)", bg: "var(--cat-teal-bg)", ink: "var(--cat-teal-ink)", name: "Supervision" }
};
const NODES = [
  { id: "isp", m: "FAI", name: "Accès internet", sub: "fibre 1 Gb/s", ip: "203.0.113.4", vlan: "WAN", cat: "coral", x: 115, y: 120, kind: "net", load: 41, up: "62 j" },
  { id: "vpn", m: "VPN", name: "Accès distant", sub: "tunnel prestataire", ip: "10.0.250.1", vlan: "250", cat: "violet", x: 115, y: 345, kind: "net", load: 6, up: "62 j" },
  { id: "fw", m: "FW", name: "Pare-feu", sub: "10.0.0.1", ip: "10.0.0.1", vlan: "99", cat: "coral", x: 320, y: 120, kind: "net", load: 37, up: "62 j" },
  { id: "core", m: "SW", name: "Cœur de réseau", sub: "10.0.0.2", ip: "10.0.0.2", vlan: "99", cat: "blue", x: 455, y: 240, kind: "net", load: 28, up: "141 j" },
  { id: "wlc", m: "WLC", name: "Contrôleur Wi-Fi", sub: "34 bornes", ip: "10.0.30.5", vlan: "30", cat: "violet", x: 320, y: 360, kind: "net", load: 52, up: "18 j" },
  { id: "swa", m: "A", name: "Bât. A · Enseignement", sub: "10.0.1.2", ip: "10.0.1.2", vlan: "20", cat: "blue", x: 735, y: 85, kind: "net", load: 46, up: "141 j" },
  { id: "swb", m: "B", name: "Bât. B · Administration", sub: "10.0.2.2", ip: "10.0.2.2", vlan: "10", cat: "blue", x: 735, y: 240, kind: "net", load: 19, up: "141 j" },
  { id: "swc", m: "C", name: "Bât. C · Ateliers", sub: "uplink en erreur", ip: "10.0.3.2", vlan: "20", cat: "blue", x: 735, y: 395, kind: "net", load: 88, up: "3 h", state: "crit" },
  { id: "srv", m: "AD", name: "Annuaire et DNS", sub: "10.0.10.10", ip: "10.0.10.10", vlan: "10", cat: "amber", x: 1050, y: 85, kind: "srv", load: 23, up: "33 j" },
  { id: "nas", m: "NAS", name: "Sauvegardes", sub: "1,8 To utilisés", ip: "10.0.10.20", vlan: "10", cat: "emerald", x: 1050, y: 240, kind: "srv", load: 61, up: "33 j", state: "warn" },
  { id: "mon", m: "MON", name: "Supervision", sub: "relevé /30 s", ip: "10.0.10.30", vlan: "99", cat: "teal", x: 1050, y: 395, kind: "srv", load: 14, up: "33 j" }
];
const byId = Object.fromEntries(NODES.map(n => [n.id, n]));
const LAYERS = [
  { id: "data", name: "Données", c: "var(--cat-blue)" },
  { id: "wifi", name: "Wi-Fi", c: "var(--cat-violet)" },
  { id: "backup", name: "Sauvegarde", c: "var(--cat-emerald)" },
  { id: "mon", name: "Supervision", c: "var(--cat-teal)" }
];
const LINKS = [
  { a: "isp", b: "fw", l: "data", speed: 1.4 },
  { a: "vpn", b: "fw", l: "data", speed: 3.2 },
  { a: "fw", b: "core", l: "data", speed: 1.6 },
  { a: "core", b: "swa", l: "data", speed: 1.8 },
  { a: "core", b: "swb", l: "data", speed: 2.4 },
  { a: "core", b: "swc", l: "data", bad: true },
  { a: "core", b: "srv", l: "data", speed: 2.6 },
  { a: "wlc", b: "core", l: "wifi", speed: 2.0 },
  { a: "wlc", b: "swc", l: "wifi", speed: 2.8, bend: 34 },
  { a: "core", b: "nas", l: "backup", speed: 3.6, bend: 92 },
  { a: "srv", b: "nas", l: "backup", speed: 2.6 },
  { a: "mon", b: "nas", l: "mon", speed: 3 },
  { a: "mon", b: "swc", l: "mon", speed: 3 }
];
const FINDINGS = [
  { id: "f1", sev: "crit", node: "swc", t: "Uplink du bâtiment C en erreur", d: "38 % de trames rejetées sur le port 1/0/48 du cœur depuis 13:40. Vérifier la jarretière fibre avant de remplacer le module SFP." },
  { id: "f2", sev: "warn", node: "nas", t: "Copie hors site en retard", d: "Dernière copie externalisée il y a 3 jours. La tâche de 17:00 est planifiée, surveiller sa fin." },
  { id: "f3", sev: "warn", node: "wlc", t: "Certificat du portail Wi-Fi", d: "Expire dans 9 jours. Sans renouvellement, les invités verront une alerte de sécurité." },
  { id: "f4", sev: "info", node: "fw", t: "Mise à jour du pare-feu disponible", d: "Version corrective publiée par l'éditeur. À planifier hors temps scolaire." },
  { id: "f5", sev: "ok", node: "srv", t: "Réplication de l'annuaire", d: "Les deux contrôleurs sont synchronisés, aucune erreur depuis 33 jours." }
];
const SEV = { crit: ["À CORRIGER", 6], warn: ["À SURVEILLER", 2], info: ["INFO", 1], ok: ["POINT FORT", 0] };
const done = new Set();

/* ---------- Utilitaires ---------- */
const toast = (() => {
  const el = $("#toast"), msg = $("#toastMsg"), act = $("#toastAct"); let timer, onAct;
  act.addEventListener("click", () => { onAct && onAct(); hide(); });
  function hide() { el.hidden = true; }
  return (text, action) => {
    msg.textContent = text; onAct = action && action.fn; act.hidden = !action; if (action) act.textContent = action.label;
    el.hidden = false; clearTimeout(timer); timer = setTimeout(hide, action ? 6000 : 3200);
  };
})();
function countTo(el, to, ms = 1100) {
  const from = +el.dataset.v || 0; el.dataset.v = to; const tok = el._tok = (el._tok || 0) + 1;
  if (reduce || ms === 0) { el.textContent = to.toLocaleString("fr-FR"); return; }
  const t0 = performance.now();
  const step = now => { if (tok !== el._tok) return; const p = Math.min(1, Math.max(0, (now - t0) / ms)), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(from + (to - from) * e).toLocaleString("fr-FR"); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const scrollTo = el => el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });

/* ---------- En-tête : salutation et date réelles ---------- */
const now = new Date();
const h = now.getHours();
$("#greet").textContent = h < 12 ? "Bonjour" : h < 18 ? "Bon après-midi" : "Bonsoir";

/* ---------- Agenda ---------- */
const dow = (now.getDay() + 6) % 7; // lundi = 0
const EVENTS = {
  0: [{ t: "08:00", n: "Ouverture de l'ENT", s: "Pic de connexions attendu", c: "var(--cat-blue)" }],
  1: [{ t: "10:00", n: "Passage du prestataire", s: "Bornes Wi-Fi du bât. A", c: "var(--cat-violet)" }],
  3: [{ t: "13:30", n: "Conseil pédagogique", s: "Salle informatique réservée", c: "var(--cat-amber)" }]
};
EVENTS[dow] = [
  { t: "12:30", n: "Fenêtre de maintenance", s: "Uplink du bâtiment C", c: "var(--crit)", nx: "Lié à 1 constat" },
  { t: "17:00", n: "Copie hors site du NAS", s: "Durée estimée 2 h 10", c: "var(--cat-emerald)" }
];
const fmtDay = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" });
const short = new Intl.DateTimeFormat("fr-FR", { weekday: "short" });
const week = $("#week"), evts = $("#evts");
for (let i = 0; i < 7; i++) {
  const d = new Date(now); d.setDate(now.getDate() + i - dow);
  const b = document.createElement("button");
  b.type = "button"; b.dataset.i = i; b.setAttribute("aria-pressed", String(i === dow));
  b.setAttribute("aria-label", fmtDay.format(d) + (EVENTS[i] ? `, ${EVENTS[i].length} intervention${EVENTS[i].length > 1 ? "s" : ""}` : ", rien de prévu"));
  if (EVENTS[i]) b.classList.add("has");
  if (i === dow) b.classList.add("today");
  b.innerHTML = `<span aria-hidden="true">${short.format(d).replace(".", "")}</span><b aria-hidden="true">${d.getDate()}</b>`;
  b.addEventListener("click", () => selectDay(i, d));
  week.appendChild(b);
  if (i === dow) selectDay(i, d, true);
}
function selectDay(i, d, first) {
  $$("button", week).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.i === i)));
  $("#dayNum").textContent = String(d.getDate()).padStart(2, "0");
  $("#dayName").textContent = fmtDay.format(d).replace(/ \d+ .*/, "") + (i === dow ? " · aujourd'hui" : "");
  const list = EVENTS[i] || [];
  $("#daySub").textContent = list.length ? `${list.length} intervention${list.length > 1 ? "s" : ""} prévue${list.length > 1 ? "s" : ""}` : "Journée sans intervention";
  evts.innerHTML = list.length ? list.map(e => `<div class="evt" style="--c:${e.c}"><time>${e.t}</time><div><b>${e.n}</b><span>${e.s}</span></div>${e.nx ? `<span class="nx">${e.nx}</span>` : ""}</div>`).join("")
    : `<div class="empty"><b>Rien de planifié ce jour.</b><span>Les interventions apparaissent ici dès qu'elles sont posées.</span></div>`;
  if (!first && !reduce) $$(".evt, .empty", evts).forEach((e, k) => e.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 320, delay: k * 50, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
}

/* ---------- Synoptique ---------- */
const syn = $("#syn");
const W = 166, H = 58;
const defs = svgEl("defs", {}, syn);
const grad = svgEl("linearGradient", { id: "beamG", x1: "0", x2: "1" }, defs);
[["0", 0], [".5", .55], ["1", 0]].forEach(([o, a]) => svgEl("stop", { offset: o, "stop-color": "#ffd6c2", "stop-opacity": a }, grad));
[["Extérieur", 20, 230], ["Cœur", 240, 570], ["Bâtiments", 590, 880], ["Services", 900, 1185]].forEach(([t, x0, x1]) => {
  svgEl("rect", { class: "zone", x: x0, y: 18, width: x1 - x0, height: 440, rx: 14 }, syn);
  svgEl("text", { class: "zlabel", x: x0 + 14, y: 40 }, syn).textContent = t;
});
const gLinks = svgEl("g", {}, syn), gPulse = svgEl("g", {}, syn), gNodes = svgEl("g", {}, syn);
function path(a, b, bend = 0) {
  const A = byId[a], B = byId[b];
  const dx = B.x - A.x, dy = B.y - A.y;
  if (Math.abs(dx) >= Math.abs(dy) * .9) {
    const s = Math.sign(dx) || 1, x1 = A.x + s * W / 2, x2 = B.x - s * W / 2, mx = (x1 + x2) / 2;
    return `M${x1} ${A.y} C${mx} ${A.y + bend} ${mx} ${B.y + bend} ${x2} ${B.y}`;
  }
  const s = Math.sign(dy) || 1, y1 = A.y + s * H / 2, y2 = B.y - s * H / 2, my = (y1 + y2) / 2;
  return `M${A.x} ${y1} C${A.x} ${my} ${B.x} ${my} ${B.x} ${y2}`;
}
LINKS.forEach((L, i) => {
  const layer = LAYERS.find(x => x.id === L.l);
  L.id = "lk" + i;
  L.el = svgEl("path", { class: "link" + (L.bad ? " bad" : ""), id: L.id, d: path(L.a, L.b, L.bend), style: `--c:${layer.c}` }, gLinks);
  if (!L.bad) {
    L.pulse = svgEl("circle", { class: "pulse", r: 4, style: `--c:${layer.c}` }, gPulse);
    const am = svgEl("animateMotion", { dur: L.speed + "s", repeatCount: "indefinite", begin: (i * .37 % 2).toFixed(2) + "s" }, L.pulse);
    svgEl("mpath", { href: "#" + L.id }, am);
  }
});
NODES.forEach(n => {
  const c = CAT[n.cat];
  const g = svgEl("g", { class: "node", tabindex: 0, role: "button", "data-id": n.id, transform: `translate(${n.x - W / 2} ${n.y - H / 2})`, "aria-label": `${n.name}, ${n.ip}${n.state === "crit" ? ", en erreur" : n.state === "warn" ? ", à surveiller" : ", nominal"}. Ouvrir la fiche` }, gNodes);
  svgEl("rect", { class: "box", width: W, height: H, rx: 16 }, g);
  svgEl("rect", { class: "chip", x: 9, y: 9, width: 40, height: 40, rx: 10, style: `--bgc:${c.bg}` }, g);
  svgEl("text", { class: "mono-t", x: 29, y: 33, "text-anchor": "middle", style: `--c:${c.ink}` }, g).textContent = n.m;
  const nl = svgEl("text", { class: "nl", x: 58, y: 27 }, g); nl.textContent = n.name.split(" · ")[0];
  svgEl("text", { class: "ns", x: 58, y: 43 }, g).textContent = n.sub.length > 16 ? n.ip : n.sub;
  if (n.state) svgEl("circle", { class: "st", cx: W - 6, cy: 6, r: 6, fill: n.state === "crit" ? "var(--crit)" : "var(--warn)" }, g);
  n.el = g;
  g.addEventListener("pointerenter", () => isolate(n.id));
  g.addEventListener("pointerleave", () => isolate(null));
  g.addEventListener("focus", () => isolate(n.id));
  g.addEventListener("blur", () => isolate(null));
  g.addEventListener("click", () => openPanel(n.id));
  g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPanel(n.id); } });
});
const beam = svgEl("rect", { class: "beam", x: -160, y: 18, width: 160, height: 440, fill: "url(#beamG)" }, syn);
function neighbours(id) { return LINKS.filter(L => (L.a === id || L.b === id) && !L.el.classList.contains("off")); }
function isolate(id) {
  syn.classList.toggle("isolate", !!id);
  $$(".lit", syn).forEach(e => e.classList.remove("lit"));
  $$("#tb tr.lit").forEach(r => r.classList.remove("lit"));
  if (!id) return;
  byId[id].el.classList.add("lit");
  neighbours(id).forEach(L => { L.el.classList.add("lit"); L.pulse && L.pulse.classList.add("lit"); byId[L.a].el.classList.add("lit"); byId[L.b].el.classList.add("lit"); });
  const row = $(`#tb tr[data-id="${id}"]`); row && row.classList.add("lit");
}
/* Calques */
const layerBox = $("#layers"), legend = $("#legend");
LAYERS.forEach(l => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "tg"; b.style.setProperty("--c", l.c); b.setAttribute("aria-pressed", "true"); b.dataset.l = l.id;
  b.innerHTML = `<i aria-hidden="true"></i>${l.name}`;
  b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", String(on));
    LINKS.filter(L => L.l === l.id).forEach(L => { L.el.classList.toggle("off", !on); L.pulse && L.pulse.classList.toggle("off", !on); });
    const n = $$("button[aria-pressed=true]", layerBox).length;
    toast(on ? `Calque ${l.name} affiché` : `Calque ${l.name} masqué · ${n} calque${n > 1 ? "s" : ""} visible${n > 1 ? "s" : ""}`);
  });
  layerBox.appendChild(b);
  legend.insertAdjacentHTML("beforeend", `<span><i style="--c:${l.c}"></i>${l.name}</span>`);
});
legend.insertAdjacentHTML("beforeend", `<span><i class="bad"></i>Liaison en erreur</span><span>Les points lumineux suivent le sens du trafic, leur vitesse suit la charge.</span>`);
/* Fiche équipement */
const panel = $("#panel"), wrap = $("#synWrap"); let panelFor = null;
function openPanel(id, opts = {}) {
  const n = byId[id], c = CAT[n.cat];
  $$(".node.sel", syn).forEach(e => e.classList.remove("sel")); n.el.classList.add("sel");
  const nb = LINKS.filter(L => L.a === id || L.b === id).map(L => byId[L.a === id ? L.b : L.a]);
  const f = FINDINGS.find(x => x.node === id && !done.has(x.id) && x.sev !== "ok");
  panel.innerHTML = `<div class="panel-head"><span class="ic" style="--c:${c.ink}" aria-hidden="true">${n.m}</span><div><h3 id="pTitle">${n.name}</h3><span class="note">${c.name}</span></div><button class="x" type="button" aria-label="Fermer la fiche"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2 2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>
    <dl class="kv"><dt>Adresse</dt><dd>${n.ip}</dd><dt>VLAN</dt><dd>${n.vlan}</dd><dt>Disponibilité</dt><dd>${n.up}</dd></dl>
    <div class="meter" style="--c:${n.load > 80 ? "var(--crit)" : n.load > 60 ? "var(--warn)" : "var(--ok)"}"><span style="text-align:left;font-family:var(--display);color:var(--muted)">Charge</span><i style="--v:${n.load / 100}"></i><span>${n.load} %</span></div>
    ${f ? `<div class="f f-${f.sev}"><strong style="font-size:13px">${f.t}</strong></div>` : `<p class="note">Aucun point ouvert sur cet équipement.</p>`}
    <div><p class="navlbl" style="padding:0 0 8px">Relié à</p><div class="chips">${nb.map(x => `<button type="button" data-go="${x.id}">${x.name.split(" · ")[0]}</button>`).join("")}</div></div>
    <button class="btn sm" type="button" data-row="${id}">Voir dans le parc</button>`;
  panel.hidden = false; wrap.classList.add("has-panel"); panelFor = id;
  $(".x", panel).addEventListener("click", closePanel);
  $$("[data-go]", panel).forEach(b => b.addEventListener("click", () => openPanel(b.dataset.go, { focus: true })));
  $("[data-row]", panel).addEventListener("click", () => showRow(id));
  if (opts.focus !== false) requestAnimationFrame(() => $(".x", panel).focus({ preventScroll: true }));
  if (!reduce) requestAnimationFrame(() => $$(".meter i", panel).forEach(i => { const v = i.style.getPropertyValue("--v"); i.style.setProperty("--v", 0); requestAnimationFrame(() => requestAnimationFrame(() => i.style.setProperty("--v", v))); }));
}
function closePanel() {
  if (!panelFor) return; const id = panelFor; panelFor = null;
  panel.hidden = true; wrap.classList.remove("has-panel"); byId[id].el.classList.remove("sel"); byId[id].el.focus({ preventScroll: true });
}
panel.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); closePanel(); } });

/* ---------- Parc (tableau) ---------- */
const tb = $("#tb"); let sortK = "name", sortDir = 1, filt = "all";
const STATE = { crit: ["En erreur", "var(--crit)", 0], warn: ["À surveiller", "var(--warn)", 1], undefined: ["Nominal", "var(--ok)", 2] };
function stateOf(n) { const open = FINDINGS.filter(f => f.node === n.id && !done.has(f.id) && f.sev !== "ok"); if (!open.length) return undefined; return n.state || "warn"; }
function renderTable() {
  const q = $("#q").value.trim().toLowerCase();
  let rows = NODES.filter(n => (filt === "all" || (filt === "alert" ? stateOf(n) : n.kind === filt)) && (!q || [n.name, n.ip, n.vlan, CAT[n.cat].name, n.m].join(" ").toLowerCase().includes(q)));
  const key = n => sortK === "state" ? STATE[stateOf(n)][2] : sortK === "load" ? n.load : sortK === "cat" ? CAT[n.cat].name : sortK === "ip" ? n.ip.split(".").map(x => x.padStart(3, "0")).join(".") : n.name;
  rows.sort((a, b) => (key(a) > key(b) ? 1 : key(a) < key(b) ? -1 : 0) * sortDir);
  tb.innerHTML = rows.map(n => { const s = STATE[stateOf(n)], c = CAT[n.cat]; return `<tr data-id="${n.id}" class="${stateOf(n) === "crit" ? "bad" : ""}"><td><button class="row-btn" type="button" data-open="${n.id}"><b>${n.name}</b></button></td><td><span class="tag" style="--bgc:${c.bg};--ink-c:${c.ink}">${c.name}</span></td><td><span class="mono">${n.ip}</span></td><td><span class="state" style="--c:${s[1]}">${s[0]}</span></td><td><span class="mono">${n.load} %</span></td></tr>`; }).join("");
  $("#tbEmpty").hidden = rows.length > 0;
  $("#eqSub").textContent = rows.length === NODES.length ? `${NODES.length} équipements` : `${rows.length} sur ${NODES.length} équipements`;
}
tb.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) { openPanel(b.dataset.open); scrollTo($("#synoptique")); } });
tb.addEventListener("pointerover", e => { const r = e.target.closest("tr"); if (r) isolate(r.dataset.id); });
tb.addEventListener("pointerleave", () => isolate(null));
$("#q").addEventListener("input", renderTable);
$("#tbReset").addEventListener("click", () => { $("#q").value = ""; setFilter("all"); $("#q").focus(); });
function setFilter(f) { filt = f; $$("#eqFilter .tg").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === f))); renderTable(); }
$$("#eqFilter .tg").forEach(b => b.addEventListener("click", () => setFilter(b.dataset.f)));
$$("th[data-k]").forEach(th => $("button", th).addEventListener("click", () => {
  const k = th.dataset.k; sortDir = sortK === k ? -sortDir : 1; sortK = k;
  $$("th[data-k]").forEach(x => x.removeAttribute("aria-sort")); th.setAttribute("aria-sort", sortDir > 0 ? "ascending" : "descending"); renderTable();
}));
function showRow(id) {
  if (!$(`#tb tr[data-id="${id}"]`)) { $("#q").value = ""; setFilter("all"); }
  const r = $(`#tb tr[data-id="${id}"]`); scrollTo($("#equipements"));
  r.classList.remove("flash"); void r.offsetWidth; r.classList.add("flash"); $("button", r).focus({ preventScroll: true });
}

/* ---------- Constats : un seul état partagé par toute la page ---------- */
const flist = $("#findings");
function renderFindings() {
  const order = ["crit", "warn", "info", "ok"];
  const items = FINDINGS.slice().sort((a, b) => (done.has(a.id) - done.has(b.id)) || order.indexOf(a.sev) - order.indexOf(b.sev));
  flist.innerHTML = items.map(f => `<li class="f f-${f.sev}${done.has(f.id) ? " done" : ""}" data-id="${f.id}"><div><strong>${f.t}</strong><span class="sev">${done.has(f.id) ? "TRAITÉ" : SEV[f.sev][0]}</span><p>${f.d}</p><div class="f-acts"><button class="btn sm" type="button" data-locate="${f.node}">Situer</button>${f.sev !== "ok" ? `<button class="btn sm${done.has(f.id) ? "" : " dark"}" type="button" data-done="${f.id}">${done.has(f.id) ? "Rouvrir" : "Marquer traité"}</button>` : ""}</div></div></li>`).join("");
  const open = FINDINGS.filter(f => f.sev !== "ok" && !done.has(f.id));
  if (!open.length) flist.insertAdjacentHTML("afterbegin", `<li class="empty"><b>Plus rien à traiter.</b><span>Les nouveaux constats apparaîtront au prochain audit.</span></li>`);
  syncSummary(open);
}
flist.addEventListener("click", e => {
  const loc = e.target.closest("[data-locate]"), d = e.target.closest("[data-done]");
  if (loc) { scrollTo($("#synoptique")); openPanel(loc.dataset.locate); }
  if (d) {
    const id = d.dataset.done, was = done.has(id), f = FINDINGS.find(x => x.id === id);
    const li = d.closest("li");
    const apply = () => { was ? done.delete(id) : done.add(id); renderFindings(); renderTable(); const b = $(`[data-done="${id}"]`); b && b.focus({ preventScroll: true }); };
    if (!was && !reduce) { li.classList.add("leaving"); setTimeout(apply, 260); } else apply();
    if (!was) toast(`« ${f.t} » marqué traité`, { label: "Annuler", fn: () => { done.delete(id); renderFindings(); renderTable(); } });
  }
});
function syncSummary(open) {
  const crit = open.filter(f => f.sev === "crit").length, warn = open.filter(f => f.sev === "warn").length;
  const score = 100 - open.reduce((s, f) => s + SEV[f.sev][1], 0);
  countTo($("#score"), score, 1200);
  const C = 2 * Math.PI * 92; $("#ringVal").style.strokeDashoffset = String(C * (1 - score / 100));
  countTo($("#nAlert"), open.length, 600); countTo($("#nDeg"), crit, 600);
  $("#nDeg").nextElementSibling.textContent = crit > 1 ? "dégradés" : "dégradé";
  $("#nAlert").nextElementSibling.textContent = open.length > 1 ? "points ouverts" : "point ouvert";
  const nc = $("#navCount"); nc.textContent = open.length; nc.toggleAttribute("data-zero", !open.length); nc.setAttribute("aria-label", `${open.length} ouverts`);
  $("#alertBadge").textContent = `${open.length} ouvert${open.length > 1 ? "s" : ""}`;
  $("#alertList").innerHTML = open.length ? open.slice(0, 3).map(f => `<li>${f.t}</li>`).join("") : `<li>Aucun point ouvert</li>`;
  const title = $("#heroTitle"), text = $("#heroText"), link = $("#heroLink");
  if (crit) { title.innerHTML = `Le réseau est <em>au vert</em>, un lien à réparer`; text.textContent = "L'uplink du bâtiment C perd des trames depuis 13:40. Le reste du parc répond normalement."; link.hidden = false; }
  else if (open.length) { title.innerHTML = `Le réseau est <em>au vert</em>, ${open.length} point${open.length > 1 ? "s" : ""} à suivre`; text.textContent = "Plus aucune liaison en erreur. Il reste des échéances à surveiller, rien de bloquant."; link.hidden = true; }
  else { title.innerHTML = `Le réseau est <em>au vert</em>, rien à signaler`; text.textContent = "Tous les constats de l'audit sont traités. Prochain relevé complet à 18:00."; link.hidden = true; }
  $("#context").textContent = `Lycée des Tilleuls (établissement fictif) · audit de 14:02 → 14:09 · ${open.length ? `${open.length} point${open.length > 1 ? "s" : ""} demande${open.length > 1 ? "nt" : ""} ton attention` : "rien ne demande ton attention"}`;
  const swc = byId.swc, bad = LINKS.find(L => L.bad);
  const fixed = !open.some(f => f.node === "swc");
  bad.el.classList.toggle("bad", !fixed);
  if (fixed && !bad.pulse) { bad.pulse = svgEl("circle", { class: "pulse", r: 4, style: "--c:var(--cat-blue)" }, gPulse); const am = svgEl("animateMotion", { dur: "2s", repeatCount: "indefinite" }, bad.pulse); svgEl("mpath", { href: "#" + bad.id }, am); if (syn.classList.contains("paused")) syn.pauseAnimations(); }
  if (!fixed && bad.pulse) { bad.pulse.remove(); bad.pulse = null; }
  NODES.forEach(n => { const st = $(".st", n.el); const s = stateOf(n); if (st) st.style.display = s ? "" : "none"; });
  swc.sub = fixed ? "10.0.3.2" : "uplink en erreur"; $(".ns", swc.el).textContent = swc.sub;
  if (panelFor) openPanel(panelFor, { focus: false });
}
$("#heroLink").addEventListener("click", () => { scrollTo($("#synoptique")); openPanel("swc"); });

/* ---------- Onglets (motif APG, flèches) ---------- */
const tabs = $$('[role="tab"]'); let bakLoaded = 0;
function selectTab(t) {
  tabs.forEach(x => { const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !on; });
  if (t.id === "tab-bak" && bakLoaded < 2) loadBackups();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => selectTab(t));
  t.addEventListener("keydown", e => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; let n = null;
    if (k) n = tabs[(i + k + tabs.length) % tabs.length]; else if (e.key === "Home") n = tabs[0]; else if (e.key === "End") n = tabs[tabs.length - 1];
    if (n) { e.preventDefault(); n.focus(); selectTab(n); }
  });
});
/* Sauvegardes : chargement, puis erreur au premier essai (NAS lent), puis données. Démonstration des trois états. */
function loadBackups() {
  const p = $("#tp-bak"); bakLoaded = 1;
  p.setAttribute("aria-busy", "true");
  p.innerHTML = `<p class="sr">Chargement de l'historique des sauvegardes</p><div class="skel" aria-hidden="true"><i></i><i></i><i></i></div>`;
  const fail = !p.dataset.tried; p.dataset.tried = "1";
  setTimeout(() => {
    p.removeAttribute("aria-busy");
    if (fail) { bakLoaded = 0; p.innerHTML = `<div class="err" role="alert"><b>Le NAS n'a pas répondu.</b><span>Délai de 5 s dépassé sur 10.0.10.20. L'historique reste disponible localement sur l'appareil.</span><button class="btn sm" type="button" id="bakRetry">Réessayer</button></div>`; $("#bakRetry").addEventListener("click", loadBackups); return; }
    bakLoaded = 2;
    p.innerHTML = `<ul class="refs">${[["Cette nuit", "Locale · 1,8 To · 41 min", "ok"], ["Hier", "Locale · 1,8 To · 39 min", "ok"], ["Il y a 3 jours", "Hors site · 212 Go · 2 h 02", "warn"], ["Il y a 4 jours", "Locale · 1,7 To · 44 min", "ok"]].map(([a, b, s]) => `<li class="ref"><span class="state" style="--c:var(--${s})">${s === "ok" ? "Réussie" : "Ancienne"}</span><span>${a}</span><span class="mono">${b}</span></li>`).join("")}</ul>`;
  }, reduce ? 300 : 900);
}

/* ---------- Plan d'adressage ---------- */
const REFS = [["10", "Administration", "10.0.2.0/24"], ["20", "Pédagogie", "10.0.1.0/23"], ["30", "Wi-Fi élèves", "10.0.32.0/21"], ["40", "Invités", "172.16.40.0/22"], ["99", "Gestion", "10.0.0.0/26"], ["250", "Accès distant", "10.0.250.0/28"]];
$("#refs").innerHTML = REFS.map(([v, n, c]) => `<li class="ref"><span class="mono">VLAN ${v}</span><span>${n}<br><span class="mono" style="color:var(--muted)">${c}</span></span><button class="copy" type="button" data-copy="${c}" aria-label="Copier ${c}">Copier</button></li>`).join("");
$("#refs").addEventListener("click", async e => {
  const b = e.target.closest("[data-copy]"); if (!b) return;
  let okc = false;
  try { await navigator.clipboard.writeText(b.dataset.copy); okc = true; } catch {
    const t = document.createElement("textarea"); t.value = b.dataset.copy; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select();
    try { okc = document.execCommand("copy"); } catch {} t.remove();
  }
  if (okc) { b.textContent = "Copié"; b.classList.add("done"); setTimeout(() => { b.textContent = "Copier"; b.classList.remove("done"); }, 1600); toast(`${b.dataset.copy} copié`); }
  else toast("Copie refusée par le navigateur. Sélectionnez l'adresse à la main.");
});

/* ---------- Audit : un faisceau de lumière balaie le synoptique ---------- */
const auditBtn = $("#auditBtn"); let lastAudit = Date.now();
auditBtn.addEventListener("click", () => {
  if (auditBtn.getAttribute("aria-busy") === "true") return;
  auditBtn.setAttribute("aria-busy", "true"); auditBtn.disabled = true; $("span:last-child", auditBtn).textContent = "Audit en cours";
  const ms = reduce ? 400 : 1800;
  if (!reduce) {
    beam.style.opacity = 1;
    beam.animate([{ transform: "translateX(0)" }, { transform: "translateX(1360px)" }], { duration: ms, easing: "cubic-bezier(.45,.05,.35,1)" }).onfinish = () => { beam.style.opacity = 0; };
    NODES.forEach(n => setTimeout(() => { n.el.classList.add("scan"); setTimeout(() => n.el.classList.remove("scan"), 380); }, ms * ((n.x + 80) / 1360)));
  }
  setTimeout(() => {
    auditBtn.removeAttribute("aria-busy"); auditBtn.disabled = false; $("span:last-child", auditBtn).textContent = "Lancer un audit";
    lastAudit = Date.now(); tick();
    const t = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    $("#heroPill").textContent = `Audit de ${t} · ${NODES.length} équipements`;
    const wan = 380 + Math.round(Math.random() * 70); countTo($("#wan"), wan, 700);
    toast(`Audit terminé à ${t} · ${NODES.length} équipements vérifiés`);
  }, ms);
});
function tick() { const s = Math.round((Date.now() - lastAudit) / 1000); $("#since").textContent = s < 5 ? "dernier relevé à l'instant" : s < 60 ? `dernier relevé il y a ${s} s` : `dernier relevé il y a ${Math.floor(s / 60)} min`; }
setInterval(tick, 5000);

/* ---------- Réglages : surfaces opaques, flux figés ---------- */
const surfaceBtn = $("#surfaceBtn"), motionBtn = $("#motionBtn");
function setSurface(solid, save) { root.dataset.surface = solid ? "solid" : "glass"; surfaceBtn.setAttribute("aria-pressed", String(solid)); if (save) store.set("lumera.surface", solid ? "solid" : "glass"); }
function setPaused(p, save) {
  syn.classList.toggle("paused", p); motionBtn.setAttribute("aria-pressed", String(p));
  try { p ? syn.pauseAnimations() : syn.unpauseAnimations(); } catch {}
  $$(".dot.live").forEach(d => d.style.animationPlayState = p ? "paused" : "");
  if (save) store.set("lumera.motion", p ? "paused" : "live");
}
surfaceBtn.addEventListener("click", () => { const v = surfaceBtn.getAttribute("aria-pressed") !== "true"; setSurface(v, true); toast(v ? "Surfaces opaques activées" : "Verre dépoli rétabli"); });
motionBtn.addEventListener("click", () => { const v = motionBtn.getAttribute("aria-pressed") !== "true"; setPaused(v, true); toast(v ? "Flux figés" : "Flux animés"); });
setSurface(store.get("lumera.surface") === "solid");
setPaused(reduce || store.get("lumera.motion") === "paused");

/* ---------- Navigation : scroll-spy et pastille à ressort ---------- */
const menu = $(".menu"), pill = $(".menu-pill"), links = $$(".menu a");
function movePill(a) { links.forEach(l => l.setAttribute("aria-current", String(l === a))); pill.style.setProperty("--y", a.offsetTop + "px"); pill.style.height = a.offsetHeight + "px"; }
const spy = new IntersectionObserver(es => {
  const vis = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
  if (vis) { const a = links.find(l => l.dataset.spy === vis.target.id); a && movePill(a); }
}, { rootMargin: "-10% 0px -60% 0px" });
links.forEach(l => { const t = document.getElementById(l.dataset.spy); t && spy.observe(t); });
movePill(links[0]);
const side = $("#side"), menuBtn = $("#menuBtn");
function setMenu(open) { side.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", String(open)); menuBtn.textContent = open ? "Fermer" : "Menu"; if (open) $("a", side).focus(); }
menuBtn.addEventListener("click", () => setMenu(!side.classList.contains("open")));
side.addEventListener("click", e => { if (e.target.closest("a") && side.classList.contains("open")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && side.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });

/* ---------- Palette de commandes ---------- */
const dlg = $("#cmd"), cq = $("#cmdQ"), cl = $("#cmdList"); let sel = 0, results = [], opener = null;
const ACTIONS = [
  ...[["apercu", "Vue d'ensemble"], ["synoptique", "Synoptique réseau"], ["equipements", "Parc surveillé"], ["constats", "Points d'attention"], ["plan", "Plan réseau"]].map(([id, n]) => ({ n, k: "section", run: () => scrollTo(document.getElementById(id)) })),
  ...NODES.map(n => ({ n: n.name, k: n.ip, run: () => { scrollTo($("#synoptique")); openPanel(n.id); } })),
  { n: "Lancer un audit", k: "action", run: () => auditBtn.click() },
  { n: "Basculer les surfaces opaques", k: "réglage", run: () => surfaceBtn.click() },
  { n: "Figer ou animer les flux", k: "réglage", run: () => motionBtn.click() },
  { n: "Rejouer l'ouverture", k: "démo", run: () => dawn(true) }
];
function openCmd() { opener = document.activeElement; cq.value = ""; renderCmd(); dlg.showModal(); cq.focus(); }
function renderCmd() {
  const q = cq.value.trim().toLowerCase(); results = ACTIONS.filter(a => !q || (a.n + " " + a.k).toLowerCase().includes(q)).slice(0, 9); sel = 0;
  cl.innerHTML = results.length ? results.map((a, i) => `<li role="option" id="opt${i}" aria-selected="${i === 0}" data-i="${i}">${a.n}<span>${a.k}</span></li>`).join("") : `<li role="option" aria-disabled="true" aria-selected="false">Aucun résultat pour « ${q.replace(/[<>&"]/g, "")} »</li>`;
  cq.setAttribute("aria-activedescendant", results.length ? "opt0" : "");
}
function moveSel(d) { if (!results.length) return; sel = (sel + d + results.length) % results.length; $$("li", cl).forEach((li, i) => li.setAttribute("aria-selected", String(i === sel))); cq.setAttribute("aria-activedescendant", "opt" + sel); $("#opt" + sel).scrollIntoView({ block: "nearest" }); }
function runSel(i = sel) { const a = results[i]; if (!a) return; dlg.close(); a.run(); }
cq.addEventListener("input", renderCmd);
cq.addEventListener("keydown", e => { if (e.key === "ArrowDown") { e.preventDefault(); moveSel(1); } else if (e.key === "ArrowUp") { e.preventDefault(); moveSel(-1); } else if (e.key === "Enter") { e.preventDefault(); runSel(); } });
cl.addEventListener("click", e => { const li = e.target.closest("li[data-i]"); li && runSel(+li.dataset.i); });
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => { if (opener && document.contains(opener) && !panelFor) opener.focus({ preventScroll: true }); });
$$("[data-cmd-open]").forEach(b => b.addEventListener("click", openCmd));
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); dlg.open ? dlg.close() : openCmd(); }
  else if (e.key === "/" && !dlg.open && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openCmd(); }
  else if (e.key === "Escape" && panelFor && !dlg.open) closePanel();
});

/* ---------- Reflet spéculaire : la lumière suit le pointeur sur le verre ---------- */
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) {
  let raf = 0, last;
  document.addEventListener("pointermove", e => {
    last = e; if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; const g = last.target.closest && last.target.closest(".glass"); if (!g) return; const r = g.getBoundingClientRect(); g.style.setProperty("--mx", last.clientX - r.left + "px"); g.style.setProperty("--my", last.clientY - r.top + "px"); });
  }, { passive: true });
}

/* ---------- Lever de lumière : ouverture chorégraphiée, jamais bloquante ---------- */
function dawn(force) {
  const rises = $$(".rise").filter(e => e.offsetParent !== null || getComputedStyle(e).position === "fixed");
  rises.sort((a, b) => { const A = a.getBoundingClientRect(), B = b.getBoundingClientRect(); return (A.left + A.top * 1.4) - (B.left + B.top * 1.4); });
  rises.forEach((e, i) => e.style.setProperty("--i", Math.min(i, 12)));
  if (reduce) return finishDawn();
  root.classList.remove("dawn-run"); void root.offsetWidth; root.classList.add("dawn-run");
  const ring = $("#ringVal"); ring.style.transition = "none"; ring.style.strokeDashoffset = String(2 * Math.PI * 92); void ring.getBoundingClientRect(); ring.style.transition = "";
  const sc = $("#score"); sc._tok = (sc._tok || 0) + 1; sc.dataset.v = 0; sc.textContent = "0";
  $$(".stat .meter i").forEach(i => { i.dataset.v = i.dataset.v || i.style.getPropertyValue("--v"); i.style.setProperty("--v", 0); });
  setTimeout(finishDawn, force ? 450 : 520);
  setTimeout(() => root.classList.remove("dawn-run"), 2600);
}
function finishDawn() {
  $$(".stat .meter i").forEach(i => { if (i.dataset.v) i.style.setProperty("--v", i.dataset.v); });
  $$("[data-count]").forEach(el => { const v = parseInt(el.textContent.replace(/\D/g, ""), 10) || 0; el.dataset.v = 0; countTo(el, v, 1100); });
  renderFindings();
}
renderTable();
renderFindings();
dawn();
})();
