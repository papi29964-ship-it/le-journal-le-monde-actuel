import path from "path";
import fs from "fs";
import { createArticle } from "../db";

function slugify(s: string) {
    return s
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
        .slice(0, 200);
}

async function main() {
    const title = "Le gouvernement annonce un plan d'urgence pour renforcer l'accès à l'eau dans le Batha";
    const content = `N'Djamena — Face à la recrudescence des épisodes de sécheresse ces dernières années, le gouvernement tchadien a dévoilé ce matin un plan d'urgence pour renforcer l'accès à l'eau potable dans les zones rurales du Batha. Le ministre de l'Hydraulique a indiqué que 120 puits seront réhabilités ou creusés d'ici 2027, accompagnés de panels solaires pour l'alimentation des pompes, afin de réduire la dépendance aux carburants.

Le dispositif comprendra également des sessions de formation pour des comités locaux responsables de la maintenance et de la tarification sociale de l'eau. Les autorités souhaitent impliquer les ONG locales et les acteurs internationaux pour cofinancer 60 % des investissements, le reste étant assuré par le budget national et des contributions communautaires.`;
    const summary = content.slice(0, 300);
    const slug = `article-${Date.now()}-${slugify(title)}`;

    const article = {
        title,
        slug,
        content,
        summary,
        coverImage: null,
        categoryId: 1,
        authorId: 1,
        featured: false,
        status: "draft",
        publishedAt: null,
    };

    try {
        console.log("Trying to create article in database...");
        const res = await createArticle(article as any);
        console.log("Article created in DB:", res);
        return;
    } catch (err) {
        console.warn("Failed to create article in DB (or DB not available). Will save as local draft.", err);
    }

    // Fallback: save as JSON draft
    const draftsDir = path.resolve(import.meta.dirname, "..", "drafts");
    try {
        await fs.promises.mkdir(draftsDir, { recursive: true });
        const filePath = path.join(draftsDir, `${slug}.json`);
        await fs.promises.writeFile(filePath, JSON.stringify(article, null, 2), "utf-8");
        console.log(`Saved draft to ${filePath}`);
    } catch (e) {
        console.error("Failed to save draft file:", e);
        process.exitCode = 1;
    }
}

main().catch(err => {
    console.error(err);
    process.exitCode = 1;
});
