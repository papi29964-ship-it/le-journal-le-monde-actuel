import { z } from "zod";
import { notifyOwner } from "./notification";
import { adminProcedure, publicProcedure, router } from "./trpc";

export const systemRouter = router({
  health: publicProcedure
    .input(
      z.object({
        timestamp: z.number().min(0, "timestamp cannot be negative"),
      })
    )
    .query(() => ({
      ok: true,
    })),

  notifyOwner: adminProcedure
    .input(
      z.object({
        title: z.string().min(1, "title is required"),
        content: z.string().min(1, "content is required"),
      })
    )
    .mutation(async ({ input }) => {
      const delivered = await notifyOwner(input);
      return {
        success: delivered,
      } as const;
    }),
  // Promote or change a user's role. Admin-only.
  promoteUser: adminProcedure
    .input(
      z.object({
        openId: z.string().min(1),
        role: z.string().min(1),
      })
    )
    .mutation(async ({ input }) => {
      // Lazily import db to avoid circular deps at module load
      const { upsertUser } = await import("../db");

      await upsertUser({ openId: input.openId, role: input.role } as any);
      return { success: true } as const;
    }),
  // List users for admin UI
  listUsers: adminProcedure
    .input(
      z.object({
        limit: z.number().int().positive().default(100),
        offset: z.number().int().nonnegative().default(0),
      })
    )
    .query(async ({ input }) => {
      const { getAllUsers } = await import("../db");
      const users = await getAllUsers(input.limit, input.offset);
      return users;
    }),
});
