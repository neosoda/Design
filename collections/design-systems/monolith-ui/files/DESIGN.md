# Monolith UI — Charte graphique d'établi développeur

## 1. Philosophie et signature visuelle

**Monolith UI** est une direction artistique d'**établi technique et de console de précision**, conçue pour les environnements de développement (IDE), revues de code/diff, terminaux REPL, inspecteurs d'API et outils d'ingénierie logicielle.

- **Matière minérale chaude** : cendre de charbon (`#121210` / `#191916`) sans dominante bleutée, doublée d'un mode albâtre diurne (`#F5F4F0` / `#FFFFFF`), avec le cuivre bruni (`#E5A542` / `#9A5B00`) pour unique repère d'action, de curseur actif et de branche.
- **Architecture split-pane sans gouttière** : les panneaux sont contigus (`border: 1px solid`), séparés par des filets nets `1 px` à angles `0–2 px` et ancrés sur toute la hauteur du viewport (`100dvh`) par une barre de statut IDE en pied de fenêtre.
- **Reconnaissance sans couleur ni logo** : arborescence de fichiers latérale avec marqueurs `M`/`A`, table de diff unifié à numéros de ligne et signes `+`/`-`, console REPL et barre de statut cloisonnée par traits verticaux.

---

## 2. Cas d'utilisation

| Recommandé | Déconseillé |
|---|---|
| IDE web, revues de diff Git, consoles CLI/REPL, inspecteurs JSON/Env | Sites presse ou lecture longue (préférer Gazette UI) |
| Documentation technique interactive d'API ou SDK | Boutiques e-commerce ou catalogues visuels (préférer Opaline UI) |
| Outils internes d'ingénierie et de build CI | Supervision réseau temps réel multi-enclaves (préférer Vector UI) |

---

## 3. Colorimétrie et contrastes mesurés

Source unique : [`tokens.json`](tokens.json) et [`tokens.css`](tokens.css).

| Rôle sémantique | Cendre sombre (`dark`, défaut) | Albâtre clair (`light`) | Contraste mesuré |
|---|---|---|---|
| `--mon-bg` / `--mon-surface` | `#121210` / `#191916` | `#F5F4F0` / `#FFFFFF` | — |
| `--mon-fg` (encre primaire) | `#ECEBE4` | `#181815` | **14,8:1** / **16,4:1** |
| `--mon-fg-muted` (secondaire) | `#A8A69E` | `#4A4942` | **7,1:1** / **8,2:1** |
| `--mon-accent` (cuivre bruni) | `#E5A542` (texte `#121210`) | `#9A5B00` (texte `#FFFFFF`) | **8,8:1** / **5,2:1** |
| `--mon-add` (ajouts diff / OK) | `#6EE7A8` sur `#0E291C` | `#15633B` sur `#E4F5EC` | **9,8:1** / **6,9:1** |
| `--mon-del` (suppressions / Err) | `#F88686` sur `#361313` | `#B42323` sur `#FCE8E8` | **6,5:1** / **5,3:1** |

---

## 4. Typographie, états, responsive et anti-slop

- **Typographie** : sans-serif technique (`Inter`) pour la navigation et les intitulés ; chasse fixe (`IBM Plex Mono`, `tabular-nums`) exclusivement pour le code, les numéros de ligne, les chemins de fichiers, les commandes REPL et les secrets Env.
- **États complets** : bouton d'indexation différencié (`aria-pressed="true"` bascule en vert mousse avec libellé `Retirer de l'index`), état vide explicite dans la console après `Vider la sortie`, secrets masqués/révélés, navigation `tablist` fléchée et `prefers-reduced-motion: reduce`.
- **Responsive** : empilement du split-pane sous `820 px`, défilement horizontal du code confiné à `.mon-diff-scroll`, cibles tactiles `≥ 44 px` sous `960 px`.
- **Anti-slop** : zéro flou/glassmorphism, zéro halo néon, zéro carte KPI arrondie, zéro séparateur `·` dans la barre de statut.
