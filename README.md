# Soirée jeux

Jeux de groupe en français, à jouer sur un seul appareil : https://tomtommusic.github.io/imposteur/

## Pages
- `index.html` : l'accueil, avec le choix du jeu.
- `imposteur.html` : Trouvez les imposteurs. Les mots sont dans `mots.js`, au format `mot|indice`.
- `loup-garou.html` : Le loup-garou, avec maître du jeu.
- `boulette.html` : La boulette, en équipes.
- `dictionnaire.html` : Le dictionnaire. Les mots rares sont dans `dico.js`, au format `mot|nature|définition`.
- `gribouillis.html` : Le gribouillis, jeu de dessin. `dessin.js` contient le moteur de dessin.
- `ecran.html` : l'écran de projection du gribouillis. Le téléphone s'y relie avec un code (PeerJS, licence MIT) : les dessins vont d'un appareil à l'autre, le serveur public de PeerJS sert seulement à les mettre en contact.
- `labygemmes.html` (onglet Jeux vidéo) : tower defense. `laby-moteur.js` contient toutes les règles et l'équilibre, sans affichage, pour pouvoir simuler des parties; `laby-dessin.js` contient les dessins.
- `chalet.html` (onglet Jeux vidéo) : tower defense original à terrain ouvert, avec cinq équipes et deux cartes (`CARTES` dans le moteur; dans la grande forêt, le joueur place de 0 à 4 ordinateurs; `FORCE` ajuste les bêtes selon la disposition). `chalet-moteur.js` : règles et équilibre; `chalet-dessin.js` : dessins.

## Partagé par les jeux
- `commun.js` : avatars, joueurs, groupes, éditeur, sauvegarde, cartes secrètes. Chaque jeu se branche avec l'objet `Jeu`.
- `commun.css` : le style. Chaque jeu change ses couleurs avec les variables CSS.
- `sw.js` : fonctionnement hors ligne. Changer le numéro de version après une modification, et y ajouter tout nouveau fichier.

Les joueurs, les groupes et les statistiques sont gardés dans le navigateur (`localStorage`, clé `imposteurs-v2`). La partie de loup-garou en cours est dans `loup-garou-v1`, celle de boulette dans `boulette-v1`, celle du dictionnaire dans `dictionnaire-v1`.

Points de sauvegarde : branches `v1-imposteur-seul` (avant le loup-garou) et `v2-deux-jeux` (avant la boulette), `v3-trois-jeux` (avant le dictionnaire), `v4-quatre-jeux` (avant le gribouillis), `v5-cinq-jeux` (avant Labygemmes), `v6-labygemmes` (avant le chalet), `v7-chalet` (avant la grande forêt), `v8-foret` (avant le choix des ordinateurs).

Polices Bowlby One, Figtree, Grenze Gotisch, Titan One, Abril Fatface, Caveat Brush et Lilita One : licence SIL Open Font License.
