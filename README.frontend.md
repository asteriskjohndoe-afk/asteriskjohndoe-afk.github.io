# Môle Adventures - Frontend Only

Cette version de l'application Môle Adventures fonctionne entièrement côté client, sans dépendre d'un serveur backend. Toutes les données sont stockées localement dans le navigateur.

## Fonctionnalités

- ✅ Application de jeu de piste complète
- ✅ Support multilingue (Français/Anglais)
- ✅ Système de progression avec chapitres débloquables
- ✅ Énigmes interactives avec indices et système de score
- ✅ Stockage local des données (progression, préférences)
- ✅ Interface mobile responsive
- ✅ Prêt pour déploiement sur GitHub Pages

## Code d'accès

Pour débloquer la mission "Panique au Môle", utilisez le code : **12345**

## Développement

### Installation

```bash
npm install
```

### Lancement en mode développement (frontend uniquement)

```bash
npm run dev:frontend
```

L'application sera accessible sur http://localhost:3000

### Build pour production

```bash
npm run build:frontend
```

Les fichiers seront générés dans le dossier `dist/`

## Déploiement sur GitHub Pages

1. **Activer GitHub Pages** :
   - Allez dans Settings > Pages de votre repository
   - Sélectionnez "GitHub Actions" comme source

2. **Push votre code** :
   ```bash
   git add .
   git commit -m "Add frontend-only version"
   git push origin main
   ```

3. **Déploiement automatique** :
   - GitHub Actions se chargera automatiquement du build et déploiement
   - Votre app sera disponible sur `https://votre-username.github.io/votre-repo-name`

## Structure des données

L'application utilise localStorage pour persister :
- **Missions** : Liste des missions disponibles
- **Progression du jeu** : Chapitre actuel, énigmes complétées, score
- **Messages de contact** : Stockés localement
- **Préférences** : Langue, sessions

## Fichiers importants

- `vite.config.frontend.ts` : Configuration Vite pour le frontend uniquement
- `client/src/lib/local-storage.ts` : Service de stockage local
- `.github/workflows/deploy.yml` : Workflow GitHub Actions pour déploiement
- `package.frontend.json` : Dépendances pour version frontend uniquement

## Technologies

- **React 18** avec TypeScript
- **Vite** pour le build
- **Tailwind CSS** pour le styling
- **Wouter** pour le routing
- **LocalStorage** pour la persistance des données
- **GitHub Actions** pour le déploiement CI/CD