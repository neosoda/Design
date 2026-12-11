# Recette Bascule Dashboards (11 décembre 2026)

Tests réellement exécutés sur `prototype.html`, avec Chromium headless piloté par Playwright (Node).

## Parcours automatisés : [`tests/flows.mjs`](tests/flows.mjs)

```
NODE_PATH=$(npm root -g) node collections/themes/bascule-dashboards/files/tests/flows.mjs
```

Résultat : **PASS, 80 / 80 vérifications, 0 erreur JavaScript ou console** (trois exécutions consécutives).

Couverture : Focus (rail et encoche alignée sur l'icône active, compteurs, barres remplies, unités heures/minutes, changement de semaine qui redessine les courbes, séries masquables mais jamais les deux, info-bulle au survol, épinglage d'un jour et Échap, détail mensuel, ajout du minuteur, décompte, pause et remise à zéro, Premium, tri descendant avec `aria-sort`, ajout de note refusé à vide puis accepté, recherche avec état vide, suppression) ; Projects (filtre), Planner (bloc coché), Team ; bascule vers Ledger (voile présent pendant la transition, hash, pilule pressée, indicateur d'onglet aligné) ; Ledger (changement de valeur, Sell/Buy, journée épinglée, bande qui suit le pointeur puis revient, flèches du clavier, plage 1M, ordre simulé qui ajoute la transaction, baisse le solde et crée un message, retrait supérieur au solde refusé, dépôt, menu de filtre, sélection mixte puis totale, rafraîchissement, mois du budget) ; Calendar (bulle de page, onglet courant, dépliage, rappel ajouté) ; Inbox (non-lus, lecture d'un message et badge synchronisé, tout lire) ; Activity (recherche) ; bouton retour du navigateur ; réglages (accent, mouvement réduit) persistés après rechargement, remise à zéro ; info-bulle du rail au focus clavier ; contrôles visibles sans nom accessible : 0 sur chaque tableau de bord.

## Mises en page

| Contrôle | Résultat |
|---|---|
| 1440×900, 1280×720, 1024×768, 768×1024, 390×844 sur les 8 pages | 0 débordement horizontal (document et zone défilante) |
| `prefers-reduced-motion: reduce` | contenu lisible immédiatement, solde à sa valeur finale |
| Captures relues à l'œil | 1440×900 (8 pages), transition, 768×1024 et 390×844 (Focus et Ledger) |

Défauts corrigés pendant la recette :

- les courbes s'arrêtaient vers vendredi : `pathLength` + `vector-effect: non-scaling-stroke` faussaient le tracé en pointillés de l'animation ; remplacé par une révélation en `clip-path` ;
- les pistes des barres mensuelles étaient invisibles (`span` en ligne dans un bouton) : `display:block` ;
- la mention « Demo data » chevauchait l'avatar du rail : déplacée sous la pilule de bascule ;
- à 768 px, l'en-tête Ledger passait sur deux lignes : le bouton d'information est masqué sous 900 px ;
- contrastes : voir ci-dessous.

## Contrastes

Audit sur le rendu (8 pages, 1440×900) : pour chaque nœud de texte visible, couleur calculée contre le premier fond opaque ou dégradé de ses ancêtres. Les faux positifs connus (texte posé sur un indicateur glissant en position absolue : onglet actif, Buy, pilule du bas) ont été vérifiés à la main : encre sur blanc ou blanc sur nuit.

| Mesure | Résultat |
|---|---|
| Texte courant sous 4,5:1 après corrections | 0 |
| Légendes `#686b74` sur blanc / sur fenêtre | 5,32:1 / 4,85:1 |
| Encre sur citron / sur orange | 14,2:1 / 6,5:1 |
| Blanc sur corail `#d91f41` (badges, carte Retire) | 4,97:1 |

Corrections : corail assombri (`#ef2f4c` → `#d91f41`), avatar Ledger sur dégradé plus profond, titre de la carte Retire en gras 19 px (grand texte, seuil 3:1 ; sous le titre, qui finit vers 60 % de la largeur, le dégradé donne au pire 3,46:1), mention de démo en `--ink-2`. Ce calcul ne vaut pas déclaration de conformité WCAG.

## Fidélité à la vidéo

Comparaison avec les images extraites à 2 i/s et recadrées sur l'interface : Dashboard 1 complet, transition blanche à squelettes, Dashboard 2 complet, pages calendrier et messages. Le son et le mouvement entre deux images n'ont pas été analysés.

## Non fait

- Pas de revue par un second agent indépendant.
- Pas de test sur Safari ni Firefox : le prototype utilise `<dialog>`, l'interpolation CSS de l'attribut `d` (Chromium uniquement, ailleurs les courbes changent sans transition) et `clip-path` animé.
- Pas d'audit axe ni de test avec lecteur d'écran réel.
