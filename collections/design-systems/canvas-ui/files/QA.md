# Canvas UI — Rapport QA & Contrôle Qualité

- **Statut** : `PASS` — Validé Chromium Playwright + WCAG AA + Critique indépendante (`art-critic-judge` Round 2 : **95 / 100**, Dieter Rams **28 / 30**)
- **Suite E2E (`files/tests/smoke.py`)** : `PASS` (sélection de calques synchronisée avec la planche SVG, édition X/Y/taille/remplissage/contour en direct, visibilité des calques, mode sombre, export SVG/CSS/JSON).

## Audit automatisé (`qa_audit.py`)
| Viewport | Contraste min. | Échecs WCAG AA | Débordement horizontal | Contrôles sans nom |
| --- | --- | --- | --- | --- |
| Desktop (`1440×900`) | `6.35:1` | `0` | `0px` | `0` |
| Tablet (`768×1024`) | `6.35:1` | `0` | `0px` | `0` |
| Mobile (`375×812`) | `6.35:1` | `0` | `0px` | `0` |
| Zoom 200% (`720×450 @2x`) | `6.35:1` | `0` | `0px` | `0` |
| Desktop Dark (`1440×900`) | `7.53:1` | `0` | `0px` | `0` |

- **Erreurs console / page** : `0` / `0`.
