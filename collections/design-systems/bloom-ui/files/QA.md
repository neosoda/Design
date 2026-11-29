# Bloom UI — Rapport QA & Contrôle Qualité

- **Statut** : `PASS` — Validé Chromium Playwright + WCAG AA + Critique indépendante (`art-critic-judge` Round 2 : **94 / 100**, Dieter Rams **28 / 30**)
- **Suite E2E (`files/tests/smoke.py`)** : `PASS` (changement de module, progression en direct, bascule clair/sombre, exercices QCM & saisie numérique avec `aria-invalid`, filtrage du glossaire).

## Audit automatisé (`qa_audit.py`)
| Viewport | Contraste min. | Échecs WCAG AA | Débordement horizontal | Contrôles sans nom |
| --- | --- | --- | --- | --- |
| Desktop (`1440×900`) | `6.08:1` | `0` | `0px` | `0` |
| Tablet (`768×1024`) | `6.08:1` | `0` | `0px` | `0` |
| Mobile (`375×812`) | `6.08:1` | `0` | `0px` | `0` |
| Zoom 200% (`720×450 @2x`) | `6.08:1` | `0` | `0px` | `0` |
| Desktop Dark (`1440×900`) | `7.91:1` | `0` | `0px` | `0` |

- **Erreurs console / page** : `0` / `0`.
