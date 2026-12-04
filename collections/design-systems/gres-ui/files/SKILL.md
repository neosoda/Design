# Appliquer Cadran UI à un nouveau produit SaaS

Guide pour une personne ou un agent qui démarre une interface avec Cadran UI. Lire d'abord [DESIGN.md](DESIGN.md) : ce guide en est l'application.

## 1. Partir de la coque

- Copier `tokens.css`, `components.css` et `fonts/` dans le projet, puis partir de [`starter.html`](starter.html) (rail, aiguille de navigation, barre, bascule de face, page vide).
- Pour un composant précis (échéancier, guichets, compteur, index, tableau triable, tiroir, palette de commandes, chronographe, formulaires validés, toasts avec annulation), reprendre le balisage de `prototype.src.html` et le comportement correspondant dans `cadran.js` : chaque bloc y est commenté.
- Ne jamais modifier `prototype.html` à la main : il est généré par `build.py`.

## 2. Habiller la marque

Trois réglages, rien d'autre :

| Réglage | Où | Valeurs livrées |
|---|---|---|
| Métal | `--m-h`, `--m-c`, `--m-l`, `--m-l-dark` ou `data-metal` sur `<html>` | bronze (défaut), acier, or-rose, rhodium, email |
| Boîte | `data-case` | arete, coussin (défaut), galet |
| Densité | `data-density` | confortable (défaut), compacte |

Le prototype génère le bloc de tokens correspondant (Réglages, Marque, « Copier les tokens »). Pour un métal sur mesure, garder `--m-l` entre 0,42 et 0,48 et `--m-l-dark` entre 0,78 et 0,84, puis relancer l'audit de contraste.

## 3. Règles de composition

1. **Quatre rubriques au plus**, aux index 12, 3, 6 et 9. Au-delà, regrouper : un cadran n'a que quatre quarts.
2. **Un seul focal par écran** : `.focal` (guilloché et rehaut) ou le chronographe. Pas deux.
3. **Varier les contenants** : `.plate` pour ce qu'on manipule, `.bare` (chemin de fer, sans fiche) pour ce qu'on lit. Jamais une grille de fiches identiques.
4. **Le métal** sert l'action et la marque (bouton principal, aiguilles, liens, sélection, index). **Le rouge** sert seulement ce qui demande une action : retard, erreur, suppression.
5. **Chiffres** : tabulaires partout ; Bodoni Moda seulement à partir de 24 px (titres, focal, guichets).
6. **Guichets** : `<span class="guichet" data-pad="2">` rempli par `setG(el, valeur)` ; toujours doublé d'un texte pour les lecteurs d'écran.
7. **États obligatoires** pour toute vue de données : chargement (remontage `.winding`), vide (avec une action), aucun résultat (avec « effacer »), erreur (avec « Réessayer »).
8. **Données fictives** : garder la gravure « Données fictives » tant que les chiffres ne sont pas réels. Pas de témoignages, de logos clients ni de statistiques inventés.

## 4. Mouvement

- Marquer `data-set` sur les blocs d'une vue, dans l'ordre de lecture : la mise à l'heure les allume dans cet ordre.
- Ce sont les instruments qui bougent, pas les contenants : un nouveau geste va sur une aiguille, un disque ou un index, avec une raison écrite, et disparaît sous `prefers-reduced-motion`.
- Le bouton principal et les poussoirs s'enfoncent : ne pas leur ajouter d'autre effet.

## 5. Vérifier avant de livrer

- `python build.py` puis `NODE_PATH=$(npm root -g) node tests/flows.mjs` (ajouter `AXE=/chemin/axe.min.js` pour l'audit d'accessibilité).
- Contrôler 1280, 1024 et 390 px de large, les deux faces, le clavier seul (Tab, Entrée, Échap, flèches dans les onglets, le graphique, la palette et le menu).
- Aucun tiret cadratin dans les textes, aucun bouton sans effet, aucun lien vers une rubrique absente.
