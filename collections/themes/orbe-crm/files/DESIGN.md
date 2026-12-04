# Orbe CRM : charte UX/UI et mouvement

Recréation libre d'un tableau de bord CRM « spatial » vu dans une courte vidéo verticale (« Admin Dashboard V25 »). Le code, les illustrations, les noms et les données ont été écrits pour ce dépôt. La direction visuelle reste celle de la référence, d'où le statut **Référence**.

## Ce qui a été relevé dans la vidéo

La vidéo dure 5,7 s (720 × 1280, interface au centre, extrait de code en bas). Elle a été découpée à 4 images par seconde pour l'analyse.

| Séquence | Observation | Reproduction |
|---|---|---|
| 0,0–0,6 s | La pièce (bois, plantes) est nette puis se floute ; la fenêtre de verre apparaît floue et se précise. Le pourcentage du quota monte (40 → 64 → 72 %), le chiffre d'affaires aussi ($17,0k → $27,4k) | mise au point inversée : `blur(0) → blur(26px)` sur la pièce, fenêtre `blur(18px) scale(.93) rotateX(6deg) → net` ; compteurs depuis 55 % de la valeur, 1,1 s |
| 0,6–1,2 s | Overview complet : jauge en arc dégradé bleu → turquoise → jaune avec curseur, carte « lecteur » du deal (pochette AC, commandes), carte e-mail verte, lead scoring, tuiles On/Off, carte LIVE | mise en page reprise bloc par bloc ; jauge SVG à 260°, `pathLength=100` |
| 1,2–1,6 s | Survol du rail : info-bulle sombre à droite (« Team ») | info-bulle unique positionnée en JS, au survol et au focus |
| 1,6–2,4 s | Team : la page se dissout, trois cartes de membres arrivent floues, anneaux qui se remplissent, puis Leaderboard et Invite a teammate ; les barres poussent | sortie floue 200 ms, trois points 200 ms, entrée décalée de 45 ms ; anneaux et barres animés au montage |
| 2,4–3,6 s | Invoices : trois KPI qui comptent, tableau filtrable, aperçu papier blanc de la facture, actions Mark paid / Remind / Download | même structure ; la feuille rejoue une entrée au changement de ligne |
| 3,6–5,0 s | Messages : liste de conversations, fil avec bulles, bulle bleue pour l'utilisateur, champ de saisie | conversation complète avec envoi et réponse simulée |
| 5,0–5,7 s | Clic sur Calendar, la page commence à se charger | page **extrapolée** (semaine, agenda) |

Analytics, Notifications, Automations, Settings, Pipeline, Contacts et Tasks figurent dans le rail ou la barre d'onglets mais ne sont pas montrés : ils sont **extrapolés** dans la même matière.

## Composition

- **Une pièce, puis une fenêtre** : le fond est un intérieur flouté (mur chaud, faisceau de lumière, plantes à gauche et à droite, parquet) dessiné en dégradés, sans photo. La fenêtre de verre fumé flotte devant, arrondie à 34 px. Trois environnements : Living room, Studio, Dusk.
- **Rail détaché** à gauche de la fenêtre, en pilule de verre : neuf modules, un séparateur, puis l'orbe blanche « O » (assistant), synchronisation, voix, plus. Un seul disque bleu glisse vers l'icône active (ressort 550 ms). Badges rouges de non-lus, recalculés en direct.
- **Barre haute** : vignette d'espace de travail avec pastille bleue, champ « Ask Orbe… » à orbe irisée tournante, bouton d'environnement, avatar et « Hi, Mira ».
- **Barre d'onglets basse** (Overview, Pipeline, Contacts, Tasks) avec indicateur en verre plus clair et point rouge, et bouton bleu « + ». Sous la fenêtre, une rangée de points indique la page courante, comme la poignée d'une fenêtre visionOS.
- **Hiérarchie par les rayons** : fenêtre 34 px, cartes 24 px, tuiles 18 px, pilules pleines. Les couleurs pleines sont réservées aux états actifs (tuile Deals, carte e-mail active, tuile On), le reste est du verre.

## Matière

- Fenêtre `rgba(58,48,40,.76)` + `backdrop-filter: blur(46px) saturate(1.35)`, liseré haut `inset 0 1px 0 rgba(255,246,236,.16)`, ombre portée longue et chaude.
- Cartes : voile blanc chaud à 6,5 %, liseré intérieur à 9 %.
- **Reflet spéculaire** : chaque carte porte un halo radial de 220 px qui suit le pointeur (`--mx`, `--my`). C'est le geste signature : le verre répond au regard, comme dans un casque.
- **Parallaxe** légère : la pièce se déplace de ±7 px à l'opposé de la souris.
- Option « Reduce transparency » : fenêtre presque opaque, pièce assombrie et nette.

## Typographie

Geist variable (SIL OFL 1.1), embarquée en base64. Proche du SF de la vidéo, sans en être une copie. Titres de carte 16 px / 620, chiffres héros 58 px / 650 avec approche −0,04 em, corps 14 px, légendes 12 px. Chiffres tabulaires pour les compteurs. Une seule étiquette en capitales espacées : « ATTAINMENT » dans la jauge, reprise de la référence.

## Couleurs

| Rôle | Valeur | Usage |
|---|---|---|
| Bleu | `#3d5afe` | rail actif, tuile pressée, bouton +, bulle de l'utilisateur, boutons primaires |
| Vert | `#25995a → #187a42` | carte Email sequences active, Mark paid |
| Rouge | `#ff4d5e` | badges, retard, appel en cours |
| Jaune | `#f7c84a` | fin du dégradé de la jauge |
| Texte | `#f7f3ee` à 100 / 88 / 80 % | titre, secondaire, légende |

Contrastes mesurés sur le rendu réel (et non sur les seuls tokens) : voir [QA.md](QA.md).

## Mouvement

| Moment | Spécification |
|---|---|
| Ouverture | pièce `blur 0 → 26px` (1,4 s) ; fenêtre `opacity 0, blur 18px, translateY 26, scale .93, rotateX 6° → état final` (1 s, `--ease-out`) ; rail glisse de −30 px |
| Entrée de page | blocs `[data-in]` : `opacity 0, blur 12px, y 10, scale .985 → 0` en 0,62 s, décalage 45 ms |
| Changement de page | sortie floue 200 ms, trois points 200 ms, puis entrée. Interruptible : un jeton annule la transition en cours |
| Compteurs | depuis la dernière valeur connue (ou 55 %), 1,1 s, sortie cubique |
| Jauge, anneaux, barres | `stroke-dashoffset` et largeurs, 1,2–1,3 s |
| Rail et onglets | indicateur unique, ressort `cubic-bezier(.34,1.45,.5,1)` 550 ms / 500 ms |
| Retours d'action | pochette du deal qui se recompose, feuille de facture qui se pose, bulles qui rebondissent, carte qui atterrit dans une colonne, toasts en verre |
| Mouvement réduit | `prefers-reduced-motion` ou réglage Settings : aucune intro, aucun flou, aucun décalage, compteurs à la valeur finale |

## Interactions

Aucun bouton n'est décoratif.

- **Overview** : tuiles Deals / Calls / Emails changent la mesure de la jauge ; bascule Forecast ; lecteur de deal (précédent / suivant parmi les deals ouverts, appel avec chrono et journalisation, relance hebdomadaire, réattribution, curseur vertical de probabilité au clavier) ; bascules Email sequences, Lead scoring (aiguille et seuil), Auto follow-up, Call recording, partagées avec Automations ; bouton d'alimentation = pause d'une heure.
- **Invoices** : filtres avec compteurs, sélection de ligne (souris, Entrée, flèches), Mark paid recalcule les KPI et le badge, Remind, Download produit un fichier HTML de la facture.
- **Messages** : recherche, envoi, indicateur de saisie et réponse scriptée, non-lus et badge.
- **Team** : Message ouvre la conversation, invitation validée (nom, e-mail), liste des invitations envoyées.
- **Pipeline** : glisser-déposer entre colonnes et bouton « avancer » accessible au clavier.
- **Contacts, Tasks, Calendar, Notifications, Analytics, Settings** : recherche, filtres, détail, création, semaine précédente / suivante, lecture, info-bulle du graphique, environnement, transparence, mouvement, prénom mémorisé.
- **Ask Orbe** (`⌘K`, `/`, orbe du rail) : commandes de navigation et d'action, réponses calculées sur les données de la démo (factures en retard, quota, classement, réunions du jour, deals). La voix est simulée et le dit.
- **Création** (`N` ou +) : New deal et New invoice en dialogue validé, New task, New message.

## Responsive

- ≥ 1180 px : deux colonnes sur Overview, fenêtre de 1 220 × 780 px au plus.
- 721–1180 px : colonnes empilées, tableaux et calendrier pleine largeur ; en portrait la fenêtre prend toute la hauteur.
- ≤ 720 px : le rail devient un dock horizontal défilant en bas, la recherche passe sous l'en-tête, le kanban défile horizontalement, la page défile normalement.

## Écarts assumés par rapport à la référence

- Noms et marque changés (« Orbe CRM », assistant « Orbe », espace « Northwind Sales »). Les sociétés et personnes sont fictives.
- Les icônes sont celles de Lucide (ISC), non celles de la vidéo.
- La pièce est dessinée en dégradés : aucune photographie n'est reprise.
- Dans le lecteur de deal, les icônes « répéter » et « aléatoire » de la référence deviennent « relance hebdomadaire » et « réattribuer », pour qu'elles fassent quelque chose de sensé dans un CRM.
