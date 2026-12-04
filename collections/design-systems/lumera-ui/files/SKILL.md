# Appliquer Lumera UI V2

À utiliser pour une interface d'exploitation ou un portail éditorial lumineux : supervision, inventaire, audit, tableau de bord de service.

1. Charger `tokens.css` puis `components.css`. Ne pas introduire d'autre couleur que les tokens ; les six catégories servent à distinguer des familles, pas à décorer.
2. Un seul bloc saturé par vue : le hero terracotta (ou une carte alerte). Tout le reste en verre chaud.
3. Dans chaque `h2`, un seul mot en `<em>` (Instrument Serif italique). Jamais dans `h1`, boutons ou paragraphes.
4. Grille Bento 12 colonnes dont la géométrie change à chaque rangée selon le contenu (8+4, 3+3+3+3, 12, 7+5, 6+6).
5. Chaque chiffre doit se déduire d'une donnée affichée. Signaler les données fictives.
6. Mouvement : lever de lumière à l'ouverture, reflet spéculaire au survol, flux animés figeables. Couper tout sous `prefers-reduced-motion`.
7. Prévoir les états vide, chargement et erreur ; garder un réglage « Surfaces opaques ».
8. Vérifier : `node files/tests/flows.mjs` (adapter les sélecteurs), contraste ≥ 4,5:1 sur les paires réelles, 390 px sans débordement.

Voir [DESIGN.md](DESIGN.md) pour les raisons de chaque choix et [CHARTE.md](CHARTE.md) pour la charte complète.
