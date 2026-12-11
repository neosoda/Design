[← Collection](../README.md) · [Toutes les ressources](../../../README.md)

# Bascule Dashboards

Recréation animée de deux tableaux de bord dans une même coque : Focus (rail noir à encoche, citron et orange, courbes de temps) et Ledger (portefeuille, corail, carte solde noire), reliés par un sélecteur flottant.

![Aperçu de Bascule Dashboards](preview.webp)

![Mouvement : bascule Focus → Ledger, puis ouverture du calendrier](previews/motion.webp)

## Ce qui mérite d'être retenu

- **Deux produits, une seule coque** : une pilule noire flottante en bas de l'écran (« Dashboard: Focus | Ledger ») fait basculer toute l'interface. La bascule passe par un écran vide à squelettes scintillants, puis les cartes se recomposent une à une : on comprend qu'on change d'outil, pas de page.
- **L'encoche du rail** : dans Focus, l'icône active n'est pas surlignée, c'est le fond de la page qui « mord » dans le rail noir par une courbe douce. L'encoche glisse avec un léger rebond d'une icône à l'autre.
- **Deux couleurs, deux rôles** : citron pour ce qui est fait (réunions, tâches closes), orange pour l'effort et l'appel à l'action (travail profond, Premium). Ledger garde la même grammaire en corail pour l'argent qui bouge.
- **Les chiffres en pilules noires** : sur la courbe de la semaine, chaque jour porte sa valeur dans une gélule noire suivie de gélules fantômes. Ledger reprend l'idée avec la journée sélectionnée en pilule noire sous le graphe.
- **Une carte vide qui invite** : le cadre pointillé « Add new widget » se remplit (minuteur de concentration, humeur d'équipe) et se vide, sans quitter le tableau de bord.
- **La carte noire du solde** : le seul aplat sombre de Ledger porte l'argent disponible et les trois gestes qui le modifient (dépôt, retrait, virement). Toute action simulée (ordre, dépôt) met à jour le solde, l'historique et la boîte de réception.

## Ressources

- [Démo HTML autonome](files/prototype.html) : télécharger le fichier Raw puis l'ouvrir dans un navigateur. Aucune dépendance, police et icônes embarquées.
- [Charte UX/UI et mouvement](files/DESIGN.md)
- [Tokens CSS](files/tokens.css) · sources : [app.css](files/app.css), [bascule.js](files/bascule.js), [prototype.src.html](files/prototype.src.html), [build.py](files/build.py)
- [Prompt d'intégration React / Framer Motion](files/PROMPT.md)
- [Recette navigateur](files/QA.md) · [Parcours Playwright](files/tests/flows.mjs)
- Police : Plus Jakarta Sans, [SIL OFL 1.1](files/fonts/OFL.txt) · Icônes : tracés écrits pour ce dépôt

| Focus | Ledger | Calendrier |
|---|---|---|
| ![Focus](previews/focus.webp) | ![Ledger](previews/ledger.webp) | ![Calendrier](previews/calendar.webp) |
| **Boîte de réception** | **Activité** | **Projets** |
| ![Inbox](previews/inbox.webp) | ![Activité](previews/activity.webp) | ![Projets](previews/projects.webp) |
| **Planning** | **Tablette** | **Mobile** |
| ![Planning](previews/planner.webp) | ![Tablette](previews/tablet.webp) | ![Mobile](previews/mobile.webp) |

Il s'agit d'une recréation libre, pas du code source original de la vidéo de référence. Code, icônes, noms, sociétés cotées et données (toutes fictives) ont été écrits pour ce dépôt. Projects, Planner, Team et Activity ne sont pas montrés dans la vidéo : ils sont extrapolés. Miniatures : captures Chromium du prototype, aucune image de la vidéo n'est reproduite.

## Provenance et droits

- Source : vidéo « Dashboards V2 » (courte démo verticale, auteur non crédité dans l'extrait), collection personnelle
- Licence : Inconnue (direction visuelle de la référence). Police sous OFL 1.1.
- Statut : Référence ; vérifier les droits avant toute réutilisation de la direction visuelle.
