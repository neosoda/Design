---
name: bloom-ui
description: Appliquer la direction artistique Bloom UI (formation, pédagogie et apprentissage interactif).
---

# Bloom UI — Guide d'application agent

## Quand utiliser ce thème
Utilise **Bloom UI** pour les interfaces d'apprentissage, cours structurés, exercices interactifs et documentations guidées.

## Invariants structurels
1. **Rail de programme (`280px`) + leçon (`64ch`)** : séparation claire entre la navigation par chapitres et la lecture.
2. **Encarts pédagogiques à bordure gauche (`3px`)** pour distinguer les concepts clés des exercices.
3. **Retours immédiats et explicatifs** (`role="status"`, `aria-invalid`) sans gamification punitive.
4. **Accessibilité** : `<h1>` unique, cibles `>= 44px` sous `960px`, contraste WCAG AA `>= 4.5:1`.
