# Portfolio — Darius Comlan Dagba

Portfolio personnel statique (HTML / CSS / JS, sans framework, sans étape de build).

## Structure

```
portfolio/
├── index.html
├── assets/
│   ├── style.css
│   └── script.js
└── README.md
```

## Mettre en ligne avec GitHub Pages (gratuit)

1. Crée un nouveau dépôt sur GitHub, par exemple `portfolio` ou `dariusdagba.github.io`
   (ce second nom te donne directement l'URL `https://dariusdagba.github.io`).
2. Depuis ce dossier, dans Git Bash :
   ```bash
   git init
   git add .
   git commit -m "Premier déploiement du portfolio"
   git branch -M main
   git remote add origin https://github.com/dariusdagba/NOM-DU-DEPOT.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Source → Deploy from a branch**, choisis la branche
   `main` et le dossier `/ (root)`, puis **Save**.
4. Après 1-2 minutes, ton site est en ligne à l'adresse indiquée en haut de la page Pages.

## Personnaliser

- **Textes** : tout le contenu est dans `index.html`, en clair, pas de CMS.
- **Couleurs / typographies** : variables au tout début de `assets/style.css` (bloc `:root`).
- **Projets** : chaque bloc `<article class="tx-card">` dans `index.html` est un projet —
  copie/colle un bloc pour en ajouter un.
- **Onde animée du haut** : générée en JS (`assets/script.js`), aucune image à remplacer.

## Notes

- Pense à changer le lien LinkedIn si l'URL doit être raccourcie/vérifiée, et à retirer le
  projet "AquaGestion" du lien "en ligne" si le site de production change d'adresse.
- Le site respecte `prefers-reduced-motion` : les animations se figent si l'utilisateur a
  désactivé les animations dans son système.
