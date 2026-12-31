# Soirée jeux

Jeux de groupe en français, à jouer sur un seul appareil : https://tomtommusic.github.io/imposteur/

## Pages
- `index.html` : l'accueil, avec le choix du jeu.
- `imposteur.html` : Trouvez les imposteurs. Les mots sont dans `mots.js`, au format `mot|indice`.
- `loup-garou.html` : Le loup-garou, avec maître du jeu.
- `boulette.html` : La boulette, en équipes.
- `dictionnaire.html` : Le dictionnaire. Les mots rares sont dans `dico.js`, au format `mot|nature|définition`.

## Partagé par les jeux
- `commun.js` : avatars, joueurs, groupes, éditeur, sauvegarde, cartes secrètes. Chaque jeu se branche avec l'objet `Jeu`.
- `commun.css` : le style. Chaque jeu change ses couleurs avec les variables CSS.
- `sw.js` : fonctionnement hors ligne. Changer le numéro de version après une modification, et y ajouter tout nouveau fichier.

Les joueurs, les groupes et les statistiques sont gardés dans le navigateur (`localStorage`, clé `imposteurs-v2`). La partie de loup-garou en cours est dans `loup-garou-v1`, celle de boulette dans `boulette-v1`, celle du dictionnaire dans `dictionnaire-v1`.

Points de sauvegarde : branches `v1-imposteur-seul` (avant le loup-garou) et `v2-deux-jeux` (avant la boulette), `v3-trois-jeux` (avant le dictionnaire).

Polices Bowlby One, Figtree, Grenze Gotisch, Titan One et Abril Fatface : licence SIL Open Font License.
