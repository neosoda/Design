# Recette navigateur et contrôle qualité — Tempo UI

## 1. Méthodologie et skills exploités

- **Skills Agent Commons appliqués** : `universal-product-engineering`, `ux-psychology`, `impeccable` (`craft-floor`, `operate`), `hallmark`, `design-is` (Dieter Rams), `design-system`, `frontend-a11y`, `browser-qa`, `verification-loop`, `100x-judge`.
- **Environnement d'exécution réel** : Playwright Python + Google Chrome headless (`1440×900`, `768×1024`, `375×812`, zoom `200 %`, `prefers-reduced-motion: reduce`, modes `light` et `dark`).

## 2. Résultats des tests automatisés et navigateur

- **Synchronisation et hygiène (`python3 files/tests/smoke.py`)** : `PASS`, 0 style inline, 0 point médian décoratif, WAI-ARIA `tablist` fléché, recherche, états vide/erreur/chargement, création modale, bascule Gantt et validation de commentaires.
- **Audit WCAG AA sur rendu réel Chromium** :
  - Mode Papier d'atelier (`light`) : **0 échec**, ratio minimal **5,66:1** (Liste), **5,52:1** (Planning), **6,04:1** (Document).
  - Mode Studio nuit (`dark`) : **0 échec**, ratio minimal **5,96:1**.
  - Mobile `375×812`, tablette `768×1024`, zoom `200 %` : `0 px` de débordement, `0` contrôle anonyme, cibles tactiles `≥ 44 px`.

## 3. Critique graphique indépendante (`art-critic-judge`)

- **Verdict `SHIP` — Score Design Studio `92 / 100` (Dieter Rams `29 / 30`), `0` bloquant, `0` majeur** (Originalité `18/20`, Qualité graphique `18/20`, Ergonomie `14/15`, Composants `14/15`, Accessibilité `10/10`, Responsive `9/10`, Documentation `9/10`).
- Les 3 points mineurs signalés (colonne de grille inutilisée, synchronisation Gantt ↔ liste/progression et jeton `--tmp-graphite-200`) ont été corrigés et revalidés par `smoke.py`.
