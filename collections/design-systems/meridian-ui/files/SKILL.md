---
name: meridian-ui
description: Appliquer la direction artistique Meridian UI (finance, comptabilité, statistiques tabulaires et aide à la décision).
---

# Meridian UI — Guide d'application agent

## Quand utiliser ce thème
Utilise **Meridian UI** pour tout outil financier, tableau comptable, suivi budgétaire ou simulateur décisionnel.

## Invariants structurels
1. **Alignement `tabular-nums`** sur chaque montant, pourcentage, date et code comptable, avec ferrage à droite dans les tableaux.
2. **Tableaux encapsulés** (`overflow-x: auto`, `min-width: 0`) pour garantir `0px` de débordement de page sur mobile et zoom 200%.
3. **Bande de synthèse à filets** (jamais de cartes bento arrondies avec ombres).
4. **Accessibilité** : `<h1>` unique, cibles `>= 44px` sous `960px`, contraste WCAG AA `>= 4.5:1`.
