# Prompt d'intégration : Folio CRM

Prompt de design pour porter Folio CRM dans une application React. Le fichier [`prototype.html`](prototype.html) sert de référence visuelle et comportementale. Les valeurs viennent de [`tokens.css`](tokens.css) et le mouvement de [`DESIGN.md`](DESIGN.md).

---

Reproduis l'interface « Folio CRM » en React + TypeScript, avec Tailwind CSS (ou CSS Modules) et Framer Motion, sans changer sa direction skeuomorphe.

**Matières (une par rôle, jamais mélangées)**

- Navigation en cuir brun surpiqué (dégradé radial, grain SVG en `overlay`, couture pointillée à 7 px du bord).
- Chiffres sur cartes « porcelaine » crème avec liseré clair et ombre chaude.
- Ce que l'utilisateur écrit en écriture manuscrite (Caveat) sur post-it ou bloc-notes jaune réglé à 34 px.
- Deals épinglés sur un liège encadré de bois ; comptes dans des dossiers kraft à onglet.
- Bouton de création en laiton. Aucune image matricielle : textures en SVG `feTurbulence`.

**Structure**

- Sidebar : marque, groupes Workspace / Relationships / Revenue, carte de quota, repli. Une **seule** étiquette papier partagée (`layoutId="nav-tag"`) glisse vers la rubrique active (stiffness ≈ 380, damping ≈ 28). En dessous de 720 px, dock en cuir en bas de l'écran.
- Pages : Dashboard, Pipeline (liège), Tasks (bloc-notes), Companies (dossiers / registre), Inbox, Contacts, Calendar. Navigation par hash.

**Mouvement**

1. Arrivée : sidebar depuis la gauche, barre supérieure qui descend, libellés du menu en cascade (40 ms).
2. Changement de page : sortie floue de 200 ms, puis chaque bloc passe de `opacity 0, blur(12px), y 10, scale .985` à l'état final en 0,7 s (`cubic-bezier(.2,.8,.2,1)`), `staggerChildren: 0.055`. `AnimatePresence mode="wait"` avec la route comme clé.
3. KPI : compteurs (1,1 s), sparklines et courbe tracées (`pathLength`), aiguille de jauge qui tourne de −120° à la valeur avec un léger dépassement.
4. Post-it inclinés de ±2° qui se redressent au survol (`whileHover={{ rotate: 0, y: -4, scale: 1.02 }}`).
5. Liège : fiche décrochée inclinée de 4° avec ombre portée longue, colonne cible éclairée, atterrissage sur ressort, KPI recalculés. Alternative obligatoire : menu « Move to » au clic/tap et flèches ← → au clavier.
6. Tâches : coche tracée puis rayure à l'encre ; une tâche ajoutée s'écrit lettre à lettre.
7. Dossiers : la feuille sort du dossier au survol.
8. `prefers-reduced-motion` : aucune animation, valeurs finales immédiatement visibles.

**Qualité**

- Texte ≥ 4,5:1 sur chaque matière (encre kraft `#66531F`, encre bleue `#233A6B` sur jaune, `--ink-3 #73665B` sur crème).
- Étapes et santé toujours doublées d'un libellé ou d'un nombre ; cibles ≥ 36 px, focus visible, `aria-current` sur la navigation, `<dialog>` pour le formulaire de deal, `role="checkbox"` pour les tâches.
- Polices embarquées ou auto-hébergées (OFL) ; données fictives.
