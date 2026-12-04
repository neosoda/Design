# Recette Folio CRM (4 décembre 2026)

Tests réellement exécutés sur `prototype.html`, avec Google Chrome headless piloté par Playwright.

## Parcours automatisés : [`tests/flows.py`](tests/flows.py)

Résultat : **PASS, 65 / 65 vérifications, 0 erreur JavaScript ou console.**

Couverture : salutation, post-it et compteurs du dashboard ; aiguille de quota ; bascule Revenue/Bookings et info-bulle du graphique ; navigation (`#hash`, `aria-current`, étiquette déplacée) ; glisser-déposer souris vers Negotiation (colonne éclairée pendant le survol, données, notification, pas de menu parasite) ; menu « Move to » ; déplacement au clavier ; filtre du liège ; validation puis création d'un deal ; tâche cochée et anneau recalculé (25 → 33 %) ; tâche notée dans Today ; filtre Overdue ; 14 dossiers dont 2 à risque ; filtre Starter ; vue Registre ; export CSV ; recherche `Ctrl K` jusqu'au dossier Halcyon Labs ; lecture d'un courrier et pastille de non-lus ; repli de la sidebar ; état vide de Quotes ; notifications ouvertes et fermées par clic extérieur ; nom accessible de tous les boutons.

## Mises en page

| Contrôle | Résultat |
|---|---|
| 1440×900, 1280×720, 900×1100, 390×844 sur six pages (Dashboard, Pipeline, Tasks, Companies, Inbox, Calendar) | 0 débordement horizontal du document |
| `prefers-reduced-motion: reduce` | valeurs finales affichées immédiatement |
| Mobile tactile (390×844) | dock en bas, menu « Move to » au tap |

Défauts corrigés pendant la recette : coche des tâches remplie en noir (SVG sans `fill:none`), rayure limitée à 300 px (largeur par défaut d'un SVG positionné), info-bulle du graphique qui allongeait la page, carte de quota visible dans le dock mobile, champ de recherche écrasé sur mobile, contrastes insuffisants (`--ink-3`, encre kraft, titres de groupe du menu, libellés de post-it, étape Negotiation), toast qui dépassait au repos.

## Studio

`scripts/build_studio.py` régénéré (7 ressources) et `studio/tests/collection_smoke.py` relancé avec Folio CRM ajouté à la liste attendue : **21 / 21 contrôles de fenêtre réussis**.

## Contrastes

Ratios WCAG calculés sur les paires réellement utilisées. Minimum pour du texte informatif : **4,5:1** (rouge « Overdue » sur jaune). Le détail est dans [`DESIGN.md`](DESIGN.md#couleurs). Ce calcul porte sur les paires de couleurs, pas sur un audit de chaque nœud du DOM ; il ne vaut pas déclaration de conformité WCAG.

## Fidélité à la vidéo

Comparaison visuelle avec des images extraites de la vidéo (1 et 4 images/s) : coque, dashboard, pipeline, tâches et comptes. Inbox, Contacts et Calendar sont extrapolés.

## Non fait

- Pas de revue par un second agent indépendant.
- Pas de test sur Safari ni Firefox : le prototype utilise `color-mix()`, `<dialog>` et `:focus-visible`.
- Pas de test avec lecteur d'écran réel.
