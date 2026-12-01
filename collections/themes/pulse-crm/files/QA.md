# Recette Pulse CRM (1er décembre 2026)

Tests réellement exécutés sur `prototype.html`, avec Chromium (Google Chrome headless) piloté par Playwright.

## Parcours automatisés : [`tests/flows.py`](tests/flows.py)

Résultat : **PASS, 47 / 47 vérifications, 0 erreur JavaScript ou console.**

Couverture : fin de l'intro et découpage du titre ; carrousel, statut cyclique, semaine et agenda, effacement des notifications ; navigation (pastille déplacée, `aria-current`, `#hash`) ; glisser-déposer souris d'une carte vers Negotiation (DOM, données, probabilité, compteur de colonne, pas d'ouverture parasite du tiroir) ; déplacement au clavier par le menu « Move to stage » ; tiroir ouvert et fermé avec Échap ; recherche, filtre par responsable, tri par valeur ; création d'une colonne (*Add new board*) ; validation puis création d'un deal ; export CSV ; palette `Ctrl K` jusqu'au tiroir d'un contact ; filtres de statut, tri croissant et décroissant, sélection globale, onglet Companies, état vide et réinitialisation ; info-bulle du graphique et plage 6M ; bascule d'intégration ; page de module non reconstruit ; popover de notifications (lecture, fermeture extérieure) ; rejeu de l'intro ; flèches du rail ; retour arrière du navigateur ; thème sombre mémorisé après rechargement.

## Mises en page

| Contrôle | Résultat |
|---|---|
| 1440×900, 1280×720, 768×1024, 390×844 sur les quatre pages principales | 0 débordement horizontal du document |
| Zoom 200 % (720×450 CSS px, DPR 2) sur six pages | 0 débordement |
| Contrôles interactifs sans nom accessible | 0 |
| Navigation clavier : Tab jusqu'au rail, flèches, Entrée | route atteinte, focus déplacé sur le contenu |
| `prefers-reduced-motion: reduce` | intro, flou, décalage et compteurs neutralisés, contenu lisible immédiatement |

Un défaut corrigé pendant la recette : la légende `sr-only` du tableau sortait du conteneur défilant (débordement de 1 110 px à 768 px). Correctif : `.tscroll { position: relative }`.

## Contrastes

Ratios WCAG calculés sur les paires de tokens réellement utilisées (texte sur carte, sur coque, sur `surface-2/3`, statuts sur fond doux, blanc sur accent et sur « In progress »). Minimum en clair : **4,71:1** ; en sombre : **4,61:1**. Le détail est dans [`DESIGN.md`](DESIGN.md#couleurs). `--faint` (2,85:1) n'est utilisé que pour un tracé décoratif.

Ce calcul porte sur les tokens, pas sur un audit automatique de chaque nœud du DOM. Il ne vaut pas déclaration de conformité WCAG.

## Fidélité à la vidéo

Comparaison visuelle image par image avec les extraits de la vidéo de référence : intro circulaire, entrée floue décalée, pastille du rail, chargeur trois points, mise en page du dashboard, du pipeline et des contacts. Analytics n'apparaît qu'une demi-seconde : la page est extrapolée.

## Non fait

- Pas de revue par un second agent indépendant.
- Pas de test sur Safari ni Firefox : le prototype utilise `color-mix()`, `<dialog>`, les propriétés `translate`/`scale` et, si disponible, `document.startViewTransition` (repli sans animation sinon).
- Pas de test avec lecteur d'écran réel.
