import { config } from "dotenv";
import path from "path";
import fs from "fs";
import { createArticle, getDb } from "../db";

// Charge les variables d'environnement depuis .env
config();

async function setupDatabase() {
    console.log("Configuration de la base de données...");

    // 1. Vérifie DATABASE_URL
    if (!process.env.DATABASE_URL) {
        console.error("❌ DATABASE_URL n'est pas définie dans .env");
        console.log("\nVeuillez créer un fichier .env avec :");
        console.log('DATABASE_URL="mysql://user:password@localhost:3306/lemonde"');
        return false;
    }

    // 2. Teste la connexion
    try {
        const db = await getDb();
        if (!db) {
            throw new Error("Impossible de se connecter à la base de données");
        }
        console.log("✅ Connexion à la base de données réussie");
        return true;
    } catch (err) {
        console.error("❌ Erreur de connexion :", err);
        return false;
    }
}

async function importDrafts() {
    console.log("\nImportation des brouillons...");
    const draftsDir = path.resolve(import.meta.dirname, "..", "drafts");

    if (!fs.existsSync(draftsDir)) {
        console.log("Aucun brouillon trouvé dans server/drafts/");
        return;
    }

    const files = fs.readdirSync(draftsDir).filter(f => f.endsWith(".json"));

    for (const file of files) {
        console.log(`\nTraitement de ${file}...`);
        const filePath = path.join(draftsDir, file);
        const content = fs.readFileSync(filePath, "utf-8");
        const article = JSON.parse(content);

        try {
            const result = await createArticle(article);
            console.log("✅ Article importé :", result);
            // Optionnel : supprimer le brouillon après import réussi
            // fs.unlinkSync(filePath);
        } catch (err) {
            console.error("❌ Erreur lors de l'import :", err);
        }
    }
}

async function main() {
    const dbOk = await setupDatabase();
    if (!dbOk) return;

    await importDrafts();
    console.log("\nTerminé !");
}

main().catch(console.error);