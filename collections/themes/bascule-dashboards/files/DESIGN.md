# Bascule Dashboards : charte UX/UI et mouvement

Recréation libre de deux tableaux de bord vus dans une courte vidéo verticale (« Dashboards V2 »). Le code, les icônes, les noms et les données ont été écrits pour ce dépôt. La direction visuelle reste celle de la référence, d'où le statut **Référence**.

## Ce qui a été relevé dans la vidéo

La vidéo dure 6 s (576 × 1024, titre en haut, interface au centre, extrait de code en bas). Elle a été découpée à 2 images par seconde, puis la zone de l'interface a été recadrée et agrandie pour l'analyse. Seules ces images fixes ont été regardées.

| Séquence | Observation | Reproduction |
|---|---|---|
| 0,0–1,0 s | Dashboard 1 : rail noir à gauche avec encoche claire sur Home, salutation, deux cartes chiffrées à formes organiques (citron, pêche), carte pointillée « Add new widgets », carte orange « Go premium » légèrement inclinée, courbes orange et citron sur la semaine avec valeurs en pilules noires, carte citron de statistiques mensuelles, tableau « Last notes », carte pêche « Teamwork overview » | même composition sur une grille de 12 colonnes ; encoche en SVG de la couleur du fond ; courbes Catmull-Rom |
| 1,0–2,0 s | Clic sur « Dashboard 2 » dans la pilule noire du bas : l'écran devient blanc, des blocs gris apparaissent | voile + squelettes scintillants 420 ms, puis entrée décalée des cartes |
| 2,0–4,0 s | Dashboard 2 : rail blanc en pilule, onglets avec actif noir, trois cartes « objectif » + carte dégradé rouge-orange à histogramme, prix courant avec Sell/Buy, courbe rouge en paliers avec colonne en surbrillance, quatre tuiles KPI, transactions à cases à cocher et statuts, carte solde noire à étoile, carte dégradée « You invest » | reproduit bloc par bloc ; sociétés et montants fictifs |
| 4,0–6,0 s | Clic sur l'icône calendrier puis messages : pages « Financial Calendar & Schedules » et « Inbox & Market Notifications » avec bouton « Back to overview » et étiquette noire du nom de page en haut à droite | pages reproduites ; l'étiquette devient une bulle qui apparaît 1,6 s |

Projects, Planner, Team (Focus) et Activity (Ledger) ne sont pas montrés : ils sont **extrapolés**. Les onglets « Key Metrics » et « Reports » de la vidéo sont remplacés par Calendar et Inbox pour que onglets et rail désignent les mêmes pages.

## Composition

- **Fenêtre** arrondie à 30 px sur un fond gris (`--page`), contenu défilant à l'intérieur ; la pilule de bascule reste fixe en bas, centrée.
- **Focus** : rail noir collé au bord gauche de la fenêtre. Le logo en haut, quatre sections au centre, réglages et avatar en bas. L'encoche (58 × 120 px, couleur `--canvas`) glisse vers l'icône active, qui passe à l'encre.
- **Ledger** : rail blanc détaché en pilule (rayon 28 px), section active en disque noir. Onglets en pilule blanche, indicateur noir partagé qui glisse.
- **Grille** : 12 colonnes, gouttière 16 px. Focus : 4 × 3 / 9 + 3 / 9 + 3. Ledger : 4 × 3 / 3 + 5 + 4 / 8 + 4.
- **Rayons** : fenêtre 30, cartes 22, tuiles 16, pilules pleines.

## Typographie

Plus Jakarta Sans variable (SIL OFL 1.1), embarquée en base64 : géométrique, proche de la grotesque arrondie de la vidéo sans en être une copie. Salutation 26 px / 750, chiffres héros 34 px / 750 avec approche −0,04 em, titres de carte 16 px / 700, corps 14 px, légendes 12 px. Chiffres tabulaires pour compteurs et tableaux.

## Couleurs

| Rôle | Valeur | Usage |
|---|---|---|
| Nuit | `#0d0d0f` | rail Focus, pilule de bascule, carte solde, actifs |
| Citron | `#c8f04a` | fait, réunions, ajout (encre dessus : 14,2:1) |
| Orange | `#ff6a2c` | effort, Premium (encre dessus : 6,5:1) |
| Pêche | `#fde1d2` | carte Teamwork |
| Corail | `#d91f41 → #ff7a2f` | Ledger : carte Retire, badges, courbe (blanc sur `#d91f41` : 5,0:1) |
| Encre | `#121316` / `#3d3f46` / `#686b74` | titre, secondaire, légende (5,3:1 sur blanc) |

Écart assumé : sur l'orange, la vidéo écrit en blanc (environ 2,9:1). Ici l'encre est noire.

## Mouvement

1. **Entrée de page** : chaque bloc passe de `opacity 0, translateY 14px, scale .985, blur 8px` à l'état final en 620 ms, `cubic-bezier(.22,1,.36,1)`, décalage 55 ms.
2. **Changement de page** dans un même tableau de bord : sortie floue de 220 ms, puis entrée décalée.
3. **Bascule de tableau de bord** : voile clair + six squelettes scintillants (420 ms), rail et thème remplacés sous le voile, puis entrée décalée.
4. **Rail** : encoche et indicateurs (onglets, segments, Sell/Buy, pilule du bas) en ressort `cubic-bezier(.34,1.42,.58,1)`, 450–600 ms.
5. **Graphes** : courbes révélées de gauche à droite (`clip-path`, 1,4 s) ; changement de semaine par interpolation de l'attribut `d` (800 ms) ; pilules de valeur qui suivent. Ledger : bande rouge et bulle de valeur qui suivent le pointeur ou la journée épinglée.
6. **Chiffres** : compteurs depuis 55 % (ou depuis l'ancienne valeur pour le solde), 1,1 s. Barres de progression remplies au montage.
7. **Détails** : main qui salue deux fois, formes organiques qui pivotent au survol, carte Premium qui se redresse, étoile du solde qui tourne, histogramme de la carte Retire qui pousse.
8. **Mouvement réduit** (préférence système ou réglage) : aucune animation, valeurs finales immédiates.

## Interactions

- **Focus** : unités heures/minutes, semaine courante/précédente, séries masquables (jamais les deux), survol et épinglage d'un jour (Échap pour relâcher) ; détail par mois ; widgets ajoutables (minuteur 25 min fonctionnel, humeur) ; Premium activable ; notes triables, filtrables par la recherche, ajout validé, mode édition avec suppression ; Projects filtrables, Planner à blocs cochables, Team.
- **Ledger** : rafraîchissement du montant investi, mois du budget, choix de la valeur (3 fictives), Sell/Buy, ordre simulé avec quantité (refusé si le solde ne suffit pas), plage 7D/1M, journée au clavier (flèches), filtres de statut et de période en menus, sélection multiple avec état « mixte », dépôt/retrait/virement validés ; Activity avec recherche ; Calendar dépliable et rappel ajouté au bon rang ; Inbox lu/non lu, badge de la cloche et point du rail synchronisés.
- **Partagé** : navigation par `#hash` (historique du navigateur), info-bulles du rail au survol et au focus, réglages (accent citron/violet/ciel, mouvement réduit, remise à zéro), persistance dans `localStorage`.

## Responsive

- ≤ 1240 px : cartes du haut sur deux colonnes, graphes pleine largeur, KPI Ledger sur une ligne, colonne de droite à deux cartes.
- ≤ 900 px : prix et graphe Ledger empilés, recherche masquée.
- ≤ 760 px : fenêtre plein écran, rail horizontal collant en haut (l'encoche devient un disque clair), une colonne, onglets défilants, étiquette « Dashboard: » masquée.

## Écarts assumés par rapport à la référence

- Noms, personnes, sociétés cotées et montants inventés ; aucune marque réelle.
- Encre noire sur l'orange (contraste), corail assombri pour le texte blanc.
- Onglets Ledger alignés sur les pages réellement disponibles.
- Les deux tableaux de bord sont nommés Focus et Ledger au lieu de « Dashboard 1 / 2 ».
