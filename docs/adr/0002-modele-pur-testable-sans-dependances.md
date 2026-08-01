# Modèle pur, testable sans dépendances

`src/tasks.js` contient les règles du domaine sous forme de fonctions pures : il ne touche **ni au DOM, ni au `localStorage`**. Le stockage vit dans `src/storage.js`, l'affichage dans `src/ui.js`, et `src/main.js` les câble. Cette contrainte existe pour une raison précise : elle permet de tester les règles avec `node --test`, intégré à Node depuis la v18, **sans installer la moindre dépendance** — ce qui serait impossible autrement, puisque le projet a délibérément écarté npm.

**Conséquence** : ne jamais importer d'API navigateur dans `tasks.js`. Toute fusion de `tasks.js` et `storage.js` fait tomber les tests.
