# Pulse CRM : charte UX/UI et mouvement

Recréation libre d'un tableau de bord CRM vu dans une courte vidéo de démonstration (« Dashboard V26 »). Le code, les illustrations et les données ont été écrits pour ce dépôt. La direction visuelle reste celle de la référence, d'où le statut **Référence**.

## Ce qui a été relevé dans la vidéo

| Séquence (≈ 9 s) | Observation | Reproduction |
|---|---|---|
| 0,0–0,9 s | Fond nuit violet à halo radial ; l'interface claire apparaît dans un cercle qui s'ouvre depuis le coin haut gauche, au clic du curseur | `clip-path: circle()` animé de 0 à 150 %, 1,05 s, `--ease-io`, impact du curseur |
| 0,5–1,6 s | Les blocs arrivent flous puis se précisent, avec un décalage ; le titre se révèle mot à mot | `blur(12px) → 0`, `translate 12px`, `scale .985`, décalage de 42 ms ; mots à 70 ms |
| 1,6 s | Clic sur Deals : la pastille blanche du rail glisse vers l'icône, info-bulle sombre | pastille unique positionnée en JS, ressort `--spring` 550 ms |
| 1,7–2,6 s | Sales pipeline : KPI, filtres, kanban à six colonnes à liseré coloré | colonnes et cartes réelles, glisser-déposer |
| 2,6–4,2 s | Contacts : le contenu se dissout, trois points rebondissent, la page se recompose | sortie 180 ms, chargeur 260 ms, entrée décalée |
| 4,4–5,0 s | Analytics, entrevu une demi-seconde | page **extrapolée** (graphiques, sources, performances) |

Les modules Notifications, Calendar, Inbox, Tasks et Messages figurent dans le rail mais ne sont pas montrés. Notifications reprend la liste du dashboard. Les autres affichent un état vide qui le dit explicitement.

## Composition

- **Page** lavande (`--page`), **coque** arrondie de 28 px avec ombre violacée diffuse : l'application flotte comme dans la vidéo.
- **Rail** violet en dégradé, décroché de la barre supérieure, coin haut droit en ellipse (`border-radius: 0 44px 34px 0 / 0 70px 34px 0`). La pastille active est blanche et l'icône active passe en accent. Badge `PRO` vert, pastille orange de non-lu.
- **Barre supérieure** : logo « P. », onglets soulignés (trait animé), recherche avec saisie simulée et `⌘K`, bascule Light/Dark à curseur, cloche, réglages, `Export data` (badge *new*) et bouton encre `Add new board`.
- **Dashboard** : salutation XXL sur trois lignes, tuile d'ajout en pointillés et trois tuiles illustrées au trait, quatre KPI (sparkline, histogramme, courbe, anneau), puis Notifications, Assignments (carrousel à points) et Calendar (semaine + agenda).
- **Pipeline** : quatre KPI recalculés en direct, barre de filtres, kanban à défilement horizontal avec accroche.
- **Contacts** : onglets People/Companies, quatre KPI compacts, tableau avec puces de statut, jauge de score, tri, filtres, sélection et barre d'actions groupées.

## Typographie

Plus Jakarta Sans variable (OFL), embarquée en base64 dans le prototype. Titres 750–780 avec un approche serrée (−0,03 à −0,035 em), corps 14 px, chiffres tabulaires (`.num`) pour les montants.

## Couleurs

Voir [`tokens.css`](tokens.css) et [`tokens.json`](tokens.json). Contrastes mesurés (WCAG 2.x) :

| Paire | Clair | Sombre |
|---|---|---|
| Texte / carte | 18,1:1 | 15,8:1 |
| Texte secondaire `--muted` / carte | 5,3:1 | 7,1:1 |
| `--muted` / `--surface-3` (le plus faible) | 4,7:1 | 6,4:1 |
| Statuts sur fond doux (vert, rouge, ambre, bleu, violet) | 4,8 à 5,9:1 | 6,1 à 8,2:1 |
| Blanc / accent (boutons, sélection) | 5,6:1 | 4,6:1 |
| Blanc / « In progress » | 5,2:1 | 5,2:1 |

`--faint` (2,85:1) est réservé au décoratif (courbe de l'an passé). Les couleurs de statut sont toujours doublées d'un libellé.

## Mouvement

| Moment | Propriétés | Durée | Courbe |
|---|---|---|---|
| Révélation d'ouverture | `clip-path: circle()` | 1 050 ms (+180 ms) | `--ease-io` |
| Entrée de page | `opacity`, `filter: blur`, `translate`, `scale` | 660 ms, décalage 42 ms (plafonné à 16 rangs) | `--ease-out` |
| Titre mot à mot | idem, par mot | 700 ms, décalage 70 ms | `--ease-out` |
| Sortie de page | `opacity`, `blur(8px)`, `translate -4px` | 180 ms | `--ease-in` |
| Chargeur 3 points | rebond vertical | 260 ms affichés | `--ease-out` |
| Pastille du rail, trait d'onglet, curseurs | `transform`, `width` | 450–550 ms | `--spring` |
| Compteurs | interpolation numérique | 1 100 ms | ease-out quartique |
| Sparklines et anneaux | `stroke-dashoffset` | 1 200–1 300 ms | `--ease-out` |
| Histogrammes | `scaleY`, décalage 28 ms par barre | 800 ms | `--spring` |
| Survol de carte | `transform: translateY(-4px)` + ombre | 450 ms | `--spring` |
| Glisser-déposer | fantôme incliné de 2,5°, FLIP des voisines, atterrissage | 380 ms / 260 ms | `--ease-out` |
| Thème | View Transition circulaire depuis le clic | 650 ms | `--ease-io` |
| Modales et tiroir | `scale`, `blur`, `translate` | 420–500 ms en entrée, 200 ms en sortie | `--spring` / `--ease-in` |

Règles retenues :

1. Les entrées animent `translate` et `scale` (propriétés individuelles), jamais `transform`, pour que le survol reste disponible pendant et après l'entrée.
2. Toute navigation est interruptible : un jeton annule la transition précédente si l'on clique ailleurs.
3. `prefers-reduced-motion` et le réglage « Reduced motion » coupent l'intro, le flou, le décalage, les compteurs et la saisie simulée : le contenu est immédiatement lisible.
4. Le flou ne s'applique qu'aux blocs entrants ; aucun flou permanent ni verre décoratif.

## Interactions réelles

Navigation par rail, onglets, historique et `#hash` ; palette `⌘K`/`Ctrl K` (pages, actions, deals, contacts) ; glisser-déposer souris et tactile (appui long), ou menu « Move to stage » au clavier ; tiroir de détail avec changement d'étape ; création de deal, de contact et de colonne (*Add new board*) avec validation ; exports CSV et JSON ; tri, filtres et sélection ; carrousel, statut cyclique, semaine et agenda ; bascule d'intégrations mémorisée ; thème mémorisé ; rejeu de l'intro et remise à zéro dans Réglages.

## Adaptation

- ≤ 1 360 px : recherche réduite. ≤ 1 280 px : export en icône. ≤ 1 180 px : onglets en icônes, KPI sur deux colonnes, héros empilé.
- ≤ 900 px : barre compacte, rail de 70 px.
- ≤ 640 px : le rail devient une barre d'onglets flottante en bas, défilable, avec la même pastille animée horizontalement.

## Limites

- Données fictives (équipe, sociétés, montants). La date du jour est figée au lundi 9 novembre 2026, comme dans la vidéo.
- Analytics et les modules non montrés sont des extrapolations, signalées comme telles.
- Interface en anglais, comme la référence. Les libellés sont regroupés dans les vues et peuvent être traduits.
