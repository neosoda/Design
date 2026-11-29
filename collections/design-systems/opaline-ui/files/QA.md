# Opaline UI — Rapport QA & Contrôle Qualité

- **Statut** : `PASS` — Validé Chromium Playwright + WCAG AA + Critique indépendante (`art-critic-judge` Round 2 : **93 / 100**, Dieter Rams **28 / 30**)
- **Suite E2E (`files/tests/smoke.py`)** : `PASS` (filtrage par matière, bascule clair/sombre, configurateur multi-pièces, calcul dynamique du panier, suppression/état vide, validation formulaire).

## Audit automatisé (`qa_audit.py`)
| Viewport | Contraste min. | Échecs WCAG AA | Débordement horizontal | Contrôles sans nom |
| --- | --- | --- | --- | --- |
| Desktop (`1440×900`) | `7.58:1` | `0` | `0px` | `0` |
| Tablet (`768×1024`) | `7.58:1` | `0` | `0px` | `0` |
| Mobile (`375×812`) | `7.58:1` | `0` | `0px` | `0` |
| Zoom 200% (`720×450 @2x`) | `7.58:1` | `0` | `0px` | `0` |
| Desktop Dark (`1440×900`) | `8.73:1` | `0` | `0px` | `0` |

- **Erreurs console / page** : `0` / `0`.
