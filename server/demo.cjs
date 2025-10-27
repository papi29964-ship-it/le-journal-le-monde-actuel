// Le Monde Actuel - Mode demo (offline-first)
const { createServer } = require('http');
const express = require('express');
const path = require('path');
const fs = require('fs');

// Force demo mode - pas de DB MySQL requise
process.env.DEMO_MODE = "true";
process.env.NODE_ENV = "production";
if (!process.env.JWT_SECRET) process.env.JWT_SECRET = "demo_secret_key";
if (!process.env.OWNER_OPEN_ID) process.env.OWNER_OPEN_ID = "demo_admin";

const app = express();

// Configuration basique
app.use(express.json());

// Servir le contenu embarqué
const findPublicDir = () => {
    const possiblePaths = [
        path.join(process.execPath, "..", "public"),
        path.join(__dirname, "public"),
        path.join(process.cwd(), "dist", "public")
    ];

    for (const dir of possiblePaths) {
        if (fs.existsSync(dir)) {
            console.log(`[Demo] Serving static assets from: ${dir}`);
            return dir;
        }
    }
    return null;
};

const publicDir = findPublicDir();
if (publicDir) {
    // Servir les fichiers statiques avec des options de cache appropriées
    app.use(express.static(publicDir, {
        etag: true,
        lastModified: true,
        setHeaders: (res, path) => {
            if (path.endsWith('.html')) {
                res.setHeader('Cache-Control', 'no-cache');
            } else {
                res.setHeader('Cache-Control', 'public, max-age=31536000');
            }
        }
    }));

    // Route spécifique pour le logo
    app.get('/logo.png', (req, res) => {
        res.sendFile(path.join(publicDir, 'logole monde actuel.png'));
    });

    // Servir les assets statiques directement
    app.use('/assets', express.static(path.join(publicDir, 'assets')));
} else {
    console.log("[Demo] Warning: Static assets directory not found");
}// API simplifiée pour le mode démo
app.get("/api/demo/status", (req, res) => {
    res.json({ status: "ok", mode: "demo" });
});

// Index.html embarqué pour le fallback SPA
const indexHtml = `
<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Le Monde Actuel - Mode Démo</title>
    <style>
      body { font-family: system-ui; max-width: 800px; margin: 40px auto; padding: 0 20px; }
      .header { text-align: center; margin-bottom: 40px; }
      .message { background: #f0f0f0; padding: 20px; border-radius: 8px; }
    </style>
  </head>
  <body>
    <div class="header">
      <h1>Le Monde Actuel</h1>
      <p>Version de démonstration</p>
    </div>
    <div class="message">
      <h2>Mode Démo</h2>
      <p>Cette version de démonstration offre un aperçu limité des fonctionnalités.</p>
      <p>Pour accéder à toutes les fonctionnalités, veuillez installer la version complète.</p>
    </div>
  </body>
</html>
`;

// Fallback SPA - toutes les autres routes
app.get("*", (req, res) => {
    // Éviter le fallback pour les requêtes d'assets
    if (req.path.startsWith('/assets/') || req.path.endsWith('.png')) {
        res.status(404).send('Not found');
        return;
    }

    if (publicDir && fs.existsSync(path.join(publicDir, "index.html"))) {
        res.sendFile(path.join(publicDir, "index.html"));
    } else {
        res.send(indexHtml);
    }
});// Démarrer le serveur
const findAvailablePort = (startPort) => {
    return new Promise((resolve, reject) => {
        const server = createServer();
        server.on('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                server.close();
                resolve(findAvailablePort(startPort + 1));
            } else {
                reject(err);
            }
        });
        server.listen(startPort, () => {
            server.close();
            resolve(startPort);
        });
    });
};

// Démarrer sur un port disponible
const startPort = process.env.PORT || 3000;
findAvailablePort(startPort).then(port => {
    const server = createServer(app);
    server.listen(port, () => {
        console.log(`[Demo] Server running at http://localhost:${port}/`);
        console.log(`[Demo] Mode démo actif - fonctionnalités limitées`);
    });
});