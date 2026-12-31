# Trouvez les imposteurs

Jeu de groupe en français, à jouer sur un seul appareil. Les joueurs reçoivent un mot secret, les imposteurs reçoivent seulement un indice.

## Fichiers
- `index.html` : tout le jeu (mise en page, avatars, vote, points, statistiques).
- `mots.js` : les mots par catégorie, au format `mot|indice`.
- `sw.js` : fonctionnement hors ligne.
- `manifest.webmanifest` et `icon-*.png` : installation sur l'écran d'accueil.

Aucune étape de construction : ouvrir `index.html` suffit.

Les polices Bowlby One et Figtree sont sous licence SIL Open Font License.

Les joueurs et leurs statistiques sont gardés dans le navigateur (`localStorage`, clé `imposteurs-v2`).

Après une modification, changer le numéro de version du cache dans `sw.js`.
