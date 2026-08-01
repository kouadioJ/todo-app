# Stockage local, sans serveur

Les tâches vivent dans le `localStorage` du navigateur, et l'unique passerelle entre appareils est un export/import JSON manuel qui **remplace** la liste. Un backend (Supabase, Firebase) aurait apporté une vraie synchronisation multi-appareils, mais au prix de l'authentification, de l'hébergement, des clés à protéger et de la gestion du hors-ligne — ce qui change la nature d'un projet volontairement limité à HTML/CSS/JS.

**Conséquence assumée** : chaque navigateur a sa propre liste, et vider le cache efface les données. L'export sert de filet, pas de synchronisation.
