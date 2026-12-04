[← Collection](../README.md) · [Toutes les ressources](../../../README.md)

# Folio CRM

Recréation animée d'un dashboard CRM skeuomorphe : sidebar en cuir surpiqué, post-it, pipeline sur liège à punaises, bloc-notes jaune, dossiers kraft, jauge à aiguille.

![Aperçu de Folio CRM](preview.webp)

![Mouvement : arrivée de la coque, puis passage Dashboard → Pipeline](previews/motion.webp)

## Ce qui mérite d'être retenu

- **Une matière par type d'objet** : le cuir pour la navigation, la porcelaine pour les chiffres, le papier pour ce qu'on écrit, le kraft pour les comptes, le liège pour ce qu'on déplace. On sait ce qu'on manipule avant de lire.
- **Deux écritures, deux rôles** : l'écriture manuscrite (Caveat) pour ce que l'utilisateur note, le sérif Fraunces pour les montants et les titres, une linéale (Instrument Sans) pour l'interface. Les chiffres restent tabulaires.
- **Un seul geste de navigation** : une étiquette papier glisse sur un ressort vers la rubrique active. Le contenu sortant se floute en 200 ms, puis la page se recompose bloc par bloc (55 ms de décalage) avec compteurs et tracés.
- **Le skeuomorphisme sert l'action** : on décroche une fiche du liège pour changer d'étape, on coche une tâche et un trait d'encre la raye, la feuille sort du dossier au survol. Chaque geste a une alternative clavier ou un menu.

## Ressources

- [Démo HTML autonome](files/prototype.html) : télécharger le fichier Raw puis l'ouvrir dans un navigateur. Aucune dépendance, polices embarquées.
- [Charte UX/UI et mouvement](files/DESIGN.md)
- [Tokens CSS](files/tokens.css)
- [Prompt d'intégration React / Framer Motion](files/PROMPT.md)
- [Recette navigateur](files/QA.md) · [Test Playwright](files/tests/flows.py)
- Polices : Fraunces, Caveat et Instrument Sans, [SIL OFL 1.1](files/fonts/OFL.txt)

| Pipeline | Tâches | Comptes |
|---|---|---|
| ![Pipeline](previews/pipeline.webp) | ![Tâches](previews/tasks.webp) | ![Comptes](previews/companies.webp) |
| **Inbox** | **Tablette** | **Mobile** |
| ![Inbox](previews/inbox.webp) | ![Tablette](previews/tablet.webp) | ![Mobile](previews/mobile.webp) |

Il s'agit d'une recréation libre, pas du code source original de la vidéo de référence. Code, textures (générées en SVG) et données (fictives) ont été écrits pour ce dépôt. Inbox, Contacts et Calendar ne sont pas montrés dans la vidéo : ils sont extrapolés dans les mêmes matières. Quotes, Reports et Settings affichent un état vide qui le dit. Miniatures : captures Chrome du prototype.

## Provenance et droits

- Source : vidéo « Skeuomorphism Dashboard V2 » (auteur non identifié sur la vidéo), collection personnelle
- Licence : Inconnue (direction visuelle de la référence). Polices sous OFL 1.1.
- Statut : Référence ; vérifier les droits avant toute réutilisation de la direction visuelle.
