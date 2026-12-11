# Recette

Source : vidéo utilisateur (23,77 s, 576 × 576), états observés vers 0 s, 2,8 s, 11,8 s et 17,4 s.

Vérifications à réaliser dans un navigateur :
1. Bureau 1440 × 900 : rail, briefing, file, agenda et cartes ; aucune barre horizontale.
2. Approuver Maya : compteur diminue, total augmente, toast apparaît ; Undo restaure.
3. Review : dialogue détaillé, aucune décision appliquée tant que non confirmée.
4. Ctrl/Cmd+K : chercher repair, vérifier réponse simulée ; flèches et Entrée ; Échap.
5. Notifications : filtre Urgent, lecture individuelle, Mark all as read.
6. Mobile 390 × 844 : menu, cartes empilées, dialogues dans le viewport.
7. Reduced motion : pas de mouvement prolongé.
8. Inspecter console et focus clavier.

## V2 — relecture et validation logique

30 assertions réussies dans V8 sur DOM simulé, 51 identifiants statiques uniques. Le test utilise le script du prototype lui-même. Rejouer avec `node files/tests/logic.mjs` depuis la fiche de collection.

- Six pending, five visible
- Expand all
- Base chart total
- Approval updates briefing, queue and today chart
- Two approvals stack
- Duplicate approval rejected
- Undo both
- Empty undo safe
- Review is non-mutating
- Confirm review
- Approved review read-only
- Cases includes history
- Approved status filter
- Domain filter
- Queue text filter
- Empty queue
- Multi-token search
- Repair question excludes legal notices
- Maintenance question includes pending legal notice
- Empty search has no active descendant
- Empty search keyboard safe
- Combobox active descendant
- Notifications visible
- Unread filter
- Mark read and empty unread state
- Notification updates after approval
- Select chart day
- Drawer opens and main inert
- Drawer closes
- Reset returns all baseline state

Les anneaux sont calculés sur les effectifs : 41/48 = 85 % (arrondi), 403/420 = 96 %. Le cumul journalier et le total sont dérivés des mêmes valeurs. Le comparatif hebdomadaire est explicitement une base historique.

**Limite :** tests DOM simulé uniquement. Contrôle du rendu, des vrais événements clavier, des contrastes en situation et des débordements à réaliser sous Chromium/Firefox/Safari. L'environnement local ne peut pas récupérer le dépôt par le réseau. Aucune capture réelle ne sert de preuve pour cette version. Un scénario Playwright reproductible est fourni dans `files/tests/browser.py` (non exécuté ici). Depuis le dossier de collection : `python files/tests/browser.py`, après installation de Playwright et Chromium.

final result: blocked (validation visuelle navigateur non réalisée)
