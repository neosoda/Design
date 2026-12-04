[← Collection](../README.md) · [Toutes les ressources](../../../README.md)

# Cadran UI

Coque d'application SaaS générique, pensée pour être rhabillée d'un produit à l'autre. Le parti pris vient de l'horlogerie mécanique : un logiciel de gestion mesure des délais, des charges et du temps passé, on lui donne donc les instruments qui lisent le temps. Deux faces, **Opaline** (cadran argenté) et **Nuit** (cadran noir, index luminescents), un métal de marque interchangeable, un rouge de cadran réservé à ce qui demande une action.

![Aperçu de Cadran UI : vue d'ensemble, face Opaline](preview.webp)

![Mouvement : la mise à l'heure. La piste se grave, l'aiguille « maintenant » balaie jusqu'à l'heure, les disques des guichets tournent jusqu'au compte à rebours](previews/motion.webp)

## Ce qui mérite d'être retenu

- **Les quarts du cadran** : quatre rubriques posées à 12, 3, 6 et 9 ; une aiguille de métal désigne la rubrique active et s'y arrête d'un battement.
- **Les guichets** : compte à rebours, chronographe et jour-date sont des disques derrière une fenêtre, qui tournent jusqu'à leur valeur.
- **L'échéancier de la semaine** : une piste de minutes gravée, les jalons posés à leur heure (flèche, rond, losange), une aiguille « maintenant » qui avance en direct.
- **Un vrai chronographe** : trotteuse à 4 alternances par seconde, compteur 30 minutes, poussoirs qui s'enfoncent, relevé enregistré sur une mission.
- **Une marque en trois réglages** : métal (OKLCH), boîte, densité. Le prototype génère et copie le bloc de tokens.
- **Un seul état partagé** : valider un jalon ou enregistrer un relevé met à jour l'échéancier, la charge, la réserve de marche, l'équipe, le tableau et les mouvements, avec annulation.
- **Le changement de face** : une aiguille balaie l'écran d'un tour complet ; le bouton est un guichet de phase de lune.

## Ressources

- [Démo HTML autonome](files/prototype.html) : télécharger le fichier Raw puis l'ouvrir dans un navigateur. Aucune dépendance, polices embarquées.
- [Coque vide de départ](files/starter.html) (avec `tokens.css`, `components.css` et `fonts/` à côté)
- [Direction, mouvement et décisions](files/DESIGN.md) · [Guide d'application](files/SKILL.md)
- [Tokens CSS](files/tokens.css) · [Composants CSS](files/components.css) · [Comportement](files/cadran.js)
- [Recette navigateur et filtre antislop](files/QA.md) · [Test Playwright](files/tests/flows.mjs) · [Assemblage](files/build.py)
- Polices : Archivo, Bodoni Moda, [SIL OFL 1.1](files/fonts/)

| Missions, sélection | Fiche de mission | Palette de commandes |
|---|---|---|
| ![Liste des missions avec sélection](previews/missions.webp) | ![Tiroir de fiche de mission](previews/fiche.webp) | ![Palette de commandes, face Nuit](previews/palette.webp) |
| **Face Nuit** | **Chronographe en marche** | **Marque : or rose, boîte Galet** |
| ![Vue d'ensemble, face Nuit](previews/nuit.webp) | ![Chronographe en marche, face Nuit](previews/chrono.webp) | ![Réglages de marque](previews/marque.webp) |
| **Tablette, acier bleui** | **Mobile** | |
| ![Vue d'ensemble en tablette](previews/tablet.webp) | ![Vue d'ensemble en mobile](previews/mobile.webp) ![Chronographe en mobile](previews/mobile-chrono.webp) | |

Miniatures : captures Chromium du prototype. Espace, personnes, clients et heures sont fictifs, comme l'indique la gravure « Données fictives ».

## Provenance et droits

- Source : création originale pour ce dépôt, sans charte, montre ni produit de référence.
- Licence : MIT pour le code, les tokens et le prototype. Polices Archivo et Bodoni Moda sous SIL OFL 1.1.
- Statut : Réutilisable.
