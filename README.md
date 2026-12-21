# Loïc Bélec — CV interactif

[Explorer le diorama](https://loicbelec.com/) · [Ouvrir le CV imprimable](https://loicbelec.com/#cv)

Le diorama présente mon parcours de la Formule 1 à RTE, mon travail sur Pitgun, ma formation et la photographie. Le menu Parcours permet d’accéder à chaque étape au clavier ou sur mobile.

## Fonctionnement

- `index.html` contient le CV, les styles et la scène Three.js avec sa licence MIT. Le site fonctionne sans compilation ni service tiers.
- Le CV en français est dans `main#cv`. Ce contenu alimente aussi les fiches interactives. Les traductions anglaise et chinoise sont dans le premier script applicatif.
- Le navigateur choisit la langue et le thème par défaut. Les choix manuels restent dans le stockage local du navigateur.
- Sans WebGL 2, le menu et l’impression restent disponibles. Sans JavaScript, la page affiche directement le CV français.
- `assets/phare.svg` fournit le favicon. `assets/diorama.jpg` est l’aperçu de partage de 1 200 × 630 pixels.

## Vérification locale

Ouvrir `index.html` dans un navigateur récent ou lancer `php -S 127.0.0.1:8080` depuis la racine du dépôt. Pour tester les redirections de `.htaccess`, utiliser Apache avec `mod_rewrite` et les surcharges activées.

Vérifier les sept repères, le menu, la langue, les modes jour et nuit, l’export PNG et l’impression A4. Après une mise à jour du parcours, vérifier aussi les métadonnées, le CV sans JavaScript et la date de modification dans `sitemap.xml`.

## Publication

Un webhook GitHub transmet les push à OVH. Après un envoi sur `main`, vérifier la livraison dans GitHub puis comparer le contenu de la page publique à celui du commit. Les anciens liens vers la page executive et les PDF ouvrent désormais le CV imprimable.

La version précédente du site et ses ressources sont conservées dans [le commit 6d2d66e](https://github.com/loicbelec/cv/tree/6d2d66e6b011ee05d26f1ad8681451c7d472b1f9).
