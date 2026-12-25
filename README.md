# Mon grand cahier d'arabe : site audio

Site statique ouvert par les QR codes du livre. Une page par lettre, de `01/` à `28/`.

## Mettre en ligne avec GitHub Pages

1. Créer un dépôt public nommé `cahier-arabe`.
2. Déposer tout le contenu de ce dossier à la racine du dépôt, `.nojekyll` compris.
3. Dans Settings, puis Pages, choisir la branche `main` et le dossier `/ (root)`.

Ne pas renommer les dossiers `01` à `28` : leurs adresses sont imprimées dans le livre.

## Ajouter les sons

1. Ouvrir `enregistrer/` sur un téléphone, enregistrer, puis télécharger le fichier zip.
2. Mettre les sons dans `audio/` et lister leurs noms dans `audio/liste.js`, par exemple `window.SONS=["lettre-01.mp3"];`.

## Avant de vendre le livre

- Passer `VOIX_TEST` à `false` dans `app.js`.
- Retirer le dossier `enregistrer/`.
