# Loïc Bélec — CV interactif

[Explorer le diorama](https://loicbelec.com/) · [Français](https://loicbelec.com/fr/) · [English](https://loicbelec.com/en/) · [简体中文](https://loicbelec.com/zh/)

Le menu Parcours et les sept repères donnent accès aux fiches. La visite guidée parcourt six étapes en 45 secondes et ouvre le CV. Les flèches permettent de changer d’étape et Échap quitte la visite. Les animations et les mouvements de caméra respectent la préférence de réduction des animations.

## Partager une fiche

Ajouter `#formation`, `#renault`, `#alpine`, `#pitgun`, `#rte`, `#photo` ou `#cv` à l’adresse choisie. Par exemple, [la fiche Pitgun en anglais](https://loicbelec.com/en/#pitgun) et [le CV en français](https://loicbelec.com/fr/#cv).

La racine suit les préférences du visiteur. Les pages de langue explicites conservent la langue demandée. Sans WebGL 2, le parcours reste disponible. Sans JavaScript, chaque page présente le CV avec des liens vers les autres langues et le PDF.

## Mise à jour

- Modifier les textes dans `src/locales/{fr,en,zh}.json`. Les cinq expériences sont rangées par ordre chronologique. Les fiches les désignent par leur indice.
- Les fichiers de `src/components/` gèrent l'interface. Les styles sont dans `src/styles/`.
- La caméra et la visite sont dans `src/animations/`. Le modèle 3D et les effets sont dans `src/scene/diorama.js`. La bibliothèque Three.js fournie avec le diorama conserve sa licence MIT dans `src/scene/three.min.js`.
- L’écran animé de l’atelier illustre deux stratégies d’arrêt. Les courbes du stand et les impulsions du réseau sont également illustratives.

Pour reconstruire les quatre pages HTML, le sitemap et les trois PDF A4, installer Node.js et Google Chrome, puis exécuter à la racine du dépôt

```sh
npm ci
npm run build
npm test
```

Le site publié est statique. Les pages HTML, les fichiers de `src/` et les ressources de `assets/` doivent rester ensemble. Les modifications apportées directement aux pages HTML générées seront écrasées à la prochaine génération.

Pour tester les redirections de `.htaccess`, utiliser Apache avec `mod_rewrite`. La commande `SITE_URL=http://127.0.0.1:8786/ npm test` permet de viser un serveur local.

## Publication

Un push sur `main` déclenche le webhook OVH. Vérifier la réponse du webhook et le site public après publication. Les anciens liens executive et les PDF datés redirigent vers le CV imprimable.

La version avant le diorama est conservée dans le [commit 6d2d66e](https://github.com/loicbelec/cv/tree/6d2d66e6b011ee05d26f1ad8681451c7d472b1f9).
