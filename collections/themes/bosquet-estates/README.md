[← Collection](../README.md) · [Toutes les ressources](../../../README.md)

# Bosquet Estates

Recréation animée d'un dashboard immobilier : logo solaire, révélation circulaire, entrées floues décalées, annonces illustrées, portefeuille par quartier, analytics.

![Aperçu de Bosquet Estates](preview.webp)

![Mouvement : logo, révélation circulaire, recomposition, squelette de transition](previews/motion.webp)

## Ce qui mérite d'être retenu

- **Une ouverture qui raconte la marque** : fond forêt à halo, logo solaire dont les rayons se tracent, nom en italique à serif, puis le logo vole vers sa place dans l'application et l'interface claire s'ouvre en cercle depuis ce point.
- **Une seule couleur d'accent, posée au bon endroit** : gris chauds partout, vert forêt réservé à la valeur clé (barre du samedi hachurée, segment « Rented », jauges). Le pastel (sauge, lavande, brume, sable) ne sert qu'à distinguer des catégories.
- **Des transitions qui montrent la structure avant le contenu** : sortie floue de 180 ms, squelettes à la forme exacte de la page suivante, puis recomposition carte par carte (55 ms de décalage, contenu 140 ms après la carte).
- **Un rail noir et blanc** : pastille noire unique qui glisse sur un ressort, info-bulles sombres, badge rouge vivant (il compte les demandes de maintenance ouvertes).

## Ressources

- [Démo HTML autonome](files/prototype.html) : télécharger le fichier Raw puis l'ouvrir dans un navigateur. Aucune dépendance, police embarquée.
- [Charte UX/UI et mouvement](files/DESIGN.md)
- [Tokens CSS](files/tokens.css)
- [Recette navigateur](files/QA.md) · [Test Playwright](files/tests/flows.mjs)
- Police : Plus Jakarta Sans, [SIL OFL 1.1](files/fonts/OFL.txt)

| Annonces | Propriétés | Analytics |
|---|---|---|
| ![Annonces](previews/listings.webp) | ![Propriétés](previews/properties.webp) | ![Analytics](previews/analytics.webp) |
| **Thème sombre** | **Tablette** | **Mobile** |
| ![Sombre](previews/dark.webp) | ![Tablette](previews/tablet.webp) | ![Mobile](previews/mobile.webp) |

Il s'agit d'une recréation libre, pas du code source original de la vidéo de référence. Code, illustrations de bâtiments, logo et données (fictives) ont été écrits pour ce dépôt. Analytics, Tenants, Calendar, Maintenance et Settings ne sont pas montrés (ou à peine) dans la vidéo : ils sont extrapolés. Miniatures : captures Chromium du prototype.

## Provenance et droits

- Source : vidéo « Dashboard Animation UI » (démo verticale de 6 s, marque « Haven Estates » à l'écran), collection personnelle
- Licence : Inconnue (direction visuelle de la référence). Police sous OFL 1.1.
- Statut : Référence ; vérifier les droits avant toute réutilisation de la direction visuelle.
