# Habitat UI — Rapport QA & Contrôle Qualité

- **Statut** : `PASS` — Validé Chromium Playwright + WCAG AA + Critique indépendante (`art-critic-judge` Round 2 : **95 / 100**, Dieter Rams **29 / 30**)
- **Suite E2E (`files/tests/smoke.py`)** : `PASS` (thermostat pas-à-pas avec bornes `12–26 °C`, filtrage par pièce, interrupteurs tactiles & appareil hors ligne `:disabled`, scènes contextuelles).

## Audit automatisé (`qa_audit.py`)
| Viewport | Contraste min. | Échecs WCAG AA | Débordement horizontal | Contrôles sans nom |
| --- | --- | --- | --- | --- |
| Desktop (`1440×900`) | `6.37:1` | `0` | `0px` | `0` |
| Tablet (`768×1024`) | `6.37:1` | `0` | `0px` | `0` |
| Mobile (`375×812`) | `6.37:1` | `0` | `0px` | `0` |
| Zoom 200% (`720×450 @2x`) | `6.37:1` | `0` | `0px` | `0` |
| Desktop Dark (`1440×900`) | `7.78:1` | `0` | `0px` | `0` |

- **Erreurs console / page** : `0` / `0`.
