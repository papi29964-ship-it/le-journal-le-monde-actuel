import { argv } from "process";
import { config } from "dotenv";

config();

async function main() {
    const openId = argv[2];
    const role = argv[3];

    if (!openId || !role) {
        console.error("Usage: pnpm exec tsx server/scripts/promote-user.ts <openId> <role>");
        process.exit(1);
    }

    try {
        const { upsertUser } = await import("../db");
        await upsertUser({ openId, role } as any);
        console.log(`User ${openId} promoted/set role='${role}' (attempted).`);
    } catch (err) {
        console.error("Failed to promote user:", err);
        process.exitCode = 1;
    }
}

main().catch(err => {
    console.error(err);
    process.exitCode = 1;
});
