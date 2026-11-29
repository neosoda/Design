# Meridian UI — Rapport QA & Contrôle Qualité

- **Statut** : `PASS` — Validé Chromium Playwright + WCAG AA + Critique indépendante (`art-critic-judge` : **92 / 100**, Dieter Rams **27 / 30**)
- **Suite E2E (`files/tests/smoke.py`)** : `PASS` (bascule de période `T4`/`Année`, filtrage du grand livre avec recalcul des totaux, mode sombre, simulateur de trajectoire).

## Audit automatisé (`qa_audit.py`)
| Viewport | Contraste min. | Échecs WCAG AA | Débordement horizontal | Contrôles sans nom |
| --- | --- | --- | --- | --- |
| Desktop (`1440×900`) | `6.74:1` | `0` | `0px` | `0` |
| Tablet (`768×1024`) | `6.74:1` | `0` | `0px` | `0` |
| Mobile (`375×812`) | `6.74:1` | `0` | `0px` | `0` |
| Zoom 200% (`720×450 @2x`) | `6.74:1` | `0` | `0px` | `0` |
| Desktop Dark (`1440×900`) | `7.14:1` | `0` | `0px` | `0` |

- **Erreurs console / page** : `0` / `0`.
