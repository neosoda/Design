# Vector UI — Vague 1 · Journal de recette

Tous les tests ci-dessous ont réellement été exécutés le 2026-11-28, en pilotant Chromium (Playwright chromium-1254) via agent-browser contre `prototype.html` servi en local (HTTP 200). Aucune revendication sans exécution.

## Environnement

- Navigateur : Chromium 1254 (chrome-win64), headless, piloté par CDP.
- Viewports testés : 1440×900 (desktop), 834×1112 (tablette), 390×844 (mobile).
- Thèmes : sombre (défaut) et clair (`data-theme="light"`).
- Console JS / erreurs page : **0 erreur** (`agent-browser errors` et `console` vides après chaque run).

## Tests exécutés et résultats

| # | Test | Méthode | Résultat |
|---|---|---|---|
| 1 | Chargement prototype | goto + errors + console | ✓ 0 erreur JS |
| 2 | Vue Carte : 10 nœuds, 13 liens rendus | eval DOM | ✓ |
| 3 | États codés forme + couleur | eval `d` des shapes : ok=disque, warn=losange, crit=triangle, unknown=cercle pointillé | ✓ formes distinctes (corrige le défaut B1 trouvé en revue : ok/warn indiscernables) |
| 4 | Sélection nœud au clic | dispatch click sur `.node[data-id=db-rep]` → `#p-name` = « BDD réplica » | ✓ |
| 5 | Navigation clavier carte | focus nœud + ArrowRight/Up/Down/Left → focus déplacé vers le nœud le plus proche dans la direction (fw→db-main, fw→dc-lyon, gw-api→dc-lyon, dc-paris→vpn) ; Entrée ouvre le panneau | ✓ |
| 6 | Panneau latéral | métriques, identité IP, événements filtrés **par nœud** (corrige G5) | ✓ |
| 7 | Vue Mur de télémétrie | `grid-template-columns: repeat(auto-fill, minmax(230px,1fr))`, tuiles lisibles 1440/834, rail non recouvert (grid-area 1/1/2/-1, corrige G1/G2) | ✓ capture desktop-wall.png |
| 8 | Tuiles activables au clavier | Enter/Espace sur `.vx-tile` → retour vue carte + panneau du nœud (corrige G7) | ✓ |
| 9 | Vue Incident | feed listbox + détail chronologie ; sévérité écrite en toutes lettres dans la timeline (corrige G9) | ✓ capture desktop-incident.png |
| 10 | Listbox alertes au clavier | roving tabindex + ArrowDown : focus et aria-selected passent A-4821 → A-4820 (corrige G6) | ✓ |
| 11 | Bouton « Escalader vers le NOC » | clic → statut « escaladé vers le NOC à 18:36 », bouton désactivé (corrige G4, plus de bouton factice) | ✓ |
| 12 | Rail temporel | ticks = boutons ; clic sur tick A-4821 → ouvre vue Incident avec alerte sélectionnée ; mot de sévérité affiché (corrige G8) | ✓ |
| 13 | Recherche globale | « lyon » → 1 nœud, 0 lien, 1 tuile, 1 alerte ; compteur « n nœud(s) · n tuile(s) · n alerte(s) » (corrige G3) | ✓ |
| 14 | Raccourci clavier | Ctrl+K focus la recherche ; `⌘K` affiché sur Mac, « Ctrl K » ailleurs (corrige C3) | ✓ |
| 15 | Thème clair | toggle fonctionne, `aria-pressed` cohérent (corrige C2) | ✓ capture light-theme.png |
| 16 | Contraste (calcul WCAG 2.x) | ratios calculés depuis tokens.css | sombre : texte 16,66, dim 8,85, ok 7,74, warn 8,89, crit 5,38, focus 7,94 — **tout ≥ 4,5:1** ; clair : texte 14,81, dim 6,91, ok 6,40, warn 5,40, crit 5,32, unknown 5,50, focus 5,24 — **tout ≥ 4,5:1** (corrige C1 : unknown remonté à ≥ 4,8:1 dans les deux thèmes) |
| 17 | Responsive tablette 834 | set viewport 834×1112 | ✓ capture tablet-map.png |
| 18 | Responsive mobile 390 | set viewport 390×844 ; `scrollWidth === innerWidth` (390 = 390, plus d'overflow-x, corrige G11) ; header en wrap, recherche pleine largeur ; panneau en overlay avec bouton Fermer | ✓ captures mobile-map.png, mobile-panel.png |
| 19 | Cibles tactiles | cercle hit r=22 (~44 px à l'échelle desktop) sur chaque nœud | ✓ (limite notée : à 390 px la carte SVG compresse les cibles, zoom navigateur conseillé) |
| 20 | Sparklines déterministes | PRNG seedé par id de nœud (plus de `Math.random`, corrige C6) | ✓ |
| 21 | `prefers-reduced-motion` | règle présente dans motion.css (animations désactivées) | ✓ (revue de code) |
| 22 | Revue critique externe | agent distinct (sans accès à DESIGN.md) : 1 bloquant + 11 gênants + 7 cosmétiques trouvés, tous corrigés et re-testés (B1, G1–G11, C1–C7) | ✓ |

## Limites connues

- Prototype à données fictives ; pas de backend temps réel.
- Carte SVG non zoomable à la molette dans cette vague (le zoom navigateur fonctionne) ; nœuds petits à 390 px.
- Pas de test lecteur d'écran (NVDA/VoiceOver) exécuté — aria et focus testés au clavier uniquement.
- `catalog.py --check` exécuté avant livraison (voir ci-dessous).

## Commande de vérification catalogue

```bash
python scripts/catalog.py --check
```
