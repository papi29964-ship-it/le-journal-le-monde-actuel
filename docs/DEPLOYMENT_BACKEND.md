# Déploiement Backend — Le Monde Actuel

Ce document décrit comment déployer le backend (Express + tRPC) sur une plateforme cloud (Render, Railway, Fly, etc.) en production.

Principes
- Le backend est un serveur Node (Express) qui écoute sur un port (3000 par défaut) et nécessite une base de données MySQL (configurée via `DATABASE_URL`).
- Nous fournissons un `Dockerfile` (dans `server/Dockerfile`) qui construit le serveur et lance `node dist/index.js`.

Recommandations d'hébergement
- Railway / Render / Fly : supportent le déploiement Docker ou Node directement. Recommandé si vous voulez garder le backend tel quel.
- PlanetScale / Neon / Railway DB : pour la base de données managée. PlanetScale fonctionne bien pour MySQL, mais attention aux pools de connexions pour serverless.

Variables d'environnement nécessaires
- DATABASE_URL (ex: `mysql://user:pass@host:3306/le_monde_actuel`)
- JWT_SECRET
- OWNER_OPEN_ID
- NODE_ENV=production
- SMS_SECRET (optionnel)
- BUILT_IN_FORGE_API_KEY / BUILT_IN_FORGE_API_URL (si utilisés)

Étapes générales (Docker)
1. Construire et tester localement
```powershell
# depuis la racine du repo
pnpm install
pnpm build
# Lancer le serveur de production localement
node dist/index.js
```
Le serveur devrait écouter sur le port 3000 (ou sur le port défini par `PORT`).

2. Déployer via Docker (Render / Fly / Railway)
- Sur Render : Create -> Web Service -> Connect your repo -> Dockerfile path: `server/Dockerfile` -> Set environment variables -> Deploy.
- Sur Railway : New Project -> Deploy from GitHub -> Use Dockerfile -> Configure `DATABASE_URL` in Settings -> Deploy.

Étapes (sans Docker) — Node deploy
- Si la plateforme supporte directement Node (Render / Railway), utilisez la commande de build et start :
  - Build command: `pnpm install && pnpm build`
  - Start command: `node dist/index.js`
- Assurez-vous que la plateforme expose le port via la variable d'environnement `PORT` et que le serveur lise `process.env.PORT` (le code actuel choisit un port via `process.env.PORT || 3000`).

Relier le frontend (Vercel)
1. Déployez le frontend sur Vercel (ou autre). Sur Vercel, configurez l'URL publique du backend comme variable d'environnement (ex: `VITE_API_URL` ou `OAUTH_SERVER_URL` selon votre usage).
2. Dans l'UI de Vercel > Project Settings > Environment Variables, ajoutez la clé `VITE_OAUTH_PORTAL_URL` ou `OAUTH_SERVER_URL` pointant sur `https://your-backend.example.com`.

Tests post-déploiement
- Ouvrez `https://your-backend.example.com/` -> vous devriez voir la page HTML servie par le serveur.
- Test API : `curl https://your-backend.example.com/api/trpc` (ou tester un route existante) et `POST /api/sms/inbound` si nécessaire.

Conseils
- Utilisez une DB managée pour la production et placez `DATABASE_URL` dans les secrets de la plateforme.
- Sur plateformes serverless, préférez PlanetScale ou configurez un pooler pour MySQL.
- Activez un reverse proxy / TLS (la plateforme s'en occupe normalement).

Help rapide
- Si vous voulez, je peux générer la configuration `service` pour Render/Railway, préparer l'URL du backend dans le frontend (`client/.env` ou sur Vercel), et tester la build locally.
