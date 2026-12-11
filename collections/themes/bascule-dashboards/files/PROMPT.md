# Prompt d'intégration : Bascule Dashboards

Prompt de design pour porter Bascule Dashboards dans une application React. Le fichier [`prototype.html`](prototype.html) sert de référence visuelle et comportementale. Les valeurs viennent de [`tokens.css`](tokens.css) et le mouvement de [`DESIGN.md`](DESIGN.md).

---

Reproduis l'interface « Bascule Dashboards » en React + TypeScript, avec Tailwind CSS (ou CSS Modules) et Framer Motion, sans changer sa direction visuelle.

**Structure**

- Une fenêtre arrondie (30 px) sur fond gris, contenu défilant, et une pilule noire fixe en bas (« Dashboard: Focus | Ledger ») dont l'indicateur blanc est partagé (`layoutId="dash-knob"`).
- Deux tableaux de bord, chacun avec son rail et ses pages, routés par hash : `#focus`, `#projects`, `#planner`, `#team`, `#ledger`, `#activity`, `#calendar`, `#inbox`.
- Focus : rail noir ; l'élément actif est signalé par une **encoche** SVG de la couleur du fond (`M58 0C58 26 2 28 2 60C2 92 58 94 58 120Z`) qui glisse (`layoutId="notch"`, ressort stiffness ≈ 320, damping ≈ 22). Grille 12 colonnes : quatre cartes du haut, graphe de la semaine (9) + carte citron (3), notes (9) + Teamwork (3).
- Ledger : rail blanc en pilule, onglets avec indicateur noir partagé, cartes objectif + carte dégradée corail, prix courant avec Sell/Buy, graphe de revenus avec bande et bulle, quatre KPI, transactions sélectionnables, carte solde noire.

**Mouvement**

1. Entrée : `opacity 0, y 14, scale .985, filter blur(8px)` → final, 0,62 s, `cubic-bezier(.22,1,.36,1)`, `staggerChildren: 0.055`.
2. Changement de page : `AnimatePresence mode="wait"`, sortie floue 0,22 s.
3. Bascule de tableau de bord : voile clair avec squelettes scintillants 0,42 s, puis entrée décalée. Une navigation plus récente annule la précédente.
4. Graphe Focus : courbes lissées (Catmull-Rom), révélation gauche → droite, interpolation de `d` entre semaines, pilules de valeur noires qui suivent.
5. Compteurs (1,1 s depuis 55 % ou l'ancienne valeur), barres qui se remplissent.
6. `prefers-reduced-motion` : aucune animation, valeurs finales.

**Qualité**

- Texte ≥ 4,5:1 (encre sur orange et citron, blanc sur corail `#d91f41`).
- Chaque contrôle a un nom accessible ; segments en `aria-pressed`, onglets et rail en `aria-current="page"`, cases en `role="checkbox"` avec état `mixed`.
- Données fictives et persistance locale uniquement ; aucune action ne quitte la page.
