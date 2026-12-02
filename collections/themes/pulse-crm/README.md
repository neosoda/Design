[← Collection](../README.md) · [Toutes les ressources](../../../README.md)

# Pulse CRM

Recréation animée d'un dashboard CRM : intro circulaire, entrées floues décalées, rail violet à pastille, pipeline glisser-déposer, contacts, analytics.

![Aperçu de Pulse CRM](preview.webp)

![Mouvement : intro, rail et transitions de page](previews/motion.webp)

## Ce qui mérite d'être retenu

- **Une coque qui flotte** : page lavande, application arrondie à 28 px et rail violet décroché de la barre supérieure. La structure tient sans logo ni couleur de marque.
- **Un seul geste de navigation** : une pastille blanche glisse sur un ressort vers l'icône active. Sur mobile, le même geste passe à l'horizontale dans une barre flottante.
- **Des transitions qui disent « ça charge » sans spinner plein écran** : dissolution floue (180 ms), trois points, puis recomposition bloc par bloc (décalage de 42 ms) avec compteurs et tracés.
- **Une hiérarchie très lisible** : salutation XXL, KPI à mini-graphiques différenciés (courbe, barres, anneau) et statuts toujours doublés d'un libellé.

## Ressources

- [Démo HTML autonome](files/prototype.html) : télécharger le fichier Raw puis l'ouvrir dans un navigateur. Aucune dépendance, police embarquée.
- [Charte UX/UI et mouvement](files/DESIGN.md)
- [Tokens CSS](files/tokens.css) · [Tokens JSON](files/tokens.json)
- [Prompt d'intégration React / Framer Motion](files/PROMPT.md)
- [Recette navigateur](files/QA.md) · [Test Playwright](files/tests/flows.py)
- Police : Plus Jakarta Sans, [SIL OFL 1.1](files/fonts/OFL.txt)

| Pipeline | Contacts | Analytics |
|---|---|---|
| ![Pipeline](previews/pipeline.webp) | ![Contacts](previews/contacts.webp) | ![Analytics](previews/analytics.webp) |
| **Thème sombre** | **Tablette** | **Mobile** |
| ![Sombre](previews/dark.webp) | ![Tablette](previews/tablet.webp) | ![Mobile](previews/mobile.webp) |

Il s'agit d'une recréation libre, pas du code source original de la vidéo de référence. Code, illustrations au trait et données (fictives) ont été écrits pour ce dépôt. La page Analytics et les modules du rail non montrés dans la vidéo sont extrapolés. Miniatures : captures Chromium du prototype.

## Provenance et droits

- Source : vidéo « Dashboard V26 » de @paulcodes4 (TikTok), collection personnelle
- Licence : Inconnue (direction visuelle de la référence). Police sous OFL 1.1.
- Statut : Référence ; vérifier les droits avant toute réutilisation de la direction visuelle.
