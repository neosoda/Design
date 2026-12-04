# Bosquet Estates : charte UX/UI et mouvement

Recréation libre d'un tableau de bord de gestion immobilière vu dans une courte vidéo de démonstration (« Dashboard Animation UI », marque « Haven Estates » à l'écran). Le code, le logo, les illustrations et les données ont été écrits pour ce dépôt. La direction visuelle reste celle de la référence, d'où le statut **Référence**. Le nom « Bosquet » est un nom de travail, pas une marque vérifiée.

## Ce qui a été relevé dans la vidéo

Analyse faite sur des images fixes extraites avec ffmpeg (3 images/s, zone de l'interface recadrée), pas sur la vidéo en lecture.

| Séquence (≈ 6 s) | Observation | Reproduction |
|---|---|---|
| 0,0–0,6 s | Fond vert nuit à halo radial, logo solaire blanc au centre, nom en italique à serif | rayons SVG tracés (`stroke-dashoffset`) avec décalage, lettres floues → nettes, rotation lente |
| 0,6–1,0 s | Le logo glisse vers le coin haut gauche ; l'interface claire apparaît dans un cercle qui grandit depuis ce coin | vol FLIP du logo jusqu'à sa position réelle, puis `clip-path: circle()` de 0 au coin opposé, 1,05 s, `--ease-io` |
| 1,0–1,7 s | Cartes du dashboard d'abord pâles et floues, puis nettes, l'une après l'autre ; donut qui se dessine segment par segment | entrée `blur(14px) → 0`, décalage 55 ms ; contenu des cartes 140 ms après la carte ; segments du donut en séquence (150 ms) |
| 1,7–2,3 s | Clic sur l'icône Listings : la pastille noire glisse, le contenu disparaît, seul l'en-tête reste | pastille unique, ressort `--spring` 550 ms ; sortie 180 ms |
| 2,3–3,4 s | Listings : barre d'onglets, filtres, grille d'annonces illustrées qui arrivent en squelettes puis se remplissent | squelettes à la forme de la page suivante (240 ms), puis recomposition |
| 3,4–5,0 s | Properties : barre de répartition du portefeuille, 8 cartes quartier à jauge, tableau | barre empilée animée en largeur, jauges `scaleX` décalées, compteur |
| 5,0–6,0 s | Analytics, entrevu une demi-seconde (quatre cartes, « 75% ») | page **extrapolée** (anneaux, courbe de revenus, répartition des coûts, loyers par quartier) |

## Lecture de conception (antislop)

> Reading this as: tableau de bord opérationnel pour un gestionnaire de biens, langage « bureau calme sur papier gris chaud », dial **ENERGY 2 / RHYTHM 2 / MOTION 3**.

La direction vient de la vidéo de référence (statut Référence). MOTION 3 parce que la chorégraphie est le sujet même de la vidéo ; RHYTHM 2 parce que chaque page change de composition (KPI + graphiques, grille d'annonces, barre + cartes + tableau) sans casser la grille.

| Décision | Raison en une ligne |
|---|---|
| Gris chauds (`--page`, `--shell`, `--card`) | Le papier gris fait ressortir l'unique accent vert et évite le blanc stérile. |
| Vert forêt comme seul accent | Il porte la marque (bosquet) et ne marque que la valeur à regarder. |
| Pastels sauge, lavande, brume, sable | Ils séparent des catégories de même rang (coûts, statuts du portefeuille), jamais une hiérarchie. |
| Hachures sur la barre sélectionnée | Différencier la barre active autrement que par la couleur (lisible en niveaux de gris). |
| Plus Jakarta Sans | Grotesque géométrique proche de la référence, chiffres tabulaires pour les montants. |
| Serif italique dans l'intro et l'écran de déconnexion | Voix « agence immobilière » de la référence, limitée aux moments de marque. |
| Rail en pilule blanche, pastille noire | Navigation lisible sans couleur, un seul geste qui se déplace. |
| Illustrations de bâtiments en SVG généré | Remplacent des photos qu'on n'a pas ; chaque type de bien (tour, maison, loft à sheds, terrasse) a sa silhouette. |
| Avatars à initiales | Pas de visages inventés (antislop R-23). |
| Ombres faibles, rayon 20 px sur les cartes, 30 px sur la coque | La coque flotte, les cartes restent posées ; l'ombre forte n'apparaît qu'au survol. |

## Composition

- **Page** gris chaud, **coque** arrondie à 30 px, logo dans le coin haut gauche, au-dessus du rail.
- **Rail** : deux pilules blanches (sections, compte) + avatar. Pastille noire animée, info-bulle sombre, badge rouge sur Maintenance.
- **En-tête** : titre révélé mot à mot, sous-titre, recherche en pilule avec bouton rond noir, messages et notifications (popovers réels).
- **Dashboard** : trois KPI (pastille teintée, compteur, tendance, comparaison), Report Sales (jour/mois, sélection, info-bulle), Cost Breakdown (donut interactif, légende qui masque une catégorie), dernières transactions, demandes de maintenance.
- **Listings** : onglets à indicateur glissant, recherche, type, quartier, tri, grille d'annonces (favori, fiche détaillée, réservation de visite), création d'annonce avec validation.
- **Properties** : répartition du portefeuille, cartes quartier qui filtrent le tableau, tri par colonne, export CSV.
- **Analytics** (extrapolé), **Tenants**, **Calendar**, **Maintenance**, **Settings** : pages complètes, pas d'état « bientôt disponible ».

## Couleurs

Voir [`tokens.css`](tokens.css). Contrastes mesurés (WCAG 2.x) sur les paires réellement utilisées :

| Paire | Clair | Sombre |
|---|---|---|
| Texte / carte | 16,9:1 | 14,6:1 |
| `--muted` / carte | 6,0:1 | 7,1:1 |
| `--muted` / coque | 5,3:1 | 7,7:1 |
| `--muted` / `--card-2` | 5,6:1 | 6,6:1 |
| Statuts sur fond doux (vert, rouge, ambre) | 5,4 à 6,3:1 | 7,3 à 9,3:1 |
| Texte sur forêt | 8,4:1 | 8,7:1 |
| Texte sur pastille noire | 17,8:1 | 16,2:1 |

`--faint` n'est utilisé que pour le tracé décoratif « année précédente ». Les statuts sont toujours doublés d'un libellé.

## Mouvement

| Moment | Propriétés | Durée | Courbe |
|---|---|---|---|
| Rayons du logo | `stroke-dashoffset`, décalage 18 ms | 900 ms | `--ease-out` |
| Nom de marque | lettres, `blur`, `translate` | 700 ms, décalage 40 ms | `--ease-out` |
| Vol du logo | `transform` (FLIP vers le logo du rail) | 750 ms | `--ease-io` |
| Révélation | `clip-path: circle()` du logo au coin opposé | 1 050 ms | `--ease-io` |
| Sortie de page | `opacity`, `blur(8px)` | 180 ms | `--ease-in` |
| Squelette | dégradé qui balaie | 240 ms affichés | linéaire |
| Entrée de page | carte : `blur(14px)`, `translate`, `scale` ; contenu : `blur(6px)` | 700 / 600 ms, décalage 55 ms (plafonné à 14 rangs) | `--ease-out` |
| Titre | mot à mot | 600 ms, décalage 60 ms | `--ease-out` |
| Pastille du rail, onglets | `translate`, `left/width` | 500–550 ms | `--spring` |
| Barres | `scaleY`, décalage 45 ms | 900 ms | `--spring` |
| Donut | `stroke-dasharray` par segment | 900 ms, +150 ms par segment | `--ease-out` |
| Jauges, barre empilée | `scaleX` / `width` | 1 000–1 100 ms | `--ease-out` |
| Courbe de revenus | `stroke-dashoffset` | 1 400 ms | `--ease-out` |
| Compteurs | interpolation numérique | 1 100 ms | quartique |
| Thème | View Transition circulaire depuis le clic | 650 ms | `--ease-io` |

Règles : les entrées animent `translate`/`scale` (propriétés individuelles) pour laisser le survol libre ; chaque navigation porte un jeton qui annule la précédente ; `prefers-reduced-motion` ou le réglage « Reduce motion » suppriment intro, flou, décalages et compteurs.

## États

- **Chargement** : squelettes à la forme de la page de destination.
- **Vide** : annonces, propriétés, locataires et maintenance ont un état vide avec action de sortie.
- **Erreur** : Settings › « Simulate a network error » affiche une carte d'erreur sur chaque page, avec « Retry now ».

## Adaptation

- ≤ 1 180 px : graphiques empilés, quartiers et KPI analytics sur deux colonnes.
- ≤ 900 px : KPI sur deux colonnes.
- ≤ 720 px : coque plein écran, le rail devient une barre d'onglets en bas (pastille horizontale), recherche en tête, titre dessous.

## Limites

- Données fictives (personnes, adresses, montants). La date du jour est figée au vendredi 4 décembre 2026.
- Interface en anglais, comme la référence.
- Analytics et les pages non montrées sont des extrapolations.
