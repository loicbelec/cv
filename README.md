# Loïc Bélec — CV interactif

[Explorer le diorama](https://loicbelec.com/) · [Français](https://loicbelec.com/fr/) · [English](https://loicbelec.com/en/) · [简体中文](https://loicbelec.com/zh/)

Le menu Parcours et les sept repères donnent accès aux fiches. La visite guidée parcourt six étapes en 45 secondes et ouvre le CV. Les flèches permettent de changer d’étape et Échap quitte la visite. Les animations et les mouvements de caméra respectent la préférence de réduction des animations.

La fiche **Parcours → Mes racines** raconte trois souvenirs de Guilers. On peut aussi l’ouvrir en cliquant sur l’étable. La fiche reste lisible sans WebGL et n’est pas incluse dans le PDF professionnel.

Un clic sur le pré, la maison derrière le phare, Minnie ou la plage ouvre le mode photo. Les cinq cadrages sont aussi accessibles depuis **Parcours → Photographie → Cadrer une photo**. Le trépied sur le sable ouvre la fiche Photographie. Quitter le mode photo rétablit la vue de départ.

- Dans le pré, cliquer sur le John Deere pour démarrer le moteur ou sur la vache pour la faire meugler.
- Dans la maison, sélectionner l’ordinateur pour entendre le modem 56k ou la télévision pour voir passer une monoplace.
- Dans le jardin, caresser Minnie ou utiliser le bouton dédié.

Le bouton haut-parleur active l’ambiance sonore, coupée au chargement. Les vagues se font plus présentes sur la plage, le vent souffle et les mouettes crient de temps en temps en journée. Le moteur suit la monoplace en stéréo et se tait quand elle s’arrête. L’ambiance baisse pendant les bruitages et la lecture des fiches. Elle se suspend quand l’onglet passe en arrière-plan.

Les cinq bruitages interactifs restent disponibles même si l’ambiance est coupée. Tous les sons sont synthétisés localement avec Web Audio. Les commandes sont accessibles au clavier.

## Partager une fiche

Ajouter `#guilers`, `#formation`, `#renault`, `#alpine`, `#pitgun`, `#rte`, `#photo` ou `#cv` à l’adresse choisie. Par exemple, [la fiche Pitgun en anglais](https://loicbelec.com/en/#pitgun) et [le CV en français](https://loicbelec.com/fr/#cv).

La racine suit les préférences du visiteur. Les pages de langue explicites conservent la langue demandée. Sans WebGL 2, le parcours reste disponible. Sans JavaScript, chaque page présente le CV avec des liens vers les autres langues et le PDF.

## Mise à jour

- Modifier les textes dans `src/locales/{fr,en,zh}.json`. Les cinq expériences sont rangées par ordre chronologique. Les fiches les désignent par leur indice.
- Les fichiers de `src/components/` gèrent l'interface. Les styles sont dans `src/styles/`.
- La caméra et la visite sont dans `src/animations/`. La scène principale et les effets sont dans `src/scene/diorama.js`, les décors de la ferme, du jardin et de la plage dans `src/scene/countryside.js`, la maison, l’étable et les sons dans `src/scene/memories.js` et l’atelier dans `src/scene/workshop.js`. La bibliothèque Three.js fournie avec le diorama conserve sa licence MIT dans `src/scene/three.min.js`.
- L’atelier reprend le garage des débuts de Pitgun et son logo. L’écran illustre deux stratégies d’arrêt sur un tracé simplifié de Spa issu de `spaSandboxElevationProfile.ts`. Le site reste autonome et ne charge aucune ressource du dépôt du jeu. Les courbes du stand et les impulsions du réseau sont également illustratives.

Pour reconstruire les quatre pages HTML, le sitemap et les trois PDF A4, installer Node.js et Google Chrome, puis exécuter à la racine du dépôt

```sh
npm ci
npm run build
npm test
```

Le site publié est statique. Les pages HTML, les fichiers de `src/` et les ressources de `assets/` doivent rester ensemble. Les modifications apportées directement aux pages HTML générées seront écrasées à la prochaine génération.

Après une modification du JavaScript ou du CSS, lancer `node scripts/build.mjs` pour actualiser les URL des fichiers modifiés dans les quatre pages HTML et éviter que le navigateur réutilise une ancienne version.

Pour tester les redirections de `.htaccess`, utiliser Apache avec `mod_rewrite`. La commande `SITE_URL=http://127.0.0.1:8786/ npm test` permet de viser un serveur local.

## Publication

Un push sur `main` déclenche le webhook OVH. Vérifier la réponse du webhook et le site public après publication. Les anciens liens executive et les PDF datés redirigent vers le CV imprimable.

La version avant le diorama est conservée dans le [commit 6d2d66e](https://github.com/loicbelec/cv/tree/6d2d66e6b011ee05d26f1ad8681451c7d472b1f9).
