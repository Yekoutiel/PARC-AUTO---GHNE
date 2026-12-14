# Parc Auto – GHNE

Package de déploiement statique pour **GitHub Pages**.

## Contenu

- `index.html` : application Parc Auto – GHNE, avec les données initiales intégrées.
- `.nojekyll` : évite le traitement Jekyll de GitHub Pages.

## Installation dans GitHub

1. Ouvrir le dépôt GitHub qui accueillera l'application.
2. Cliquer sur **Add file > Upload files**.
3. Décompresser cette archive ZIP sur votre ordinateur.
4. Déposer `index.html` et `.nojekyll` à la racine du dépôt (pas dans un sous-dossier).
5. Cliquer sur **Commit changes**.
6. Dans le dépôt, ouvrir **Settings > Pages**.
7. Dans **Build and deployment**, choisir **Deploy from a branch**.
8. Sélectionner la branche `main` et le dossier `/ (root)`, puis enregistrer.
9. Attendre la publication. GitHub affichera l'adresse du site dans la rubrique **Pages**.

## Dépendance

L'import Excel utilise SheetJS chargé depuis jsDelivr :
`https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js`

Une connexion Internet est donc nécessaire pour cette fonctionnalité. Le reste de l'application est contenu dans `index.html`.

## Important : stockage et confidentialité

Cette version est une application **statique** adaptée à GitHub Pages :

- les données saisies sont enregistrées dans le stockage local du navigateur (`localStorage`) ;
- elles ne sont pas automatiquement synchronisées entre plusieurs ordinateurs ou utilisateurs ;
- vider les données du navigateur ou changer de navigateur peut faire perdre l'accès aux données locales ;
- les comptes et rôles sont gérés côté navigateur : ce n'est pas une authentification serveur robuste ;
- les devis PDF sont conservés localement dans le navigateur, avec une limite de taille prévue par l'application.

GitHub Pages est un hébergement public par défaut pour les dépôts publics. Même avec un dépôt privé, le site publié et ses données ne doivent pas être considérés comme un espace documentaire sécurisé. **Ne pas y saisir de données sensibles ou confidentielles de l'établissement sans validation du service informatique / RSSI.**

Pour un usage partagé par plusieurs agents, il faudra une version avec une API, une base de données et un stockage documentaire sécurisés, hébergés sur une infrastructure autorisée par l'établissement. Cette archive ne fournit pas cette synchronisation serveur.

## Mise à jour

Pour mettre à jour l'application, remplacer `index.html` par la nouvelle version dans le dépôt, puis valider avec **Commit changes**.
