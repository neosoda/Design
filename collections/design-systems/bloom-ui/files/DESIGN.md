# Bloom UI — Charte graphique

## 1. Philosophie & signature visuelle
**Bloom UI** est conçu pour les **plateformes de formation, parcours pédagogiques, exercices interactifs et documentations structurées**.
En monochrome et sans logotype, le thème reste immédiatement reconnaissable par :
- Un **rail de programme latéral (`280px`)** numéroté (`01`, `02`, `03`) avec repères d'avancement explicites.
- Un **corps de leçon borné à `64ch`** rythmé par des encarts pédagogiques à bordure gauche (`À retenir`, `Exemple guidé`).
- Une **barre de progression de maîtrise** discrète dans l'en-tête du cours, sans ludification intrusive.

## 2. Cas d'usage
- **Recommandé** : cours en ligne, tutoriels techniques, cahiers d'exercices, onboarding structuré, documentation interactive.
- **Déconseillé** : flux d'actualités, réseaux sociaux, consoles d'infrastructure ou commerce luxe.

## 3. Colorimétrie (WCAG AA)
- **Clair** : fond `#F6F8FA`, surface `#FFFFFF`, encre `#141B24`, accent cobalt `#1B4D89`, validation `#166534`.
- **Sombre** : fond `#10151C`, surface `#171E28`, encre `#EDF2F7`, accent `#7EB6F6`, validation `#6EE7A0`.

## 4. Composants, états & responsive
- **Boutons de choix (QCM)** : `aria-pressed` explicite, retour explicatif immédiat en `role="status"`.
- **Validation numérique** : `aria-invalid="true"` et message relié par `aria-describedby` en cas d'erreur.
- **Breakpoints** : `960px` (cibles `44px`), `860px` (empilement du rail de programme au-dessus de la leçon), `560px` (onglets en grille 3 colonnes).

## 5. Règles anti-AI slop
- Zéro confettis, zéro série de flammes/streaks factices, zéro dégradé criard, zéro carte marketing superflue.
