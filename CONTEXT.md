# Todo App

Une application web personnelle qui gère les choses à faire de son unique utilisateur, dans le navigateur.

## Langage

Le français est la langue du domaine, de l'interface et des discussions. Le code, lui, s'écrit en anglais : l'identifiant entre parenthèses est **le** mot à employer, et aucun synonyme n'est admis.

**Tâche** (`task`) :
Une chose à faire, décrite par un texte libre saisi par l'utilisateur. Elle est soit active, soit complétée.
_Éviter_ : item, todo, entrée, élément

**Tâche active** (`active`) :
Une tâche que l'utilisateur n'a pas encore complétée. C'est ce qu'il lui reste à faire.
_Éviter_ : en cours, en attente, restante, pending, todo

**Tâche complétée** (`completed`) :
Une tâche que l'utilisateur a cochée pour signifier qu'elle est faite. Elle reste dans la liste — compléter n'est pas supprimer.
_Éviter_ : terminée, finie, faite, done, checked, archivée

**Sauvegarde** (`backup`) :
Une copie complète de la liste à un instant donné, sortie de l'application sous forme de fichier. La réimporter restaure cet instant à l'identique : ce n'est ni un journal, ni une synchronisation.
_Éviter_ : export, dump, snapshot, sync

**Liste** (`list`) :
L'unique collection de toutes les tâches. Il n'y en a qu'une : ni listes nommées, ni catégories, ni étiquettes. Un usage (les courses, le programme du jour) n'est pas un objet du domaine — c'est juste un ensemble de tâches parmi les autres.
_Éviter_ : projet, catégorie, tableau, collection
