# Gazette UI — Charte graphique éditoriale

## 1. Philosophie & signature visuelle
**Gazette UI** incarne la presse contemporaine, les revues d'idées, les médias indépendants et la lecture longue.  
Sa silhouette reste immédiatement reconnaissable **en monochrome et sans logotype** grâce à :
- Un bandeau d'édition supérieur et une tétière centrée fermée par un **double filet horizontal (`3px double`)**.
- Une Une asymétrique **`2fr / 1fr`** séparée par un filet vertical continu, opposant le grand titre serif à un rail de brèves classées.
- Des angles strictement vifs (`0px`), des aplats papier chaud (`#FAF8F4`) ou édition nuit (`#141312`), et une mesure de lecture longue bornée à **`66ch`**.

## 2. Cas d'usage
- **Recommandé** : journaux numériques, revues, blogs d'analyse, documentation éditoriale, lettres d'information, essais longs.
- **Déconseillé** : tableaux de bord temps réel, IDE, consoles d'infrastructure, applications transactionnelles multi-modales.

## 3. Identité, logotype et iconographie
- Logotype géométrique (`assets/gazette-mark.svg`) : cadre d'imprimerie `64×64`, double filet de tête et pavé typographique carmin (`--gaz-accent`).
- Iconographie limitée aux filets structurels, schémas vectoriels éditoriaux et repères de lecture sans décoration superflue.

## 4. Colorimétrie (WCAG AA vérifié)
| Rôle | Token | Clair | Sombre (Édition nuit) |
| --- | --- | --- | --- |
| Fond page | `--gaz-bg` | `#FAF8F4` | `#141312` |
| Surface papier | `--gaz-surface` | `#FFFFFF` | `#1C1A17` |
| Surface secondaire | `--gaz-surface-subtle` | `#F1EDE4` | `#24211D` |
| Encre principale | `--gaz-fg` | `#181615` | `#F4EFE6` |
| Encre secondaire | `--gaz-fg-muted` | `#4E4841` | `#C7BFB4` |
| Accent carmin | `--gaz-accent` | `#9E1B32` | `#F58A9B` |
| Texte sur accent | `--gaz-on-accent` | `#FFFFFF` | `#141312` |
| Filets / bordures | `--gaz-border-strong` | `#2C2824` | `#7A7168` |

## 5. Typographie & rythme
- **Titres & citations** : `Georgia, "Iowan Old Style", "Times New Roman", serif` (`clamp(2rem, 3.6vw, 3.1rem)`, interlignage `1.06`, approche `-0.025em`).
- **Corps de lecture** : `system-ui, -apple-system, "Segoe UI", sans-serif` (`17px`, interlignage `1.65`, mesure max `66ch`).
- **Métadonnées & index** : `ui-monospace, SFMono-Regular, Menlo, monospace` (`0.8125rem`, `tabular-nums`).

## 6. Architecture, états & responsive
- **3 cahiers** (`role="tablist"` avec navigation clavier `ArrowLeft`/`ArrowRight`/`Home`/`End`) : *À la Une*, *Rubriques et archives*, *Grand entretien*.
- **États** : onglet actif en aplat carmin, erreur de saisie (`aria-invalid="true"` + message relié par `aria-describedby`), état vide d'archive explicite, accusé de réception local (`role="status"`).
- **Points de rupture** :
  - `960px` (ou pointeur tactile) : cibles interactives portées à `44px` minimum.
  - `860px` : bascule de la Une `2fr/1fr` en colonne unique, tétière maintenue en `1fr auto`.
  - `560px` : empilement vertical de la tétière et des onglets de navigation.

## 7. Règles anti-AI slop
- Aucun dégradé décoratif, aucune ombre portée, aucune carte arrondie générique.
- Aucune étiquette en capitales espacées (`tracking`) ni séparateur `·` artificiel dans les métadonnées.
- Aucune métrique marketing ou témoignage fictif non signalé.
