---
name: canvas-ui
description: Appliquer la direction artistique Canvas UI (création, studios numériques et éditeurs visuels).
---

# Canvas UI — Guide d'application agent

## Quand utiliser ce thème
Utilise **Canvas UI** pour tout éditeur graphique, outil de conception, studio de composition ou espace de travail à inspecteur.

## Invariants structurels
1. **Établi 3 panneaux (`220px / 1fr / 260px`)** avec calques à gauche, planche centrale et inspecteur à droite.
2. **Surface neutre achromatique** autour de la planche de travail pour préserver la fidélité colorimétrique.
3. **Champs de cotes en `tabular-nums`** synchronisés en temps réel avec la sélection.
4. **Accessibilité** : `<h1>` unique, cibles `>= 44px` sous `960px`, contraste WCAG AA `>= 4.5:1`.
