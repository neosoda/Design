# SKILL — Vector UI (Vague 1)

Utilise cette identité pour toute interface de **supervision, cybersécurité, NOC/SOC, observabilité d'infrastructure**.

## Quand l'utiliser

- Mur de télémétrie 24/7, console d supervisión réseau, SIEM, cartographie d'infrastructure, chronologie d'incidents.
- Quand la question principale de l'utilisateur est « où est le problème ? » plutôt que « quelle tâche je fais ? ».

## Quand ne PAS l'utiliser

- CRM, ITSM métier, portail éditorial, e-commerce, contenu institutionnel → voir Velora / Nexora / Lumera / Forma / Axiom.

## Règles non négociables

1. **La carte topologique est le centre** ; télémétrie en panneau ancré, chronologie en rail temporel bas. Ne pas retomber dans une grille de tuiles anonyme.
2. **Jamais d'état codé par la seule couleur** : disque (OK) / losange (dégradé) / triangle (critique) / cercle pointillé (inconnu) + mot écrit dans les listes.
3. Thème **sombre par défaut**, clair secondaire. Contraste texte ≥ 4,5:1 dans les deux thèmes (valeurs mesurées dans QA.md).
4. Données chiffrées et horodatages en **monospace tabulaire** (`font-variant-numeric: tabular-nums`).
5. Motion 120–200 ms, interruptible, jamais décorative ; `prefers-reduced-motion` → aucun mouvement.
6. Données fictives d'un prototype toujours signalées « données fictives » ; aucun bouton factice.

## Mise en œuvre rapide

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="motion.css">
```

Puis reproduire la structure du `prototype.html` : header (recherche ⌘K/Ctrl K, vues, thème) → canevas carte SVG → panneau latéral → rail temporel.

## Tokens clés

| Sémantique | Sombre | Clair |
|---|---|---|
| `--bg` | `#0C0F16` | `#F4F5F2` |
| `--text` | `#EDEFF4` | `#1B2030` |
| `--ok` / `--warn` / `--crit` | `#7FB08A` / `#E8A33D` / `#D06A5A` | `#35624A` / `#8A5A10` / `#A34A3E` |
| `--focus` | `#6EA8FE` | `#1D5FD6` |

Voir `tokens.json` pour la source et `DESIGN.md` pour les justifications.
