# Gazette UI — Rapport QA & Contrôle Qualité

- **Statut** : `PASS` — Validé Chromium Playwright + WCAG AA + Critique indépendante (`art-critic-judge`)
- **Score Design Studio** : `90+ / 100` (`0` bloquant)
- **Suite E2E (`files/tests/smoke.py`)** : `PASS` (synchronisation CSS inline, bascule de thèmes clair/sombre, navigation clavier onglets, filtrage/reset d'archives, validation formulaire).

## Audit automatisé (`qa_audit.py`)
| Viewport | Contraste min. | Échecs WCAG AA | Débordement horizontal | Contrôles sans nom |
| --- | --- | --- | --- | --- |
| Desktop (`1440×900`) | `7.69:1` | `0` | `0px` | `0` |
| Tablet (`768×1024`) | `7.69:1` | `0` | `0px` | `0` |
| Mobile (`375×812`) | `7.69:1` | `0` | `0px` | `0` |
| Zoom 200% (`720×450 @2x`) | `7.69:1` | `0` | `0px` | `0` |
| Desktop Dark (`1440×900`) | `7.95:1` | `0` | `0px` | `0` |

- **Erreurs console / page** : `0` / `0`.
- **Corrections post-critique intégrées** :
  - Gestion explicite du focus (`mainEl.focus()`) lors de la navigation inter-cahiers (`#btn-read-lead`, `.gaz-brief-btn`).
  - Unicité stricte du `<h1>` dans le DOM (`<h2 class="gaz-h1">` sur le cahier de lecture).
  - Attribut `aria-invalid="true"` et validation regex sur `#sub-email`.
  - Alignement horizontal `1fr auto` de la tétière sur tablette (`860px`–`560px`).
