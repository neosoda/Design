# Prompt d'intégration : Pulse CRM

Prompt de design pour porter Pulse CRM dans une application React. Le fichier [`prototype.html`](prototype.html) sert de référence visuelle et comportementale. Les valeurs viennent de [`tokens.css`](tokens.css) et le mouvement de [`DESIGN.md`](DESIGN.md).

---

Reproduis l'interface « Pulse CRM » en React + TypeScript, avec Tailwind CSS (ou CSS Modules) et Framer Motion, sans changer sa direction visuelle.

**Structure**

- Page lavande, coque arrondie de 28 px avec ombre violacée. Barre supérieure collante qui devient translucide au défilement.
- Rail violet en dégradé, décroché de la barre, coin haut droit elliptique. Une **seule** pastille blanche partagée (`layoutId="rail-pill"`) glisse vers l'élément actif avec un ressort (stiffness ≈ 380, damping ≈ 30). Info-bulles sombres au survol et au focus. Sur mobile (≤ 640 px), le rail devient une barre d'onglets flottante en bas.
- Pages : Dashboard, Sales pipeline (kanban), Contacts (tableau), Analytics, Integrations. Navigation par hash, historique navigateur pris en charge.

**Mouvement**

1. Ouverture : fond nuit violet à halo radial ; l'application se révèle par `clip-path: circle()` depuis le coin haut gauche (1,05 s, `cubic-bezier(.7,0,.2,1)`).
2. Entrée de page : chaque bloc passe de `opacity 0, blur(12px), y 12, scale .985` à l'état final (0,66 s, `cubic-bezier(.22,1,.36,1)`), avec `staggerChildren: 0.042`. Le titre du dashboard se révèle mot à mot (0,07 s).
3. Changement de page : sortie floue de 180 ms, trois points rebondissants pendant 260 ms, puis entrée décalée. Les transitions sont interruptibles (`AnimatePresence mode="wait"` + clé de route).
4. KPI : compteurs animés (1,1 s), sparklines tracées (`pathLength`), barres qui poussent avec un ressort, anneaux qui se remplissent.
5. Survols : `whileHover={{ y: -4 }}` et ombre plus profonde. Les entrées animent `translate/scale` pour ne pas écraser `transform`.
6. Kanban : glisser-déposer avec fantôme incliné de 2,5°, colonnes cibles teintées, réordonnancement FLIP (`layout`), atterrissage de 260 ms. Une alternative clavier par menu « Move to stage » est obligatoire.
7. Thème clair/sombre : View Transition circulaire depuis le point de clic.
8. `prefers-reduced-motion` : aucune intro, aucun flou, aucun décalage ; contenu immédiatement lisible.

**Qualité**

- Texte ≥ 4,5:1 dans les deux thèmes ; statuts toujours accompagnés d'un libellé.
- Cibles tactiles ≥ 40 px, focus visible, `aria-current` sur la navigation, `role="switch"` pour les bascules, `<dialog>` pour modales et tiroirs.
- Aucune police, image ou script externe ; données fictives clairement signalées.
- Ne pas présenter le résultat comme le design original : c'est une recréation à partir d'une vidéo de référence.
