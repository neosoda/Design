# Recette navigateur et contrôle qualité — Monolith UI

- **Suite Playwright E2E (`python3 files/tests/smoke.py`)** : `PASS`, synchronisation CSS inline, 0 style inline, sélection de fichiers et diff, `git add` simulé, console REPL interactive, affichage/masquage de secrets Env, bascule mode albâtre.
- **Audit WCAG AA Chromium réel** :
  - Mode cendre sombre (`dark`) : **0 échec**, ratio minimal **6,55:1** (Diff, Console, Env).
  - Mode albâtre clair (`light`) : **0 échec**, ratio minimal **4,85:1**.
  - Desktop `1440×900`, tablette `768×1024`, mobile `375×812`, zoom `200 %` : `0 px` de débordement, `0` contrôle anonyme, `0` erreur console.

## Critique graphique indépendante (`art-critic-judge`)

- **Cycle 1** : `76 / 100` (Rams `24 / 30`) — barre de statut non ancrée en bas de viewport, état pressé du bouton d'indexation identique au primaire, état vide console absent, `DESIGN.md` à compléter.
- **Cycle 2** : **Verdict `SHIP` — Score Design Studio `91 / 100` (Dieter Rams `28 / 30`), `0` bloquant, `0` majeur**.
