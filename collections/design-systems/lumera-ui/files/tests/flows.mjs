#!/usr/bin/env node
// Lumera UI V2 : parcours Playwright (Node).
// Lancer  : NODE_PATH=$(npm root -g) node collections/design-systems/lumera-ui/files/tests/flows.mjs
// Options : CHROMIUM_PATH=/chemin/chrome ; SHOTS=/tmp/lumera/ pour enregistrer les captures.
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
const watch = pg => { pg.on("pageerror", e => errs.push(e.message)); pg.on("console", m => m.type() === "error" && errs.push(m.text())); };
const overflow = pg => pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);

// ---------- Bureau 1280×720 ----------
const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
await ctx.grantPermissions(["clipboard-read", "clipboard-write"]);
const pg = await ctx.newPage(); watch(pg);
const w = t => pg.waitForTimeout(t);
const txt = s => pg.textContent(s);

await pg.goto(URL);
await w(450); await shot(pg, "motion-dawn.png");
await w(2600);
ok("lever terminé", !(await pg.evaluate(() => document.documentElement.classList.contains("dawn-run"))));
ok("indice de santé 89", (await txt("#score")) === "89");
ok("anneau dessiné", +(await pg.evaluate(() => getComputedStyle(document.getElementById("ringVal")).strokeDashoffset.replace("px", ""))) > 60);
ok("compteur de menu 4", (await txt("#navCount")) === "4");
ok("carte alerte : 3 lignes", (await pg.locator("#alertList li").count()) === 3);
ok("salutation calculée", /Bonjour|Bon après-midi|Bonsoir/.test(await txt("#greet")));
ok("polices embarquées chargées", await pg.evaluate(async () => { await document.fonts.ready; return ["Manrope", "Instrument Serif", "JetBrains Mono"].every(f => document.fonts.check(`16px "${f}"`)); }));
await shot(pg, "dashboard.png");

// Agenda
const sat = pg.locator('#week button[data-i="5"]');
await sat.click(); await w(400);
ok("agenda : jour sans intervention", await pg.isVisible("#evts .empty"));
ok("agenda : aria-pressed", (await sat.getAttribute("aria-pressed")) === "true");
await pg.locator("#week button.today").click(); await w(300);
ok("agenda : retour à aujourd'hui", (await pg.locator("#evts .evt").count()) === 2);

// Synoptique : calques, isolation, fiche
await pg.locator("#synoptique").scrollIntoViewIfNeeded();
await pg.click('#layers [data-l="wifi"]'); await w(200);
ok("calque Wi-Fi masqué", (await pg.locator(".link.off").count()) === 2);
await pg.click('#layers [data-l="wifi"]'); await w(200);
ok("calque Wi-Fi rétabli", (await pg.locator(".link.off").count()) === 0);
await pg.hover('.node[data-id="core"]'); await w(300);
ok("survol : isolement", await pg.evaluate(() => document.getElementById("syn").classList.contains("isolate")));
ok("survol : 7 liaisons du cœur", (await pg.locator(".link.lit").count()) === 7);
ok("survol : ligne du tableau liée", (await pg.locator('#tb tr.lit[data-id="core"]').count()) === 1);
await pg.focus('.node[data-id="nas"]'); await pg.keyboard.press("Enter"); await w(500);
ok("clavier : fiche ouverte", (await txt("#pTitle")) === "Sauvegardes");
ok("fiche : focus sur Fermer", await pg.evaluate(() => document.activeElement.classList.contains("x")));
await pg.click('#panel [data-go="srv"]'); await w(300);
ok("fiche : navigation vers un voisin", (await txt("#pTitle")) === "Annuaire et DNS");
await pg.keyboard.press("Escape"); await w(200);
ok("Échap ferme la fiche", await pg.isHidden("#panel"));
ok("focus rendu au nœud", await pg.evaluate(() => document.activeElement.dataset.id === "srv"));
await pg.click("#heroLink"); await w(900);
ok("hero : lien en panne situé", (await txt("#pTitle")) === "Bât. C · Ateliers");
await pg.locator("#synoptique").screenshot({ path: OUT ? path.join(OUT, "synoptique.png") : undefined });
await pg.click('#panel [data-row="swc"]'); await w(900);
ok("fiche → ligne du parc", await pg.evaluate(() => document.activeElement.closest("tr")?.dataset.id === "swc"));
await pg.keyboard.press("Escape");

// Parc
await pg.fill("#q", "10.0.3"); await w(150);
ok("recherche par adresse (10.0.3.2 et 10.0.30.5)", (await pg.locator("#tb tr").count()) === 2);
await pg.fill("#q", "zzz"); await w(150);
ok("parc : état vide", await pg.isVisible("#tbEmpty"));
await pg.click("#tbReset"); await w(150);
ok("parc : réinitialisé", (await pg.locator("#tb tr").count()) === 11);
await pg.click('#eqFilter [data-f="alert"]'); await w(150);
ok("filtre En alerte : 4", (await pg.locator("#tb tr").count()) === 4);
await pg.click('#eqFilter [data-f="all"]');
await pg.click('th[data-k="load"] button'); await pg.click('th[data-k="load"] button'); await w(150);
ok("tri charge décroissante", (await pg.getAttribute("#tb tr:first-child", "data-id")) === "swc");
ok("aria-sort mis à jour", (await pg.getAttribute('th[data-k="load"]', "aria-sort")) === "descending");

// Constats : état partagé
await pg.locator("#constats").scrollIntoViewIfNeeded();
await pg.click('[data-done="f1"]'); await w(1500);
ok("traité : titre du hero", (await txt("#heroTitle")).includes("3 points à suivre"));
ok("traité : indice 95", (await txt("#score")) === "95");
ok("traité : compteur de menu 3", (await txt("#navCount")) === "3");
ok("traité : liaison réparée", !(await pg.locator(".link.bad").count()));
ok("traité : filtre En alerte suit", (await pg.evaluate(() => { document.querySelector('#eqFilter [data-f="alert"]').click(); const n = document.querySelectorAll("#tb tr").length; document.querySelector('#eqFilter [data-f="all"]').click(); return n; })) === 3);
await shot(pg, "constats.png");
await pg.click("#toastAct"); await w(1400);
ok("annuler : indice 89", (await txt("#score")) === "89");
ok("annuler : liaison de nouveau en erreur", (await pg.locator(".link.bad").count()) === 1);
for (const id of ["f1", "f2", "f3", "f4"]) { await pg.click(`[data-done="${id}"]`); await w(350); }
await w(1300);
ok("tout traité : état vide", await pg.isVisible("#findings .empty"));
ok("tout traité : rien à signaler", (await txt("#heroTitle")).includes("rien à signaler"));
ok("tout traité : indice 100", (await txt("#score")) === "100");
for (const id of ["f1", "f2", "f3", "f4"]) { await pg.click(`[data-done="${id}"]`); await w(100); }
await w(1300);
ok("rouvert : 4 ouverts", (await txt("#navCount")) === "4");

// Onglets : chargement, erreur, données
await pg.locator("#plan").scrollIntoViewIfNeeded();
await pg.click("#tab-bak"); await w(200);
ok("sauvegardes : chargement", await pg.isVisible("#tp-bak .skel"));
await w(1000);
ok("sauvegardes : erreur", await pg.isVisible('#tp-bak [role="alert"]'));
await pg.click("#bakRetry"); await w(1100);
ok("sauvegardes : données", (await pg.locator("#tp-bak .ref").count()) === 4);
await pg.focus("#tab-bak"); await pg.keyboard.press("ArrowRight");
ok("onglets : flèche droite", (await pg.getAttribute("#tab-acc", "aria-selected")) === "true" && await pg.isVisible("#tp-acc"));
await pg.keyboard.press("Home");
ok("onglets : Début", (await pg.getAttribute("#tab-vlan", "aria-selected")) === "true");

// Copie
await pg.click('[data-copy="10.0.2.0/24"]'); await w(200);
ok("copie : retour visuel", (await txt('[data-copy="10.0.2.0/24"]')) === "Copié");
ok("copie : presse-papiers", (await pg.evaluate(() => navigator.clipboard.readText())) === "10.0.2.0/24");

// Audit
await pg.locator("#synoptique").scrollIntoViewIfNeeded();
await pg.click("#auditBtn"); await w(300);
ok("audit : occupé", (await pg.getAttribute("#auditBtn", "aria-busy")) === "true");
await w(550); if (OUT) await pg.locator("#synoptique").screenshot({ path: path.join(OUT, "motion-audit.png") });
await w(1500);
ok("audit : terminé", (await txt("#toastMsg")).startsWith("Audit terminé"));

// Palette de commandes
await pg.keyboard.press("Control+k"); await w(300);
ok("Ctrl K ouvre la palette", await pg.evaluate(() => document.getElementById("cmd").open));
await pg.keyboard.type("sauveg"); await w(100);
await shot(pg, "palette.png");
await pg.keyboard.press("Enter"); await w(900);
ok("palette → fiche NAS", (await txt("#pTitle")) === "Sauvegardes");
await pg.keyboard.press("Escape");
await pg.locator("body").click({ position: { x: 5, y: 700 } });
await pg.keyboard.press("/"); await w(200);
ok("/ ouvre la palette", await pg.evaluate(() => document.getElementById("cmd").open));
await pg.keyboard.type("zzzz"); await w(100);
ok("palette : aucun résultat", (await txt("#cmdList")).includes("Aucun résultat"));
await pg.keyboard.press("Escape"); await w(200);
ok("Échap ferme la palette", !(await pg.evaluate(() => document.getElementById("cmd").open)));

// Réglages mémorisés
await pg.click("#surfaceBtn"); await pg.click("#motionBtn");
await pg.reload(); await w(3000);
ok("surfaces opaques mémorisées", (await pg.getAttribute("html", "data-surface")) === "solid");
ok("flux figés mémorisés", await pg.evaluate(() => document.getElementById("syn").classList.contains("paused") && document.getElementById("syn").animationsPaused()));
await pg.evaluate(() => scrollTo(0, 0)); await w(200);
await shot(pg, "solid.png");
await pg.click("#surfaceBtn"); await pg.click("#motionBtn");

// Accessibilité de base
ok("tous les contrôles ont un nom", await pg.evaluate(() => [...document.querySelectorAll("button, a, input, [role=button], [role=tab]")].filter(e => e.offsetParent !== null || e.closest("svg")).every(e => (e.getAttribute("aria-label") || e.textContent || e.getAttribute("placeholder") || "").trim().length > 0)));
ok("cibles tactiles ≥ 32 px", await pg.evaluate(() => [...document.querySelectorAll("button, a.btn, .menu a")].filter(e => e.offsetParent !== null).every(e => e.getBoundingClientRect().height >= 32)));
ok("bureau : aucun débordement", (await overflow(pg)) <= 0);
await ctx.close();

// ---------- Tablette et mobile ----------
for (const [name, vw, vh] of [["tablet", 1024, 768], ["mobile", 390, 844]]) {
  const c = await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: 1, hasTouch: name === "mobile" });
  const p = await c.newPage(); watch(p);
  await p.goto(URL); await p.waitForTimeout(3000);
  ok(`${name} : aucun débordement`, (await overflow(p)) <= 0);
  await shot(p, `${name}.png`);
  await p.click("#menuBtn"); await p.waitForTimeout(250);
  ok(`${name} : menu ouvert`, await p.isVisible("#side") && (await p.getAttribute("#menuBtn", "aria-expanded")) === "true");
  await p.keyboard.press("Escape");
  ok(`${name} : Échap ferme le menu`, await p.isHidden("#side"));
  await p.click("#menuBtn"); await p.click('#side a[href="#constats"]'); await p.waitForTimeout(900);
  ok(`${name} : lien du menu suivi`, await p.isHidden("#side") && (await p.evaluate(() => Math.abs(document.getElementById("constats").getBoundingClientRect().top))) < 120);
  await c.close();
}

// ---------- Mouvement réduit ----------
const rc = await b.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: "reduce" });
const rp = await rc.newPage(); watch(rp);
await rp.goto(URL); await rp.waitForTimeout(300);
ok("mouvement réduit : valeurs immédiates", (await rp.textContent("#score")) === "89");
ok("mouvement réduit : flux figés", await rp.evaluate(() => document.getElementById("syn").classList.contains("paused")));
await rc.close();

await b.close();
ok("aucune erreur JS ou console", errs.length === 0);
const fail = R.filter(r => !r[1]);
R.forEach(([n, v]) => console.log(v ? "  ok  " : "FAIL  ", n));
if (errs.length) console.log(errs);
console.log(`${fail.length ? "FAIL" : "PASS"} ${R.length - fail.length} / ${R.length}`);
process.exit(fail.length ? 1 : 0);
