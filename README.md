# le-monde-actuel - guide rapide

Ce README donne l'essentiel pour demarrer le projet localement et comprendre les points d'entree importants.

## Commandes principales
- Installer les dependances :

```powershell
pnpm install
```

- Demarrage en development (Windows PowerShell) :

```powershell
$env:NODE_ENV = "development";
pnpm exec tsx watch server/_core/index.ts
```

- Build (production) :

```powershell
$env:NODE_ENV = "production";
pnpm run build
```

- Tests :

```powershell
pnpm test
```

- Typecheck :

```powershell
pnpm run check
```

## Base de donnees & migrations
- Voir `.env.example`. Avant d'executer les migrations, exportez `DATABASE_URL` :

```powershell
$env:DATABASE_URL = "mysql://user:pass@localhost:3306/dbname";
pnpm run db:push
```

- Remarque : la fonction `getDb()` dans `server/db.ts` est paresseuse - si `DATABASE_URL` n'est pas defini, le serveur fonctionne mais les appels DB retournent des valeurs vides ou loggent un avertissement.

## Points d'entree et fichiers cles
- Serveur : `server/_core/index.ts`
- Routage API : `server/routers.ts` (tRPC)
- Acces DB : `server/db.ts`
- Schema DB : `drizzle/schema.ts`
- Client : `client/src/main.tsx`
- Vite : `vite.config.ts` (root = `client/`)

## Conventions utiles
- Alias d'import : `@` -> `client/src`, `@shared` -> `shared/`.
- tRPC : le client React utilise le type `AppRouter` defini dans `server/routers.ts`.

## Astuces Windows
- Pour definir une variable d'environnement dans PowerShell utilisez `$env:VAR = "value";` avant la commande.

## Variables d'environnement importantes
Ci-dessous les variables détectées dans le projet (`.env.example` et `server/_core/env.ts`).

- `VITE_APP_ID` — identifiant d'application côté client (affiché dans l'UI).
- `VITE_OAUTH_PORTAL_URL` — URL du portail OAuth (client).
- `OAUTH_SERVER_URL` — URL du serveur OAuth (back-end).
- `DATABASE_URL` — URL de connexion MySQL (ex: `mysql://user:pass@host:3306/db`). Requise pour exécuter les migrations et pour que `getDb()` retourne une instance.
- `JWT_SECRET` — secret utilisé pour signer les cookies / tokens côté serveur.
- `OWNER_OPEN_ID` — (optionnel) openId qui sera considéré admin par défaut (voir `server/_core/env.ts`).
- `PORT` — port préféré pour le serveur (3000 par défaut si non spécifié).
- `OPENAI_API_KEY`, `OPENAI_API_URL` — si vous utilisez des appels OpenAI intégrés.
- `BUILT_IN_FORGE_API_URL`, `BUILT_IN_FORGE_API_KEY` — clés d'API pour le service Forge si utilisé.

Note : `server/_core/env.ts` lit plusieurs variables et certaines (comme `DATABASE_URL` ou `JWT_SECRET`) sont nécessaires pour des actions serveur/migrations. En développement, `getDb()` tolère l'absence de `DATABASE_URL` (retourne `null`) — utile pour travailler sur l'UI sans DB.

## Publier des articles (éditeur)

Le projet inclut maintenant une page d'édition simple côté client pour créer, sauvegarder et publier des articles.

Résumé du flux:
- Se connecter avec un compte ayant le rôle `editor` ou `admin`.
- Aller à la page `client/src/pages/ArticleEditor.tsx` (route à ajouter dans votre router si besoin).
- Renseigner: titre, slug (généré automatiquement), catégorie, résumé, image de couverture (URL), contenu.
- Cliquer sur "Sauvegarder (brouillon)" pour créer un brouillon ou sur "Publier" pour publier directement.

Détails techniques:
- L'API tRPC expose `articles.create` et `articles.update`. `articles.create` accepte désormais un champ `status` optionnel et renvoie l'objet article créé.
- Si `status` est `published`, `publishedAt` est enregistré (si non fourni, la date actuelle est utilisée).
- Si vous préférez un éditeur WYSIWYG riche, vous pouvez intégrer `react-quill`, `tiptap` ou `tinyMCE` dans `ArticleEditor.tsx`.

Tester localement (PowerShell):

```powershell
$env:NODE_ENV = "development"; pnpm exec tsx watch server/_core/index.ts
pnpm --filter client dev
```

Si `DATABASE_URL` n'est pas défini, l'API retournera des avertissements et certaines actions liées à la DB ne fonctionneront pas; définissez `DATABASE_URL` pour tester l'insertion réelle et la publication.
