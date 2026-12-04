#!/usr/bin/env node
// Cadran UI : parcours Playwright (Node).
// Lancer  : NODE_PATH=$(npm root -g) node collections/design-systems/cadran-ui/files/tests/flows.mjs
// Options : CHROMIUM_PATH=/chemin/chrome ; SHOTS=/tmp/cadran/ pour enregistrer les captures ;
//           AXE=/chemin/axe.min.js pour ajouter un audit axe-core (WCAG 2 A/AA) sur chaque vue, chaque face et chaque métal.
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const here = path.dirname(fileURLToPath(import.meta.url));
const URL = pathToFileURL(path.resolve(here, "../prototype.html")).href;
const OUT = process.env.SHOTS || "";
const AXE = process.env.AXE ? fs.readFileSync(process.env.AXE, "utf8") : "";
const R = [], errs = [];
const ok = (n, c, info = "") => R.push([n, !!c, info]);
const shot = async (pg, name, opts = {}) => { if (OUT) { fs.mkdirSync(OUT, { recursive: true }); await pg.screenshot({ path: path.join(OUT, name), ...opts }); } };
const exe = process.env.CHROMIUM_PATH;
const b = await chromium.launch(exe ? { executablePath: exe } : {});
const watch = pg => { pg.on("pageerror", e => errs.push(e.message)); pg.on("console", m => m.type() === "error" && errs.push(m.text())); };
const overflow = pg => pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const VIEWS = ["cadran", "missions", "chrono", "reglages"];

// ---------- Bureau 1280×800 ----------
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, acceptDownloads: true, colorScheme: "light" });
await ctx.grantPermissions(["clipboard-read", "clipboard-write"]);
const pg = await ctx.newPage(); watch(pg);
const w = t => pg.waitForTimeout(t);
const txt = async s => (await pg.textContent(s)).trim();
const rows = () => pg.locator("#mBody tr").count();
const focusedId = () => pg.evaluate(() => document.activeElement && document.activeElement.id);

await pg.goto(URL);
await w(350); await shot(pg, "motion-setting.png");
ok("mise à l'heure en cours à l'ouverture", await pg.evaluate(() => document.documentElement.classList.contains("setting")));
await w(1800);
ok("mise à l'heure terminée", !(await pg.evaluate(() => document.documentElement.classList.contains("setting"))));
ok("polices embarquées chargées", await pg.evaluate(async () => { await document.fonts.ready; return ["Archivo", "Bodoni Moda"].every(f => document.fonts.check(`16px "${f}"`)); }));
ok("face Opaline par défaut (système clair)", (await pg.getAttribute("html", "data-theme")) === "opaline");
ok("aiguille de navigation sur Cadran", (await pg.getAttribute('.nav a[data-route="cadran"]', "aria-current")) === "page");
ok("pastille de menu : 3 retards", (await txt("#navLate b")) === "3");
ok("prochain jalon : Maquettes V2", (await txt("#nextOpen")) === "Maquettes V2");
const cd = await pg.evaluate(() => ["#cdD", "#cdH", "#cdM"].map(s => document.querySelector(s).dataset.v));
ok("compte à rebours dans les guichets (1 j)", cd[0] === "01" && cd.every(v => /^\d\d$/.test(v)), cd.join(" "));
ok("compte à rebours annoncé en texte", /Maquettes V2 dans 1 jour/.test(await txt("#cdText")));
const pct0 = +(await txt("#capaPct"));
ok("charge calculée depuis les relevés", pct0 > 0 && pct0 < 130, `${pct0} %`);
const reserve0 = await txt("#reserveVal");
ok("réserve de marche affichée", /\d+ h/.test(reserve0), reserve0);
const msCount = await pg.locator("#weekMs .ms").count();
ok("échéancier : jalons de la semaine posés", msCount >= 3, `${msCount}`);
ok("échéancier : jalons en retard en losange", (await pg.locator("#weekMs .ms.is-late").count()) >= 1);
ok("échéancier : aiguille « maintenant » placée", await pg.evaluate(() => parseFloat(getComputedStyle(document.querySelector("#nowHand")).transform.split(",")[4]) > 0));
await shot(pg, "cadran.png");

// Jalon au clavier : infobulle puis fiche
await pg.focus("#weekMs .ms"); await w(80);
ok("jalon : le focus affiche l'infobulle", !(await pg.isHidden("#msTip")));
await pg.keyboard.press("Enter"); await w(300);
ok("jalon : Entrée ouvre la fiche", await pg.evaluate(() => document.querySelector("#drawer").open));
await pg.keyboard.press("Escape"); await w(200);
ok("fiche : Échap ferme et rend le focus au jalon", await pg.evaluate(() => document.activeElement.classList.contains("ms")));

// Graphique au clavier
await pg.focus("#batons"); await w(60);
const live0 = await txt("#batonsLive");
await pg.keyboard.press("ArrowLeft"); await w(60);
const live1 = await txt("#batonsLive");
ok("temps saisi : flèches annoncées", live0.length > 5 && live1 !== live0 && /saisies|à venir/.test(live1), live1);
await pg.keyboard.press("Home"); await w(40);
ok("temps saisi : Début sur lundi", /^lundi/.test(await txt("#batonsLive")));

// Voir les retards
await pg.click("#seeLate"); await w(400);
ok("Voir les retards : rubrique Missions filtrée", (await pg.getAttribute('#mFilter [data-f="retard"]', "aria-pressed")) === "true" && (await rows()) === 3);
ok("Voir les retards : focus sur le titre", (await focusedId()) === "h-missions");
ok("aiguille de navigation sur Missions", (await pg.getAttribute('.nav a[data-route="missions"]', "aria-current")) === "page");
await pg.click('#mFilter [data-f="tout"]'); await w(80);
ok("filtre Toutes : 12 missions", (await rows()) === 12);

// Recherche sans accents, aucun résultat, effacement
await pg.fill("#mSearch", "reservation"); await w(80);
ok("recherche sans accents", (await rows()) === 1 && /réservation/.test(await txt("#mBody tr")));
await pg.fill("#mSearch", "zzzz"); await w(80);
ok("aucun résultat : état dédié", !(await pg.isHidden("#mState")) && /ne correspond/.test(await txt("#mState")));
await pg.click('#mState [data-act="clear"]'); await w(80);
ok("effacer la recherche et les filtres", (await rows()) === 12 && (await pg.inputValue("#mSearch")) === "" && (await focusedId()) === "mSearch");

// Tri
await pg.click('[data-sort="name"]'); await w(60);
const n1 = await txt("#mBody tr:first-child .m-name");
ok("tri par nom : aria-sort ascendant", (await pg.getAttribute('th:has([data-sort="name"])', "aria-sort")) === "ascending" && n1 === "Application de réservation", n1);
await pg.click('[data-sort="name"]'); await w(60);
ok("tri par nom : descendant", (await pg.getAttribute('th:has([data-sort="name"])', "aria-sort")) === "descending" && (await txt("#mBody tr:first-child .m-name")) === "Tableau de bord interne");
await pg.click('[data-sort="due"]'); await w(60);

// États simulés
await pg.click("#simBtn"); await w(60);
ok("menu Simuler : ouvert, focus sur le premier choix", (await pg.getAttribute("#simBtn", "aria-expanded")) === "true" && (await pg.evaluate(() => document.activeElement.dataset.sim)) === "loading");
await pg.keyboard.press("Escape"); await w(60);
ok("menu Simuler : Échap ferme et rend le focus", (await pg.isHidden("#simMenu")) && (await focusedId()) === "simBtn");
await pg.click("#simBtn"); await pg.click('[data-sim="loading"]'); await w(150);
ok("chargement : remontage affiché", (await pg.locator("#mState .winding").count()) === 1 && (await pg.getAttribute("#mState", "aria-busy")) === "true");
await shot(pg, "etat-chargement.png");
await w(1700);
ok("chargement : retour automatique aux données", (await rows()) === 12 && (await pg.isHidden("#mState")));
await pg.click("#simBtn"); await pg.click('[data-sim="error"]'); await w(100);
ok("erreur : message et Réessayer", /Connexion interrompue/.test(await txt("#mState")));
await pg.click('#mState [data-act="retry"]'); await w(150);
ok("Réessayer : rechargement", (await pg.locator("#mState .winding").count()) === 1);
await w(1700);
ok("Réessayer : données revenues", (await rows()) === 12);
await pg.click("#simBtn"); await pg.click('[data-sim="empty"]'); await w(100);
ok("base vide : action de création", /Aucune mission pour l'instant/.test(await txt("#mState")) && (await pg.locator('#mState [data-act="new"]').count()) === 1);
await pg.click('#mState [data-act="unsim"]'); await w(80);
ok("base vide : retour aux données", (await rows()) === 12);

// Sélection multiple et actions groupées
await pg.check('#mBody tr:nth-child(1) [data-sel]'); await pg.check('#mBody tr:nth-child(2) [data-sel]'); await w(60);
ok("sélection : barre d'actions, 2 missions", !(await pg.isHidden("#bulk")) && (await txt("#bulkCount")) === "2");
ok("sélection : case globale intermédiaire", await pg.evaluate(() => document.querySelector("#selAll").indeterminate));
const due0 = await txt("#mBody tr:nth-child(1) .t-due");
await pg.click("#bulkShift"); await w(120);
ok("décaler d'une semaine : toast avec Annuler", (await pg.locator(".toast button").count()) >= 1);
await pg.click(".toast:last-child button"); await w(120);
ok("décaler : annulation rétablit les échéances", (await txt("#mBody tr:nth-child(1) .t-due")) === due0);
await pg.check('#mBody tr:nth-child(1) [data-sel]').catch(() => {});
await pg.check('#mBody tr:nth-child(2) [data-sel]').catch(() => {});
await pg.click("#bulkDone"); await w(120);
ok("marquer livrées : 4 livrées, sélection vidée", /4 livrées/.test(await txt("#mSub")) && (await pg.isHidden("#bulk")));
await pg.click(".toast:last-child button"); await w(120);
ok("marquer livrées : annulation", /2 livrées/.test(await txt("#mSub")) && (await txt("#navLate b")) === "3");
await pg.check("#selAll"); await w(60);
ok("tout sélectionner : 12", (await txt("#bulkCount")) === "12");
await pg.click("#bulkClear"); await w(60);
ok("désélectionner", await pg.isHidden("#bulk"));

// Export CSV
const [dl] = await Promise.all([pg.waitForEvent("download"), pg.click("#exportBtn")]);
const csv = fs.readFileSync(await dl.path(), "utf8").trim().split(/\r\n/);
ok("export CSV : 12 lignes + en-tête", csv.length === 13 && dl.suggestedFilename() === "missions-cadran.csv" && /Référence/.test(csv[0]));

// Tiroir de mission au clavier
await pg.focus('#mBody .m-name >> nth=0'); await pg.keyboard.press("Enter"); await w(300);
ok("fiche : ouverte au clavier, focus sur Fermer", (await pg.evaluate(() => document.querySelector("#drawer").open)) && (await focusedId()) === "dClose");
const ref = await txt("#dRef");
await pg.focus("#t-jalons"); await pg.keyboard.press("ArrowRight"); await w(60);
ok("onglets : flèche droite sélectionne Temps", (await pg.getAttribute("#t-temps", "aria-selected")) === "true" && !(await pg.isHidden("#p-temps")));
await pg.keyboard.press("End"); await w(60);
ok("onglets : Fin sélectionne Notes", (await pg.getAttribute("#t-notes", "aria-selected")) === "true");
await pg.click('#noteForm button[type="submit"]'); await w(60);
ok("note vide refusée", !(await pg.isHidden("#noteErr")) && (await pg.getAttribute("#noteIn", "aria-invalid")) === "true");
await pg.fill("#noteIn", "Point client mardi matin."); await pg.click('#noteForm button[type="submit"]'); await w(100);
ok("note ajoutée", /Point client mardi matin/.test(await txt("#dNotes")));
await pg.click("#t-jalons"); await w(60);
const open0 = await pg.locator("#dJalons input:not(:checked)").count();
const jid = await pg.locator("#dJalons input:not(:checked)").first().getAttribute("data-j");
await pg.check(`#dJalons [data-j="${jid}"]`); await w(120);
ok("jalon validé depuis la fiche", (await pg.locator("#dJalons input:not(:checked)").count()) === open0 - 1);
ok("jalon validé : mouvement enregistré", await pg.evaluate(() => JSON.parse(localStorage.getItem("cadran.data")).feed[0].text.startsWith("Jalon validé")));
await pg.keyboard.press("Escape"); await w(200);
ok("fiche : Échap rend le focus à la mission", await pg.evaluate(r => document.activeElement.closest("tr")?.dataset.id === r, ref));
await pg.click("#mBody tr:nth-child(3) td.c-client"); await w(300);
ok("fiche : ouverture par clic de ligne", await pg.evaluate(() => document.querySelector("#drawer").open));
await shot(pg, "fiche.png");
await pg.click("#dArchive"); await w(200);
ok("archiver : 11 missions, toast Annuler", (await rows()) === 11 && (await pg.locator(".toast button").count()) >= 1);
await pg.click(".toast:last-child button"); await w(150);
ok("archiver : annulation", (await rows()) === 12);

// Nouvelle mission
await pg.click("#newBtn"); await w(200);
ok("nouvelle mission : dialogue, focus sur l'intitulé", (await focusedId()) === "nName");
await pg.fill("#nDue", ""); await pg.click("#nSubmit"); await w(80);
ok("nouvelle mission : erreurs, focus sur la première", (await focusedId()) === "nName" && !(await pg.isHidden("#nNameErr")) && !(await pg.isHidden("#nClientErr")) && !(await pg.isHidden("#nDueErr")));
await pg.fill("#nName", "Rapport d'activité"); await pg.fill("#nClient", "Maison Ardent");
const in3 = await pg.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + 3); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; });
await pg.fill("#nDue", in3); await pg.click("#nSubmit"); await w(200);
ok("nouvelle mission créée : 13 missions", (await rows()) === 13 && /13 missions/.test(await txt("#mSub")));
ok("nouvelle mission : focus rendu au bouton", (await focusedId()) === "newBtn");
await pg.click(".toast:last-child button"); await w(150);
ok("création annulée", (await rows()) === 12);

// Chronographe
await pg.click('.nav a[data-route="chrono"]'); await w(500);
ok("rubrique Chronographe, focus sur le titre", (await focusedId()) === "h-chrono");
await pg.click("#logSave"); await w(80);
ok("relevé sans mission refusé", !(await pg.isHidden("#logMissionErr")) && (await focusedId()) === "logMission");
await pg.selectOption("#logMission", "M-1041");
await pg.click("#logSave"); await w(80);
ok("relevé à zéro refusé", !(await pg.isHidden("#logTimeErr")));
await pg.click("#chStart"); await w(1400);
ok("chronographe en marche : secondes qui tournent", +(await pg.getAttribute("#chS", "data-v")) >= 1 && /Arrêter/.test(await txt("#chStart")));
ok("chronographe en marche : témoin dans le menu", !(await pg.isHidden("#navRun")));
ok("trotteuse en mouvement", await pg.evaluate(() => getComputedStyle(document.querySelector("#chSec")).transform !== "none"));
await pg.click("#chStart"); await w(80);
ok("arrêt : bouton Reprendre", /Reprendre/.test(await txt("#chStart")) && (await pg.isHidden("#navRun")));
await pg.click("#chReset"); await w(80);
ok("remise à zéro", (await pg.getAttribute("#chS", "data-v")) === "00" && (await txt("#logAmount")) === "0 min");
await pg.click('[data-add="15"]'); await pg.click('[data-add="60"]'); await w(60);
ok("ajout manuel : 1 h 15", (await txt("#logAmount")) === "1 h 15" && (await pg.getAttribute("#chM", "data-v")) === "15");
await pg.fill("#logNote", "Retouches des maquettes");
await pg.click("#logSave"); await w(200);
ok("relevé enregistré : premier de la liste", /Retouches des maquettes/.test(await txt("#entList .ent")) && /1 h 15/.test(await txt("#entList .ent")));
ok("relevé : chronographe remis à zéro", (await txt("#logAmount")) === "0 min");
await shot(pg, "chrono.png");
const pBefore = await pg.evaluate(() => JSON.parse(localStorage.getItem("cadran.data")).entries.length);
await pg.click('.nav a[data-route="cadran"]'); await w(1700);
const pct1 = +(await txt("#capaPct"));
ok("état partagé : charge augmentée (+1 h 15)", pct1 > pct0, `${pct0} → ${pct1} %`);
ok("état partagé : réserve de marche diminuée", (await txt("#reserveVal")) !== reserve0, `${reserve0} → ${await txt("#reserveVal")}`);
ok("état partagé : mouvement « Relevé enregistré »", /Relevé enregistré/.test(await txt("#feedList li")));
await pg.click('.nav a[data-route="chrono"]'); await w(300);
await pg.click('#entList [data-del] >> nth=0'); await w(120);
ok("relevé supprimé, puis rétabli", (await pg.evaluate(() => JSON.parse(localStorage.getItem("cadran.data")).entries.length)) === pBefore - 1);
await pg.click(".toast:last-child button"); await w(120);
ok("relevé rétabli", (await pg.evaluate(() => JSON.parse(localStorage.getItem("cadran.data")).entries.length)) === pBefore);
const days0 = await pg.locator(".ent-day").count();
await pg.click("#entMore"); await w(120);
ok("jours précédents : chargement occupé", (await pg.getAttribute("#entMore", "aria-busy")) === "true");
await w(500);
ok("jours précédents : page suivante", (await pg.locator(".ent-day").count()) > days0);
for (let i = 0; i < 6 && !(await pg.isHidden("#entMore")); i++) { await pg.click("#entMore"); await w(600); }
ok("relevés : fin de liste annoncée", (await pg.isHidden("#entMore")) && !(await pg.isHidden("#entEnd")));
await pg.selectOption("#entFilter", "");
ok("relevés : toute l'équipe", (await pg.locator(".ent").count()) > 10);

// Palette de commandes
await pg.keyboard.press("Control+k"); await w(150);
ok("palette : Ctrl K ouvre, focus dans le champ", (await pg.evaluate(() => document.querySelector("#palette").open)) && (await focusedId()) === "palIn");
await pg.keyboard.type("reserv"); await w(80);
ok("palette : recherche sans accents", /Application de réservation/.test(await txt("#palList")));
await pg.keyboard.press("Enter"); await w(400);
ok("palette : Entrée ouvre la fiche de mission", (await pg.evaluate(() => document.querySelector("#drawer").open)) && (await txt("#dTitle")) === "Application de réservation");
await pg.keyboard.press("Escape"); await w(200);
await pg.focus("#main"); await pg.keyboard.press("/"); await w(150);
await pg.keyboard.type("xyzxyz"); await w(60);
ok("palette : « / » ouvre, aucun résultat annoncé", !(await pg.isHidden("#palEmpty")));
await pg.fill("#palIn", "chrono"); await pg.keyboard.press("ArrowDown"); await w(40);
ok("palette : flèches et option active", (await pg.getAttribute("#palIn", "aria-activedescendant")) === "po1");
await pg.keyboard.press("Escape"); await w(100);
ok("palette : Échap ferme", !(await pg.evaluate(() => document.querySelector("#palette").open)));
await pg.click("#openPalette"); await pg.fill("#palIn", "regl"); await pg.keyboard.press("Enter"); await w(500);
ok("palette : aller à Réglages", (await pg.getAttribute('.nav a[data-route="reglages"]', "aria-current")) === "page");
await shot(pg, "reglages.png");

// Réglages : marque, profil
await pg.check('[name=metal][value="acier"]'); await pg.check('[name=case][value="galet"]'); await pg.check('[name=density][value="compacte"]'); await w(100);
ok("marque : métal, boîte, densité posés", (await pg.getAttribute("html", "data-metal")) === "acier" && (await pg.getAttribute("html", "data-case")) === "galet" && (await pg.getAttribute("html", "data-density")) === "compacte");
const tok = await txt("#tokOut");
ok("tokens générés", /--m-h: 255;/.test(tok) && /--r-card: 18px;/.test(tok) && /--ctl: 36px;/.test(tok));
await pg.click("#tokCopy"); await w(100);
ok("tokens copiés", (await pg.evaluate(() => navigator.clipboard.readText())).includes("--m-h: 255;"));
await pg.fill("#pMail", "pas-une-adresse"); await pg.click('#profForm button[type="submit"]'); await w(60);
ok("profil : adresse invalide refusée", !(await pg.isHidden("#pMailErr")) && (await focusedId()) === "pMail");
await pg.fill("#pName", "Lou Garnier"); await pg.fill("#pMail", "lou@exemple.fr"); await pg.click('#profForm button[type="submit"]'); await w(80);
ok("profil enregistré : rail à jour", (await txt("#meName")) === "Lou Garnier" && (await txt("#meIni")) === "LG");

// Face Nuit
await pg.click("#faceBtn"); await w(1000);
ok("face Nuit : appliquée, nom du bouton à jour", (await pg.getAttribute("html", "data-theme")) === "nuit" && /Face Nuit, passer en face Opaline/.test((await pg.textContent("#faceBtn")).replace(/\s+/g, " ")));
await shot(pg, "marque-nuit.png");
await pg.reload(); await w(1800);
ok("réglages mémorisés après rechargement", (await pg.getAttribute("html", "data-theme")) === "nuit" && (await pg.getAttribute("html", "data-metal")) === "acier" && (await txt("#meName")) === "Lou Garnier");

// Réinitialisation
await pg.click("#resetBtn"); await w(100);
ok("réinitialiser : confirmation", await pg.evaluate(() => document.querySelector("#resetDlg").open));
await pg.keyboard.press("Escape"); await w(100);
ok("réinitialiser : Échap garde les données", (await focusedId()) === "resetBtn" && (await txt("#meName")) === "Lou Garnier");
await pg.click("#resetBtn"); await pg.click("#resetOk"); await w(600);
ok("réinitialisé : profil, marque et face d'origine", (await txt("#meName")) === "Camille Lenoir" && !(await pg.getAttribute("html", "data-metal")) && (await pg.getAttribute("html", "data-theme")) === "opaline");
ok("réinitialisé : retour au Cadran", (await pg.getAttribute('.nav a[data-route="cadran"]', "aria-current")) === "page");

// Noms accessibles
ok("noms accessibles : boutons", await pg.evaluate(() => [...document.querySelectorAll("button")].filter(b => b.offsetParent).every(b => (b.getAttribute("aria-label") || b.textContent).trim().length > 0)));
ok("aucun tiret cadratin dans la page", !(await pg.evaluate(() => document.body.innerText.includes("—"))));

// Audit axe : 4 vues × 2 faces, puis métaux
async function axe(page, label) {
  if (!AXE) return;
  await page.addScriptTag({ content: AXE });
  const res = await page.evaluate(async () => { const r = await axe.run(document, { preload: false, runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } }); return r.violations.map(v => `${v.id} (${v.nodes.length}) ${v.nodes.slice(0, 2).map(n => n.target.join(" ")).join(" | ")}`); });
  ok(`axe : ${label}`, res.length === 0, res.join(" ; "));
}
if (AXE) {
  for (const face of ["opaline", "nuit"]) {
    for (const v of VIEWS) {
      await pg.evaluate(f => { localStorage.setItem("cadran.prefs", JSON.stringify({ theme: f })); }, face);
      await pg.goto(`${URL}#${v}`); await pg.reload(); await w(1800);
      await axe(pg, `${v}, face ${face}`);
    }
  }
  for (const metal of ["acier", "or-rose", "rhodium", "email"]) {
    for (const face of ["opaline", "nuit"]) {
      for (const v of ["cadran", "missions", "reglages"]) {
        await pg.evaluate(([m, f]) => { localStorage.setItem("cadran.prefs", JSON.stringify({ theme: f, metal: m })); }, [metal, face]);
        await pg.goto(`${URL}#${v}`); await pg.reload(); await w(1700);
        await pg.addScriptTag({ content: AXE });
        const res = await pg.evaluate(async () => (await axe.run(document, { runOnly: { type: "rule", values: ["color-contrast"] } })).violations.map(x => x.nodes.length));
        ok(`contraste : ${metal}, ${face}, ${v}`, res.length === 0, res.join(","));
      }
    }
  }
  await pg.evaluate(() => localStorage.clear());
}

// Débordements à 1280 et 1024
for (const [W, H] of [[1280, 800], [1024, 768]]) {
  await pg.setViewportSize({ width: W, height: H });
  for (const v of VIEWS) { await pg.goto(`${URL}#${v}`); await w(250); ok(`aucun débordement : ${v} à ${W} px`, (await overflow(pg)) <= 0); }
}
await pg.goto(`${URL}#missions`); await w(1600); await shot(pg, "tablette-missions.png");
await pg.goto(`${URL}#chrono`); await w(300);
ok("1024 px : poussoirs hors du formulaire", await pg.evaluate(() => { const a = document.querySelector("#chStart").getBoundingClientRect(), f = document.querySelector("#logForm").getBoundingClientRect(); return a.bottom < f.top || a.right < f.left || a.left > f.right || a.top > f.bottom; }));
await ctx.close();

// ---------- Mobile 390×844 ----------
const mctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, colorScheme: "dark" });
const mp = await mctx.newPage(); watch(mp);
await mp.goto(URL); await mp.waitForTimeout(1800);
ok("mobile : face Nuit suit le système", (await mp.getAttribute("html", "data-theme")) === "nuit");
for (const v of VIEWS) { await mp.goto(`${URL}#${v}`); await mp.waitForTimeout(1700); ok(`mobile : aucun débordement, ${v}`, (await overflow(mp)) <= 0); await shot(mp, `mobile-${v}.png`); }
const small = await mp.evaluate(() => [...document.querySelectorAll(".nav a, .top button, .pusher, .table input[type=checkbox]")].filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); const box = e.type === "checkbox" ? e.closest("td").getBoundingClientRect() : r; return [e.id || e.textContent.trim().slice(0, 12), Math.round(box.width), Math.round(box.height)]; }).filter(([, w2, h2]) => w2 < 44 || h2 < 44));
ok("mobile : cibles d'au moins 44 px", small.length === 0, JSON.stringify(small));
await mp.goto(`${URL}#missions`); await mp.waitForTimeout(1600);
await mp.tap("#mBody tr:first-child .m-name"); await mp.waitForTimeout(400);
ok("mobile : fiche plein écran", await mp.evaluate(() => Math.abs(document.querySelector("#drawer").getBoundingClientRect().width - innerWidth) < 2));
await shot(mp, "mobile-fiche.png");
await mctx.close();

// ---------- Mouvement réduit ----------
const rctx = await b.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce", colorScheme: "light" });
const rp = await rctx.newPage(); watch(rp);
await rp.goto(URL); await rp.waitForTimeout(150);
ok("mouvement réduit : pas de mise à l'heure", !(await rp.evaluate(() => document.documentElement.classList.contains("setting"))));
ok("mouvement réduit : aiguille de charge posée d'emblée", await rp.evaluate(() => { const t = getComputedStyle(document.querySelector("#capaNeedle")).transform; return t !== "none" && t !== "matrix(1, 0, 0, 1, 0, 0)"; }));
await rctx.close();

// ---------- Coque de départ ----------
const STARTER = pathToFileURL(path.resolve(here, "../starter.html")).href;
for (const [W, H, scheme] of [[1280, 800, "light"], [390, 844, "dark"]]) {
  const sc = await b.newContext({ viewport: { width: W, height: H }, colorScheme: scheme });
  const sp = await sc.newPage(); watch(sp);
  await sp.goto(STARTER); await sp.waitForTimeout(300);
  ok(`coque de départ : ${W} px, face ${scheme === "dark" ? "nuit" : "opaline"}, sans débordement`, (await overflow(sp)) <= 0 && (await sp.getAttribute("html", "data-theme")) === (scheme === "dark" ? "nuit" : "opaline"));
  await sp.click('.nav a[data-route="reglages"]'); await sp.waitForTimeout(150);
  ok(`coque de départ : navigation, ${W} px`, !(await sp.isHidden('[data-view="reglages"]')) && (await sp.evaluate(() => document.activeElement.id)) === "h-reglages");
  await sp.click("#faceBtn"); await sp.waitForTimeout(900);
  ok(`coque de départ : bascule de face, ${W} px`, (await sp.getAttribute("html", "data-theme")) === (scheme === "dark" ? "opaline" : "nuit"));
  await axe(sp, `coque de départ, ${W} px`);
  await sc.close();
}

await b.close();
ok("aucune erreur JavaScript ou console", errs.length === 0, errs.join(" | "));
const fail = R.filter(r => !r[1]);
for (const [n, c, i] of R) console.log(`${c ? "PASS" : "FAIL"}  ${n}${i ? `  [${i}]` : ""}`);
console.log(`\n${fail.length ? "FAIL" : "PASS"} : ${R.length - fail.length} / ${R.length} vérifications`);
process.exit(fail.length ? 1 : 0);
