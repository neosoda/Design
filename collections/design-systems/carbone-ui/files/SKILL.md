# Appliquer Carbone UI à un nouveau produit SaaS

Guide pour une personne ou un agent qui démarre une interface avec Carbone UI. Lire d'abord [DESIGN.md](DESIGN.md) : ce guide en est l'application.

## 1. Partir de la coque

- Copier `tokens.css`, `components.css` et `fonts/` dans le projet, puis partir de [`starter.html`](starter.html) (tranche, barre, page vide, deux faces).
- Pour un composant précis (tableau triable, tiroir, palette de commandes, formulaires validés, toasts avec annulation), reprendre le balisage de `prototype.src.html` et le comportement correspondant dans `carbone.js` : chaque bloc y est commenté.
- Ne jamais modifier `prototype.html` à la main : il est généré par `build.py`.

## 2. Habiller la marque

Trois réglages, rien d'autre :

| Réglage | Où | Valeurs livrées |
|---|---|---|
| Pigment | `--pig-h`, `--pig-c`, `--pig-l`, `--pig-l-dark` ou `data-pigment` sur `<html>` | carbone (défaut), sapin, prune, ocre, graphite |
| Forme | `data-shape` | net (défaut), doux, franc |
| Densité | `data-density` | confortable (défaut), compacte |

Le prototype génère le bloc de tokens correspondant (Réglages, Marque, « Copier les tokens »). Pour un pigment sur mesure, garder `--pig-l` entre 0,36 et 0,48 et `--pig-l-dark` entre 0,78 et 0,84, puis relancer l'audit de contraste.

## 3. Règles de composition

1. **Un seul élément focal par écran** : la fiche `.focal-wrap > .sheet.focal.crop` (ombre hachurée et traits de coupe). Pas deux.
2. **Varier les contenants** : `.sheet` pour ce qu'on manipule, `.sheet.bare` (filet d'encre, sans fiche) pour ce qu'on lit. Jamais une grille de fiches identiques.
3. **Folios** : chaque rubrique a son numéro (`01`, `02`...) dans la tranche et `Fo. 0X` dans l'en-tête de page.
4. **Le pigment** sert l'action et la marque (bouton principal, liens, sélection, séries). **Le vermillon** sert seulement ce qui demande une action : retard, erreur, suppression.
5. **Chiffres** : montants, heures, identifiants en `--font-mono` ; le chiffre focal en Schibsted 800.
6. **États obligatoires** pour toute vue de données : chargement (`.press-rows`), vide (`.empty-state` avec une action), aucun résultat (avec « effacer les filtres »), erreur (`.empty-state.is-error` avec « Réessayer »).
7. **Données fictives** : garder le tampon `.stamp` « Spécimen » tant que les chiffres ne sont pas réels. Pas de témoignages, de logos clients ni de statistiques inventés.

## 4. Mouvement

- Marquer `data-print` sur les blocs d'une vue, dans l'ordre de lecture, et appeler la mise en registre au changement de vue. `data-print-type` sur un grand chiffre.
- Le bouton principal s'appuie dans son ombre : ne pas lui ajouter d'autre effet.
- Tout nouveau geste doit avoir une raison écrite et disparaître sous `prefers-reduced-motion`.

## 5. Vérifier avant de livrer

- `python build.py` puis `NODE_PATH=$(npm root -g) node tests/flows.mjs` (ajouter `AXE=/chemin/axe.min.js` pour l'audit d'accessibilité).
- Contrôler 1280, 1024 et 390 px de large, les deux faces, le clavier seul (Tab, Entrée, Échap, flèches dans les onglets, le graphique et la palette).
- Aucun tiret cadratin dans les textes, aucun bouton sans effet, aucun lien vers une rubrique absente.
