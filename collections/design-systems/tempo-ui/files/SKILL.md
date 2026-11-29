---
name: tempo-ui
description: Appliquer la direction artistique Tempo UI aux outils de gestion de projets, planification temporelle, productivité d'équipe et documents de cadrage collaboratifs.
---

# Skill — Tempo UI (Collaboration, planning et workflows)

1. Lire [`DESIGN.md`](DESIGN.md), [`tokens.css`](tokens.css), [`components.css`](components.css) et [`motion.css`](motion.css) (ou [`examples/shadcn-tailwind.css`](examples/shadcn-tailwind.css)).
2. Conserver la signature structurelle : barre de rythme de sprint sous l'en-tête, liste groupée par état + inspecteur latéral (`8fr / 4fr`), chronogramme 10 jours à repère Aujourd'hui et note de cadrage `68ch`.
3. Associer systématiquement glyphe et libellé aux états (`● En cours`, `▲ En revue`, `○ À planifier`, `✓ Terminé`) et réserver `--tmp-font-mono` aux codes tâches, points et dates.
4. Garantir cibles `≥ 44 px` sur mobile, contrastes WCAG AA `≥ 4,5:1` en modes clair et sombre, et zéro valeur en dur hors `--tmp-*`.
