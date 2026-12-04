/* ==========================================================================
   Cadran UI : comportement du prototype
   Un seul état partagé (missions, relevés, mouvements, chronographe, profil),
   enregistré dans localStorage. Chaque rendu relit cet état : créer une
   mission, valider un jalon ou enregistrer un relevé met à jour l'échéancier,
   la charge, la réserve de marche, l'équipe, le tableau et les mouvements.
   ========================================================================== */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const RM = matchMedia("(prefers-reduced-motion: reduce)");
  const reduced = () => RM.matches;
  const MIN = 60e3, HOUR = 36e5, DAY = 864e5;
  const fold = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fr = (o) => new Intl.DateTimeFormat("fr-FR", o);
  const F = {
    day: fr({ weekday: "short", day: "numeric", month: "short" }),
    dayLong: fr({ weekday: "long", day: "numeric", month: "long" }),
    time: fr({ hour: "2-digit", minute: "2-digit" }),
    wd: fr({ weekday: "short" }),
    wdLong: fr({ weekday: "long" }),
    dm: fr({ day: "numeric", month: "long" }),
  };
  const num1 = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
  const hrs = min => `${num1.format(Math.round(min / 6) / 10)} h`;
  const dur = min => min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}`;
  const now = () => Date.now();

  const dayStart = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const addDays = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); };
  const weekStart = (t = now()) => { const d = new Date(dayStart(t)); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); };
  const at = (off, h, m = 0) => { const d = new Date(); d.setDate(d.getDate() + off); d.setHours(h, m, 0, 0); return d.getTime(); };
  const isoWeek = t => {
    const d = new Date(dayStart(t)); d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
    const y = new Date(d.getFullYear(), 0, 4);
    return 1 + Math.round(((d - y) / DAY - 3 + ((y.getDay() + 6) % 7)) / 7);
  };
  const relDay = t => {
    const d = Math.round((dayStart(t) - dayStart(now())) / DAY);
    return d === 0 ? "aujourd'hui" : d === -1 ? "hier" : d === 1 ? "demain" : F.day.format(t);
  };
  const until = t => {
    const d = t - now(), a = Math.abs(d);
    const s = a < HOUR ? `${Math.max(1, Math.round(a / MIN))} min` : a < 2 * DAY ? `${Math.round(a / HOUR)} h` : `${Math.floor(a / DAY)} j`;
    return d >= 0 ? `dans ${s}` : `en retard de ${s}`;
  };

  /* ---------------------------------------------------------------------
     Données de démonstration (fictives, relatives à aujourd'hui)
     --------------------------------------------------------------------- */
  const PEOPLE = [
    { id: "cl", name: "Camille Lenoir", ini: "CL", cap: 35 },
    { id: "mb", name: "Malik Benali", ini: "MB", cap: 35 },
    { id: "jr", name: "Jeanne Roussel", ini: "JR", cap: 28 },
    { id: "th", name: "Théo Hamon", ini: "TH", cap: 35 },
  ];
  const person = id => PEOPLE.find(p => p.id === id) || PEOPLE[0];
  const CAPACITY = PEOPLE.reduce((s, p) => s + p.cap, 0);

  function seed() {
    let r = 20261204;
    const rnd = () => { r |= 0; r = (r + 0x6D2B79F5) | 0; let t = Math.imul(r ^ (r >>> 15), 1 | r); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const j = (label, off, h, done = false) => ({ id: Math.random().toString(36).slice(2, 9), label, due: at(off, h), done });
    const M = (n, name, client, owner, planned, state, jalons) => ({ id: `M-${1040 + n}`, name, client, owner, planned, state, jalons, notes: [], created: at(-30 + n, 9) });
    const missions = [
      M(1, "Refonte du site vitrine", "Maison Ardent", "cl", 60, "cours", [j("Arborescence validée", -9, 17, true), j("Maquettes V2", 1, 14), j("Intégration", 8, 18), j("Mise en ligne", 15, 10)]),
      M(2, "Catalogue printemps", "Fromagerie des Combes", "jr", 40, "cours", [j("Sélection photo", -6, 12, true), j("Mise en page", -1, 18), j("Bon à tirer", 3, 12)]),
      M(3, "Application de réservation", "Studio Nadir", "mb", 120, "cours", [j("Parcours", -12, 17, true), j("Prototype", -4, 16, true), j("Tests utilisateurs", 2, 10), j("Version bêta", 12, 18)]),
      M(4, "Rapport annuel", "Mutuelle des Cerfs", "cl", 48, "cours", [j("Plan détaillé", -3, 16), j("Rédaction", 5, 18), j("Relecture", 9, 12)]),
      M(5, "Signalétique de l'atelier", "Atelier Morel", "th", 24, "pause", [j("Relevés sur place", -15, 11, true), j("Plans de pose", 20, 17)]),
      M(6, "Newsletter mensuelle", "Brasserie Volute", "jr", 12, "cours", [j("Sommaire", -2, 11, true), j("Envoi", 2, 11)]),
      M(7, "Identité visuelle", "Cabinet Ferrand", "mb", 80, "livree", [j("Pistes", -26, 17, true), j("Charte", -12, 17, true)]),
      M(8, "Campagne de recrutement", "Coopérative Ondine", "th", 36, "cours", [j("Brief", -8, 10, true), j("Visuels", -2, 18), j("Diffusion", 6, 9)]),
      M(9, "Migration de la boutique", "Librairie du Quai", "mb", 90, "cours", [j("Inventaire", -5, 17, true), j("Recette", 4, 15), j("Bascule", 11, 7)]),
      M(10, "Guide d'accueil", "Office de tourisme du Lac", "cl", 30, "cours", [j("Sommaire", -2, 15, true), j("Textes", 6, 18)]),
      M(11, "Tableau de bord interne", "Studio Nadir", "th", 54, "cours", [j("Ateliers", -7, 15, true), j("Maquettes", 2, 16), j("Livraison", 13, 18)]),
      M(12, "Coffret de fin d'année", "Fromagerie des Combes", "jr", 28, "livree", [j("Maquette", -18, 12, true), j("Impression", -9, 12, true)]),
    ];
    const byOwner = id => missions.filter(m => m.owner === id);
    const entries = [];
    const notes = ["Ateliers et compte rendu", "Corrections après retours", "Production", "Point d'avancement", "Préparation des fichiers", "Recherches", "Mise au propre"];
    for (let off = -27; off <= 0; off++) {
      const d = new Date(at(off, 0)); const wd = d.getDay();
      if (wd === 0 || wd === 6) continue;
      PEOPLE.forEach(p => {
        const pool = byOwner(p.id).filter(m => m.state !== "livree" || off < -12);
        [[9, 0, 120 + Math.floor(rnd() * 5) * 15], [13, 30, 90 + Math.floor(rnd() * 5) * 15], [16, 0, 45 + Math.floor(rnd() * 4) * 15]].forEach(([h, mi, len]) => {
          const t = at(off, h, mi); if (t + len * MIN > now()) return;
          const m = pool[Math.floor(rnd() * pool.length)];
          entries.push({ id: `e${entries.length}`, m: m.id, p: p.id, t, min: Math.round(len * (p.cap / 35)), note: notes[Math.floor(rnd() * notes.length)] });
        });
      });
    }
    // Budgets cohérents avec le temps déjà saisi (aucune mission en dépassement au départ).
    missions.forEach(m => { const h = entries.filter(e => e.m === m.id).reduce((s, e) => s + e.min, 0) / 60; m.planned = Math.max(m.planned, Math.ceil(h * (m.state === "livree" ? 1.04 : 1.4) / 4) * 4); });
    const feed = [
      { t: at(0, 9, 12), text: "Jalon validé : Sommaire, Newsletter mensuelle" },
      { t: at(-1, 17, 40), text: "Note ajoutée sur Rapport annuel" },
      { t: at(-2, 15, 5), text: "Jalon validé : Sommaire, Guide d'accueil" },
      { t: at(-4, 16, 20), text: "Jalon validé : Prototype, Application de réservation" },
      { t: at(-5, 11, 0), text: "Mission créée : Tableau de bord interne" },
    ];
    missions[3].notes.push({ t: at(-1, 17, 40), who: "cl", text: "Le plan attend les chiffres du service financier." });
    return {
      v: 1, missions, entries, feed,
      profile: { name: "Camille Lenoir", mail: "camille@exemple.fr", role: "Responsable de production" },
      chrono: { run: false, t0: 0, acc: 0, m: "" },
    };
  }

  const KEY = "cadran.data", PKEY = "cadran.prefs";
  let S, P;
  const load = () => {
    try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
    if (!S || S.v !== 1) S = seed();
    try { P = JSON.parse(localStorage.getItem(PKEY)) || {}; } catch (e) { P = {}; }
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* stockage indisponible : l'état reste en mémoire */ } };
  const savePrefs = () => { try { localStorage.setItem(PKEY, JSON.stringify(P)); } catch (e) { /* idem */ } };
  load();

  /* ---------------------------------------------------------------------
     Lectures de l'état
     --------------------------------------------------------------------- */
  const live = () => S.missions.filter(m => !m.archived);
  const mission = id => S.missions.find(m => m.id === id);
  const isLate = m => m.state === "cours" && m.jalons.some(j => !j.done && j.due < now());
  const status = m => m.state === "livree" ? "livree" : m.state === "pause" ? "pause" : isLate(m) ? "retard" : "cours";
  const STATUS = { cours: "En cours", pause: "En pause", retard: "En retard", livree: "Livrée" };
  const nextJ = m => m.state === "livree" ? null : m.jalons.filter(j => !j.done).sort((a, b) => a.due - b.due)[0] || null;
  const spent = id => S.entries.filter(e => e.m === id).reduce((s, e) => s + e.min, 0);
  const weekMin = (pid) => { const ws = weekStart(); return S.entries.filter(e => e.t >= ws && e.t < addDays(ws, 7) && (!pid || e.p === pid)).reduce((s, e) => s + e.min, 0); };
  const feed = text => { S.feed.unshift({ t: now(), text }); S.feed = S.feed.slice(0, 40); };

  /* ---------------------------------------------------------------------
     Guichets : un disque par chiffre
     --------------------------------------------------------------------- */
  const DIGITS = [..."0123456789"].map(d => `<span>${d}</span>`).join("");
  function setG(el, value, fromZero = false) {
    const s = String(value).padStart(+el.dataset.pad || 1, "0");
    if (el.children.length !== s.length) {
      el.innerHTML = [...s].map(() => `<span class="wheel" aria-hidden="true"><span class="strip">${DIGITS}</span></span>`).join("");
      fromZero = true;
    }
    const strips = $$(".strip", el);
    if (fromZero && !reduced()) {
      strips.forEach(st => { st.style.transition = "none"; st.style.setProperty("--d", 0); });
      el.offsetWidth;
      strips.forEach(st => { st.style.transition = ""; });
    }
    strips.forEach((st, i) => st.style.setProperty("--d", s[i]));
    el.dataset.v = s;
  }
  // Pose une valeur sur un élément animable : départ sans transition, puis arrivée.
  function fromTo(el, prop, start, end, animate) {
    if (animate && !reduced()) { el.style.transition = "none"; el.style[prop] = start; el.getBoundingClientRect(); el.style.transition = ""; }
    el.style[prop] = end;
  }

  /* ---------------------------------------------------------------------
     Rail : horloge, aiguille de navigation, réserve de marche, profil
     --------------------------------------------------------------------- */
  (function buildClock() {
    const g = $(".bc-ticks"); let h = "";
    for (let i = 0; i < 12; i++) { const a = i * 30 * Math.PI / 180, r1 = i % 3 ? 15.5 : 14, r2 = 17.5; h += `<line x1="${20 + r1 * Math.sin(a)}" y1="${20 - r1 * Math.cos(a)}" x2="${20 + r2 * Math.sin(a)}" y2="${20 - r2 * Math.cos(a)}"/>`; }
    g.innerHTML = h;
    const rg = $("#reserveTicks"); h = "";
    for (let i = 0; i <= 12; i++) { const a = (-60 + i * 10) * Math.PI / 180, r1 = i % 6 ? 44 : 40; h += `<line data-i="${i}" x1="${60 + r1 * Math.sin(a)}" y1="${58 - r1 * Math.cos(a)}" x2="${60 + 50 * Math.sin(a)}" y2="${58 - 50 * Math.cos(a)}"/>`; }
    rg.innerHTML = h;
  })();
  function tickClock() {
    const d = new Date(), m = d.getMinutes(), h = d.getHours();
    $(".bc-m").style.transform = `rotate(${m * 6 + d.getSeconds() * 0.1}deg)`;
    $(".bc-h").style.transform = `rotate(${(h % 12) * 30 + m * 0.5}deg)`;
    $("#brandClock").setAttribute("aria-label", `Heure locale : ${F.time.format(d)}`);
  }
  function placeHand(animate = true) {
    const a = $(".nav a[aria-current='page']"), hand = $("#navHand");
    if (!a) return;
    hand.classList.toggle("no-anim", !animate);
    if (matchMedia("(max-width: 760px)").matches) {
      const nav = $(".nav").getBoundingClientRect(), r = a.getBoundingClientRect();
      hand.style.setProperty("--hx", `${r.left - nav.left + r.width / 2 - 6}px`);
    } else {
      hand.style.setProperty("--hy", `${a.offsetTop + a.offsetHeight / 2 - 7}px`);
    }
  }
  function renderRail(animate) {
    const late = live().filter(isLate).length;
    $("#navLate").hidden = !late; $("#navLate b").textContent = late;
    const used = weekMin() / 60, free = Math.max(0, CAPACITY - used), ratio = free / CAPACITY;
    $("#reserveVal").textContent = `${num1.format(Math.round(free))} h`;
    $$("#reserveTicks line").forEach(l => l.classList.toggle("on", +l.dataset.i / 12 <= ratio + 1e-6));
    fromTo($("#reserveNeedle"), "transform", "rotate(-60deg)", `rotate(${-60 + ratio * 120}deg)`, animate);
    $("#reserve").setAttribute("aria-label", `Réserve de marche : ${Math.round(free)} heures de capacité libre cette semaine`);
    $("#meName").textContent = S.profile.name;
    $("#meRole").textContent = S.profile.role || "Profil";
    $("#meIni").textContent = S.profile.name.split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  }

  /* ---------------------------------------------------------------------
     12 · Cadran (vue d'ensemble)
     --------------------------------------------------------------------- */
  (function buildCapa() {
    let h = `<circle class="ring" cx="100" cy="100" r="92"/>`;
    for (let i = 0; i <= 24; i++) {
      const v = i * 5, a = (-135 + v / 120 * 270) * Math.PI / 180, maj = v % 25 === 0;
      const r1 = maj ? 70 : 76, r2 = 84;
      h += `<line class="${maj ? "maj" : ""}${v > 100 ? " over" : ""}" x1="${100 + r1 * Math.sin(a)}" y1="${100 - r1 * Math.cos(a)}" x2="${100 + r2 * Math.sin(a)}" y2="${100 - r2 * Math.cos(a)}"/>`;
      if (maj) h += `<text x="${100 + 58 * Math.sin(a)}" y="${100 - 58 * Math.cos(a)}">${v}</text>`;
    }
    $("#capaTicks").innerHTML = h;
  })();

  let weekCache = { W: 0 };
  function drawWeek() {
    const box = $("#week"), W = box.clientWidth; if (!W) return;
    const ws = weekStart(), we = addDays(ws, 7), span = we - ws, x = t => (t - ws) / span * W;
    let h = `<line class="base" x1="0" y1="90" x2="${W}" y2="90"/>`;
    for (let d = 0; d < 7; d++) {
      const d0 = addDays(ws, d), wd = new Date(d0).getDay();
      if (wd !== 0 && wd !== 6) h += `<rect class="work" x="${x(d0 + 8 * HOUR)}" y="90" width="${x(d0 + 19 * HOUR) - x(d0 + 8 * HOUR)}" height="6"/>`;
      for (let hh = 0; hh < 24; hh++) {
        const xx = x(d0 + hh * HOUR);
        if (hh === 0) h += `<line class="t-day" x1="${xx}" y1="84" x2="${xx}" y2="110"/>`;
        else if (hh % 6 === 0) h += `<line class="t-six" x1="${xx}" y1="90" x2="${xx}" y2="99"/>`;
        else h += `<line class="t-min" x1="${xx}" y1="90" x2="${xx}" y2="95"/>`;
      }
      const today = dayStart(now()) === d0;
      h += `<text class="dlab${today ? " today" : ""}" x="${x(d0 + 12 * HOUR)}" y="124" text-anchor="middle">${esc(F.wd.format(d0))} ${new Date(d0).getDate()}</text>`;
    }
    h += `<line class="t-day" x1="${W}" y1="84" x2="${W}" y2="110"/>`;
    h += `<line class="elapsed" x1="0" y1="90" x2="${Math.max(0, Math.min(W, x(now())))}" y2="90"/>`;
    $("#weekSvg").innerHTML = h;
    $("#weekSvg").setAttribute("viewBox", `0 0 ${W} 136`);
    // Jalons de la semaine : de vrais boutons, posés à leur heure.
    const items = [];
    live().forEach(m => m.jalons.forEach(j => { if (j.due >= ws && j.due < we) items.push({ m, j }); }));
    items.sort((a, b) => a.j.due - b.j.due);
    let lastX = -99;
    $("#weekMs").innerHTML = items.map(({ m, j }) => {
      const st = j.done ? "done" : j.due < now() && m.state !== "livree" ? "late" : "up";
      const xx = x(j.due), alt = xx - lastX < 20; lastX = alt ? -99 : xx;
      const label = `${j.label}, ${m.name}, ${m.client}, ${F.dayLong.format(j.due)} à ${F.time.format(j.due)}, ${st === "done" ? "validé" : st === "late" ? "en retard" : "à venir"}`;
      return `<button type="button" class="ms is-${st}" style="left:${xx}px${alt ? ";top:18px" : ""}" data-open="${m.id}" data-x="${xx}" aria-label="${esc(label)}" data-tip="${esc(j.label)}|${esc(m.name)}|${esc(F.day.format(j.due))}, ${esc(F.time.format(j.due))}"></button>`;
    }).join("");
    weekCache = { W, x };
  }
  function placeNow(animate) {
    if (!weekCache.W) return;
    const nx = Math.max(0, Math.min(weekCache.W, weekCache.x(now())));
    const hand = $("#nowHand");
    $("#nowLbl").textContent = F.time.format(now());
    if (animate && !reduced()) {
      hand.classList.remove("sweep"); hand.style.setProperty("--nx", "0px"); hand.getBoundingClientRect();
      hand.classList.add("sweep"); hand.style.setProperty("--nx", `${nx}px`);
      setTimeout(() => hand.classList.remove("sweep"), 1400);
    } else hand.style.setProperty("--nx", `${nx}px`);
  }
  function msTip(btn) {
    const tip = $("#msTip");
    if (!btn) { tip.hidden = true; return; }
    const [a, b, c] = btn.dataset.tip.split("|");
    tip.innerHTML = `<strong>${a}</strong>${b}<br>${c}`;
    const W = weekCache.W, xx = +btn.dataset.x;
    tip.style.left = `${Math.max(120, Math.min(W - 120, xx))}px`;
    tip.style.top = `${btn.offsetTop - 6}px`;
    tip.hidden = false;
  }

  function renderCountdown(animate) {
    const all = [];
    live().filter(m => m.state === "cours").forEach(m => m.jalons.forEach(j => { if (!j.done && j.due > now()) all.push({ m, j }); }));
    all.sort((a, b) => a.j.due - b.j.due);
    const n = all[0];
    if (!n) {
      $("#nextOpen").textContent = "Aucun jalon à venir"; $("#nextOpen").removeAttribute("data-open"); $("#nextOpen").disabled = true;
      $("#nextMeta").textContent = "Toutes les missions en cours sont à jour.";
      ["#cdD", "#cdH", "#cdM"].forEach(s => setG($(s), 0, animate));
      $("#cdText").textContent = "Aucun jalon à venir.";
      return;
    }
    const d = n.j.due - now(), dd = Math.floor(d / DAY), hh = Math.floor((d % DAY) / HOUR), mm = Math.floor((d % HOUR) / MIN);
    const btn = $("#nextOpen"); btn.disabled = false; btn.dataset.open = n.m.id; btn.textContent = n.j.label;
    $("#nextMeta").innerHTML = `${esc(n.m.name)} · ${esc(n.m.client)} · ${esc(F.dayLong.format(n.j.due))} à ${esc(F.time.format(n.j.due))}`;
    setG($("#cdD"), Math.min(dd, 99), animate); setG($("#cdH"), hh, animate); setG($("#cdM"), mm, animate);
    $("#cdText").textContent = `${n.j.label} dans ${dd} jour${dd > 1 ? "s" : ""}, ${hh} heure${hh > 1 ? "s" : ""} et ${mm} minute${mm > 1 ? "s" : ""}.`;
    $("#countdown").setAttribute("aria-label", `Prochain jalon dans ${dd} j ${hh} h ${mm} min`);
  }

  let curBaton = -1;
  function renderHours(animate) {
    const ws = weekStart(), today = dayStart(now());
    const days = Array.from({ length: 7 }, (_, i) => {
      const d0 = addDays(ws, i), d1 = addDays(ws, i + 1);
      return { d0, min: S.entries.filter(e => e.t >= d0 && e.t < d1).reduce((s, e) => s + e.min, 0), future: d0 > today, today: d0 === today };
    });
    const max = Math.max(30, Math.ceil(Math.max(...days.map(d => d.min / 60)) / 10) * 10);
    const box = $("#batons");
    if (curBaton < 0) curBaton = days.findIndex(d => d.today);
    box.innerHTML = `<div class="bt-scale" aria-hidden="true">${[0, max / 3, (2 * max) / 3, max].map(v => `<span style="bottom:${v / max * 100}%"><b>${Math.round(v)} h</b></span>`).join("")}</div>` +
      days.map((d, i) => `<div class="bt${d.future ? " is-future" : ""}${d.today ? " is-today" : ""}${i === curBaton && box.dataset.kb ? " is-cur" : ""}${animate && !reduced() ? " rise" : ""}" style="--j:${i}" data-i="${i}" data-label="${esc(F.dayLong.format(d.d0))} : ${d.future ? "à venir" : hrs(d.min) + " saisies"}">
        <span class="bt-val">${d.future ? "" : hrs(d.min)}</span>
        <span class="bt-col"><span class="bt-bar" style="--v:${d.future ? 0 : d.min / 60 / max}"></span></span>
        <span class="bt-day">${esc(F.wd.format(d.d0))}</span></div>`).join("");
    const tot = days.reduce((s, d) => s + d.min, 0);
    $("#hoursTotal").textContent = `${hrs(tot)} cette semaine`;
    box.setAttribute("aria-label", `Temps saisi par jour, ${hrs(tot)} cette semaine. Flèches gauche et droite pour parcourir les jours.`);
    if (animate && !reduced()) requestAnimationFrame(() => requestAnimationFrame(() => $$(".bt.rise", box).forEach(b => b.classList.add("go"))));
  }
  function moveBaton(i) {
    const bts = $$("#batons .bt"); curBaton = Math.max(0, Math.min(bts.length - 1, i));
    bts.forEach((b, k) => b.classList.toggle("is-cur", k === curBaton));
    $("#batonsLive").textContent = bts[curBaton].dataset.label;
  }

  function renderOverview(animate = false) {
    const t = now(), ws = weekStart();
    $("#weekNo").textContent = isoWeek(t);
    $("#weekSpan").textContent = `du ${F.dayLong.format(ws)} au ${F.dayLong.format(addDays(ws, 6))}`;
    $("#ddDay").textContent = F.wd.format(t); $("#ddNum").textContent = new Date(t).getDate();
    $("#dayDate").setAttribute("aria-label", `Aujourd'hui : ${F.dayLong.format(t)}`);
    renderCountdown(animate);
    drawWeek(); placeNow(animate);
    if (animate && !reduced()) { const s = $("#weekSvg"); s.classList.remove("go"); s.classList.add("reveal"); s.getBoundingClientRect(); s.classList.add("go"); setTimeout(() => s.classList.remove("reveal", "go"), 1000); }
    // Charge
    const used = weekMin(), pct = Math.round(used / 60 / CAPACITY * 100);
    fromTo($("#capaNeedle"), "transform", "rotate(-135deg)", `rotate(${-135 + Math.min(pct, 120) / 120 * 270}deg)`, animate);
    $("#capaPct").textContent = pct;
    $("#capaDial").setAttribute("aria-label", `Charge de l'équipe : ${pct} %`);
    $("#capaCap").innerHTML = `<strong>${hrs(used)}</strong> saisies sur ${CAPACITY} h de capacité`;
    renderHours(animate);
    // À surveiller
    const late = live().filter(isLate), soon = [];
    live().filter(m => m.state === "cours" && !isLate(m)).forEach(m => { const j = nextJ(m); if (j && j.due - t < 2 * DAY) soon.push({ m, j }); });
    soon.sort((a, b) => a.j.due - b.j.due);
    const lines = late.map(m => { const j = m.jalons.filter(x => !x.done && x.due < t).sort((a, b) => a.due - b.due)[0]; return `<li><i class="k k-late" aria-hidden="true"></i><button type="button" class="link-quiet w-name" data-open="${m.id}">${esc(m.name)}</button><span class="w-meta late">${esc(j.label)}, ${until(j.due)}</span></li>`; })
      .concat(soon.map(({ m, j }) => `<li><i class="k k-up" aria-hidden="true"></i><button type="button" class="link-quiet w-name" data-open="${m.id}">${esc(m.name)}</button><span class="w-meta">${esc(j.label)}, ${until(j.due)}</span></li>`));
    $("#watchList").innerHTML = lines.length ? lines.join("") : `<li class="w-empty">Rien à surveiller dans les 48 heures.</li>`;
    $("#seeLate").textContent = late.length ? `Voir les retards (${late.length})` : "Voir toutes les missions";
    $("#seeLate").setAttribute("href", late.length ? "#missions?f=retard" : "#missions");
    // Équipe
    $("#teamList").innerHTML = PEOPLE.map(p => { const m = weekMin(p.id), r = m / 60 / p.cap; return `<li><span class="avatar" aria-hidden="true">${p.ini}</span><span class="t-name">${esc(p.name)}</span><span class="t-h${r > 1 ? " over" : ""}">${hrs(m)} / ${p.cap} h</span><span class="load${r > 1 ? " over" : ""}" style="--p:${r.toFixed(3)}" role="img" aria-label="${esc(p.name)} : ${Math.round(r * 100)} % de sa capacité"></span></li>`; }).join("");
    // Mouvements
    $("#feedList").innerHTML = S.feed.length ? S.feed.slice(0, 6).map(f => `<li><time datetime="${new Date(f.t).toISOString()}">${dayStart(f.t) === dayStart(t) ? F.time.format(f.t) : esc(relDay(f.t))}</time><span>${esc(f.text)}</span></li>`).join("") : `<li class="f-empty">Aucun mouvement pour l'instant.</li>`;
  }

  /* ---------------------------------------------------------------------
     3 · Missions
     --------------------------------------------------------------------- */
  const MS = { f: "tout", q: "", sort: { k: "due", dir: 1 }, sel: new Set(), sim: null };
  function visible() {
    const q = fold(MS.q.trim());
    let rows = live().filter(m => MS.f === "tout" || status(m) === MS.f);
    if (q) rows = rows.filter(m => fold(`${m.name} ${m.client} ${person(m.owner).name} ${m.id}`).includes(q));
    const k = MS.sort.k, d = MS.sort.dir;
    rows.sort((a, b) => {
      if (k === "name") return a.name.localeCompare(b.name, "fr") * d;
      if (k === "hours") return (spent(a.id) - spent(b.id)) * d;
      const da = nextJ(a)?.due ?? Infinity, db = nextJ(b)?.due ?? Infinity;
      return (da === db ? 0 : da < db ? -1 : 1) * d;
    });
    return rows;
  }
  function renderMissions() {
    const all = live();
    const late = all.filter(isLate).length, done = all.filter(m => m.state === "livree").length;
    $("#mSub").textContent = `${all.length} mission${all.length > 1 ? "s" : ""} · ${late} en retard · ${done} livrée${done > 1 ? "s" : ""}`;
    $$("#mFilter button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === MS.f)));
    $$("#mTable th[aria-sort]").forEach(th => { const k = $(".sort", th).dataset.sort; th.setAttribute("aria-sort", k === MS.sort.k ? (MS.sort.dir > 0 ? "ascending" : "descending") : "none"); });
    const state = $("#mState"), body = $("#mBody"), table = $("#mTable");
    const show = (html) => { state.innerHTML = html; state.hidden = false; table.hidden = true; $("#bulk").hidden = true; };
    if (MS.sim === "loading") return show(`<div class="winding" aria-hidden="true"><i></i></div><h2>Remontage des missions</h2><p>Chargement des données en cours.</p>`), state.setAttribute("aria-busy", "true");
    state.removeAttribute("aria-busy");
    if (MS.sim === "error") return show(`<h2>Connexion interrompue</h2><p>Les missions n'ont pas pu être chargées. Vos données ne sont pas perdues.</p><button class="btn primary" type="button" data-act="retry">Réessayer</button>`), state.classList.add("is-error");
    state.classList.remove("is-error");
    if (MS.sim === "empty" || !all.length) return show(`<h2>Aucune mission pour l'instant</h2><p>Créez une première mission : ses jalons apparaîtront sur l'échéancier de la semaine.</p><button class="btn primary" type="button" data-act="new">Créer une mission</button>${MS.sim ? `<button class="btn ghost" type="button" data-act="unsim">Revenir aux données de démonstration</button>` : ""}`);
    const rows = visible();
    if (!rows.length) return show(`<h2>Aucune mission ne correspond</h2><p>Rien pour « ${esc(MS.q || STATUS[MS.f] || "")} » avec ce filtre.</p><button class="btn" type="button" data-act="clear">Effacer la recherche et les filtres</button>`);
    state.hidden = true; table.hidden = false;
    body.innerHTML = rows.map(m => {
      const st = status(m), j = nextJ(m), o = person(m.owner), dn = m.jalons.filter(x => x.done).length, sp = spent(m.id), sel = MS.sel.has(m.id);
      const lateJ = j && j.due < now() && st === "retard";
      return `<tr data-id="${m.id}" class="${sel ? "is-sel" : ""}">
        <td class="c-sel"><input type="checkbox" data-sel="${m.id}" ${sel ? "checked" : ""} aria-label="Sélectionner ${esc(m.name)}"></td>
        <td class="t-name"><button type="button" class="link-quiet m-name" data-open="${m.id}">${esc(m.name)}</button><span class="m-ref">${m.id}</span><span class="m-sub">${esc(m.client)}</span></td>
        <td class="c-client">${esc(m.client)}</td>
        <td class="c-owner"><span class="owner"><span class="avatar sm" aria-hidden="true">${o.ini}</span><span class="o-name">${esc(o.name.split(" ")[0])}</span><span class="vh">${esc(o.name)}</span></span></td>
        <td class="t-due">${j ? `<span class="due${lateJ ? " late" : ""}"><span>${esc(F.day.format(j.due))}</span><small>${esc(j.label)}, ${until(j.due)}</small></span>` : `<span class="due"><small>Aucun jalon ouvert</small></span>`}</td>
        <td class="c-prog"><span class="prog"><span class="ticks" style="--p:${m.jalons.length ? dn / m.jalons.length : 0}" aria-hidden="true"></span><span class="p-txt">${dn}/${m.jalons.length}</span><span class="vh">${dn} jalons validés sur ${m.jalons.length}</span></span></td>
        <td class="c-num"><span class="hrs">${hrs(sp)}</span> <small class="hrs-of">/ ${m.planned}</small></td>
        <td class="t-state"><span class="chip s-${st}">${STATUS[st]}</span></td></tr>`;
    }).join("");
    const ids = rows.map(m => m.id), n = ids.filter(id => MS.sel.has(id)).length;
    const all2 = $("#selAll"); all2.checked = n > 0 && n === ids.length; all2.indeterminate = n > 0 && n < ids.length;
    const selN = MS.sel.size;
    $("#bulk").hidden = !selN; $("#bulkCount").textContent = selN; $("#bulkWord").textContent = selN > 1 ? "missions sélectionnées" : "mission sélectionnée";
  }

  function exportCSV() {
    const rows = visible();
    const q = v => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [["Référence", "Mission", "Client", "Responsable", "Prochain jalon", "Échéance", "Jalons validés", "Heures saisies", "Heures prévues", "État"].map(q).join(";")]
      .concat(rows.map(m => { const j = nextJ(m); return [m.id, m.name, m.client, person(m.owner).name, j ? j.label : "", j ? new Date(j.due).toISOString().slice(0, 16).replace("T", " ") : "", `${m.jalons.filter(x => x.done).length}/${m.jalons.length}`, (spent(m.id) / 60).toFixed(1).replace(".", ","), m.planned, STATUS[status(m)]].map(q).join(";"); }));
    const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "missions-cadran.csv";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast(`Export de ${rows.length} mission${rows.length > 1 ? "s" : ""} au format CSV.`);
  }

  /* ---------------------------------------------------------------------
     Tiroir de mission
     --------------------------------------------------------------------- */
  let openId = null, opener = null;
  function openMission(id, from) {
    const m = mission(id); if (!m) return;
    openId = id; opener = from || document.activeElement;
    renderDrawer(); selectTab("t-jalons", false);
    const d = $("#drawer"); if (!d.open) d.showModal();
    $("#dClose").focus();
  }
  function renderDrawer() {
    const m = mission(openId); if (!m) return;
    const st = status(m), o = person(m.owner), dn = m.jalons.filter(j => j.done).length, sp = spent(m.id);
    $("#dRef").textContent = m.id; $("#dTitle").textContent = m.name;
    $("#dClient").innerHTML = `${esc(m.client)} · <span class="chip s-${st}">${STATUS[st]}</span>`;
    $("#dFacts").innerHTML = `<div><p class="f-l">Responsable</p><p class="f-v">${esc(o.name)}</p></div><div><p class="f-l">Temps saisi</p><p class="f-v">${hrs(sp)} sur ${m.planned} h</p></div><div><p class="f-l">Jalons</p><p class="f-v">${dn} validé${dn > 1 ? "s" : ""} sur ${m.jalons.length}</p></div>`;
    $("#dDeliver").innerHTML = m.state === "livree" ? `<svg class="ic" aria-hidden="true"><use href="#i-reset"/></svg>Reprendre la mission` : `<svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>Marquer livrée`;
    $("#dJalons").innerHTML = m.jalons.slice().sort((a, b) => a.due - b.due).map(j => { const late = !j.done && j.due < now() && m.state === "cours"; return `<li><label><input type="checkbox" data-j="${j.id}" ${j.done ? "checked" : ""}><span>${esc(j.label)}</span><span class="ml-due${late ? " late" : ""}">${esc(F.day.format(j.due))}${late ? ", en retard" : ""}</span></label></li>`; }).join("");
    const ents = S.entries.filter(e => e.m === m.id).sort((a, b) => b.t - a.t).slice(0, 8);
    $("#dTemps").innerHTML = ents.length ? ents.map(e => `<div class="tmp-row"><span>${esc(e.note || "Relevé")}<small>${esc(person(e.p).name)}, ${esc(relDay(e.t))} à ${F.time.format(e.t)}</small></span><strong>${dur(e.min)}</strong></div>`).join("") + `<p class="tmp-empty">${hrs(sp)} au total sur cette mission.</p>` : `<p class="tmp-empty">Aucun temps saisi pour l'instant. Utilisez « Chronométrer ».</p>`;
    $("#dNotes").innerHTML = m.notes.length ? m.notes.slice().reverse().map(n => `<li><small>${esc(person(n.who).name)}, ${esc(relDay(n.t))} à ${F.time.format(n.t)}</small>${esc(n.text)}</li>`).join("") : `<li class="n-empty">Pas encore de note.</li>`;
  }
  function selectTab(id, focus = true) {
    $$("#dTabs [role=tab]").forEach(t => { const on = t.id === id; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; $("#" + t.getAttribute("aria-controls")).hidden = !on; if (on && focus) t.focus(); });
  }
  function closeDrawer() { const d = $("#drawer"); if (d.open) d.close(); }
  $("#drawer").addEventListener("close", () => {
    const id = openId; openId = null;
    let back = opener && opener.isConnected ? opener : null;
    if (!back && id) back = $$(`#v-${current} [data-open="${id}"]`).find(e => e.offsetParent);
    (back || $("#main")).focus();
  });
  $("#drawer").addEventListener("click", e => { if (e.target === e.currentTarget) closeDrawer(); });
  $("#dClose").addEventListener("click", closeDrawer);
  $("#dTabs").addEventListener("click", e => { const t = e.target.closest("[role=tab]"); if (t) selectTab(t.id); });
  $("#dTabs").addEventListener("keydown", e => {
    const tabs = $$("#dTabs [role=tab]"), i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (k === undefined) return; e.preventDefault(); selectTab(tabs[(k + tabs.length) % tabs.length].id);
  });
  $("#dJalons").addEventListener("change", e => {
    const m = mission(openId), j = m && m.jalons.find(x => x.id === e.target.dataset.j); if (!j) return;
    j.done = e.target.checked;
    feed(`${j.done ? "Jalon validé" : "Jalon rouvert"} : ${j.label}, ${m.name}`);
    commit(); const again = $(`#dJalons [data-j="${j.id}"]`); again && again.focus();
  });
  $("#noteForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = $("#noteIn").value.trim(), m = mission(openId);
    $("#noteErr").hidden = !!v; $("#noteIn").setAttribute("aria-invalid", String(!v));
    if (!v) { $("#noteIn").focus(); return; }
    m.notes.push({ t: now(), who: "cl", text: v }); $("#noteIn").value = ""; $("#noteIn").removeAttribute("aria-invalid");
    feed(`Note ajoutée sur ${m.name}`); commit(); toast("Note ajoutée.");
  });
  $("#dDeliver").addEventListener("click", () => {
    const m = mission(openId), prev = { state: m.state, done: m.jalons.map(j => j.done) };
    if (m.state === "livree") { m.state = "cours"; feed(`Mission reprise : ${m.name}`); }
    else { m.state = "livree"; m.jalons.forEach(j => { j.done = true; }); feed(`Mission livrée : ${m.name}`); }
    commit();
    toast(m.state === "livree" ? `« ${m.name} » marquée livrée.` : `« ${m.name} » reprise.`, () => { m.state = prev.state; m.jalons.forEach((j, i) => { j.done = prev.done[i]; }); commit(); });
    $("#dDeliver").focus();
  });
  $("#dArchive").addEventListener("click", () => {
    const m = mission(openId); m.archived = true; MS.sel.delete(m.id);
    feed(`Mission archivée : ${m.name}`); commit(); closeDrawer();
    toast(`« ${m.name} » archivée.`, () => { m.archived = false; feed(`Archivage annulé : ${m.name}`); commit(); });
  });
  $("#dChrono").addEventListener("click", () => {
    const id = openId; S.chrono.m = id; save(); opener = null; closeDrawer();
    go("chrono"); renderChrono(); $("#logMission").value = id; $("#chStart").focus();
  });

  /* ---------------------------------------------------------------------
     Nouvelle mission
     --------------------------------------------------------------------- */
  const newDlg = $("#newDlg");
  let newOpener = null;
  function openNew() {
    newOpener = document.activeElement;
    $("#newForm").reset();
    $("#nOwner").innerHTML = PEOPLE.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
    $("#clientList").innerHTML = [...new Set(S.missions.map(m => m.client))].map(c => `<option value="${esc(c)}"></option>`).join("");
    const d = new Date(addDays(now(), 7)); $("#nDue").value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    $("#nDue").min = new Date(now() - new Date().getTimezoneOffset() * MIN).toISOString().slice(0, 10);
    $$("#newForm .err").forEach(e => { e.hidden = true; }); $$("#newForm [aria-invalid]").forEach(e => e.removeAttribute("aria-invalid"));
    newDlg.showModal(); $("#nName").focus();
  }
  newDlg.addEventListener("close", () => { (newOpener && newOpener.isConnected ? newOpener : $("#newBtn")).focus(); });
  $$("[data-close]").forEach(b => b.addEventListener("click", () => b.closest("dialog").close()));
  $("#newForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#nName").value.trim(), client = $("#nClient").value.trim(), h = +$("#nHours").value, due = $("#nDue").value;
    const dueT = due ? new Date(`${due}T18:00`).getTime() : NaN;
    const checks = [["nName", name.length > 0], ["nClient", client.length > 0], ["nHours", Number.isInteger(h) && h >= 1 && h <= 999], ["nDue", !isNaN(dueT) && dayStart(dueT) >= dayStart(now())]];
    let first = null;
    checks.forEach(([id, ok]) => { $("#" + id).setAttribute("aria-invalid", String(!ok)); $(`#${id}Err`).hidden = ok; if (!ok && !first) first = id; });
    if (first) { $("#" + first).focus(); return; }
    const n = Math.max(...S.missions.map(m => +m.id.slice(2))) + 1;
    const m = { id: `M-${n}`, name, client, owner: $("#nOwner").value, planned: h, state: "cours", jalons: [{ id: Math.random().toString(36).slice(2, 9), label: "Premier jalon", due: dueT, done: false }], notes: [], created: now() };
    S.missions.push(m); feed(`Mission créée : ${name}`); commit(); newDlg.close();
    toast(`Mission « ${name} » créée.`, () => { S.missions = S.missions.filter(x => x !== m); feed(`Création annulée : ${name}`); commit(); });
  });

  /* ---------------------------------------------------------------------
     6 · Chronographe
     --------------------------------------------------------------------- */
  (function buildChrono() {
    let h = "";
    for (let i = 0; i < 240; i++) {
      const a = i * 1.5 * Math.PI / 180, sec = i % 4 === 0, five = i % 20 === 0;
      const r2 = 150, r1 = five ? 134 : sec ? 141 : 146;
      h += `<line class="${five ? "f" : sec ? "s" : ""}" x1="${160 + r1 * Math.sin(a)}" y1="${160 - r1 * Math.cos(a)}" x2="${160 + r2 * Math.sin(a)}" y2="${160 - r2 * Math.cos(a)}"/>`;
      if (five) { const v = i / 4 || 60; h += `<text x="${160 + 120 * Math.sin(a)}" y="${160 - 120 * Math.cos(a)}">${v}</text>`; }
    }
    $("#chTicks").innerHTML = h; h = "";
    for (let i = 0; i < 30; i++) {
      const a = i * 12 * Math.PI / 180, f = i % 5 === 0, r1 = f ? 28 : 31;
      h += `<line class="${f ? "f" : ""}" x1="${r1 * Math.sin(a)}" y1="${-r1 * Math.cos(a)}" x2="${35 * Math.sin(a)}" y2="${-35 * Math.cos(a)}"/>`;
      if (f && i) h += `<text x="${20 * Math.sin(a)}" y="${-20 * Math.cos(a)}">${i}</text>`;
    }
    $("#chSubTicks").innerHTML = h;
  })();
  const elapsed = () => S.chrono.acc + (S.chrono.run ? now() - S.chrono.t0 : 0);
  let raf = 0;
  function paintChrono() {
    const e = elapsed(), s = Math.floor(e / 1000);
    // Trotteuse à 4 alternances par seconde (pas de 1,5°) ; une par seconde en mouvement réduit.
    const step = reduced() ? 1000 : 250;
    $("#chSec").style.transform = `rotate(${(Math.floor(e / step) * step / 1000 % 60) * 6}deg)`;
    $("#chMinHand").style.transform = `rotate(${(Math.floor(s / 60) % 30) * 12}deg)`;
    setG($("#chH"), Math.min(99, Math.floor(s / 3600))); setG($("#chM"), Math.floor(s / 60) % 60); setG($("#chS"), s % 60);
    const mins = Math.ceil(e / MIN);
    $("#logAmount").textContent = e ? dur(Math.max(1, mins)) : "0 min";
    $("#chReset").disabled = !e;
    const nr = $("#navRun"); nr.hidden = !S.chrono.run; if (S.chrono.run) $("b", nr).textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }
  function loop() { paintChrono(); raf = S.chrono.run ? requestAnimationFrame(loop) : 0; }
  function renderChrono() {
    const start = $("#chStart");
    start.innerHTML = S.chrono.run ? `<svg class="ic" aria-hidden="true"><use href="#i-pause"/></svg><span>Arrêter</span>` : `<svg class="ic" aria-hidden="true"><use href="#i-play"/></svg><span>${elapsed() ? "Reprendre" : "Démarrer"}</span>`;
    const opts = live().filter(m => m.state !== "livree");
    const sel = $("#logMission"), cur = S.chrono.m || sel.value;
    sel.innerHTML = `<option value="">Choisir une mission</option>` + opts.map(m => `<option value="${m.id}">${esc(m.name)} · ${esc(m.client)}</option>`).join("");
    sel.value = opts.some(m => m.id === cur) ? cur : "";
    const f = $("#entFilter"), fv = f.value;
    f.innerHTML = `<option value="moi">Mes relevés</option><option value="">Toute l'équipe</option><optgroup label="Par mission">` + live().map(m => `<option value="${m.id}">${esc(m.name)}</option>`).join("") + `</optgroup>`;
    f.value = fv === "" || fv === "moi" || live().some(m => m.id === fv) ? fv : "moi";
    paintChrono(); if (S.chrono.run && !raf) loop();
  }
  $("#chStart").addEventListener("click", () => {
    const c = S.chrono;
    if (c.run) { c.acc += now() - c.t0; c.run = false; $("#chText").textContent = `Chronographe arrêté à ${dur(Math.max(1, Math.ceil(c.acc / MIN)))}.`; }
    else { c.t0 = now(); c.run = true; $("#chText").textContent = "Chronographe en marche."; }
    save(); renderChrono();
  });
  $("#chReset").addEventListener("click", () => { S.chrono = { run: false, t0: 0, acc: 0, m: S.chrono.m }; save(); renderChrono(); $("#chText").textContent = "Chronographe remis à zéro."; $("#chStart").focus(); });
  $$(".quick [data-add]").forEach(b => b.addEventListener("click", () => { S.chrono.acc += +b.dataset.add * MIN; $("#logTimeErr").hidden = true; save(); renderChrono(); $("#chText").textContent = `${b.textContent.trim()} ajoutées, total ${dur(Math.ceil(elapsed() / MIN))}.`; }));
  $("#logMission").addEventListener("change", e => { S.chrono.m = e.target.value; e.target.removeAttribute("aria-invalid"); $("#logMissionErr").hidden = true; save(); });
  $("#logForm").addEventListener("submit", e => {
    e.preventDefault();
    const mId = $("#logMission").value, el = elapsed();
    $("#logMission").setAttribute("aria-invalid", String(!mId)); $("#logMissionErr").hidden = !!mId;
    $("#logTimeErr").hidden = el > 0;
    if (!mId) { $("#logMission").focus(); return; }
    if (!el) { $("#chStart").focus(); return; }
    const min = Math.max(1, Math.round(el / MIN)), m = mission(mId);
    const entry = { id: `e${now()}`, m: mId, p: "cl", t: now() - min * MIN, min, note: $("#logNote").value.trim() };
    S.entries.push(entry); S.chrono = { run: false, t0: 0, acc: 0, m: mId };
    feed(`Relevé enregistré : ${dur(min)} sur ${m.name}`);
    $("#logNote").value = ""; $("#logMission").removeAttribute("aria-invalid");
    newEntry = entry.id; commit();
    toast(`${dur(min)} enregistrée${min > 1 ? "s" : ""} sur « ${m.name} ».`, () => { S.entries = S.entries.filter(x => x !== entry); feed(`Relevé annulé : ${m.name}`); commit(); });
  });

  // Relevés : groupés par jour, chargés par pages de cinq jours
  let entDays = 5, newEntry = null;
  function renderEntries() {
    const f = $("#entFilter").value;
    const list = S.entries.filter(e => (!f || (f === "moi" ? e.p === "cl" : e.m === f)) && mission(e.m) && !mission(e.m).archived).sort((a, b) => b.t - a.t);
    const days = [...new Set(list.map(e => dayStart(e.t)))];
    const shown = days.slice(0, entDays);
    $("#entList").innerHTML = shown.length ? shown.map(d => {
      const es = list.filter(e => dayStart(e.t) === d), tot = es.reduce((s, e) => s + e.min, 0);
      return `<div class="ent-day"><h3>${esc(F.dayLong.format(d))}<span>${dur(tot)}</span></h3><ul>${es.map(e => `<li class="ent${e.id === newEntry ? " is-new" : ""}" data-e="${e.id}"><time>${F.time.format(e.t)}</time><span><span class="e-mis">${esc(mission(e.m).name)}</span><span class="e-note">${esc(person(e.p).name)}${e.note ? ` · ${esc(e.note)}` : ""}</span></span><span class="e-dur">${dur(e.min)}</span><button class="icon-btn" type="button" data-del="${e.id}" aria-label="Supprimer le relevé de ${F.time.format(e.t)}, ${esc(mission(e.m).name)}"><svg class="ic" aria-hidden="true"><use href="#i-trash"/></svg></button></li>`).join("")}</ul></div>`;
    }).join("") : `<p class="ent-empty">Aucun relevé pour cette mission. Lancez le chronographe pour commencer.</p>`;
    const more = days.length > entDays;
    $("#entMore").hidden = !more; $("#entEnd").hidden = more || !shown.length;
    newEntry = null;
  }
  $("#entFilter").addEventListener("change", () => { entDays = 5; renderEntries(); });
  $("#entMore").addEventListener("click", () => {
    const b = $("#entMore"); b.disabled = true; b.setAttribute("aria-busy", "true"); b.textContent = "Chargement…";
    setTimeout(() => {
      entDays += 5; b.disabled = false; b.removeAttribute("aria-busy"); b.textContent = "Charger les jours précédents"; renderEntries();
      (b.hidden ? $("#entEnd") : b).setAttribute("tabindex", "-1"); (b.hidden ? $("#entEnd") : b).focus();
    }, 450);
  });
  $("#entList").addEventListener("click", e => {
    const b = e.target.closest("[data-del]"); if (!b) return;
    const en = S.entries.find(x => x.id === b.dataset.del); if (!en) return;
    S.entries = S.entries.filter(x => x !== en); commit();
    toast(`Relevé de ${dur(en.min)} supprimé.`, () => { S.entries.push(en); commit(); });
    $("#h-entries").setAttribute("tabindex", "-1"); $("#h-entries").focus();
  });

  /* ---------------------------------------------------------------------
     9 · Réglages : marque, profil, données
     --------------------------------------------------------------------- */
  const METALS = { bronze: [62, 0.105, 0.47, 0.8], acier: [255, 0.13, 0.46, 0.79], "or-rose": [28, 0.1, 0.48, 0.81], rhodium: [200, 0.015, 0.44, 0.82], email: [165, 0.09, 0.45, 0.8] };
  const CASES = { arete: [2, 3, 6], coussin: [6, 10, 14], galet: [10, 18, 24] };
  function applyPrefs() {
    const m = P.metal || "bronze", c = P.case || "coussin", d = P.density || "confortable";
    m === "bronze" ? delete root.dataset.metal : (root.dataset.metal = m);
    c === "coussin" ? delete root.dataset.case : (root.dataset.case = c);
    d === "compacte" ? (root.dataset.density = "compacte") : delete root.dataset.density;
    $(`[name=metal][value="${m}"]`).checked = true; $(`[name=case][value="${c}"]`).checked = true; $(`[name=density][value="${d}"]`).checked = true;
    const [h, ch, l, ld] = METALS[m], [r1, r2, r3] = CASES[c];
    $("#tokOut").textContent = `:root {\n  /* Métal : ${$(`[name=metal][value="${m}"]`).parentElement.textContent.trim()} */\n  --m-h: ${h};\n  --m-c: ${ch};\n  --m-l: ${l};\n  --m-l-dark: ${ld};\n  /* Boîte : ${c} */\n  --r-ctl: ${r1}px;\n  --r-card: ${r2}px;\n  --r-layer: ${r3}px;${d === "compacte" ? "\n  /* Densité compacte */\n  --row: 40px;\n  --ctl: 36px;" : ""}\n}`;
    requestAnimationFrame(() => placeHand(false));
  }
  $$(".brandset input[type=radio]").forEach(r => r.addEventListener("change", () => { P[r.name] = r.value; savePrefs(); applyPrefs(); }));
  $("#tokCopy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("#tokOut").textContent); toast("Tokens copiés dans le presse-papiers."); }
    catch (e) { toast("Copie refusée par le navigateur : sélectionnez le bloc et copiez-le."); }
  });
  function fillProfile() { $("#pName").value = S.profile.name; $("#pMail").value = S.profile.mail; $("#pRole").value = S.profile.role; }
  $("#profForm").addEventListener("submit", e => {
    e.preventDefault();
    const n = $("#pName").value.trim(), mail = $("#pMail").value.trim();
    const okN = n.length >= 2, okM = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail);
    $("#pName").setAttribute("aria-invalid", String(!okN)); $("#pNameErr").hidden = okN;
    $("#pMail").setAttribute("aria-invalid", String(!okM)); $("#pMailErr").hidden = okM;
    if (!okN) return $("#pName").focus(); if (!okM) return $("#pMail").focus();
    S.profile = { name: n, mail, role: $("#pRole").value.trim() }; commit(); toast("Profil enregistré.");
  });
  $("#meBtn").addEventListener("click", () => { go("reglages"); setTimeout(() => $("#pName").focus(), 30); });
  $("#resetBtn").addEventListener("click", () => $("#resetDlg").showModal());
  $("#resetDlg").addEventListener("close", () => { if (!resetting) $("#resetBtn").focus(); });
  let resetting = false;
  $("#resetOk").addEventListener("click", () => {
    resetting = true; $("#resetDlg").close(); resetting = false;
    try { localStorage.removeItem(KEY); localStorage.removeItem(PKEY); } catch (e) { /* rien */ }
    S = seed(); P = {}; MS.sel.clear(); MS.f = "tout"; MS.q = ""; MS.sim = null; $("#mSearch").value = "";
    setFace(matchMedia("(prefers-color-scheme: dark)").matches ? "nuit" : "opaline", false, false);
    applyPrefs(); fillProfile(); commit(); go("cadran"); toast("Démonstration réinitialisée.");
  });

  /* ---------------------------------------------------------------------
     Faces : Opaline et Nuit
     --------------------------------------------------------------------- */
  function setFace(face, remember = true, animate = true) {
    const apply = () => {
      root.dataset.theme = face;
      $("#faceNext").textContent = face === "nuit" ? ", passer en face Opaline" : ", passer en face Nuit";
      $("#faceLbl").textContent = face === "nuit" ? "Nuit" : "Opaline";
    };
    if (remember) { P.theme = face; savePrefs(); }
    if (animate && document.startViewTransition && !reduced()) document.startViewTransition(apply);
    else apply();
  }
  $("#faceBtn").addEventListener("click", () => setFace(root.dataset.theme === "nuit" ? "opaline" : "nuit"));
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", e => { if (!P.theme) setFace(e.matches ? "nuit" : "opaline", false); });

  /* ---------------------------------------------------------------------
     Palette de commandes
     --------------------------------------------------------------------- */
  const pal = $("#palette");
  let palItems = [], palIdx = 0, palOpener = null;
  function palSource() {
    const nav = [["cadran", "12", "Cadran"], ["missions", "3", "Missions"], ["chrono", "6", "Chronographe"], ["reglages", "9", "Réglages"]]
      .map(([r, i, l]) => ({ label: `Aller à ${l}`, idx: i, kind: "Rubrique", run: () => go(r, true) }));
    const acts = [
      { label: "Créer une mission", kind: "Action", run: () => openNew() },
      { label: S.chrono.run ? "Arrêter le chronographe" : "Démarrer le chronographe", kind: "Action", run: () => { go("chrono"); $("#chStart").click(); } },
      { label: root.dataset.theme === "nuit" ? "Passer en face Opaline" : "Passer en face Nuit", kind: "Action", run: () => setFace(root.dataset.theme === "nuit" ? "opaline" : "nuit") },
      { label: "Voir les missions en retard", kind: "Action", run: () => { location.hash = "#missions?f=retard"; } },
    ];
    const ms = live().map(m => ({ label: m.name, sub: m.client, kind: "Mission", run: () => { go("missions"); openMission(m.id, $("#openPalette")); } }));
    return nav.concat(acts, ms);
  }
  function palRender() {
    const q = fold($("#palIn").value.trim());
    palItems = palSource().filter(it => !q || fold(`${it.label} ${it.sub || ""} ${it.kind}`).includes(q)).slice(0, 12);
    palIdx = Math.min(palIdx, Math.max(0, palItems.length - 1));
    $("#palList").innerHTML = palItems.map((it, i) => `<li role="option" id="po${i}" aria-selected="${i === palIdx}" data-i="${i}">${it.idx ? `<span class="p-idx" aria-hidden="true">${it.idx}</span>` : ""}<span>${esc(it.label)}${it.sub ? ` <span class="p-sub">· ${esc(it.sub)}</span>` : ""}</span><span class="p-kind">${it.kind}</span></li>`).join("");
    $("#palEmpty").hidden = !!palItems.length;
    $("#palIn").setAttribute("aria-activedescendant", palItems.length ? `po${palIdx}` : "");
    const sel = $(`#po${palIdx}`); sel && sel.scrollIntoView({ block: "nearest" });
  }
  function openPal() { if (pal.open) return; palOpener = document.activeElement; $("#palIn").value = ""; palIdx = 0; palRender(); pal.showModal(); $("#palIn").focus(); }
  function runPal(i) { const it = palItems[i]; if (!it) return; palOpener = null; pal.close(); it.run(); }
  pal.addEventListener("close", () => { if (palOpener && palOpener.isConnected) palOpener.focus(); });
  pal.addEventListener("click", e => { if (e.target === pal) pal.close(); const li = e.target.closest("li[data-i]"); if (li) runPal(+li.dataset.i); });
  $("#palIn").addEventListener("input", () => { palIdx = 0; palRender(); });
  $("#palIn").addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!palItems.length) return; palIdx = (palIdx + (e.key === "ArrowDown" ? 1 : -1) + palItems.length) % palItems.length; palRender(); }
    else if (e.key === "Enter") { e.preventDefault(); runPal(palIdx); }
  });
  $("#openPalette").addEventListener("click", openPal);
  document.addEventListener("keydown", e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPal(); }
    else if (e.key === "/" && !typing && !document.querySelector("dialog[open]")) { e.preventDefault(); openPal(); }
    else if (e.key === "Escape" && !$("#simMenu").hidden) { closeSim(true); }
  });

  /* ---------------------------------------------------------------------
     Toasts avec annulation
     --------------------------------------------------------------------- */
  function toast(msg, undo) {
    const box = $("#toasts"), t = document.createElement("div");
    t.className = "toast"; t.innerHTML = `<span>${esc(msg)}</span>`;
    if (undo) {
      const b = document.createElement("button"); b.type = "button"; b.textContent = "Annuler";
      b.addEventListener("click", () => { undo(); t.remove(); toast("Action annulée."); });
      t.appendChild(b);
    }
    box.appendChild(t); while (box.children.length > 3) box.firstElementChild.remove();
    // Les toasts restent au-dessus d'un tiroir ou d'un dialogue ouvert (couche supérieure).
    if (box.showPopover) { try { if (box.matches(":popover-open")) box.hidePopover(); box.showPopover(); } catch (e) { /* sans popover : position fixe */ } }
    setTimeout(() => { t.remove(); if (!box.children.length && box.hidePopover && box.matches(":popover-open")) box.hidePopover(); }, undo ? 7000 : 4000);
  }

  /* ---------------------------------------------------------------------
     Rubriques et mise à l'heure
     --------------------------------------------------------------------- */
  const ROUTES = { cadran: ["12", "Cadran"], missions: ["3", "Missions"], chrono: ["6", "Chronographe"], reglages: ["9", "Réglages"] };
  let current = null, setTimer = 0;
  function go(r, focus) { const h = `#${r}`; if (location.hash !== h) { pendingFocus = !!focus; location.hash = h; } else route(); }
  let pendingFocus = false;
  function route() {
    const [r0, qs] = location.hash.slice(1).split("?"), r = ROUTES[r0] ? r0 : "cadran";
    const params = new URLSearchParams(qs || "");
    if (params.get("f") && r === "missions") { MS.f = params.get("f"); MS.q = ""; $("#mSearch").value = ""; MS.sim = null; }
    const changed = r !== current; current = r;
    $$(".view").forEach(v => { v.hidden = v.dataset.view !== r; });
    $$(".nav a").forEach(a => a.dataset.route === r ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    $("#crumbIdx").textContent = ROUTES[r][0]; $("#crumbLbl").textContent = ROUTES[r][1];
    document.title = `${ROUTES[r][1]} · Cadran UI`;
    placeHand(true);
    if (r === "cadran") renderOverview(changed);
    if (r === "missions") renderMissions();
    if (r === "chrono") { renderChrono(); renderEntries(); }
    if (r === "reglages") fillProfile();
    if (changed) setTime($(`#v-${r}`));
    if (pendingFocus || params.get("f")) { const h1 = $(`#v-${r} h1`); h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
    if (changed) window.scrollTo(0, 0);
    pendingFocus = false;
  }
  // Mise à l'heure : les contenants s'allument dans l'ordre de lecture, les instruments bougent.
  function setTime(view) {
    clearTimeout(setTimer);
    if (reduced()) { root.classList.remove("setting"); return; }
    root.classList.add("setting");
    const blocks = $$("[data-set]", view);
    blocks.forEach((b, i) => { b.classList.remove("is-on"); b.style.setProperty("--i", i); });
    requestAnimationFrame(() => requestAnimationFrame(() => blocks.forEach(b => b.classList.add("is-on"))));
    setTimer = setTimeout(() => { root.classList.remove("setting"); blocks.forEach(b => b.classList.remove("is-on")); }, 1500);
  }
  addEventListener("hashchange", route);
  $$(".nav a").forEach(a => a.addEventListener("click", () => { pendingFocus = true; }));
  $("#seeLate").addEventListener("click", () => { pendingFocus = true; });

  /* Rendu global après chaque changement d'état */
  function commit() {
    save();
    renderRail();
    if (current === "cadran") renderOverview(false);
    if (current === "missions") renderMissions();
    if (current === "chrono") { renderChrono(); renderEntries(); }
    if (openId) renderDrawer();
  }

  /* ---------------------------------------------------------------------
     Écouteurs de la vue Missions
     --------------------------------------------------------------------- */
  $("#mSearch").addEventListener("input", e => { MS.q = e.target.value; renderMissions(); });
  $("#mFilter").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; MS.f = b.dataset.f; renderMissions(); });
  $("#mTable thead").addEventListener("click", e => {
    const b = e.target.closest(".sort"); if (!b) return;
    const k = b.dataset.sort; MS.sort = { k, dir: MS.sort.k === k ? -MS.sort.dir : 1 }; renderMissions();
  });
  $("#selAll").addEventListener("change", e => { const ids = visible().map(m => m.id); ids.forEach(id => e.target.checked ? MS.sel.add(id) : MS.sel.delete(id)); renderMissions(); });
  $("#mBody").addEventListener("change", e => { const id = e.target.dataset.sel; if (!id) return; e.target.checked ? MS.sel.add(id) : MS.sel.delete(id); renderMissions(); $(`[data-sel="${id}"]`).focus(); });
  $("#mBody").addEventListener("click", e => {
    if (e.target.closest("input, button")) return;
    const tr = e.target.closest("tr[data-id]"); if (tr) openMission(tr.dataset.id, $(".m-name", tr));
  });
  $("#bulkClear").addEventListener("click", () => { MS.sel.clear(); renderMissions(); $("#selAll").focus(); });
  $("#bulkShift").addEventListener("click", () => {
    const ms = [...MS.sel].map(mission).filter(Boolean), before = ms.map(m => m.jalons.map(j => j.due));
    ms.forEach(m => m.jalons.forEach(j => { if (!j.done) j.due = addDays(j.due, 7); }));
    feed(`${ms.length} mission${ms.length > 1 ? "s" : ""} décalée${ms.length > 1 ? "s" : ""} d'une semaine`); commit();
    toast(`Jalons ouverts décalés d'une semaine (${ms.length}).`, () => { ms.forEach((m, i) => m.jalons.forEach((j, k) => { j.due = before[i][k]; })); commit(); });
  });
  $("#bulkDone").addEventListener("click", () => {
    const ms = [...MS.sel].map(mission).filter(Boolean), before = ms.map(m => ({ s: m.state, d: m.jalons.map(j => j.done) }));
    ms.forEach(m => { m.state = "livree"; m.jalons.forEach(j => { j.done = true; }); });
    MS.sel.clear(); feed(`${ms.length} mission${ms.length > 1 ? "s" : ""} livrée${ms.length > 1 ? "s" : ""}`); commit(); $("#selAll").focus();
    toast(`${ms.length} mission${ms.length > 1 ? "s" : ""} marquée${ms.length > 1 ? "s" : ""} livrée${ms.length > 1 ? "s" : ""}.`, () => { ms.forEach((m, i) => { m.state = before[i].s; m.jalons.forEach((j, k) => { j.done = before[i].d[k]; }); }); commit(); });
  });
  $("#exportBtn").addEventListener("click", exportCSV);
  function closeSim(focus) { $("#simMenu").hidden = true; $("#simBtn").setAttribute("aria-expanded", "false"); if (focus) $("#simBtn").focus(); }
  $("#simBtn").addEventListener("click", () => { const open = $("#simMenu").hidden; $("#simMenu").hidden = !open; $("#simBtn").setAttribute("aria-expanded", String(open)); if (open) $("#simMenu button").focus(); });
  $("#simMenu").addEventListener("keydown", e => {
    const bs = $$("#simMenu button"), i = bs.indexOf(document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); bs[(i + (e.key === "ArrowDown" ? 1 : -1) + bs.length) % bs.length].focus(); }
  });
  document.addEventListener("click", e => { if (!$("#simMenu").hidden && !e.target.closest(".menu-wrap")) closeSim(false); });
  let simTimer = 0;
  function simulate(kind) {
    clearTimeout(simTimer); MS.sim = kind; renderMissions();
    if (kind === "loading") simTimer = setTimeout(() => { MS.sim = null; renderMissions(); }, 1600);
  }
  $("#simMenu").addEventListener("click", e => { const b = e.target.closest("[data-sim]"); if (!b) return; closeSim(false); simulate(b.dataset.sim); $("#h-missions").focus(); });
  $("#mState").addEventListener("click", e => {
    const a = e.target.closest("[data-act]")?.dataset.act; if (!a) return;
    if (a === "retry") { simulate("loading"); $("#h-missions").focus(); }
    if (a === "new") openNew();
    if (a === "unsim") { MS.sim = null; renderMissions(); $("#h-missions").focus(); }
    if (a === "clear") { MS.q = ""; MS.f = "tout"; $("#mSearch").value = ""; renderMissions(); $("#mSearch").focus(); }
  });

  /* Ouvertures de fiche depuis n'importe quelle vue */
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-open]"); if (!b || b.closest("#mBody") && b.tagName !== "BUTTON") return;
    if (b.closest("#drawer")) return;
    e.preventDefault(); openMission(b.dataset.open, b);
  });
  $("#weekMs").addEventListener("pointerover", e => msTip(e.target.closest(".ms")));
  $("#weekMs").addEventListener("pointerout", () => msTip(null));
  $("#weekMs").addEventListener("focusin", e => msTip(e.target.closest(".ms")));
  $("#weekMs").addEventListener("focusout", () => msTip(null));
  const bt = $("#batons");
  bt.addEventListener("focus", () => { bt.dataset.kb = "1"; moveBaton(curBaton); });
  bt.addEventListener("blur", () => { delete bt.dataset.kb; $$(".bt", bt).forEach(b => b.classList.remove("is-cur")); });
  bt.addEventListener("keydown", e => {
    const k = { ArrowRight: curBaton + 1, ArrowLeft: curBaton - 1, Home: 0, End: 6 }[e.key];
    if (k === undefined) return; e.preventDefault(); moveBaton(k);
  });
  bt.addEventListener("pointerover", e => { const b = e.target.closest(".bt"); if (b) { bt.dataset.kb = "1"; moveBaton(+b.dataset.i); } });
  $("#newBtn").addEventListener("click", openNew);

  /* Horloge : une seconde, l'heure du rail ; une minute, l'échéancier et le compte à rebours. */
  let lastMin = new Date().getMinutes();
  setInterval(() => {
    tickClock();
    const m = new Date().getMinutes();
    if (m !== lastMin) { lastMin = m; if (current === "cadran") { renderCountdown(false); placeNow(false); } renderRail(); }
    if (!S.chrono.run && current === "chrono") paintChrono();
  }, 1000);
  new ResizeObserver(() => { if (current === "cadran") { drawWeek(); placeNow(false); } placeHand(false); }).observe($("#main"));
  addEventListener("storage", e => { if (e.key === KEY) { load(); commit(); } });

  /* Démarrage */
  setFace(root.dataset.theme || "opaline", false, false);
  applyPrefs(); tickClock(); renderRail(true); fillProfile();
  if (!location.hash) history.replaceState(null, "", "#cadran");
  route();
  if (S.chrono.run) loop();
  document.fonts && document.fonts.ready.then(() => { placeHand(false); if (current === "cadran") { drawWeek(); placeNow(false); } });
})();
