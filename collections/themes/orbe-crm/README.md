[← Collection](../README.md) · [Toutes les ressources](../../../README.md)

# Orbe CRM

Recréation animée d'un CRM en verre fumé spatial : fenêtre flottante devant une pièce floutée, rail détaché, reflet qui suit le pointeur, transitions floues, douze pages.

![Aperçu d'Orbe CRM](preview.webp)

![Mouvement : intro, rail et transitions de page](previews/motion.webp)

## Ce qui mérite d'être retenu

- **Une fenêtre dans une pièce** : l'interface est un panneau de verre fumé posé devant un intérieur flou (bois, plantes, lumière). À l'ouverture, la pièce perd sa netteté pendant que la fenêtre se précise : le regard passe du décor à l'outil.
- **Le verre répond au pointeur** : chaque carte porte un reflet radial qui suit la souris, la pièce glisse de quelques pixels en sens inverse. C'est le seul effet décoratif, et il sert à montrer où l'on est.
- **La couleur pleine signale un état** : tout est verre, sauf ce qui est actif (tuile Deals, séquence e-mail en marche, relance automatique). On lit l'état du compte sans lire de texte.
- **Des composants empruntés au grand public** : la jauge du quota ressemble à un thermostat, le deal en cours à un lecteur de musique (précédent, appeler, suivant), le chiffre du jour à une météo. Des formes connues pour des données métier.
- **Transitions qui disent « ça charge »** : dissolution floue de 200 ms, trois points, recomposition bloc par bloc (45 ms) avec compteurs, anneaux et barres.

## Ressources

- [Démo HTML autonome](files/prototype.html) : télécharger le fichier Raw puis l'ouvrir dans un navigateur. Aucune dépendance, police et icônes embarquées.
- [Charte UX/UI et mouvement](files/DESIGN.md)
- [Tokens CSS et primitives](files/tokens.css)
- [Prompt d'intégration React / Framer Motion](files/PROMPT.md)
- [Recette navigateur](files/QA.md) · [Parcours Playwright](files/tests/flows.py) · [Audit de contraste](files/tests/contrast.py)
- Police : Geist, [SIL OFL 1.1](files/fonts/OFL.txt) · Icônes : Lucide, [ISC](files/LUCIDE-LICENSE.txt)

| Team | Invoices | Messages |
|---|---|---|
| ![Team](previews/team.webp) | ![Invoices](previews/invoices.webp) | ![Messages](previews/messages.webp) |
| **Calendar** | **Pipeline** | **Analytics** |
| ![Calendar](previews/calendar.webp) | ![Pipeline](previews/pipeline.webp) | ![Analytics](previews/analytics.webp) |
| **Environnement Dusk** | **Tablette** | **Mobile** |
| ![Dusk](previews/dusk.webp) | ![Tablette](previews/tablet.webp) | ![Mobile](previews/mobile.webp) |

Il s'agit d'une recréation libre, pas du code source original de la vidéo de référence. Code, illustrations, noms et données (fictives) ont été écrits pour ce dépôt. Calendar, Analytics, Notifications, Automations, Settings, Pipeline, Contacts et Tasks ne sont pas montrés dans la vidéo : ils sont extrapolés. Miniatures : captures Chromium du prototype, aucune image de la vidéo n'est reproduite.

## Provenance et droits

- Source : vidéo « Admin Dashboard V25 » (courte démo verticale, auteur non crédité dans l'extrait), collection personnelle
- Licence : Inconnue (direction visuelle de la référence). Police sous OFL 1.1, icônes sous ISC.
- Statut : Référence ; vérifier les droits avant toute réutilisation de la direction visuelle.
