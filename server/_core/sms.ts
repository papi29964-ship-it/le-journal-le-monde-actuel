import { Express } from "express";
import { createContact, createArticle, upsertUser, getUserByOpenId } from "../db";
import { notifyOwner } from "./notification";
import { ENV } from "./env";

// Register SMS/USSD webhook endpoints (mock)
export function registerSmsRoutes(app: Express) {
    // Simple inbound SMS webhook endpoint for operators
    // Expected: POST /api/sms/inbound with JSON { from, message }
    // If ENV.smsSecret is set, callers must provide header `x-sms-token` with that value.
    app.post("/api/sms/inbound", async (req, res) => {
        try {
            // Validate shared secret when configured
            if (ENV.smsSecret) {
                const token = String(req.header("x-sms-token") || "");
                if (!token || token !== ENV.smsSecret) {
                    return res.status(401).json({ error: "unauthorized" });
                }
            }
            const { from, message } = req.body as { from?: string; message?: string };
            if (!from || !message) {
                return res.status(400).json({ error: "Missing from or message" });
            }

            // Very small parser convention: TITLE|CONTENT|CATEGORY(optional)
            const parts = message.split("|").map((s: string) => s.trim());
            const title = parts[0] || `SMS from ${from}`;
            const content = parts[1] || parts.slice(1).join(" ") || "(no content)";
            const category = parts[2] || null;

            // Create a contact record for traceability
            await createContact({
                name: from,
                email: null as any,
                phone: from,
                subject: `SMS submission: ${title}`,
                message: content,
            });

            // Ensure there is a lightweight user record for this phone so it can be attributed later.
            // We use an openId namespace for SMS: `sms:{phone}`.
            const smsOpenId = `sms:${from}`;
            try {
                await upsertUser({ openId: smsOpenId, name: from, loginMethod: "sms", role: "user" } as any);
            } catch (uerr) {
                console.warn("upsertUser for SMS failed:", uerr);
            }

            const user = await getUserByOpenId(smsOpenId);
            const authorId = user?.id ?? 0;

            // Also create a draft article so editors can pick it up in the dashboard
            try {
                const slugBase = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                const slug = `sms-${Date.now()}-${slugBase || "msg"}`.slice(0, 200);

                await createArticle({
                    title,
                    slug,
                    content,
                    summary: content.slice(0, 300),
                    coverImage: null as any,
                    categoryId: category ? Number(category) : 1,
                    authorId: authorId,
                    featured: false,
                    status: "draft",
                    publishedAt: null,
                } as any);

                // Notify the owner/editors that a new SMS draft has arrived
                try {
                    await notifyOwner({
                        title: `Nouveau brouillon SMS: ${title}`,
                        content: `Un nouveau brouillon a été créé à partir d'un SMS venant de ${from}. Titre: ${title}\nContenu: ${content.slice(0, 1000)}`,
                    });
                } catch (nerr) {
                    console.warn("notifyOwner failed:", nerr);
                }
            } catch (aerr) {
                console.warn("createArticle from SMS failed:", aerr);
            }

            // Respond 200 to acknowledge receipt
            res.json({ success: true });
        } catch (err) {
            console.error("/api/sms/inbound error:", err);
            res.status(500).json({ error: "internal" });
        }
    });
}
