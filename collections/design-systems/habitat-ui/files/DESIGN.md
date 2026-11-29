# Habitat UI — Charte graphique

## 1. Philosophie & signature visuelle
**Habitat UI** est conçu pour la **domotique, les objets connectés, les tableaux muraux et les commandes domestiques immédiates**.
En monochrome et sans logo, le thème reste immédiatement reconnaissable par :
- Une **console en 2 zones** : module de régulation thermique pas-à-pas à gauche (`1fr`) et matrice d'interrupteurs tactiles à droite (`1.4fr`).
- Des **commandes généreuses (`44px` par défaut)** inspirées des interrupteurs muraux architecturaux (`radius: 10px`), avec état binaire explicite (`aria-pressed`), barre latérale de `5px` et voyant plein/creux.
- Des **matières chaudes et mates** (plâtre `#F4F1EC` / cuivre `#9A3412` en clair, veille nocturne `#141210` / ambre doux `#FDBA74` en sombre).

## 2. Cas d'usage
- **Recommandé** : tableaux domotiques, thermostats, pilotage d'éclairage, bornes de recharge, interfaces tactiles domestiques.
- **Déconseillé** : grand livre financier, IDE, presse éditoriale.

## 3. États, bornes & visualisation
- **Thermostat pas-à-pas** : plage bornée (`12 °C`–`26 °C`), désactivation des boutons aux bornes (`:disabled`), lecture annoncée par `aria-live="polite"`.
- **Appareils hors ligne** : bordure en pointillés (`border-style: dashed`) et opacité réduite sur `:disabled`.
- **Graphique énergétique** : barres horaires étiquetées (`08h`–`18h`) en `tabular-nums`.

## 4. Règles anti-AI slop
- Zéro lueur néon artificielle, zéro glassmorphism flou, zéro jauge radiale illisible, retour d'état immédiat et binaire.
