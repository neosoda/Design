# Recette Bosquet Estates (4 décembre 2026)

Tests réellement exécutés sur `prototype.html`, avec Chromium piloté par Playwright (Node).

## Parcours automatisés : [`tests/flows.mjs`](tests/flows.mjs)

Résultat : **PASS, 72 / 72 vérifications, 0 erreur JavaScript ou console.**

```sh
node collections/themes/bosquet-estates/files/tests/flows.mjs
# SHOTS=/tmp/bosquet/ pour enregistrer les captures ; CHROMIUM_PATH=... si besoin
```

Couverture : fin de l'intro ; compteurs ; sélection d'une barre, bascule jour/mois ; légende du donut (total recalculé) ; popovers notifications et messages (Échap, clic extérieur) ; lien d'un KPI vers Properties, pastille déplacée, `#hash` ; filtre par quartier, tri par prix, export CSV ; onglets, recherche, état vide et remise à zéro des annonces ; favori ; fiche détaillée (ouverture, Échap) ; création d'annonce (validation puis succès) ; `Ctrl K` puis recherche globale ; raccourci clavier `3` ; plage 6M de la courbe ; avancement et création d'une demande de maintenance (badge mis à jour) ; rendez-vous du calendrier (annulation, semaine suivante) ; filtre et relance des locataires ; état d'erreur et « Retry » ; thème sombre mémorisé après rechargement ; déconnexion et reconnexion ; aide ; flèches dans le rail ; aucun contrôle sans nom accessible.

## Mises en page

| Contrôle | Résultat |
|---|---|
| 1280×720, 1024×768, 390×844 sur les huit pages | 0 débordement horizontal (document et zone principale) |
| `prefers-reduced-motion: reduce` | intro supprimée, valeurs finales affichées immédiatement |

Défauts corrigés pendant la recette :

1. La révélation circulaire ne se voyait pas : `clip-path` passait de `circle()` à `none` (non interpolable) et le voile de l'intro s'estompait par-dessus. Correctif : rayon final calculé jusqu'au coin opposé et application placée au-dessus du voile pendant la révélation.
2. L'info-bulle du graphique se calait sur la barre en cours de croissance. Correctif : position calculée depuis la donnée.
3. L'info-bulle de la courbe sortait de la carte à droite. Correctif : bornage horizontal.
4. L'icône Settings active devenait invisible (pastille hors du groupe). Correctif : fond propre au groupe du bas.
5. Débordement de 28 px des onglets d'annonces à 390 px. Correctif : colonne `minmax(0,1fr)` et onglets défilants.

## Contrastes

Ratios WCAG calculés sur les paires de tokens réellement utilisées, détail dans [`DESIGN.md`](DESIGN.md#couleurs). Minimum en clair : **5,27:1** ; en sombre : **6,55:1**. Calcul sur les tokens, pas un audit de chaque nœud du DOM : ce n'est pas une déclaration de conformité WCAG.

## Fidélité à la vidéo

Comparaison avec 18 images fixes extraites de la vidéo (ffmpeg, 3 images/s) : intro et logo, révélation circulaire depuis le coin, entrée floue décalée, pastille du rail, squelettes de transition, mises en page Dashboard, Listings et Properties. La vidéo n'a pas été visionnée en mouvement : les durées sont estimées à partir de l'écart entre images.

## Non fait

- Pas de revue par un second agent indépendant.
- Pas de test sur Safari ni Firefox (`color-mix()`, `<dialog>`, `translate`/`scale` individuels, View Transitions avec repli).
- Pas de test avec lecteur d'écran réel.
