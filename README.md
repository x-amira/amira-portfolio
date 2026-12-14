# Portfolio d’Amira Rami — Burgundy Luxury

Portfolio d’une développeuse web junior : présentation, compétences, projets, parcours et contact.
Direction artistique éditoriale : bordeaux profond, crème ivoire, serif Bodoni Moda + sans-serif Manrope.

## Technologies
HTML5, CSS3, JavaScript (sans framework, sans dépendance). Polices Google Fonts.

## Lancer le site
Ouvrir `index.html` dans un navigateur, ou utiliser l’extension **Live Server** de VS Code.

## Structure
    index.html          contenu et structure
    css/style.css       design (sommaire numéroté en haut du fichier)
    js/script.js        interactions + CONFIG (liens à compléter)
    assets/images/      photo, captures d’écran, emplacements
    assets/icons/       favicon

## Modifier les informations
| Quoi | Où |
|---|---|
| Textes, compétences, e-mail, LinkedIn | `index.html` |
| GitHub, liens Live Demo / View Code | `CONFIG` dans `js/script.js` |
| Couleurs | variables en haut de `css/style.css` (palette de marque + thèmes clair/sombre) |
| Votre photo | remplacer `assets/images/photo.webp` (carré, idéalement 1000 × 1000 px ; elle est affichée en cercle) |
| Captures d’écran | déposer dans `assets/images/` : `airpodia.jpg`, `loopia.jpg`, `skillswap.jpg` (16:10, ex. 1600 × 1000) et `airpodia-mobile.jpg`, `skillswap-mobile.jpg` (1:2, ex. 780 × 1560) |
| Technologies d’un projet | remplacer chaque `[Technology]` dans `index.html` |

Tant qu’une capture n’existe pas, un emplacement neutre (`placeholder-*.svg`) s’affiche et indique le nom de fichier attendu.

Nouveau projet : copier un bloc `<article class="project ...">`, changer `data-project` (ajouter son style dans `css/style.css`) et ajouter la même clé dans `CONFIG.projects`.

## Formulaire de contact
Créer un formulaire sur https://formspree.io, coller son URL dans `CONFIG.formEndpoint`, puis faire un envoi de test. Tant que le champ est vide, le formulaire reste masqué.

## Publier sur GitHub
Créer un dépôt vide nommé `portfolio` sur GitHub, puis dans le dossier du projet :

    git init
    git add .
    git commit -m "Nouvelle direction artistique"
    git branch -M main
    git remote add origin https://github.com/VOTRE-PSEUDO/portfolio.git
    git push -u origin main

## Déployer sur Vercel
1. Se connecter sur https://vercel.com avec GitHub.
2. **Add New > Project**, importer `portfolio`.
3. Framework Preset : **Other**, sans commande de build.
4. **Deploy**. Chaque `git push` met ensuite le site à jour.
