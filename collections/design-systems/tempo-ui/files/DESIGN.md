# Tempo UI — Charte graphique et cadence d'atelier

## 1. Philosophie et signature visuelle

**Tempo UI** est une direction artistique de **cadence d'atelier et de précision éditoriale** pour les outils de gestion de projets, planification de sprints, suivi de workflows et documents de cadrage collaboratifs.

Elle s'appuie sur la lisibilité des carnets de planning papier et des tables d'architecte :
- **Papier d'atelier chaud (`#FAF9F6`)** et encre graphite (`#1C1C1F`) sans ombres portées ni glassmorphism ; la terre cuite (`#A83B18`) marque uniquement l'action primaire, le repère **Aujourd'hui** du planning et la progression du cycle.
- **Reconnaissance sans couleur ni logo** : même en niveaux de gris, Tempo UI se distingue immédiatement par sa **barre de rythme de cycle** sous l'en-tête (`Cycle S48` + barre d'avancement), sa **liste groupée par état couplée à un inspecteur latéral éditable (`8fr / 4fr`)**, son **chronogramme à grille verticale 10 jours** et son **document de cadrage `68ch` avec fil de relecture latéral**.

---

## 2. Cas d'utilisation

| Recommandé | Déconseillé |
|---|---|
| Gestion de projets, sprints, roadmaps, suivi de livrables | Supervision cybersécurité / SOC (préférer Vector UI) |
| Documentation vivante, notes de cadrage, décisions d'équipe | Portails institutionnels ou archives publiques (préférer Forma UI) |
| Outils de productivité et workflows collaboratifs | Boutiques e-commerce ou catalogues luxe (préférer Opaline UI) |

---

## 3. Colorimétrie, typographie et géométrie

Source unique : [`tokens.json`](tokens.json) et [`tokens.css`](tokens.css).

| Rôle sémantique | Papier d'atelier (`light`, défaut) | Studio nuit (`dark`) |
|---|---|---|
| `--tmp-bg` | `#FAF9F6` | `#141416` |
| `--tmp-surface` | `#FFFFFF` | `#1C1C1F` |
| `--tmp-fg` | `#1C1C1F` | `#F4F4F5` |
| `--tmp-fg-muted` | `#52525B` | `#A1A1AA` |
| `--tmp-accent` (Aujourd'hui / action) | `#A83B18` (texte `#FFFFFF`) | `#F28B66` (texte `#141416`) |
| `--tmp-progress` (`En cours`) | `#1D4ED8` sur `#E8EFFD` | `#7AA8FF` sur `#122145` |
| `--tmp-review` (`En revue`) | `#8F4F00` sur `#FBF0DB` | `#F0B44A` sur `#302008` |
| `--tmp-done` (`Terminé`) | `#1B5E3A` sur `#E7F3EC` | `#52C488` sur `#0E291B` |

- **Typographie** : sans-serif géométrique chaleureuse (`Plus Jakarta Sans` / `Inter` / système), échelle fixe « Operate » (`12 px` à `22 px`), chasse fixe (`--tmp-font-mono`, `tabular-nums`) réservée aux identifiants `TMP-101`, points d'effort, dates courtes et compteurs. Mesure documentaire plafonnée à `68ch`.
- **Rayons** : `3 px` sur badges d'état, `6 px` sur boutons/champs/barres Gantt, `8 px` sur panneaux et dialogues.

---

## 4. Composants, états, accessibilité et anti-slop

- **États complets** : chargement squelette sobre, erreur réseau (`role="alert"` + `Réessayer`), état vide avec réinitialisation directe, toast réversible (`Annuler`), `:disabled`, `[aria-pressed="true"]`, focus clavier `2 px` décalé de `2 px`, `prefers-reduced-motion: reduce`.
- **Responsive** : cibles `≥ 44 px` sous `960 px` et pointeur tactile, défilement horizontal du chronogramme confiné à `.tmp-gantt-scroll`.
- **Anti-slop** : aucune grille de cartes KPI décoratives, aucun dégradé bleu-violet, aucun *eyebrow* en capitales espacées ni chaîne à point médian.
