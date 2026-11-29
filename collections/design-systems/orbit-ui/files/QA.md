# Recette navigateur et contrôle qualité — Orbit UI

- **Suite Playwright E2E (`python3 files/tests/smoke.py`)** : `PASS`, synchronisation CSS inline vérifiée, 0 style inline, sélection de nœuds DAG, approbation/rejet de porte humaine avec annulation, navigation clavier `tablist`, filtrage de traces, simulation d'incident OpenTelemetry, bascule de politiques et mode sombre.
- **Audit WCAG AA Chromium réel** :
  - Mode clair (`light`) : **0 échec**, ratio minimal **4,86:1** (DAG, Traces, Pipelines).
  - Mode labo sombre (`dark`) : **0 échec**, ratio minimal **6,03:1**.
  - Desktop `1440×900`, tablette `768×1024`, mobile `375×812`, zoom `200 %` : `0 px` de débordement, `0` contrôle anonyme, `0` erreur console.

## Critique graphique indépendante (`art-critic-judge`)

- **Cycle 1** : `87 / 100` (Rams `28 / 30`) — 1 bloquant (débordement CSS Grid dans `.orb-insp-stack` causé par `<pre class="orb-payload">`) et 3 mineurs.
- **Cycle 2** : **Verdict `SHIP` — Score Design Studio `95 / 100` (Dieter Rams `30 / 30`), `0` bloquant, `0` majeur, `0` mineur**.
