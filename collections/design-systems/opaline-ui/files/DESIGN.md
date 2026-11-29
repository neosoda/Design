# Opaline UI — Charte graphique

## 1. Philosophie & signature visuelle
**Opaline UI** est conçu pour les **maisons d'objets, le commerce sélectif, les catalogues d'artisanat et les expériences éditoriales haut de gamme**.
En monochrome et sans logo, le thème reste immédiatement reconnaissable par :
- Une **barre de galerie horizontale** à filet unique séparant le logotype, les trois cahiers de navigation et le compteur du panier.
- Une **grille lookbook asymétrique (`5fr / 7fr`)** : une pièce manifeste verticale à gauche face à un mur de pièces secondaires rythmé par de larges respirations (`56px`).
- Des **surfaces minérales** (calcaire `#F7F5F0` / obsidienne `#121210`), des angles quasi vifs (`2px`), aucune ombre portée ni pastille promotionnelle.

## 2. Cas d'usage
- **Recommandé** : maisons de design, mobilier, céramique, horlogerie, éditions limitées, lookbooks interactifs.
- **Déconseillé** : places de marché multi-vendeurs denses, comparateurs de prix, consoles d'administration.

## 3. Colorimétrie (WCAG AA)
- **Clair (Atelier Calcaire)** : fond `#F7F5F0`, carte `#FFFFFF`, pierre `#EDE9E0`, encre `#1A1917`, secondaire `#524E48`, accent céladon `#1F4A3C` (sur `#FFFFFF`, contraste `> 9:1`).
- **Sombre (Salon Nocturne)** : fond `#121210`, carte `#1B1A17`, encre `#F2EFE9`, accent céladon clair `#7CC4A8`.

## 4. Typographie & chiffres
- Titres éditoriaux en `Georgia / Iowan Old Style` (`clamp(1.9rem, 3.2vw, 2.85rem)`, interlignage `1.08`).
- Corps et libellés en `system-ui` (`16px`), prix et références en monospace `tabular-nums`.

## 5. Composants, états & responsive
- **Configurateur matière** : boutons de finition (`aria-pressed`) mettant à jour le prix, la référence et la teinte de l'illustration vectorielle.
- **Panier & commande locale** : ajustement des quantités (`-` / `+`), total recalculé en direct, validation formulaire avec `aria-invalid`.
- **Breakpoints** : `960px` (cibles `44px`), `860px` (empilement de la grille asymétrique `5fr/7fr` et du configurateur), `560px` (empilement de la barre de galerie).

## 6. Règles anti-AI slop
- Zéro badge promotionnel criard (`-30%`, `Best-seller`), zéro dégradé, zéro carrousel automatique, zéro grille de cartes identiques.
