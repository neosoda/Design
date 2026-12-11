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

## Résultat des contrôles exécutés

Syntaxe JavaScript compilée et exécutée dans V8, 45 identifiants DOM uniques, références d'identifiants vérifiées. 16 assertions fonctionnelles réussies sur un DOM simulé :

- Initial queue shows five of six decisions
- Expand all six
- Approval updates count, total and toast
- Undo restores decision and metric
- Review opens modal without approval
- Review confirm applies approval
- Already approved review is read-only
- Navigation filters decisions
- Search computes answer based on remaining decisions
- Keyboard updates selected search result
- Notifications open
- Urgent tab filters notifications
- Mark read clears badge
- Chart updates selected day
- Mobile nav opens
- Mobile nav closes

Limite : aucun navigateur rendu n'a été connecté à cette exécution ; pas de capture, contrôle visuel, mesure de débordement ni test E2E réel. La recette ci-dessus reste à exécuter dans un navigateur.

final result: blocked (validation visuelle navigateur non réalisée)
