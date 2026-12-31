# Soirée jeux

Jeux de groupe en français, à jouer sur un seul appareil : https://tomtommusic.github.io/imposteur/

## Pages
- `index.html` : l'accueil, avec le choix du jeu.
- `imposteur.html` : Trouvez les imposteurs. Les mots sont dans `mots.js`, au format `mot|indice`.
- `loup-garou.html` : Le loup-garou, avec maître du jeu.
- `boulette.html` : La boulette, en équipes.

## Partagé par les jeux
- `commun.js` : avatars, joueurs, groupes, éditeur, sauvegarde, cartes secrètes. Chaque jeu se branche avec l'objet `Jeu`.
- `commun.css` : le style. Chaque jeu change ses couleurs avec les variables CSS.
- `sw.js` : fonctionnement hors ligne. Changer le numéro de version après une modification, et y ajouter tout nouveau fichier.

Les joueurs, les groupes et les statistiques sont gardés dans le navigateur (`localStorage`, clé `imposteurs-v2`). La partie de loup-garou en cours est dans `loup-garou-v1`, celle de boulette dans `boulette-v1`.

Points de sauvegarde : branches `v1-imposteur-seul` (avant le loup-garou) et `v2-deux-jeux` (avant la boulette).

Polices Bowlby One, Figtree, Grenze Gotisch et Titan One : licence SIL Open Font License.
