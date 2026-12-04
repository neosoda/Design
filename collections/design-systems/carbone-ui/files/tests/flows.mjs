#!/usr/bin/env node
// Carbone UI : parcours Playwright (Node).
// Lancer  : NODE_PATH=$(npm root -g) node collections/design-systems/carbone-ui/files/tests/flows.mjs
// Options : CHROMIUM_PATH=/chemin/chrome ; SHOTS=/tmp/carbone/ pour enregistrer les captures ;
//           AXE=/chemin/axe.min.js pour ajouter un audit axe-core (WCAG 2 A/AA) sur chaque vue et chaque face.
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

// ---------- Bureau 1280×800 ----------
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, acceptDownloads: true, colorScheme: "light" });
await ctx.grantPermissions(["clipboard-read", "clipboard-write"]);
const pg = await ctx.newPage(); watch(pg);
const w = t => pg.waitForTimeout(t);
const txt = async s => (await pg.textContent(s)).trim();
const pressed = s => pg.getAttribute(s, "aria-pressed");

await pg.goto(URL);
await w(400); await shot(pg, "motion-print.png");
ok("mise en registre en cours", await pg.evaluate(() => document.documentElement.classList.contains("printing")));
await w(2200);
ok("mise en registre terminée", !(await pg.evaluate(() => document.documentElement.classList.contains("printing"))));
ok("polices embarquées chargées", await pg.evaluate(async () => { await document.fonts.ready; return ["Schibsted Grotesk", "IBM Plex Mono"].every(f => document.fonts.check(`16px "${f}"`)); }));
ok("face Copie par défaut (système clair)", (await pg.getAttribute("html", "data-theme")) === "copie");
const mrr0 = await txt("#mrr");
ok("revenu mensuel calculé : 8 270 €", mrr0.replace(/\s/g, "") === "8270€", mrr0);
ok("registre : 11 comptes, 3 essais, 3 retards", (await txt("#lgActive")) === "11" && (await txt("#lgTrial")) === "3" && (await txt("#lgLate")) === "3");
ok("pastille de menu : 3 retards", (await txt("#navDue")) === "3");
ok("onglet actif posé sur Vue d'ensemble", (await pg.getAttribute('.tabs a[data-route="apercu"]', "aria-current")) === "page");
ok("date du jour affichée", (await txt("#today")).length > 6);
await shot(pg, "apercu.png");

// Graphique : clavier et survol
await pg.focus("#chart"); await w(100);
ok("graphique : focus montre le dernier mois", !(await pg.isHidden("#chartTip")) && /8\s?270/.test(await txt("#chartTip")));
await pg.keyboard.press("ArrowLeft"); await w(60);
ok("graphique : flèche gauche annoncée", /:/.test(await txt("#chartLive")) && !(await txt("#chartTip")).includes("8 270"));
await pg.keyboard.press("Home"); await w(60);
const first = await txt("#chartLive");
await pg.click('[data-range="6"]'); await w(200);
ok("période 6 mois : 6 points", await pg.evaluate(() => (document.querySelector("#chartSvg .line").getAttribute("d").match(/[ML]/g) || []).length === 6));
ok("période : aria-pressed", (await pressed('[data-range="6"]')) === "true" && (await pressed('[data-range="12"]')) === "false");
await pg.click('[data-range="12"]'); await w(100);
const box = await pg.locator("#chart").boundingBox();
await pg.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5); await w(80);
ok("graphique : survol affiche l'infobulle", !(await pg.isHidden("#chartTip")) && first.length > 0);
await pg.mouse.move(5, 5);

// Tâches : biffure, retrait, annulation, pile vide
await pg.click("#tasks li:first-child .task-txt");
await w(1100);
ok("tâche traitée retirée", (await pg.locator("#tasks li").count()) === 4 && (await txt("#queueCount")) === "4 restantes");
await pg.click(".toast .btn"); await w(200);
ok("annulation : tâche rétablie", (await pg.locator("#tasks li").count()) === 5);
for (let i = 0; i < 5; i++) { await pg.click("#tasks li:first-child .task-txt"); await w(950); }
ok("pile vide : état vide", await pg.isVisible("#queueEmpty"));
await pg.click("#queueReset"); await w(150);
ok("pile rétablie", (await pg.locator("#tasks li").count()) === 5);

// Répartition
ok("répartition : 3 segments, libellé accessible", (await pg.locator("#stack span").count()) === 3 && /Essentiel 5, Pro 6, Équipe 3/.test(await pg.getAttribute("#stack", "aria-label")));

// Lien vers les retards
await pg.click("#lateLink"); await w(700);
ok("lien « Voir les retards » : vue Clients filtrée", (await pg.locator("#rows tr").count()) === 3 && (await pressed('#filters [data-f="retard"]')) === "true");
ok("changement de vue : focus sur le titre", await pg.evaluate(() => document.activeElement.id === "h-clients"));
ok("onglet actif déplacé", (await pg.getAttribute('.tabs a[data-route="clients"]', "aria-current")) === "page");
await shot(pg, "clients-retard.png");

// Clients : filtres, recherche, tri
await pg.click('#filters [data-f="tous"]'); await w(100);
ok("Tous : 14 lignes", (await pg.locator("#rows tr").count()) === 14);
await pg.fill("#q", "fromag"); await w(100);
ok("recherche : 1 ligne", (await pg.locator("#rows tr").count()) === 1);
await pg.fill("#q", "zzz"); await w(100);
ok("recherche sans résultat : état dédié", await pg.isVisible("#stNoMatch") && await pg.isHidden("#grid"));
await pg.click("#clearFilters"); await w(100);
ok("effacer : 14 lignes et focus recherche", (await pg.locator("#rows tr").count()) === 14 && await pg.evaluate(() => document.activeElement.id === "q"));
await pg.click('th[data-sort="mrr"] button'); await w(100);
ok("tri Mensuel décroissant + aria-sort", (await pg.getAttribute('th[data-sort="mrr"]', "aria-sort")) === "descending" && /1\s?450/.test(await txt("#rows tr:first-child td.c-num")));
await pg.click('th[data-sort="mrr"] button'); await w(100);
ok("tri Mensuel croissant", (await pg.getAttribute('th[data-sort="mrr"]', "aria-sort")) === "ascending" && /^290/.test((await txt("#rows tr:first-child td.c-num")).replace(/\s/g, "")));
await pg.click('th[data-sort="name"] button'); await w(100);

// États simulés
await pg.selectOption("#simulate", "loading"); await w(150);
ok("état chargement", await pg.isVisible("#stLoading") && await pg.isHidden("#grid"));
await w(2300);
ok("chargement : retour automatique aux données", await pg.isVisible("#grid") && (await pg.inputValue("#simulate")) === "data");
await pg.selectOption("#simulate", "error"); await w(100);
ok("état erreur", await pg.isVisible("#stError"));
await pg.click("#retry"); await w(150);
ok("réessayer : chargement", await pg.isVisible("#stLoading"));
await w(1200);
ok("réessayer : données", await pg.isVisible("#grid"));
await pg.selectOption("#simulate", "empty"); await w(100);
ok("état base vide avec action", await pg.isVisible("#stEmpty") && await pg.isVisible("#stEmpty [data-new]"));
await pg.selectOption("#simulate", "data"); await w(100);

// Sélection et actions groupées
await pg.click('#rows tr:has-text("Brasserie Lacombe") input'); await w(80);
await pg.click('#rows tr:has-text("Menuiserie Paulin") input'); await w(80);
ok("sélection : barre groupée (2)", await pg.isVisible("#bulk") && (await txt("#bulkN")) === "2");
ok("tout sélectionner : état intermédiaire", await pg.evaluate(() => document.getElementById("checkAll").indeterminate));
await pg.click("#bulkSettle"); await w(200);
ok("marquer à jour : 1 retard restant", (await txt("#navDue")) === "1" && (await pg.locator("#rows .pill.retard").count()) === 1);
const mrr1 = await txt("#mrr");
ok("revenu inchangé (retards déjà comptés)", mrr1 === mrr0);
await pg.check("#checkAll"); await w(80);
ok("tout sélectionner : 14", (await txt("#bulkN")) === "14");
await pg.click("#bulkClear"); await w(80);
ok("désélectionner", await pg.isHidden("#bulk"));

// Export CSV
const [dl] = await Promise.all([pg.waitForEvent("download"), pg.click("#exportCsv")]);
const csv = fs.readFileSync(await dl.path(), "utf8");
ok("export CSV : 14 lignes + en-tête", dl.suggestedFilename() === "clients-atelier-demo.csv" && csv.trim().split(/\r\n/).length === 15);

// Tiroir : ouverture clavier, onglets, note, règlement, Échap
await pg.focus('button[data-open]:text("Transports Giraud")'); await pg.keyboard.press("Enter"); await w(600);
ok("tiroir ouvert, titre focalisé", (await txt("#dTitle")) === "Transports Giraud" && await pg.evaluate(() => document.activeElement.id === "dTitle"));
await shot(pg, "tiroir.png");
await pg.focus("#t-res"); await pg.keyboard.press("ArrowRight"); await w(80);
ok("onglets : flèche vers Factures", (await pg.getAttribute("#t-fac", "aria-selected")) === "true" && await pg.isVisible("#p-fac") && (await pg.locator("#dInv tr").count()) === 4);
await pg.keyboard.press("End"); await w(80);
ok("onglets : Fin vers Notes", (await pg.getAttribute("#t-not", "aria-selected")) === "true");
await pg.click('#noteForm button[type="submit"]'); await w(80);
ok("note vide : erreur", (await txt("#noteErr")).length > 0 && (await pg.getAttribute("#noteTxt", "aria-invalid")) === "true");
await pg.fill("#noteTxt", "Rappel téléphonique prévu lundi."); await pg.click('#noteForm button[type="submit"]'); await w(150);
ok("note ajoutée", (await pg.locator("#dNotes li").count()) === 1);
await pg.click("#t-res"); await w(60);
await pg.click('[data-act="settle"]'); await w(200);
ok("règlement depuis la fiche : 0 retard", (await txt("#navDue")) === "" && (await txt("#lgLate")) === "0");
await pg.keyboard.press("Escape"); await w(500);
ok("Échap ferme le tiroir, focus rendu", !(await pg.evaluate(() => document.getElementById("drawer").open)) && await pg.evaluate(() => document.activeElement.matches('button[data-open]')));
await pg.click('#rows tr:has-text("Atelier Ferrand") td.c-seen'); await w(500);
ok("clic sur la ligne ouvre la fiche", (await txt("#dTitle")) === "Atelier Ferrand");
await pg.click("#drawer [data-close]"); await w(500);

// Nouvelle fiche : validation, création, annulation
await pg.click(".bar [data-new]"); await w(300);
ok("dialogue ouvert, focus sur le premier champ", await pg.evaluate(() => document.getElementById("newDlg").open && document.activeElement.id === "nName"));
await pg.fill("#nMail", "pas-une-adresse"); await pg.click('#newForm button[type="submit"]'); await w(80);
ok("validation : deux erreurs, focus sur la première", (await txt("#nNameErr")).length > 0 && (await txt("#nMailErr")).length > 0 && await pg.evaluate(() => document.activeElement.id === "nName"));
await pg.fill("#nName", "Coopérative des Quais"); await pg.fill("#nMail", "contact@quais.example");
await pg.selectOption("#nPlan", "Équipe"); await pg.selectOption("#nStatus", "actif");
await pg.click('#newForm button[type="submit"]'); await w(300);
ok("fiche créée en tête de liste", (await txt("#rows tr:first-child button[data-open]")) === "Coopérative des Quais" || (await pg.locator('#rows tr:has-text("Coopérative des Quais")').count()) === 1);
const mrr2 = (await txt("#mrr")).replace(/\s/g, "");
ok("revenu mis à jour : + 1 450 €", mrr2 === "9720€", mrr2);
ok("journal alimenté", (await txt("#recent li:first-child")).includes("Coopérative des Quais"));
await pg.click('.toast:has-text("Fiche créée") .btn'); await w(200);
ok("annuler la création", (await pg.locator('#rows tr:has-text("Coopérative des Quais")').count()) === 0 && (await txt("#mrr")).replace(/\s/g, "") === "8270€");

// Journal
await pg.click('.tabs a[data-route="journal"]'); await w(700);
ok("journal : 3 jours", (await pg.locator(".log-day").count()) === 3);
await pg.click('#logFilters [data-k="paiement"]'); await w(80);
ok("journal : filtre Paiements", (await pg.locator(".log-row .log-k.compte").count()) === 0 && (await pg.locator(".log-row .log-k.paiement").count()) > 2);
await pg.click('#logFilters [data-k="tout"]');
await pg.click("#logMore"); await w(100);
ok("journal : chargement occupé", (await pg.getAttribute("#logMore", "aria-busy")) === "true");
await w(1000);
ok("journal : 5 jours", (await pg.locator(".log-day").count()) === 5);
await pg.click("#logMore"); await w(1100);
ok("journal : fin atteinte", (await pg.locator(".log-day").count()) === 7 && await pg.isVisible("#logEnd") && await pg.isHidden("#logMore"));
await shot(pg, "journal.png");

// Palette de commandes
await pg.keyboard.press("Control+k"); await w(200);
ok("palette : Ctrl K", await pg.evaluate(() => document.getElementById("palette").open && document.activeElement.id === "palQ"));
await pg.keyboard.type("reglages"); await w(80);
ok("palette : recherche sans accents", (await txt('.pal-opt[aria-selected="true"]')).includes("Réglages"));
await pg.keyboard.press("Enter"); await w(700);
ok("palette : Entrée navigue", (await pg.getAttribute('.tabs a[data-route="reglages"]', "aria-current")) === "page");
await pg.keyboard.press("/"); await w(200);
await pg.keyboard.type("qwxz"); await w(80);
ok("palette : aucun résultat", await pg.isVisible("#palEmpty"));
await pg.keyboard.press("Escape"); await w(200);
ok("palette : Échap", !(await pg.evaluate(() => document.getElementById("palette").open)));
await pg.keyboard.press("Control+k"); await pg.keyboard.type("lacombe"); await pg.keyboard.press("Enter"); await w(900);
ok("palette : ouvre une fiche client", (await txt("#dTitle")) === "Brasserie Lacombe" && await pg.evaluate(() => document.getElementById("drawer").open));
await pg.keyboard.press("Escape"); await w(500);

// Réglages : marque, profil, tokens
await pg.goto(URL + "#reglages/marque"); await w(1500);
await pg.click('.swatches label:has-text("Sapin")'); await w(150);
ok("pigment Sapin appliqué", (await pg.getAttribute("html", "data-pigment")) === "sapin");
await pg.click('label:has-text("Doux")'); await w(100);
await pg.click('label:has-text("Compacte")'); await w(100);
ok("forme et densité appliquées", (await pg.getAttribute("html", "data-shape")) === "doux" && (await pg.getAttribute("html", "data-density")) === "compacte");
ok("tokens générés", (await txt("#tokensOut")).includes("--pig-h: 165"));
await pg.click("#copyTokens"); await w(150);
ok("tokens copiés", (await pg.evaluate(() => navigator.clipboard.readText())).includes("--pig-h: 165"));
await shot(pg, "reglages-sapin.png");
await pg.fill("#pName", "A"); await pg.fill("#pMail", "x@y"); await pg.click('#profileForm button[type="submit"]'); await w(80);
ok("profil : validation", (await txt("#pNameErr")).length > 0 && (await txt("#pMailErr")).length > 0);
await pg.fill("#pName", "Sacha Lemoine"); await pg.fill("#pMail", "sacha@atelier-demo.example"); await pg.selectOption("#pRole", "Finance");
await pg.click('#profileForm button[type="submit"]'); await w(100);
ok("profil enregistré : tranche à jour", (await txt("#meName")) === "Sacha Lemoine" && (await txt("#meInit")) === "SL" && (await txt("#meRole")) === "Finance");
await pg.click('.face button[data-face="carbone"]'); await w(900);
ok("face Carbone", (await pg.getAttribute("html", "data-theme")) === "carbone" && (await pressed('.face [data-face="carbone"]')) === "true");
await pg.reload(); await w(1500);
ok("réglages mémorisés après rechargement", (await pg.getAttribute("html", "data-theme")) === "carbone" && (await pg.getAttribute("html", "data-pigment")) === "sapin" && (await txt("#meName")) === "Sacha Lemoine");
await shot(pg, "carbone-sapin.png");
await pg.click("#askReset"); await w(200);
await pg.click("#confirmReset"); await w(300);
ok("réinitialisation : marque et profil d'origine", !(await pg.getAttribute("html", "data-pigment")) && (await txt("#meName")) === "Alex Morel" && (await txt("#navDue")) === "3");
ok("réinitialisation : face conservée", (await pg.getAttribute("html", "data-theme")) === "carbone");

// Accessibilité : noms, cibles, audit axe
const unnamed = await pg.evaluate(() => [...document.querySelectorAll("button, a[href], input, select, textarea")].filter(e => e.offsetParent && !(e.getAttribute("aria-label") || e.textContent.trim() || e.labels?.length || e.title)).length);
ok("tous les contrôles visibles ont un nom", unnamed === 0, unnamed);
if (AXE) {
  for (const theme of ["copie", "carbone"]) {
    for (const v of ["apercu", "clients", "journal", "reglages"]) {
      await pg.evaluate(t => { document.documentElement.dataset.theme = t; }, theme);
      await pg.goto(URL + "#" + v); await pg.evaluate(t => { document.documentElement.dataset.theme = t; }, theme); await w(1600);
      await pg.addScriptTag({ content: AXE });
      const res = await pg.evaluate(async () => (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa"] })).violations.map(x => `${x.id} (${x.nodes.length}) ${x.nodes.slice(0, 2).map(n => n.target.join(" ")).join(" | ")}`));
      ok(`axe ${theme} / ${v} : 0 violation`, res.length === 0, res.join("; "));
    }
  }
}
ok("bureau : aucun débordement", (await overflow(pg)) <= 0);
await ctx.close();

// ---------- Tablette, mobile, mouvement réduit ----------
for (const [wd, ht, name] of [[1024, 768, "tablette"], [390, 844, "mobile"]]) {
  const c = await b.newContext({ viewport: { width: wd, height: ht }, deviceScaleFactor: 1, hasTouch: wd < 500 });
  const p = await c.newPage(); watch(p);
  for (const v of ["apercu", "clients", "journal", "reglages"]) {
    await p.goto(URL + "#" + v); await p.waitForTimeout(1500);
    ok(`${name} ${v} : aucun débordement`, (await overflow(p)) <= 0);
    if (OUT) await shot(p, `${name}-${v}.png`);
  }
  if (wd < 500) {
    const small = await p.evaluate(() => [...document.querySelectorAll(".tabs a, .bar .btn")].filter(e => e.offsetParent && (e.getBoundingClientRect().height < 40 || e.getBoundingClientRect().width < 40)).length);
    ok("mobile : cibles d'onglets et de barre ≥ 40 px", small === 0, small);
    await p.click('.tabs a[data-route="clients"]'); await p.waitForTimeout(600);
    ok("mobile : barre d'onglets navigue", (await p.getAttribute('.tabs a[data-route="clients"]', "aria-current")) === "page");
    await p.click("#faceFlip"); await p.waitForTimeout(900);
    ok("mobile : bascule de face", (await p.getAttribute("html", "data-theme")) === "carbone");
  }
  await c.close();
}
const rc = await b.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
const rp = await rc.newPage(); watch(rp);
await rp.goto(URL); await rp.waitForTimeout(150);
ok("mouvement réduit : pas de mise en registre", !(await rp.evaluate(() => document.documentElement.classList.contains("printing"))));
ok("mouvement réduit : courbe déjà tracée", await rp.evaluate(() => !document.querySelector("#chartSvg .line.draw")));
await rc.close();

await b.close();
const fails = R.filter(r => !r[1]);
for (const [n, c, info] of R) console.log(`${c ? "PASS" : "FAIL"}  ${n}${!c && info !== "" ? "  → " + info : ""}`);
console.log(`\n${R.length - fails.length} / ${R.length} vérifications · ${errs.length} erreur(s) JS/console`);
if (errs.length) console.log(errs.join("\n"));
process.exit(fails.length || errs.length ? 1 : 0);
