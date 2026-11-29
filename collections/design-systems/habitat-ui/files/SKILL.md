---
name: habitat-ui
description: Appliquer la direction artistique Habitat UI (domotique, objets connectés et commandes contextuelles).
---

# Habitat UI — Guide d'application agent

## Quand utiliser ce thème
Utilise **Habitat UI** pour les interfaces domotiques, tableaux de pièces, thermostats et commandes d'équipements connectés.

## Invariants structurels
1. **Cibles tactiles `>= 44px` natives** sur tous les interrupteurs, boutons `−`/`+` et sélecteurs de pièce.
2. **États binaires explicites** (`aria-pressed="true|false"` + libellé `Allumé` / `Éteint`).
3. **Régulateur thermique pas-à-pas** en `tabular-nums` sans glissière imprécise.
4. **Accessibilité** : `<h1>` unique, contraste WCAG AA `>= 4.5:1`, annonces `role="status"`.
