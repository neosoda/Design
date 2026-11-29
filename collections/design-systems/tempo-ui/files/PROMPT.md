# Prompt d'application — Tempo UI

```markdown
Applique intégralement le système de design **Tempo UI** (cadence d'atelier, gestion de projets, planning Gantt et documents collaboratifs) à ce projet sans modifier les routes ni les comportements métier.

- Tokens (`--tmp-*`) : clair `#FAF9F6` / surface `#FFFFFF` / encre `#1C1C1F` / accent terre cuite `#A83B18` ; sombre `[data-theme="dark"]` `#141416` / `#1C1C1F` / `#F4F4F5` / `#F28B66`.
- Rayons `3px` (badges), `6px` (contrôles, barres planning), `8px` (panneaux). Zéro ombre portée, zéro glassmorphism, zéro gradient.
- Structure : barre de cadence de cycle sous l'en-tête, liste de tâches groupée par état couplée à un inspecteur latéral éditable (`8fr / 4fr`), chronogramme horizontal à colonne Aujourd'hui surlignée, et document `68ch` avec fil de commentaires.
- Accessibilité : `role="tablist"` fléché dans `<nav>`, états loading/empty/error/disabled/pressed, `prefers-reduced-motion: reduce`, cibles mobiles `≥ 44px`, contrastes WCAG AA `≥ 4.5:1`.
```
