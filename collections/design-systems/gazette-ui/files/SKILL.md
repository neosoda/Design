---
name: gazette-ui
description: Appliquer la direction artistique Gazette UI (presse contemporaine, éditorial et lecture longue) sans dépendance de framework.
---

# Gazette UI — Guide d'application agent

## Quand utiliser ce thème
Utilise **Gazette UI** pour tout site de presse, média numérique, blog éditorial, revue, documentation narrative ou interface de lecture longue.

## Invariants structurels (obligatoires)
1. **Tétière à double filet** : bandeau d'édition + titre centré + ruban d'onglets fermé par `border-bottom: 3px double var(--gaz-border-strong)`.
2. **Grille de Une `2fr / 1fr`** : article principal séparé du rail de brèves par un filet vertical `1px solid var(--gaz-border)`.
3. **Angles vifs (`0px`) & zéro ombre** : la hiérarchie repose uniquement sur la typographie serif/sans-serif, les filets et le contraste papier/encre.
4. **Mesure de lecture `66ch`** : tout article long est contraint à `max-width: var(--gaz-measure)`.
5. **Accessibilité** : un seul `<h1>` visible dans le document, navigation clavier complète sur `[role="tablist"]`, `aria-invalid` sur les champs en erreur, cibles `>= 44px` sous `960px`.

## Fichiers à importer
1. `tokens.css` (variables primitives, sémantiques et `[data-theme="dark"]`).
2. `components.css` (tétière, grilles, formulaires, états).
3. `motion.css` (transitions de `140ms` + `@media (prefers-reduced-motion: reduce)`).
4. Optionnel : `examples/shadcn-tailwind.css` pour mapper vers Tailwind / shadcn/ui.
