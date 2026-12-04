# Folio CRM : charte UX/UI et mouvement

Recréation libre d'un tableau de bord CRM skeuomorphe vu dans une courte vidéo (« Skeuomorphism Dashboard V2 », 5,6 s). Le code, les textures et les données ont été écrits pour ce dépôt. La direction visuelle reste celle de la référence, d'où le statut **Référence**.

## Ce qui a été relevé dans la vidéo

| Séquence | Observation | Reproduction |
|---|---|---|
| 0,0–0,5 s | Coque vide : sidebar cuir, barre supérieure claire, bureau grège | Arrivée de la sidebar depuis la gauche (900 ms), barre qui descend (800 ms), libellés du menu en cascade (40 ms) |
| 0,5–1,2 s | Dashboard : « Good afternoon, *Amelia* », quatre post-it, KPI à sparklines, *Revenue vs target*, jauge analogique « Your quota » | Blocs flous qui se précisent, compteurs, courbe tracée, aiguille à rebond |
| 1,2–2,6 s | Clic sur Pipeline : l'étiquette papier du menu glisse ; *Sales pipeline*, KPI, tableau de liège encadré de bois, colonnes Lead → Closed won, fiches épinglées | Étiquette unique sur ressort ; liège et punaises en CSS ; glisser-déposer réel |
| 2,6–4,0 s | Tasks : bloc-notes jaune à reliure cuir « FOLIO · LEGAL RULED », groupes manuscrits Overdue / Today / Tomorrow / This week, anneau de progression 19 → 25 %, post-it Next calls et Emails owed | Lignes alignées sur la réglure à 34 px, rayure à l'encre, anneau recalculé |
| 4,0–5,6 s | Companies : KPI, filtres par niveau, dossiers kraft à onglet ENTERPRISE / GROWTH, jauge de santé, mini-registre, avatars, signature manuscrite du responsable | Dossier en trois couches (dos à onglet, feuille, rabat), feuille qui sort au survol |

Inbox, Contacts et Calendar figurent dans le menu mais ne sont pas montrés : ils sont **extrapolés** (enveloppes à cachet de cire et lettre, fiches bristol, sous-main mensuel). Quotes, Reports et Settings affichent un état vide qui l'indique.

## Matières

Chaque matière correspond à un rôle. Ne pas les mélanger.

| Matière | Rôle | Réalisation |
|---|---|---|
| Cuir surpiqué | Navigation, reliure du bloc-notes | Dégradé radial `--leather-hi → --leather-lo`, bruit SVG en `overlay`, couture `1.5px dashed` à 7 px du bord |
| Porcelaine | Chiffres et pilotage (KPI, graphiques, jauge) | Dégradé `#FFFDF9 → #F5F0E7`, liseré clair intérieur, ombre `--sh-paper` |
| Papier et post-it | Ce que l'utilisateur écrit ou doit lire en premier | Couleurs `--butter --sky --rose --sage`, adhésif découpé en `clip-path`, rotation de ±2° qui se redresse au survol |
| Liège encadré | Ce qu'on déplace (deals) | Bruit SVG en `multiply` + deux trames de points, cadre bois de 12 px, ombre intérieure |
| Kraft | Les comptes | Dossier : dos à onglet, feuille blanche, rabat dégradé + grain |
| Papier réglé jaune | Les tâches | Réglure `repeating-linear-gradient` 34 px, double marge rouge, grain en `multiply` |
| Laiton | Actions de création | Bouton « + » et monogramme en dégradé radial avec gravure |

Aucune image matricielle : toutes les textures sont générées (SVG `feTurbulence` en data URI), le prototype reste léger et net en haute densité.

## Typographie

| Famille | Rôle | Réglages |
|---|---|---|
| Fraunces (variable, OFL) | Titres, montants, noms de comptes | `opsz` 72–96 pour les grands corps, 650–700, approche −0,022 em ; italique 500 pour le prénom et le mot « pipeline », comme dans la référence ; chiffres tabulaires |
| Caveat (variable, OFL) | Ce que l'utilisateur écrit : post-it, tâches, signatures | 600–700, 17 à 24 px, encre bleue `#233A6B` sur le bloc-notes |
| Instrument Sans (variable, OFL) | Interface, libellés, métadonnées | 14 px, 550–650 pour les commandes ; petites capitales simulées à 10,5 px, +0,11 em pour les libellés de KPI |

Les trois polices sont embarquées en base64 dans le prototype (sous-ensemble latin) et fournies dans [`fonts/`](fonts/).

## Couleurs

Voir [`tokens.css`](tokens.css). Contrastes calculés (WCAG 2.x) sur les paires réellement utilisées :

| Paire | Ratio |
|---|---|
| `--ink` / papier | 15,0:1 |
| `--ink-2` / bas de carte | 6,9:1 |
| `--ink-3` / bas de carte | 4,9:1 |
| Libellés du menu / cuir | 7,1:1 |
| Titres de groupe du menu / cuir | 5,2:1 |
| Blanc / `--forest` (boutons) | 6,1:1 |
| Encre kraft `#66531F` / kraft | 5,3:1 (4,7:1 sur la partie la plus sombre) |
| Encre bleue / bloc-notes | 9,2:1 |
| Rouge « Overdue » / bloc-notes | 4,5:1 |
| Libellé de post-it / post-it | 5,4 à 5,6:1 |
| Étapes (texte sur fond doux) | 4,7 à 5,3:1 |

Le placeholder du bloc-notes (3,6:1) et les traits de marge sont décoratifs. Les couleurs d'étape et de santé sont toujours doublées d'un libellé ou d'un nombre.

## Mouvement

| Moment | Propriétés | Durée | Courbe |
|---|---|---|---|
| Arrivée de la coque | sidebar `translateX(-30px)`, barre `translateY(-16px)`, libellés en cascade | 900 / 800 ms, +40 ms par libellé | `--ease` |
| Sortie de page | `opacity`, `blur(7px)`, `translateY(4px)` | 200 ms | ease |
| Entrée de page | `opacity`, `blur(12px)`, `translateY(10px)`, `scale(.985)` | 700 ms, décalage 55 ms | `--ease` |
| Étiquette du menu, curseurs segmentés | `transform`, `width` | 550 / 450 ms | `--spring` |
| Compteurs | interpolation numérique | 1 100–1 400 ms | ease-out quartique |
| Sparklines et courbe | `stroke-dashoffset` | 1 300 ms | `--ease` |
| Aiguille de quota | `rotate` de −120° à la valeur | 1 800 ms | rebond `cubic-bezier(.3,1.35,.45,1)` |
| Post-it | rotation → 0, `translateY(-4px)`, `scale(1.02)` au survol | 450 ms | `--spring` |
| Fiche décrochée | fantôme incliné de 4°, colonne cible éclairée, atterrissage | 550 ms | `--spring` |
| Tâche cochée | coche tracée puis rayure d'encre | 350 + 500 ms | `--ease` |
| Tâche notée | écriture révélée lettre à lettre (`clip-path` en `steps`) | 900 ms | `steps(24)` |
| Dossier survolé | feuille qui sort de 12 px et pivote de 1,5° | 450 ms | `--spring` |
| Notification | fiche papier qui monte en pivotant | 500 ms | `--spring` |

`prefers-reduced-motion: reduce` neutralise animations et transitions : le contenu et les valeurs finales s'affichent immédiatement.

## Composants

- **Sidebar** : marque (pièce en laiton + nom), trois groupes, pastilles de non-lu, carte de quota avec barre en laiton, repli à 86 px. En dessous de 980 px elle passe en icônes ; en dessous de 720 px elle devient un dock en cuir en bas de l'écran, qui défile jusqu'à la rubrique active.
- **Barre supérieure** : recherche encastrée (`⌘K` / `Ctrl K`, flèches, Entrée), date et heure réelles, bouton laiton « + » (deal, tâche, comptes), punaise de notifications, profil.
- **Dashboard** : salutation selon l'heure, quatre post-it calculés depuis les données, KPI, *Revenue vs target* (bascule Revenue/Bookings, info-bulle au survol), jauge de quota, deals les plus proches de la signature.
- **Pipeline** : KPI recalculés après chaque déplacement, filtre texte et responsable, liège à cinq colonnes. Une fiche se déplace par glisser-déposer (souris, défilement automatique près des bords), par le menu « Move to » (clic, tap ou Entrée) ou par ← →.
- **Tasks** : saisie directe dans la première ligne, quatre groupes, priorité en tampon, anneau du jour, post-it, répartition par type. Filtres Open / Today / Overdue / Done.
- **Companies** : filtres par niveau et secteur, recherche, vue Dossiers ou Registre (tableau à réglure verte), export CSV.

## Ce qui a été laissé de côté

- Pas de thème sombre : la référence n'en montre pas et le skeuomorphisme tient à la lumière des matières.
- La vue List du pipeline et les modules Quotes, Reports, Settings ne sont pas construits et le disent.
