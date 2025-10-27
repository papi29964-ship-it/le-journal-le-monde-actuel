// Le Monde Actuel - Mode demo (offline-first)
const { createServer } = require('http');
const express = require('express');
const { z } = require('zod');
const { createContext } = require('./_core/context');
const { appRouter } = require('./routers');
const trpcExpress = require('@trpc/server/adapters/express');
const cors = require('cors');
const path = require('path');

// Force demo mode - pas de DB MySQL requise
process.env.DEMO_MODE = "true";
process.env.NODE_ENV = "production";
if (!process.env.JWT_SECRET) process.env.JWT_SECRET = "demo_secret_key";
if (!process.env.OWNER_OPEN_ID) process.env.OWNER_OPEN_ID = "demo_admin";

const app = express();

// CORS et sécurité basique
app.use(cors());
app.use(express.json());

// Routes API
app.use(
    "/api/trpc",
    trpcExpress.createExpressMiddleware({
        router: appRouter,
        createContext,
    })
);

// Servir les assets statiques depuis le bundle
const staticPath = path.join(__dirname, "public");
app.use(express.static(staticPath));

// Fallback SPA - toutes les autres routes vers index.html
app.get("*", (req: any, res: any) => {
    res.sendFile(path.join(staticPath, "index.html"));
});

// Démarrer le serveur
const port = process.env.PORT || 3000;
const server = createServer(app);

server.listen(port, () => {
    console.log(`[Demo] Server running at http://localhost:${port}/`);
    console.log(`[Demo] Mode démo actif - persistence via server/drafts/`);
});