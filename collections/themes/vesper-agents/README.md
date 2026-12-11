[← Collection](../README.md) · [Toutes les ressources](../../../README.md)

# Vesper Agents

Cockpit d'exploitation immobilière inspiré d'une courte vidéo de démonstration. La direction visuelle associe un rail indigo, des surfaces claires, un briefing auroral et des actions compactes.

![Illustration originale de la composition Vesper Agents](preview.svg)

## Démo

[Télécharger le prototype HTML autonome](files/prototype.html) via le bouton Raw de GitHub, puis l'ouvrir dans un navigateur. Aucun serveur ni dépendance externe.

- Approbation et revue des décisions, compteur et métriques actualisés, annulations successives depuis le toast et le journal ; historique et filtre de statut.
- Palette de recherche Ctrl/Cmd+K, réponses déterministes issues des données fictives, navigation au clavier.
- Notifications filtrables (dont non lues), lecture individuelle et globale, panneau de détail ; contenu synchronisé après approbation.
- Briefing, agenda, histogramme interactif et navigation par domaine ou propriété.
- Adaptation mobile et tablette ; préférence de mouvement réduit prise en compte.

## Design

[Charte, tokens et comportement](files/DESIGN.md) · [Recette de validation](files/QA.md) · [Tests logiques Node.js](files/tests/logic.mjs) · [Recette Playwright](files/tests/browser.py)

Le nom, les initiales, les icônes de navigation et les données ont été recréés. Les portraits de la vidéo sont remplacés par des monogrammes. Le visuel de galerie est une illustration originale, pas une capture du prototype ni une image de la vidéo. Les écrans non visibles sont limités à des vues filtrées. Aucun backend, véritable agent IA, envoi ni persistance : les interactions sont simulées dans le navigateur. Les réglages permettent de réinitialiser la session.

## Provenance et droits

Vidéo fournie par l'utilisateur, auteur et licence non identifiés. Direction visuelle documentée comme référence ; aucun extrait, logo ou portrait d'origine n'est redistribué. Vérifier les droits de la référence avant toute réutilisation commerciale.
