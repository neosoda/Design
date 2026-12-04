[← Collection](../README.md) · [Toutes les ressources](../../../README.md)

# Lumera UI

Charte Bento lumineuse : verre dépoli chaud, sable, sauge, sapin et terracotta. La V2 l'applique au synoptique réseau d'un lycée fictif.

![Aperçu de Lumera UI V2 : vue d'ensemble du synoptique](preview.webp)

![Mouvement : lever de lumière à l'ouverture, faisceau d'audit sur le synoptique](previews/motion.webp)

*Light, with purpose.*

## Ce qui mérite d'être retenu

- **Une ouverture qui raconte le nom** : le monogramme trace son rayon de lumière, un halo traverse la toile depuis le logo, puis chaque plaque de verre se condense (du flou au net) dans l'ordre de sa distance à cette source. Rien ne bloque pendant ce temps.
- **Du verre qui accroche la lumière** : l'arête de la carte survolée s'allume là où passe le pointeur.
- **Un synoptique vivant** : liaisons animées, points lumineux dont la vitesse suit la charge, isolement des liaisons au survol ou au clavier, fiche latérale, calques, faisceau d'audit qui balaie les équipements.
- **Un seul état pour toute la page** : traiter un constat change le titre du hero, l'indice de santé, les compteurs, le menu, le filtre du parc et répare la liaison sur le schéma.

## Ressources

- [Démo HTML autonome](files/prototype.html) : télécharger le fichier Raw puis l'ouvrir dans un navigateur. Aucune dépendance, polices embarquées.
- [Direction, mouvement et décisions](files/DESIGN.md) · [Guide d'application](files/SKILL.md)
- [Tokens CSS](files/tokens.css) · [Composants CSS](files/components.css) (après les tokens) · [Comportement](files/lumera.js)
- [Recette navigateur](files/QA.md) · [Test Playwright](files/tests/flows.mjs) · [Assemblage](files/build.py)
- [Charte graphique d'origine](files/CHARTE.md) · [Prompt de transposition](files/PROMPT.md)
- Polices : Manrope, Instrument Serif, JetBrains Mono, [SIL OFL 1.1](files/fonts/)

| Synoptique et fiche | Constats | Palette de commandes |
|---|---|---|
| ![Synoptique](previews/synoptique.webp) | ![Constats](previews/constats.webp) | ![Palette](previews/palette.webp) |
| **Surfaces opaques** | **Tablette** | **Mobile** |
| ![Surfaces opaques](previews/solid.webp) | ![Tablette](previews/tablet.webp) | ![Mobile](previews/mobile.webp) |

Miniatures : captures Chromium du prototype. Établissement, équipements, adresses et mesures sont fictifs.

## Provenance et droits

- Source : charte Bento.txt + prompt charte bento.md (collection personnelle)
- Licence : Inconnue (direction visuelle). Code et données du prototype écrits pour ce dépôt. Polices sous OFL 1.1.
- Statut : Référence ; vérifier les droits avant toute réutilisation de la direction visuelle.
