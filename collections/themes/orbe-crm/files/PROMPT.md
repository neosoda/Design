# Prompt d'intégration : Orbe CRM

Prompt de design pour porter Orbe CRM dans une application React. Le fichier [`prototype.html`](prototype.html) sert de référence visuelle et comportementale. Les valeurs viennent de [`tokens.css`](tokens.css) et le mouvement de [`DESIGN.md`](DESIGN.md).

---

Reproduis l'interface « Orbe CRM » en React + TypeScript, avec Tailwind CSS (ou CSS Modules) et Framer Motion, sans changer sa direction visuelle.

**Structure**

- Fond : un intérieur flouté (dégradés, pas de photo) qui se déplace légèrement à l'opposé du pointeur. Trois environnements interchangeables par variables CSS.
- Une fenêtre de verre fumé centrée, arrondie à 34 px, `backdrop-filter: blur(46px) saturate(1.35)`, liseré lumineux en haut. Grille interne `auto / minmax(0,1fr) / auto` : barre haute, vue défilante, barre d'onglets.
- Rail détaché à gauche, en pilule de verre. Un **seul** disque bleu partagé (`layoutId="rail-active"`) glisse vers l'icône active avec un ressort (stiffness ≈ 380, damping ≈ 26). Info-bulle sombre à droite au survol et au focus. Badges de non-lus calculés depuis l'état. Sous 720 px, le rail devient un dock horizontal en bas.
- Barre haute : espace de travail, champ « Ask Orbe… » avec orbe irisée (`conic-gradient` qui tourne en 9 s), bouton d'environnement, avatar.
- Barre basse : onglets Overview / Pipeline / Contacts / Tasks avec indicateur en verre plus clair, bouton + bleu. Rangée de points sous la fenêtre pour la page courante.
- Pages : Overview, Analytics, Notifications, Automations, Calendar, Messages, Invoices, Team, Settings, Pipeline, Contacts, Tasks. Navigation par hash, historique pris en charge.

**Mouvement**

1. Ouverture : la pièce passe de nette à floue (`blur 0 → 26px`, 1,4 s) pendant que la fenêtre arrive de `opacity 0, blur 18px, y 26, scale .93, rotateX 6°` (1 s, `cubic-bezier(.22,1,.36,1)`).
2. Entrée de page : chaque bloc passe de `opacity 0, blur(12px), y 10, scale .985` à l'état final en 0,62 s, `staggerChildren: 0.045`.
3. Changement de page : sortie floue de 200 ms, trois points pendant 200 ms, puis entrée décalée. `AnimatePresence mode="wait"` + clé de route ; une navigation plus récente annule la précédente.
4. Chiffres : compteurs depuis la dernière valeur affichée (ou 55 %), 1,1 s. Jauge en arc de 260° tracée avec `pathLength`, curseur qui suit l'arc ; anneaux et barres qui se remplissent.
5. Reflet spéculaire : un halo radial de 220 px suit le pointeur sur chaque carte (variables `--mx`, `--my` mises à jour dans un `requestAnimationFrame`).
6. Retours : pochette du deal qui se recompose, feuille de facture qui se pose avec −1,5°, bulles de message qui rebondissent, carte kanban qui atterrit, toasts en verre en haut.
7. `prefers-reduced-motion` et réglage « Reduce motion » : aucune intro, aucun flou, aucun décalage, compteurs à la valeur finale.

**Qualité**

- Mesurer le contraste sur le rendu (le verre dépend du fond) : texte ≥ 4,5:1, encre secondaire à 88 %, légendes à 80 %. Proposer « Reduce transparency ».
- Statuts toujours doublés d'un libellé ; `role="switch"` pour les bascules ; `<dialog>` pour Ask et les formulaires ; `aria-current` sur la navigation ; tableau navigable aux flèches ; alternative clavier au glisser-déposer.
- Aucune police, image ou script externe ; données fictives clairement signalées.
- Ne pas présenter le résultat comme le design original : c'est une recréation à partir d'une vidéo de référence.
