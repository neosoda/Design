# Vector UI

> Supervision et cybersécurité : carte topologique centrale, panneaux de télémétrie ancrés, rail temporel, états codés forme + couleur.

## Aperçu

![Aperçu Vector UI](preview.svg)

Captures réelles du prototype (Chromium) : [desktop — carte](files/previews/desktop-map.png) · [mur de télémétrie](files/previews/desktop-wall.png) · [incident](files/previews/desktop-incident.png) · [thème clair](files/previews/light-theme.png) · [tablette 834 px](files/previews/tablet-map.png) · [mobile 390 px](files/previews/mobile-map.png) · [mobile + panneau](files/previews/mobile-panel.png)

## Ce qui mérite d'être retenu

- **Structure** : la carte topologique est le référentiel central (« où » avant « quoi ») ; les panneaux de télémétrie s'ancrent au nœud sélectionné ; la chronologie vit en rail temporel toujours visible. Une vue « mur de télémétrie » complémentaire sert le NOC 24/7.
- **États codés forme + couleur** : disque = OK, losange = dégradé, triangle = critique, cercle pointillé = inconnu. Lisible en niveaux de gris et pour les utilisateurs daltoniens ; chaque état est aussi nommé en toutes lettres dans les listes.
- **Thème sombre par défaut** (salles de contrôle 24/7), thème clair secondaire. Contraste mesuré ≥ 4,5:1 pour tout le texte dans les deux thèmes (voir `files/QA.md`).
- **Données en monospace tabulaire** (IBM Plex Mono / `ui-monospace`), UI en sans-serif (Inter / `system-ui`).
- **Motion sobre et interruptible** : 120–200 ms, aucune animation décorative, `prefers-reduced-motion` respecté.
- **Clavier complet** : flèches pour naviguer entre les nœuds, `Entrée` pour ancrer le panneau, `Échap` pour fermer, `Ctrl/⌘+K` pour la recherche globale, listbox fléchée pour les alertes.

## Cas cadrés (Vague 1)

| Cas | Tâche prioritaire |
|---|---|
| NOC — mur de supervision réseau | Détecter une dégradation en < 30 s, trouver le nœud |
| SOC — investigation d'incident | Reconstruire la chronologie, corréler alertes/logs |
| Cartographie d'impact | Voir d'un coup d'œil ce qui tombe si un nœud tombe |

## Fichiers

- `files/DESIGN.md` — document de design complet (structure, matière, typo, états, motion, accessibilité)
- `files/tokens.css` / `files/tokens.json` — tokens en trois couches (primitives → sémantiques → composants)
- `files/components.css` — composants (carte, nœuds, panneau, mur, rail, incident)
- `files/motion.css` — motion interruptible + `prefers-reduced-motion`
- `files/prototype.html` — prototype autonome à 3 surfaces (données fictives signalées)
- `files/previews/` — captures réelles desktop / tablette / mobile / thèmes
- `files/SKILL.md` — mode d'emploi pour réutiliser l'identité
- `files/QA.md` — journal de recette réellement exécutée

## Source et droits

- Source : création originale pour Design (branche `vibe/vector-ui-vague-1-1c0098`)
- Licence : inconnue — prototype de direction artistique, non destiné à être copié tel quel en production
