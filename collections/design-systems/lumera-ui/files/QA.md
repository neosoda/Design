# Recette Lumera UI V2 (4 décembre 2026)

Tests réellement exécutés sur `prototype.html`, avec Chromium piloté par Playwright (Node).

## Parcours automatisés : [`tests/flows.mjs`](tests/flows.mjs)

Résultat : **PASS, 69 / 69 vérifications, 0 erreur JavaScript ou console.**

```sh
NODE_PATH=$(npm root -g) node collections/design-systems/lumera-ui/files/tests/flows.mjs
# SHOTS=/tmp/lumera/ pour enregistrer les captures ; CHROMIUM_PATH=... si besoin
```

Couverture : fin du lever de lumière, indice 89 et anneau, polices embarquées chargées ; agenda (jour vide, retour à aujourd'hui) ; calques du synoptique ; isolement au survol (7 liaisons du cœur, ligne du tableau liée) ; fiche ouverte au clavier, focus sur Fermer, navigation vers un voisin, Échap et retour du focus ; lien du hero vers la liaison en panne ; fiche vers ligne du parc ; recherche, état vide, réinitialisation, filtre « En alerte », tri et `aria-sort` ; constat traité (hero, indice 95, menu, liaison réparée, filtre), annulation, tout traité (état vide, indice 100), réouverture ; onglets (chargement, erreur, nouvel essai, données, flèches, Début) ; copie dans le presse-papiers ; audit (occupé, terminé) ; palette `Ctrl K` et `/`, recherche, Entrée, aucun résultat, Échap ; réglages mémorisés après rechargement ; noms accessibles ; cibles ≥ 32 px.

## Mises en page

| Contrôle | Résultat |
|---|---|
| 1280×720, 1024×768, 390×844 | 0 débordement horizontal du document |
| Menu en tablette et mobile | ouverture, Échap, lien suivi puis fermeture |
| `prefers-reduced-motion: reduce` | valeurs finales immédiates, flux figés |

Défauts corrigés pendant la recette :

1. Compteurs à « -0 » et « -1 » pendant l'ouverture : l'horodatage de `requestAnimationFrame` précède `performance.now()`. Progression bornée à 0.
2. Animation d'ouverture concurrente de la première animation de l'indice. Jeton d'annulation par compteur.
3. Le grand quantième de l'agenda héritait du style du sous-titre (sélecteur trop large).
4. Libellés tronqués dans les nœuds du synoptique : boîtes élargies à 166 px.
5. Halo du hero sous le libellé de l'indice (3,2:1) : déplacé au coin haut droit. Pastille et badge sur fond assombri (5,89:1 au lieu de 3,57:1).
6. Boutons « Situer » et « Voir dans le parc » invisibles sur verre dense : fond blanc et filet.
7. Cibles des noms d'équipement à 19,5 px : portées à 36 px.
8. Fond fixe (`background-attachment: fixed`) qui laissait la toile blanche sous le premier écran en capture pleine page : retiré.

## Contrastes

Ratios WCAG calculés sur les paires de tokens réellement utilisées, détail dans [`DESIGN.md`](DESIGN.md#contrastes-mesurés). Minimum : **4,54:1**. Calcul sur les tokens, pas un audit de chaque nœud du DOM : ce n'est pas une déclaration de conformité WCAG.

## Filtre antislop (mode « pendant »)

- Données : établissement, adresses et mesures fictifs, signalés dans l'en-tête et le pied de page. Les chiffres du hero se déduisent des constats.
- Aucun tiret cadratin dans les textes de l'interface, CTA spécifiques (« Lancer un audit », « Voir le lien en panne »), pas de témoignage, pas d'avatar.
- Écart signalé : verre sur toutes les cartes (règle R-10), imposé par la charte ; réglage « Surfaces opaques » et replis fournis.

## Non fait

- Pas de revue par un second agent indépendant.
- Pas de test sur Safari ni Firefox (`mask-composite`, `:has()`, SMIL `animateMotion`, `<dialog>`).
- Pas de test avec lecteur d'écran réel. Le synoptique expose des nœuds `role="button"` nommés ; le tableau du parc reste l'alternative textuelle complète.
- Studio : `studio/tests/smoke.py` (Playwright Python, absent du conteneur) non rejoué ; même parcours rejoué en Node (recherche « Lumera », inspection, titre, aperçu WebP chargé, 0 erreur).
