/* ==========================================================================
   Carbone UI : comportement du prototype (aucune dépendance)
   Un seul état partagé : créer, régler ou archiver une fiche met à jour le
   chiffre focal, le registre, la répartition, le journal et l'onglet Clients.
   ========================================================================== */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const eur = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const pct = new Intl.NumberFormat("fr-FR", { style: "percent", maximumFractionDigits: 1, signDisplay: "always" });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const now = new Date();
  const dayFmt = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  const monFmt = new Intl.DateTimeFormat("fr-FR", { month: "short" });
  const monYFmt = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" });
  const hhmm = d => d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

  /* ---------------- Données de démonstration (fictives) ---------------- */
  const PLANS = { "Essentiel": 290, "Pro": 690, "Équipe": 1450 };
  const PLAN_ORDER = ["Essentiel", "Pro", "Équipe"];
  const STATUS = { actif: "Actif", essai: "Essai", retard: "En retard", archive: "Archivé" };
  const SEED_CLIENTS = [
    ["Brasserie Lacombe", "compta@brasserie-lacombe.example", "Pro", "retard", 6, "mars 2025"],
    ["Atelier Ferrand", "bonjour@atelier-ferrand.example", "Essentiel", "actif", 0, "janvier 2026"],
    ["Cabinet Vasseur", "admin@cabinet-vasseur.example", "Équipe", "actif", 1, "septembre 2024"],
    ["Imprimerie du Port", "facturation@imprimerie-du-port.example", "Pro", "actif", 2, "juin 2025"],
    ["Maison Delorme", "contact@maison-delorme.example", "Essentiel", "essai", 0, "novembre 2026"],
    ["Studio Ondine", "hello@studio-ondine.example", "Pro", "essai", 3, "novembre 2026"],
    ["Transports Giraud", "gestion@transports-giraud.example", "Équipe", "retard", 12, "février 2025"],
    ["Librairie Le Marque-page", "librairie@le-marque-page.example", "Essentiel", "actif", 5, "avril 2026"],
    ["Fromagerie Arnaud", "compta@fromagerie-arnaud.example", "Pro", "actif", 0, "octobre 2025"],
    ["Clinique vétérinaire des Tilleuls", "accueil@cv-tilleuls.example", "Pro", "actif", 4, "mai 2025"],
    ["Agence Nordet", "studio@agence-nordet.example", "Équipe", "actif", 1, "décembre 2024"],
    ["Menuiserie Paulin", "devis@menuiserie-paulin.example", "Essentiel", "retard", 21, "août 2025"],
    ["Collectif Hélice", "equipe@collectif-helice.example", "Pro", "essai", 2, "novembre 2026"],
    ["Pharmacie Saint-Clair", "direction@pharmacie-saint-clair.example", "Essentiel", "actif", 9, "juillet 2026"],
  ];
  const SEED_TASKS = [
    ["Relancer la facture impayée", "Menuiserie Paulin", "21 jours de retard", true],
    ["Appeler pour le règlement en attente", "Transports Giraud", "12 jours de retard", true],
    ["Préparer la fin d'essai", "Maison Delorme", "essai terminé dans 10 jours", false],
    ["Valider le passage en offre Équipe", "Agence Nordet", "demande reçue hier", false],
    ["Répondre sur l'export comptable", "Imprimerie du Port", "question reçue ce matin", false],
  ];
  const seedClients = () => SEED_CLIENTS.map(([name, email, plan, status, seen, since], i) => ({
    id: "C-" + String(i + 1).padStart(3, "0"), name, email, plan, status, seen, since, mrr: PLANS[plan],
    notes: i === 0 ? [{ t: "Prélèvement refusé le 28 novembre, la banque a changé. Nouveau mandat demandé.", d: "28 novembre" }] : [],
  }));
  const seedTasks = () => SEED_TASKS.map(([t, who, m, late], i) => ({ id: "T" + i, t, who, m, late }));

  // Journal : jours relatifs à aujourd'hui (0 = aujourd'hui)
  const LOG = [
    [0, [["09:42", "paiement", "<strong>Fromagerie Arnaud</strong> a réglé la facture F-2026-131, 690 €"],
         ["09:15", "compte", "<strong>Studio Ondine</strong> a invité deux personnes dans son espace"],
         ["08:58", "equipe", "Le modèle de relance a été modifié"],
         ["08:31", "paiement", "Prélèvement refusé pour <strong>Brasserie Lacombe</strong>, 690 €"]]],
    [1, [["17:20", "compte", "<strong>Maison Delorme</strong> a démarré un essai"],
         ["15:02", "paiement", "<strong>Cabinet Vasseur</strong> a réglé la facture F-2026-129, 1 450 €"],
         ["11:47", "equipe", "Nouvel accès Support ajouté à l'équipe"],
         ["10:05", "compte", "<strong>Agence Nordet</strong> demande le passage en offre Équipe"]]],
    [2, [["16:40", "paiement", "<strong>Atelier Ferrand</strong> a réglé la facture F-2026-127, 290 €"],
         ["14:12", "compte", "<strong>Collectif Hélice</strong> a importé ses contacts"],
         ["09:30", "equipe", "Export comptable de novembre généré"]]],
  ];
  const LOG_MORE = [
    [[3, [["18:05", "paiement", "<strong>Pharmacie Saint-Clair</strong> a réglé la facture F-2026-124, 290 €"],
          ["10:22", "compte", "<strong>Collectif Hélice</strong> a démarré un essai"]]],
     [4, [["15:48", "equipe", "Les relances automatiques passent à J+5"],
          ["09:12", "paiement", "<strong>Imprimerie du Port</strong> a réglé la facture F-2026-121, 690 €"]]]],
    [[5, [["16:30", "compte", "<strong>Studio Ondine</strong> a démarré un essai"],
          ["11:00", "paiement", "<strong>Agence Nordet</strong> a réglé la facture F-2026-118, 1 450 €"]]],
     [6, [["14:44", "equipe", "Création de l'espace Atelier Démo"]]]],
  ];

  /* ---------------- État et persistance ---------------- */
  const KEY_S = "carbone-ui", KEY_D = "carbone-ui-data";
  const DEFAULT_PROFILE = { name: "Alex Morel", email: "alex@atelier-demo.example", role: "Administration" };
  const read = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) || f; } catch { return f; } };
  let S = read(KEY_S, {});
  let D = read(KEY_D, null) || { clients: seedClients(), tasks: seedTasks(), extra: [], seq: SEED_CLIENTS.length };
  const saveS = () => { try { localStorage.setItem(KEY_S, JSON.stringify(S)); } catch {} };
  const saveD = () => { try { localStorage.setItem(KEY_D, JSON.stringify(D)); } catch {} };
  const profile = () => ({ ...DEFAULT_PROFILE, ...(S.profile || {}) });

  const paying = () => D.clients.filter(c => c.status === "actif" || c.status === "retard");
  const mrrNow = () => paying().reduce((a, c) => a + c.mrr, 0);
  const lateCount = () => D.clients.filter(c => c.status === "retard").length;
  const byId = id => D.clients.find(c => c.id === id);

  /* ---------------- Retours : toasts et journal ---------------- */
  const toasts = $("#toasts");
  function toast(msg, action) {
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span>${msg}</span>`;
    let timer;
    const kill = () => { clearTimeout(timer); el.classList.add("out"); setTimeout(() => el.remove(), reduce.matches ? 0 : 260); };
    if (action) {
      const b = document.createElement("button");
      b.className = "btn"; b.type = "button"; b.textContent = action.label;
      b.addEventListener("click", () => { action.run(); kill(); });
      el.append(b);
    }
    toasts.append(el);
    while (toasts.children.length > 3) toasts.firstElementChild.remove();
    timer = setTimeout(kill, action ? 6500 : 4200);
    el.addEventListener("mouseenter", () => clearTimeout(timer));
    el.addEventListener("mouseleave", () => { timer = setTimeout(kill, 2500); });
  }
  function logEvent(k, html) {
    D.extra.unshift({ t: hhmm(new Date()), k, html });
    D.extra = D.extra.slice(0, 20);
    saveD(); renderRecent(); renderLog();
  }

  /* ---------------- Mise en registre (impression) ---------------- */
  let printTimer;
  function print(scope, first) {
    if (reduce.matches || !scope) return;
    const els = $$("[data-print]", scope).filter(e => e.offsetParent !== null || e === scope);
    els.forEach((e, i) => e.style.setProperty("--i", i));
    root.style.setProperty("--print-d", first ? "760ms" : "520ms");
    root.style.setProperty("--print-step", first ? "90ms" : "45ms");
    root.classList.remove("printing"); void root.offsetWidth; root.classList.add("printing");
    clearTimeout(printTimer);
    printTimer = setTimeout(() => root.classList.remove("printing"), (first ? 1000 : 760) + els.length * (first ? 90 : 45));
  }

  /* ---------------- Face, pigment, forme, densité ---------------- */
  function applyLook() {
    const set = (k, v, def) => (v && v !== def ? (root.dataset[k] = v) : delete root.dataset[k]);
    root.dataset.theme = S.theme || "copie";
    set("pigment", S.pigment, "carbone");
    set("shape", S.shape, "net");
    set("density", S.density, "confortable");
    $$(".face button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.face === root.dataset.theme)));
    for (const [name, val, def] of [["pigment", S.pigment, "carbone"], ["shape", S.shape, "net"], ["density", S.density, "confortable"], ["theme", S.theme, "copie"]]) {
      const r = $(`input[name="${name}"][value="${val || def}"]`); if (r) r.checked = true;
    }
    renderTokens();
  }
  function setTheme(t) {
    if (t === (root.dataset.theme || "copie")) return;
    S.theme = t; saveS();
    if (document.startViewTransition && !reduce.matches) document.startViewTransition(applyLook);
    else applyLook();
  }
  $$(".face button").forEach(b => b.addEventListener("click", () => setTheme(b.dataset.face)));
  $("#faceFlip").addEventListener("click", () => setTheme(root.dataset.theme === "carbone" ? "copie" : "carbone"));
  // Sans choix enregistré, on suit le système.
  if (!S.theme) S.theme = matchMedia("(prefers-color-scheme: dark)").matches ? "carbone" : "copie";

  /* ---------------- Navigation (hash) ---------------- */
  const VIEWS = { apercu: "Vue d'ensemble", clients: "Clients", journal: "Journal", reglages: "Réglages" };
  let current = null;
  function placeTab() {
    const a = $(".tabs a[aria-current='page']");
    const nav = $(".tabs");
    nav.classList.toggle("has-active", !!a);
    if (!a) return;
    nav.style.setProperty("--tab-y", a.offsetTop + "px");
    nav.style.setProperty("--tab-x", a.parentElement.offsetLeft + "px");
    nav.style.setProperty("--tab-w", a.parentElement.offsetWidth + "px");
  }
  function route(first) {
    const raw = decodeURIComponent(location.hash.slice(1));
    let [path, query] = raw.split("?");
    let [view, sub] = (path || "apercu").split("/");
    if (!VIEWS[view]) view = "apercu";
    const params = new URLSearchParams(query || "");
    const changed = view !== current;
    if (changed) {
      $$(".view").forEach(v => (v.hidden = v.dataset.view !== view));
      $$(".tabs a").forEach(a => a.dataset.route === view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
      $("#crumbHere").textContent = VIEWS[view];
      document.title = `${VIEWS[view]} · Atelier Démo · Carbone UI`;
      placeTab();
      current = view;
    }
    if (view === "clients" && params.get("f")) setFilter(params.get("f"));
    if (view === "apercu" && changed) requestAnimationFrame(() => drawChart(true));
    if (changed) {
      print($(`.view[data-view="${view}"]`), first);
      if (!first) { const h = $(`.view[data-view="${view}"] h1`); h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); window.scrollTo(0, 0); }
    }
    if (view === "reglages" && sub) {
      const target = $("#set-" + sub);
      if (target) { setToc(sub); setTimeout(() => target.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" }), changed ? 60 : 0); }
    }
  }
  addEventListener("hashchange", () => route(false));
  addEventListener("resize", placeTab);

  /* ---------------- 01 · Vue d'ensemble ---------------- */
  const today = $("#today");
  today.dateTime = now.toISOString().slice(0, 10);
  today.textContent = dayFmt.format(now).replace(/^./, c => c.toUpperCase());

  const GROWTH = [0.62, 0.66, 0.71, 0.7, 0.74, 0.79, 0.81, 0.86, 0.84, 0.9, 0.95, 1];
  const chartState = { range: 12, data: null, idx: null };
  function series() {
    const m = mrrNow();
    return GROWTH.map((g, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (11 - i), 1);
      return { v: i === 11 ? m : Math.round((m * g) / 10) * 10, d };
    });
  }
  function renderOverview(reprint) {
    const m = mrrNow(), s = series(), prev = s[10].v;
    const fig = $("#mrr");
    fig.textContent = eur.format(m);
    if (reprint && !reduce.matches) { fig.classList.remove("reprint"); void fig.offsetWidth; fig.classList.add("reprint"); }
    const delta = prev ? (m - prev) / prev : 0;
    $("#mrrDelta").innerHTML = `<b class="${delta < 0 ? "down" : ""}">${pct.format(delta)}</b><span>par rapport à ${monYFmt.format(s[10].d)}</span>`;
    const pay = paying();
    $("#lgActive").textContent = pay.length;
    $("#lgTrial").textContent = D.clients.filter(c => c.status === "essai").length;
    $("#lgAvg").textContent = eur.format(pay.length ? Math.round(m / pay.length) : 0);
    const late = lateCount();
    $("#lgLate").textContent = late;
    $("#lateLink").hidden = !late;
    $("#navDue").textContent = late || "";
    $("#navDue").title = late ? `${late} facture(s) en retard` : "";
    renderMix();
    chartState.data = s;
  }

  // Graphique : SVG dessiné à la taille réelle (le texte n'est jamais déformé)
  const chart = $("#chart"), svg = $("#chartSvg"), tip = $("#chartTip");
  const PAD = { l: 52, r: 14, t: 18, b: 30 };
  let geo = null;
  function drawChart(animate) {
    if (!chart.offsetParent) return;
    const data = (chartState.data || series()).slice(-chartState.range);
    const W = chart.clientWidth, H = chart.clientHeight;
    if (!W) return;
    const max = Math.max(...data.map(p => p.v)) * 1.1 || 1;
    const min = 0;
    const x = i => PAD.l + (i * (W - PAD.l - PAD.r)) / (data.length - 1);
    const y = v => PAD.t + (1 - (v - min) / (max - min)) * (H - PAD.t - PAD.b);
    geo = { data, x, y, W, H };
    const ticks = [0, 0.5, 1].map(f => Math.round((max * f) / 1000) * 1000);
    const k = v => (v >= 1000 ? `${(v / 1000).toLocaleString("fr-FR")} k€` : `${v} €`);
    const pts = data.map((p, i) => `${x(i).toFixed(1)},${y(p.v).toFixed(1)}`);
    const line = "M" + pts.join(" L");
    const area = `${line} L${x(data.length - 1).toFixed(1)},${y(0)} L${x(0)},${y(0)} Z`;
    const every = Math.max(1, Math.ceil(46 / ((W - PAD.l - PAD.r) / (data.length - 1))));
    const labels = data.map((p, i) => ((data.length - 1 - i) % every) ? "" :
      `<text class="axis" x="${x(i)}" y="${H - 8}" text-anchor="middle">${monFmt.format(p.d).replace(".", "")}</text>`).join("");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML =
      ticks.map(t => `<line class="grid-l" x1="${PAD.l}" x2="${W - PAD.r}" y1="${y(t)}" y2="${y(t)}"/><text class="axis" x="${PAD.l - 10}" y="${y(t) + 4}" text-anchor="end">${k(t)}</text>`).join("") +
      `<path class="area${animate ? " draw" : ""}" d="${area}"/>` +
      `<line class="base" x1="${PAD.l}" x2="${W - PAD.r}" y1="${y(0)}" y2="${y(0)}"/>` +
      `<path class="line${animate && !reduce.matches ? " draw" : ""}" d="${line}" pathLength="1"/>` +
      `<circle class="last" cx="${x(data.length - 1)}" cy="${y(data.at(-1).v)}" r="5"/>` +
      labels +
      `<g id="cursor" hidden><line class="cur-l" y1="${PAD.t}" y2="${y(0)}"/><circle class="cur-d" r="5"/></g>`;
    if (chartState.idx != null) showCursor(Math.min(chartState.idx, data.length - 1), false);
  }
  function showCursor(i, speak) {
    if (!geo) return;
    chartState.idx = i;
    const p = geo.data[i], cx = geo.x(i), cy = geo.y(p.v), g = $("#cursor");
    g.hidden = false;
    $("line", g).setAttribute("x1", cx); $("line", g).setAttribute("x2", cx);
    $("circle", g).setAttribute("cx", cx); $("circle", g).setAttribute("cy", cy);
    tip.hidden = false;
    tip.innerHTML = `<b>${eur.format(p.v)}</b>${monYFmt.format(p.d)}`;
    const half = tip.offsetWidth / 2;
    tip.style.left = Math.min(Math.max(cx, half), geo.W - half) + "px";
    tip.style.top = cy - 10 + "px";
    if (speak) $("#chartLive").textContent = `${monYFmt.format(p.d)} : ${eur.format(p.v)}`;
  }
  function hideCursor() { chartState.idx = null; tip.hidden = true; const g = $("#cursor"); if (g) g.hidden = true; }
  chart.addEventListener("pointermove", e => {
    if (!geo) return;
    const r = chart.getBoundingClientRect(), px = e.clientX - r.left;
    const step = (geo.W - PAD.l - PAD.r) / (geo.data.length - 1);
    showCursor(Math.max(0, Math.min(geo.data.length - 1, Math.round((px - PAD.l) / step))), false);
  });
  chart.addEventListener("pointerleave", () => { if (document.activeElement !== chart) hideCursor(); });
  chart.addEventListener("focus", () => showCursor(geo ? geo.data.length - 1 : 0, true));
  chart.addEventListener("blur", hideCursor);
  chart.addEventListener("keydown", e => {
    if (!geo) return;
    const n = geo.data.length, i = chartState.idx ?? n - 1;
    const to = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); showCursor(Math.max(0, Math.min(n - 1, to)), true);
  });
  $$("[data-range]").forEach(b => b.addEventListener("click", () => {
    chartState.range = +b.dataset.range; chartState.idx = null; tip.hidden = true;
    $$("[data-range]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    drawChart(true);
  }));
  new ResizeObserver(() => { if (!geo || geo.W !== chart.clientWidth || geo.H !== chart.clientHeight) drawChart(false); }).observe(chart);

  // Répartition par offre
  function renderMix() {
    const pay = D.clients.filter(c => c.status !== "archive");
    const total = pay.length || 1;
    const rows = PLAN_ORDER.map((p, i) => ({ p, i, n: pay.filter(c => c.plan === p).length }));
    const stack = $("#stack");
    stack.innerHTML = rows.map(r => `<span class="fill-${r.i}" data-p="${r.i}" style="flex:0 0 calc(${(r.n / total) * 100}% - 2px)"></span>`).join("");
    stack.setAttribute("aria-label", "Comptes par offre : " + rows.map(r => `${r.p} ${r.n}`).join(", "));
    $("#legend").innerHTML = rows.map(r => `<li data-p="${r.i}"><span class="sw-mini fill-${r.i}" aria-hidden="true"></span><span class="lg-n">${r.p}</span><span class="lg-v">${r.n}</span><span class="lg-p">${Math.round((r.n / total) * 100)} % des comptes</span></li>`).join("");
  }
  $("#legend").addEventListener("pointerover", e => {
    const li = e.target.closest("li"); const st = $("#stack");
    $$("span", st).forEach(s => s.classList.toggle("on", !!li && s.dataset.p === li.dataset.p));
    st.classList.toggle("hl", !!li);
  });
  $("#legend").addEventListener("pointerleave", () => $("#stack").classList.remove("hl"));

  // À traiter
  function renderTasks() {
    const ul = $("#tasks");
    ul.innerHTML = D.tasks.map(t => `<li class="task" data-id="${t.id}">
        <input type="checkbox" id="cb-${t.id}" aria-describedby="m-${t.id}">
        <label class="task-txt" for="cb-${t.id}"><span class="task-t">${esc(t.t)}</span>
        <span class="task-m" id="m-${t.id}">${esc(t.who)} · <span class="${t.late ? "due-late" : ""}">${esc(t.m)}</span></span></label></li>`).join("");
    const n = D.tasks.length;
    $("#queueCount").textContent = n ? `${n} restante${n > 1 ? "s" : ""}` : "0";
    $("#queueEmpty").hidden = !!n;
  }
  $("#tasks").addEventListener("change", e => {
    const li = e.target.closest(".task"); if (!li || !e.target.checked) return;
    li.classList.add("done");
    const id = li.dataset.id;
    setTimeout(() => {
      li.classList.add("leaving");
      setTimeout(() => {
        const idx = D.tasks.findIndex(t => t.id === id); if (idx < 0) return;
        const [task] = D.tasks.splice(idx, 1);
        saveD(); renderTasks();
        const next = $("#tasks input") || $("#queueReset");
        if (document.activeElement === document.body || !document.activeElement || !document.contains(e.target)) next && next.focus();
        toast(`Traité : ${esc(task.t)}`, { label: "Annuler", run: () => { D.tasks.splice(idx, 0, task); saveD(); renderTasks(); } });
      }, reduce.matches ? 0 : 260);
    }, reduce.matches ? 0 : 520);
  });
  $("#queueReset").addEventListener("click", () => { D.tasks = seedTasks(); saveD(); renderTasks(); $("#tasks input").focus(); });

  function logItems() {
    const base = LOG.flatMap(([d, items]) => items.map(([t, k, html]) => ({ d, t, k, html })));
    return [...D.extra.map(e => ({ d: 0, ...e })), ...base];
  }
  const KIND = { paiement: "paiement", compte: "compte", equipe: "équipe" };
  function renderRecent() {
    $("#recent").innerHTML = logItems().slice(0, 4).map(e =>
      `<li><span class="log-time">${e.d ? "hier" : e.t}</span><span class="log-txt">${e.html}</span><span class="log-k ${e.k}">${KIND[e.k]}</span></li>`).join("");
  }

  /* ---------------- 02 · Clients ---------------- */
  const T = { q: "", f: "tous", sort: "name", dir: 1, sel: new Set(), sim: "data", fresh: null };
  const STATUS_RANK = { retard: 0, essai: 1, actif: 2, archive: 3 };
  const seen = d => (d === 0 ? "aujourd'hui" : d === 1 ? "hier" : `il y a ${d} j`);
  function visible() {
    const q = norm(T.q.trim());
    return D.clients
      .filter(c => c.status !== "archive")
      .filter(c => T.f === "tous" || c.status === T.f)
      .filter(c => !q || norm(`${c.name} ${c.email} ${c.plan} ${STATUS[c.status]}`).includes(q))
      .sort((a, b) => {
        const k = T.sort;
        const va = k === "status" ? STATUS_RANK[a.status] : k === "plan" ? PLAN_ORDER.indexOf(a.plan) : a[k];
        const vb = k === "status" ? STATUS_RANK[b.status] : k === "plan" ? PLAN_ORDER.indexOf(b.plan) : b[k];
        return (typeof va === "string" ? va.localeCompare(vb, "fr") : va - vb) * T.dir || a.name.localeCompare(b.name, "fr");
      });
  }
  function renderClients() {
    const list = visible();
    const all = D.clients.filter(c => c.status !== "archive");
    $("#clientsSum").textContent = `${all.length} comptes · ${eur.format(mrrNow())} par mois`;
    const sim = T.sim;
    const show = id => $$(".table-sheet > .state, .table-sheet > .empty-state").forEach(el => (el.hidden = el.id !== id));
    $("#grid").hidden = !(sim === "data" && all.length && list.length);
    if (sim === "loading") show("stLoading");
    else if (sim === "error") show("stError");
    else if (sim === "empty" || !all.length) show("stEmpty");
    else if (!list.length) { show("stNoMatch"); $("#noMatchTxt").textContent = T.q ? `Rien pour « ${T.q} » avec le filtre « ${$("#filters [aria-pressed='true']").textContent} ».` : `Aucun compte avec le statut « ${$("#filters [aria-pressed='true']").textContent} ».`; }
    else show(null);
    $("#rows").innerHTML = list.map(c => `<tr data-id="${c.id}" class="${T.sel.has(c.id) ? "sel" : ""} ${T.fresh === c.id ? "is-new" : ""}">
        <td class="c-check"><input type="checkbox" ${T.sel.has(c.id) ? "checked" : ""} aria-label="Sélectionner ${esc(c.name)}"></td>
        <td><div class="cl-name"><button type="button" data-open="${c.id}">${esc(c.name)}</button><span>${esc(c.email)}</span></div></td>
        <td class="c-plan">${c.plan}</td>
        <td><span class="pill ${c.status}">${STATUS[c.status]}</span></td>
        <td class="c-num">${eur.format(c.mrr)}</td>
        <td class="c-seen">${seen(c.seen)}</td></tr>`).join("");
    T.fresh = null;
    $$("#grid th[data-sort]").forEach(th => th.setAttribute("aria-sort", th.dataset.sort === T.sort ? (T.dir > 0 ? "ascending" : "descending") : "none"));
    // Sélection
    const ids = list.map(c => c.id);
    for (const id of [...T.sel]) if (!ids.includes(id)) T.sel.delete(id);
    const n = T.sel.size, ca = $("#checkAll");
    ca.checked = n > 0 && n === ids.length; ca.indeterminate = n > 0 && n < ids.length;
    $("#bulk").hidden = !n || $("#grid").hidden;
    $("#bulkN").textContent = n;
  }
  function renderAll(reprint) { renderOverview(reprint); renderClients(); renderTasks(); renderRecent(); if (current === "apercu") drawChart(false); }

  function setFilter(f) {
    if (!["tous", "actif", "essai", "retard"].includes(f)) return;
    T.f = f;
    $$("#filters button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === f)));
    renderClients();
  }
  $("#filters").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setFilter(b.dataset.f); });
  $("#q").addEventListener("input", e => { T.q = e.target.value; renderClients(); });
  $("#clearFilters").addEventListener("click", () => { T.q = ""; $("#q").value = ""; setFilter("tous"); $("#q").focus(); });
  $$("#grid th[data-sort] button").forEach(b => b.addEventListener("click", () => {
    const k = b.parentElement.dataset.sort;
    T.dir = T.sort === k ? -T.dir : (k === "mrr" ? -1 : 1); T.sort = k; renderClients();
  }));
  $("#rows").addEventListener("click", e => {
    const tr = e.target.closest("tr"); if (!tr) return;
    if (e.target.matches("input[type=checkbox]")) {
      e.target.checked ? T.sel.add(tr.dataset.id) : T.sel.delete(tr.dataset.id);
      renderClients(); $(`#rows tr[data-id="${tr.dataset.id}"] input`).focus(); return;
    }
    if (e.target.closest("td.c-check")) return;
    openClient(tr.dataset.id, $(`button[data-open="${tr.dataset.id}"]`, tr));
  });
  $("#checkAll").addEventListener("change", e => { visible().forEach(c => (e.target.checked ? T.sel.add(c.id) : T.sel.delete(c.id))); renderClients(); });
  $("#bulkClear").addEventListener("click", () => { T.sel.clear(); renderClients(); $("#checkAll").focus(); });
  $("#bulkSettle").addEventListener("click", () => {
    const hit = [...T.sel].map(byId).filter(c => c.status === "retard");
    if (!hit.length) { toast("Aucune fiche en retard dans la sélection."); return; }
    hit.forEach(c => (c.status = "actif"));
    T.sel.clear(); saveD(); renderAll(true);
    logEvent("paiement", `${hit.length} règlement(s) enregistré(s) : <strong>${hit.map(c => esc(c.name)).join(", ")}</strong>`);
    toast(`${hit.length} fiche(s) marquée(s) à jour.`);
    $("#checkAll").focus();
  });
  $("#bulkArchive").addEventListener("click", () => {
    const hit = [...T.sel].map(byId), before = hit.map(c => c.status);
    hit.forEach(c => (c.status = "archive"));
    T.sel.clear(); saveD(); renderAll(true);
    toast(`${hit.length} fiche(s) archivée(s).`, { label: "Annuler", run: () => { hit.forEach((c, i) => (c.status = before[i])); saveD(); renderAll(true); } });
    $("#checkAll").focus();
  });
  $("#simulate").addEventListener("change", e => {
    T.sim = e.target.value; renderClients();
    if (T.sim === "loading") setTimeout(() => { if (T.sim === "loading") { T.sim = "data"; e.target.value = "data"; renderClients(); } }, 2200);
  });
  $("#retry").addEventListener("click", () => {
    T.sim = "loading"; $("#simulate").value = "loading"; renderClients();
    setTimeout(() => { T.sim = "data"; $("#simulate").value = "data"; renderClients(); const h = $("#h-clients"); h.focus(); toast("Clients rechargés."); }, 1100);
  });
  $("#exportCsv").addEventListener("click", () => {
    const list = visible();
    const cell = v => `"${String(v).replace(/"/g, '""')}"`;
    const csv = ["Identifiant;Client;E-mail;Offre;Statut;Mensuel (EUR)", ...list.map(c => [c.id, c.name, c.email, c.plan, STATUS[c.status], c.mrr].map(cell).join(";"))].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    a.download = "clients-atelier-demo.csv"; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(`${list.length} ligne(s) exportée(s) en CSV.`);
  });

  /* ---------------- Dialogues ---------------- */
  function closeDialog(dlg) {
    if (!dlg.open) return;
    if (reduce.matches || !dlg.classList.contains("drawer")) { dlg.close(); return; }
    dlg.classList.add("closing");
    setTimeout(() => { dlg.classList.remove("closing"); dlg.close(); }, 240);
  }
  $$("dialog").forEach(dlg => {
    dlg.addEventListener("cancel", e => { if (dlg.classList.contains("drawer")) { e.preventDefault(); closeDialog(dlg); } });
    dlg.addEventListener("click", e => { if (e.target === dlg) closeDialog(dlg); if (e.target.closest("[data-close]")) closeDialog(dlg); });
  });

  // Tiroir client
  const drawer = $("#drawer");
  let openId = null, opener = null;
  function openClient(id, from) {
    const c = byId(id); if (!c) return;
    openId = id; opener = from || document.activeElement;
    fillDrawer(c);
    selectTab($("#t-res"), false);
    if (!drawer.open) drawer.showModal();
    $("#dTitle").setAttribute("tabindex", "-1"); $("#dTitle").focus();
  }
  drawer.addEventListener("close", () => {
    const back = opener && document.contains(opener) ? opener : $(`button[data-open="${openId}"]`) || $(`.view:not([hidden]) h1`);
    back.focus(); openId = null;
  });
  function fillDrawer(c) {
    $("#dFolio").textContent = `Fiche ${c.id}`;
    $("#dTitle").textContent = c.name;
    $("#dMail").textContent = c.email;
    $("#dFacts").innerHTML = `
      <div><dt>Statut</dt><dd><span class="pill ${c.status}">${STATUS[c.status]}</span></dd></div>
      <div><dt>Offre</dt><dd>${c.plan}</dd></div>
      <div><dt>Mensuel</dt><dd class="num">${eur.format(c.mrr)}</dd></div>
      <div><dt>Client depuis</dt><dd>${esc(c.since)}</dd></div>
      <div><dt>Dernière activité</dt><dd>${seen(c.seen)}</dd></div>
      <div><dt>Notes</dt><dd>${c.notes.length}</dd></div>`;
    $("#dAct").innerHTML =
      (c.status === "retard" ? `<button class="btn primary" type="button" data-act="settle">Marquer comme réglé</button>` : "") +
      (c.status === "essai" ? `<button class="btn primary" type="button" data-act="convert">Passer en abonnement</button>` : "") +
      `<button class="btn" type="button" data-act="copy">Copier l'e-mail</button>` +
      `<button class="btn danger" type="button" data-act="archive">Archiver</button>`;
    const months = [3, 2, 1, 0].map(k => new Date(now.getFullYear(), now.getMonth() - k, 1));
    $("#dInv").innerHTML = c.status === "essai" ? `<tr><td colspan="4">Pas encore de facture : le compte est en essai.</td></tr>` :
      months.map((d, i) => `<tr><td>F-${d.getFullYear()}-${String(100 + i * 7 + parseInt(c.id.slice(2))).padStart(3, "0")}</td><td>${monYFmt.format(d)}</td><td class="c-num">${eur.format(c.mrr)}</td><td>${i === 3 && c.status === "retard" ? '<span class="pill retard">En retard</span>' : '<span class="pill actif">Payée</span>'}</td></tr>`).join("");
    $("#dNotes").innerHTML = c.notes.map(n => `<li><p>${esc(n.t)}</p><p>${esc(n.d)}</p></li>`).join("");
  }
  $("#dAct").addEventListener("click", async e => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const c = byId(openId); if (!c) return;
    const act = b.dataset.act;
    if (act === "copy") {
      try { await navigator.clipboard.writeText(c.email); toast("E-mail copié."); } catch { toast("Copie impossible dans ce navigateur. Adresse : " + esc(c.email)); }
      return;
    }
    if (act === "settle") { c.status = "actif"; logEvent("paiement", `Règlement enregistré pour <strong>${esc(c.name)}</strong>, ${eur.format(c.mrr)}`); toast(`${esc(c.name)} est à jour.`); }
    if (act === "convert") { c.status = "actif"; logEvent("compte", `<strong>${esc(c.name)}</strong> passe en abonnement ${c.plan}`); toast(`${esc(c.name)} passe en abonnement.`); }
    if (act === "archive") {
      const prev = c.status; c.status = "archive"; saveD(); renderAll(true); closeDialog(drawer);
      toast(`${esc(c.name)} archivé.`, { label: "Annuler", run: () => { c.status = prev; saveD(); renderAll(true); } });
      return;
    }
    saveD(); renderAll(true); fillDrawer(c);
    $("#dTitle").focus();
  });
  // Onglets de la fiche (motif ARIA tabs, flèches)
  const tabs = $$('#drawer [role="tab"]');
  function selectTab(t, focus = true) {
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1;
      $("#" + x.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) t.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", e => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault(); selectTab(tabs[(to + tabs.length) % tabs.length]);
    });
  });
  $("#noteForm").addEventListener("submit", e => {
    e.preventDefault();
    const ta = $("#noteTxt"), v = ta.value.trim(), c = byId(openId);
    if (v.length < 3) { setErr(ta, "#noteErr", "Écrivez au moins trois caractères."); ta.focus(); return; }
    setErr(ta, "#noteErr", "");
    c.notes.unshift({ t: v, d: `${dayFmt.format(new Date())}, ${hhmm(new Date())}` });
    ta.value = ""; saveD(); fillDrawer(c); selectTab($("#t-not"), false);
    logEvent("compte", `Note ajoutée sur <strong>${esc(c.name)}</strong>`);
    toast("Note ajoutée.");
  });

  function setErr(input, sel, msg) {
    $(sel).textContent = msg;
    msg ? input.setAttribute("aria-invalid", "true") : input.removeAttribute("aria-invalid");
  }
  const mailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  // Nouvelle fiche
  const newDlg = $("#newDlg");
  function openNew() { $("#newForm").reset(); setErr($("#nName"), "#nNameErr", ""); setErr($("#nMail"), "#nMailErr", ""); newDlg.showModal(); $("#nName").focus(); }
  document.addEventListener("click", e => { if (e.target.closest("[data-new]")) openNew(); });
  $("#newForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#nName").value.trim(), mail = $("#nMail").value.trim();
    let bad = null;
    if (name.length < 2) { setErr($("#nName"), "#nNameErr", "Indiquez la raison sociale (deux caractères au moins)."); bad = bad || $("#nName"); } else setErr($("#nName"), "#nNameErr", "");
    if (!mailOk(mail)) { setErr($("#nMail"), "#nMailErr", "Cette adresse n'a pas la forme nom@domaine.fr."); bad = bad || $("#nMail"); } else setErr($("#nMail"), "#nMailErr", "");
    if (bad) { bad.focus(); return; }
    const plan = $("#nPlan").value, status = $("#nStatus").value;
    D.seq += 1;
    const c = { id: "C-" + String(D.seq).padStart(3, "0"), name, email: mail, plan, status, seen: 0, since: monYFmt.format(now), mrr: PLANS[plan], notes: [] };
    D.clients.unshift(c); saveD();
    newDlg.close();
    T.q = ""; $("#q").value = ""; T.f = "tous"; T.sim = "data"; $("#simulate").value = "data";
    $$("#filters button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === "tous")));
    T.fresh = c.id;
    if (current !== "clients") location.hash = "#clients";
    renderAll(true);
    logEvent("compte", `Fiche créée : <strong>${esc(name)}</strong> (${plan}, ${status === "essai" ? "essai" : "abonnement"})`);
    toast(`Fiche créée : ${esc(name)}.`, { label: "Annuler", run: () => { D.clients = D.clients.filter(x => x.id !== c.id); saveD(); renderAll(true); } });
  });

  /* ---------------- 03 · Journal ---------------- */
  let logPages = 0, logKind = "tout";
  const dayLabel = n => n === 0 ? "Aujourd'hui" : n === 1 ? "Hier" : dayFmt.format(new Date(now.getFullYear(), now.getMonth(), now.getDate() - n)).replace(/^./, c => c.toUpperCase());
  const dayDate = n => new Date(now.getFullYear(), now.getMonth(), now.getDate() - n).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" });
  function renderLog(freshFrom) {
    const days = [...LOG, ...LOG_MORE.slice(0, logPages).flat()].map(([d, items]) => [d, items.map(([t, k, html]) => ({ t, k, html }))]);
    days[0][1] = [...D.extra, ...days[0][1]];
    $("#log").innerHTML = days.map(([d, items], di) => {
      const rows = items.filter(e => logKind === "tout" || e.k === logKind);
      return `<section class="log-day${freshFrom != null && di >= freshFrom ? " is-new" : ""}" aria-labelledby="ld-${d}"><h2 id="ld-${d}">${dayLabel(d)}<span>${dayDate(d)}</span></h2>
        ${rows.length ? rows.map(e => `<div class="log-row"><span class="log-time">${e.t}</span><span class="log-txt">${e.html}</span><span class="log-k ${e.k}">${KIND[e.k]}</span></div>`).join("")
          : `<p class="log-row"><span class="log-time">·</span><span class="log-txt help">Rien de ce type ce jour-là.</span></p>`}</section>`;
    }).join("");
  }
  $("#logFilters").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    logKind = b.dataset.k;
    $$("#logFilters button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    renderLog();
  });
  $("#logMore").addEventListener("click", e => {
    const b = e.currentTarget; if (b.getAttribute("aria-busy") === "true") return;
    b.setAttribute("aria-busy", "true"); b.textContent = "Chargement des jours précédents…";
    setTimeout(() => {
      const from = LOG.length + logPages * 2;
      logPages += 1; renderLog(from);
      b.removeAttribute("aria-busy"); b.textContent = "Charger les jours précédents";
      if (logPages >= LOG_MORE.length) { b.hidden = true; $("#logEnd").hidden = false; $("#logEnd").setAttribute("tabindex", "-1"); $("#logEnd").focus(); }
      toast("Deux jours de plus dans le journal.");
    }, reduce.matches ? 300 : 800);
  });

  /* ---------------- 04 · Réglages ---------------- */
  $$('.brand-ctl input[type="radio"]').forEach(r => r.addEventListener("change", () => {
    if (r.name === "theme") { setTheme(r.value); return; }
    S[r.name] = r.value; saveS(); applyLook();
  }));
  function renderTokens() {
    const cs = getComputedStyle(root);
    const v = n => cs.getPropertyValue(n).trim();
    $("#tokensOut").textContent =
`/* Marque générée avec Carbone UI */
:root {
  --pig-h: ${v("--pig-h")};
  --pig-c: ${v("--pig-c")};
  --pig-l: ${v("--pig-l")};
  --pig-l-dark: ${v("--pig-l-dark")};
  --r-ctl: ${v("--r-ctl")};
  --r-sheet: ${v("--r-sheet")};
  --r-layer: ${v("--r-layer")};
  --density: ${v("--density")};
  --ctl-h: ${v("--ctl-h")};
}`;
  }
  $("#copyTokens").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("#tokensOut").textContent); toast("Tokens copiés dans le presse-papiers."); }
    catch { toast("Copie refusée par le navigateur : sélectionnez le bloc sous le bouton."); }
  });
  function setToc(id) { $$(".toc a").forEach(a => a.setAttribute("aria-current", String(a.getAttribute("href") === "#reglages/" + id))); }
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting && current === "reglages") setToc(en.target.id.replace("set-", "")); });
  }, { rootMargin: "-30% 0px -60% 0px" });
  $$(".set-block").forEach(s => spy.observe(s));

  function fillProfile() {
    const p = profile();
    $("#pName").value = p.name; $("#pMail").value = p.email; $("#pRole").value = p.role;
    $("#meName").textContent = p.name; $("#meRole").textContent = p.role;
    $("#meInit").textContent = p.name.split(/\s+/).map(w => w[0] || "").join("").slice(0, 2).toUpperCase();
  }
  $("#profileForm").addEventListener("submit", e => {
    e.preventDefault();
    const n = $("#pName"), m = $("#pMail");
    let bad = null;
    if (n.value.trim().length < 2) { setErr(n, "#pNameErr", "Le nom affiché doit compter deux caractères au moins."); bad = n; } else setErr(n, "#pNameErr", "");
    if (!mailOk(m.value.trim())) { setErr(m, "#pMailErr", "Cette adresse n'a pas la forme nom@domaine.fr."); bad = bad || m; } else setErr(m, "#pMailErr", "");
    if (bad) { bad.focus(); $("#profileSaved").textContent = ""; return; }
    S.profile = { name: n.value.trim(), email: m.value.trim(), role: $("#pRole").value }; saveS(); fillProfile();
    $("#profileSaved").textContent = `Enregistré à ${hhmm(new Date())}.`;
    logEvent("equipe", "Profil mis à jour");
    toast("Profil enregistré.");
  });
  $("[data-goto-profile]").addEventListener("click", e => { e.preventDefault(); location.hash = "#reglages/profil"; });

  const resetDlg = $("#resetDlg");
  $("#askReset").addEventListener("click", () => { resetDlg.returnValue = ""; resetDlg.showModal(); });
  resetDlg.addEventListener("close", () => {
    if (resetDlg.returnValue !== "ok") { $("#askReset").focus(); return; }
    try { localStorage.removeItem(KEY_S); localStorage.removeItem(KEY_D); } catch {}
    S = { theme: S.theme }; D = { clients: seedClients(), tasks: seedTasks(), extra: [], seq: SEED_CLIENTS.length };
    T.sel.clear(); logPages = 0; $("#logMore").hidden = false; $("#logEnd").hidden = true;
    applyLook(); fillProfile(); renderAll(true); renderLog();
    toast("Espace réinitialisé.");
    $("#askReset").focus();
  });

  /* ---------------- Palette de commandes ---------------- */
  const pal = $("#palette"), palQ = $("#palQ"), palList = $("#palList");
  let palItems = [], palIdx = 0;
  const icon = id => `<svg class="ic" aria-hidden="true"><use href="#${id}"/></svg>`;
  function commands() {
    return [
      ...Object.entries(VIEWS).map(([k, v], i) => ({ sec: "Aller à", label: v, hint: "0" + (i + 1), ic: "i-" + k, run: () => (location.hash = "#" + k) })),
      { sec: "Actions", label: "Nouvelle fiche client", ic: "i-plus", run: openNew },
      { sec: "Actions", label: root.dataset.theme === "carbone" ? "Passer en face Copie (claire)" : "Passer en face Carbone (sombre)", ic: "i-face", run: () => setTheme(root.dataset.theme === "carbone" ? "copie" : "carbone") },
      { sec: "Actions", label: "Voir les factures en retard", ic: "i-clients", run: () => (location.hash = "#clients?f=retard") },
      { sec: "Actions", label: "Changer de pigment", ic: "i-reglages", run: () => (location.hash = "#reglages/marque") },
      ...D.clients.filter(c => c.status !== "archive").map(c => ({ sec: "Clients", label: c.name, hint: STATUS[c.status], ic: "i-clients", run: () => { if (current !== "clients") location.hash = "#clients"; setTimeout(() => openClient(c.id, $(`button[data-open="${c.id}"]`)), 30); } })),
    ];
  }
  function renderPal() {
    const q = norm(palQ.value.trim());
    palItems = commands().filter(c => !q || norm(c.label + " " + c.sec).includes(q));
    if (!q) palItems = palItems.filter(c => c.sec !== "Clients" || palItems.indexOf(c) < 12);
    palIdx = Math.min(palIdx, Math.max(0, palItems.length - 1));
    let sec = "";
    palList.innerHTML = palItems.map((c, i) => {
      const h = c.sec !== sec ? `<li class="pal-sec" role="presentation">${(sec = c.sec)}</li>` : "";
      return h + `<li class="pal-opt" role="option" id="po-${i}" data-i="${i}" aria-selected="${i === palIdx}">${icon(c.ic)}<span>${esc(c.label)}</span>${c.hint ? `<small>${esc(c.hint)}</small>` : ""}</li>`;
    }).join("");
    $("#palEmpty").hidden = !!palItems.length;
    palQ.setAttribute("aria-activedescendant", palItems.length ? "po-" + palIdx : "");
    const cur = $("#po-" + palIdx); if (cur) cur.scrollIntoView({ block: "nearest" });
  }
  function openPal() { if (pal.open) return; palQ.value = ""; palIdx = 0; renderPal(); pal.showModal(); palQ.focus(); }
  function runPal(i) { const c = palItems[i]; if (!c) return; pal.close(); c.run(); }
  palQ.addEventListener("input", () => { palIdx = 0; renderPal(); });
  palQ.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); palIdx = (palIdx + 1) % (palItems.length || 1); renderPal(); }
    if (e.key === "ArrowUp") { e.preventDefault(); palIdx = (palIdx - 1 + palItems.length) % (palItems.length || 1); renderPal(); }
    if (e.key === "Enter") { e.preventDefault(); runPal(palIdx); }
  });
  palList.addEventListener("click", e => { const o = e.target.closest(".pal-opt"); if (o) runPal(+o.dataset.i); });
  palList.addEventListener("pointermove", e => { const o = e.target.closest(".pal-opt"); if (o && +o.dataset.i !== palIdx) { palIdx = +o.dataset.i; $$(".pal-opt", palList).forEach(x => x.setAttribute("aria-selected", String(x === o))); palQ.setAttribute("aria-activedescendant", o.id); } });
  $$("[data-palette]").forEach(b => b.addEventListener("click", openPal));
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.open ? pal.close() : openPal(); return; }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (e.key === "/" && !typing && !document.querySelector("dialog[open]")) { e.preventDefault(); openPal(); }
  });

  /* ---------------- Démarrage ---------------- */
  applyLook();
  fillProfile();
  renderAll(false);
  renderLog();
  route(true);
  document.fonts && document.fonts.ready.then(placeTab);
})();
