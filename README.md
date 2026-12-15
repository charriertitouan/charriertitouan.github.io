# Portfolio — Titouan Charrier

Site vitrine statique (HTML / CSS / JavaScript vanilla) conçu pour GitHub Pages, reprenant la direction artistique du CV (typographie géométrique noir/blanc, frises chronologiques à nœuds circulaires et accent bleu ingénierie).

## Structure du projet

- `index.html` — Structure du portfolio (Hero, Projets filtrables, Projets Maker, Parcours, Compétences, Contact)
- `styles.css` — Charte graphique, mise en page responsive et modale technique
- `script.js` — Filtres par domaine, fiches techniques détaillées et animations légères
- `assets/` — Dossier pour vos médias :
  - `assets/photo.jpg` : votre photo de profil
  - `assets/CV_Titouan_Charrier.pdf` : votre CV en PDF pour le bouton de téléchargement
  - `assets/van.jpg` et `assets/arcade.png` : photos de vos réalisations personnelles (*Maker*)
  - Médias projets intégrés :
    - `assets/video_audit.mp4` (Automatisation DOE OTIS)
    - `assets/video_robot.mp4` (Coupe de France de Robotique)
    - `assets/kart.png` (Châssis Karting)
    - `assets/reducteur-video.mp4`, `assets/reducteur-dessin.png`, `assets/reducteur-MEP.png` (Réducteur Marin)
    - `assets/prehension.png` (Préhension MOCN)
    - `assets/variateur.jpg` (Variateurs OTIS)
    - `assets/projet-mono-amortisseur.PNG` (Mono-amortisseur)

## Mise en ligne sur GitHub Pages

1. Créez un dépôt public nommé `<votre-pseudo>.github.io` sur GitHub.
2. Placez ces fichiers à la racine du dépôt (`git add .`, `git commit`, `git push`).
3. Dans **Settings > Pages**, sélectionnez la branche `main` et le dossier `/ (root)` puis enregistrez.
4. Remplacez le lien `github.com/<votre-pseudo>` dans `index.html` par votre vrai profil GitHub.
