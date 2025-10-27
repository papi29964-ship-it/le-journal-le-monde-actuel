# Livraison — Le Monde Actuel

Résumé rapide
- Build local: `pnpm build` — OK
- Typecheck: `pnpm run check` — OK
- Tests: `pnpm test` — OK

Pré-requis pour la production
- Une base MySQL accessible (configurer `DATABASE_URL`).
- Variables d'environnement renseignées (voir `.env.example`).
- Accès au serveur ou à une plateforme d'hébergement (Render, Fly.io, Railway, DigitalOcean, etc.).

Recommandation de déploiement (full‑stack)
1. Hébergeur recommandé: Render, Fly.io ou Railway — ces plateformes supportent un processus Node persistant (recommandé pour ce repo).
2. Procédure générale:
   - Créer une base MySQL managée et récupérer l'URL de connexion.
   - Définir les variables d'environnement sur la plateforme (voir `.env.example`).
   - Exécuter les migrations: `pnpm run db:push` (ou `npx drizzle-kit migrate`).
   - Déployer: configurer le build command `pnpm build` et le start command `node dist/index.js`.

Déploiement frontend uniquement sur Vercel (si vous préférez Vercel)
- Vercel convient très bien pour la partie client (SPAs). Pour héberger l'API Node telle qu'elle est (processus persistant), Vercel n'est pas idéal sans refactoring en serverless.
- Option simple: déployer le dossier `client` sur Vercel et héberger le serveur Node sur Render/Heroku/Fly.

Étapes pratiques (si vous installez `git` et poussez sur GitHub)
1. Installer git et configurer votre compte:
   - https://git-scm.com/download/win
2. Sur votre machine:
```powershell
git checkout -b release/ready-for-owner
git add -A
git commit -m "Prepare release: build/test fixes and deployment checklist"
git push origin release/ready-for-owner
```
3. Sur Vercel (frontend only):
   - Connectez votre repo GitHub à Vercel.
   - Choisissez la branche `release/ready-for-owner`.
   - Build Command: `pnpm build`
   - Output Directory: `dist/public` (le build Vite place les fichiers statiques dans `dist/public`).

4. Pour déployer full-stack sur Render (exemple):
   - Create a new Web Service.
   - Repo: votre repo GitHub.
   - Build Command: `pnpm install && pnpm build`
   - Start Command: `node dist/index.js`
   - Ajouter les variables d'environnement (voir `.env.example`).
   - Après déploiement, exécuter les migrations via un shell sur Render ou via CI: `pnpm run db:push`.

Notes de sécurité
- Ne pas commiter `.env` ni `node_modules`.
- Générer une valeur forte pour `JWT_SECRET` et la stocker dans le vault de la plateforme.

Support que je peux fournir immédiatement
- Générer `.env.example` (fait) et `DELIVERY_NOTES.md` (ce fichier).
- Préparer un `.vercelignore` ou `vercel.json` si vous choisissez la voie Vercel (frontend only).
- Préparer un petit guide Render si vous préférez déployer full-stack.
