---
name: atlas-ui
description: Appliquer la direction artistique Atlas UI (cartographie, exploration et données géospatiales).
---

# Atlas UI — Guide d'application agent

## Quand utiliser ce thème
Utilise **Atlas UI** pour les cartes interactives, listes synchronisées, explorateurs de lieux et relevés géographiques.

## Invariants structurels
1. **Synchronisation bidirectionnelle liste ↔ carte (`360px / 1fr`)** avec `aria-current="true"` sur le point actif.
2. **Coordonnées & altitudes en `tabular-nums`** pour alignement strict.
3. **Couches activables (`aria-pressed`)** agissant directement sur la lisibilité cartographique.
4. **Accessibilité** : `<h1>` unique, marqueurs cliquables et sélectionnables au clavier via la liste, cibles `>= 44px` sous `960px`, contraste WCAG AA `>= 4.5:1`.
