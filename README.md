# Révisions ING1

Cours, exercices corrigés et quiz pour les partiels d'ING1. Application web installable, qui marche hors ligne.

## Installer

- **PC (Edge ou Chrome)** : ouvrir le site, puis « Installer l'appli ».
- **Android (Chrome)** : ouvrir le site, puis « Installer l'appli ».
- **iPhone (Safari)** : Partager, puis « Sur l'écran d'accueil ».

## Modifier

- Chaque matière a deux dossiers : `<matière>-cours` et `<matière>-td`. Le contenu est dans les fichiers `.js`, la mise en page dans `index.html` et `app.js`.
- `donnees.js` contient les matières, l'index de recherche et les questions du quiz.
- `fiches.js` contient les fiches d'examen. Une ligne qui commence par `*` fait partie de « L'essentiel à recopier ».
- Après chaque modification, lancer `python3 outils/version.py` : sans ça, les applis déjà installées gardent l'ancienne version.
