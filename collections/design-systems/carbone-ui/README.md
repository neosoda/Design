[← Collection](../README.md) · [Toutes les ressources](../../../README.md)

# Carbone UI

Coque d'application SaaS générique, pensée pour être rhabillée d'un produit à l'autre. Le parti pris vient de l'imprimerie de bureau : le papier, l'encre et le duplicata carbone. Deux faces, **Copie** (claire) et **Carbone** (sombre), un pigment de marque interchangeable, un vermillon réservé à ce qui demande une action.

![Aperçu de Carbone UI : vue d'ensemble, face Copie](preview.webp)

![Mouvement : la mise en registre, titres et chiffre focal arrivent en deux passages de couleur qui se calent dans l'encre](previews/motion.webp)

## Ce qui mérite d'être retenu

- **L'intercalaire d'encre** : l'onglet actif dépasse de la tranche dans la page, comme l'onglet d'un classeur, et glisse d'une rubrique à l'autre. En mobile, il dépasse vers le haut de la barre d'onglets.
- **Le hors-registre** : bouton principal doublé d'une contre-épreuve en pigment (l'appui l'y fait rejoindre), fiche focale portée par une ombre hachurée, titres qui arrivent en deux couleurs décalées puis se calent.
- **Une marque en trois réglages** : pigment (OKLCH), forme, densité. Le prototype génère et copie le bloc de tokens correspondant.
- **Un seul état partagé** : créer, régler ou archiver une fiche met à jour le chiffre focal, le registre, la répartition, le journal et la pastille de menu, avec annulation.
- **Tous les états** : chargement, base vide, aucun résultat, erreur et nouvel essai, pile de tâches vide, fin du journal.

## Ressources

- [Démo HTML autonome](files/prototype.html) : télécharger le fichier Raw puis l'ouvrir dans un navigateur. Aucune dépendance, polices embarquées.
- [Coque vide de départ](files/starter.html) (avec `tokens.css`, `components.css` et `fonts/` à côté)
- [Direction, mouvement et décisions](files/DESIGN.md) · [Guide d'application](files/SKILL.md)
- [Tokens CSS](files/tokens.css) · [Composants CSS](files/components.css) · [Comportement](files/carbone.js)
- [Recette navigateur et filtre antislop](files/QA.md) · [Test Playwright](files/tests/flows.mjs) · [Assemblage](files/build.py)
- Polices : Schibsted Grotesk, IBM Plex Mono, [SIL OFL 1.1](files/fonts/)

| Clients, sélection | Fiche client | Palette de commandes |
|---|---|---|
| ![Liste des clients avec sélection](previews/clients.webp) | ![Tiroir de fiche client](previews/fiche.webp) | ![Palette de commandes](previews/palette.webp) |
| **Face Carbone** | **Marque : pigment Prune** | **Tablette et mobile** |
| ![Face Carbone](previews/carbone.webp) | ![Réglages de marque](previews/marque.webp) | ![Journal en tablette](previews/tablet.webp) ![Vue d'ensemble en mobile](previews/mobile.webp) |

Miniatures : captures Chromium du prototype. Espace, clients, adresses et montants sont fictifs, comme l'indique le tampon « Spécimen ».

## Provenance et droits

- Source : création originale pour ce dépôt, sans charte ni produit de référence.
- Licence : MIT pour le code, les tokens et le prototype. Polices Schibsted Grotesk et IBM Plex Mono sous SIL OFL 1.1.
- Statut : Réutilisable.
