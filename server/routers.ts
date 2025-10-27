import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import {
  getPublishedArticles,
  getFeaturedArticles,
  getArticleBySlug,
  getArticlesByCategory,
  searchArticles,
  getAllCategories,
  getCategoryBySlug,
  subscribeNewsletter,
  unsubscribeNewsletter,
  createContact,
  getContacts,
  saveArticle,
  unsaveArticle,
  getUserSavedArticles,
  getArticleComments,
  createComment,
  createArticle,
  updateArticle,
  getArticleById,
  getAllTags,
} from "./db";

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============= ARTICLES =============
  articles: router({
    // Get paginated published articles
    list: publicProcedure
      .input(
        z.object({
          limit: z.number().int().positive().default(10),
          offset: z.number().int().nonnegative().default(0),
        })
      )
      .query(async ({ input }) => {
        const articles = await getPublishedArticles(input.limit, input.offset);
        return articles;
      }),

    // Get featured articles
    featured: publicProcedure
      .input(
        z.object({
          limit: z.number().int().positive().default(5),
        })
      )
      .query(async ({ input }) => {
        const articles = await getFeaturedArticles(input.limit);
        return articles;
      }),

    // Get single article by slug
    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const article = await getArticleBySlug(input.slug);
        return article;
      }),

    // Get articles by category
    byCategory: publicProcedure
      .input(
        z.object({
          categoryId: z.number().int(),
          limit: z.number().int().positive().default(10),
          offset: z.number().int().nonnegative().default(0),
        })
      )
      .query(async ({ input }) => {
        const articles = await getArticlesByCategory(input.categoryId, input.limit, input.offset);
        return articles;
      }),

    // Search articles
    search: publicProcedure
      .input(
        z.object({
          query: z.string().min(1),
          limit: z.number().int().positive().default(20),
          offset: z.number().int().nonnegative().default(0),
        })
      )
      .query(async ({ input }) => {
        const articles = await searchArticles(input.query, input.limit, input.offset);
        return articles;
      }),

    // Create article (editor/admin only). Accepts optional `status` and `publishedAt`.
    // If `status` is omitted, article is created as 'draft'. Returning the created article.
    create: protectedProcedure
      .input(
        z.object({
          title: z.string().min(1),
          slug: z.string().min(1),
          content: z.string().min(1),
          summary: z.string().optional(),
          coverImage: z.string().optional(),
          categoryId: z.number().int(),
          featured: z.boolean().default(false),
          status: z.enum(["draft", "published", "archived"]).optional(),
          publishedAt: z.date().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        // Only members of the editorial team (and admin) can create articles directly
        const editorialRoles = [
          "directeur_de_publication",
          "redacteur_en_chef",
          "secretaire",
          "journaliste",
        ];
        if (!ctx.user || (ctx.user.role !== "admin" && !editorialRoles.includes(ctx.user.role))) {
          throw new Error("Unauthorized");
        }

        const status = input.status ?? "draft";
        const publishedAt = input.publishedAt ?? (status === "published" ? new Date() : null);

        const article = await createArticle({
          title: input.title,
          slug: input.slug,
          content: input.content,
          summary: input.summary ?? null,
          coverImage: input.coverImage ?? null,
          categoryId: input.categoryId,
          authorId: ctx.user.id,
          featured: input.featured ?? false,
          status,
          publishedAt,
        } as any);

        return article;
      }),

    // Update article (editor/admin only)
    update: protectedProcedure
      .input(
        z.object({
          id: z.number().int(),
          title: z.string().optional(),
          content: z.string().optional(),
          summary: z.string().optional(),
          coverImage: z.string().optional(),
          categoryId: z.number().int().optional(),
          featured: z.boolean().optional(),
          status: z.enum(["draft", "published", "archived"]).optional(),
          publishedAt: z.date().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        // Only members of the editorial team (and admin) can update articles
        const editorialRoles = [
          "directeur_de_publication",
          "redacteur_en_chef",
          "secretaire",
          "journaliste",
        ];
        if (!ctx.user || (ctx.user.role !== "admin" && !editorialRoles.includes(ctx.user.role))) {
          throw new Error("Unauthorized");
        }

        const { id, ...data } = input;
        await updateArticle(id, data);
        return { success: true };
      }),
  }),

  // ============= EDITOR WORKFLOW =============
  editor: router({
    // Create a draft article (any authenticated user can create a draft)
    createDraft: protectedProcedure
      .input(
        z.object({
          title: z.string().min(1),
          slug: z.string().min(1),
          content: z.string().min(1),
          summary: z.string().optional(),
          coverImage: z.string().optional(),
          categoryId: z.number().int().default(1),
          featured: z.boolean().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const article = await createArticle({
          title: input.title,
          slug: input.slug,
          content: input.content,
          summary: input.summary ?? null,
          coverImage: input.coverImage ?? null,
          categoryId: input.categoryId,
          authorId: ctx.user?.id ?? 0,
          featured: input.featured ?? false,
          status: "draft",
          publishedAt: null,
        } as any);

        return article;
      }),

    // Submit a draft for review (author only)
    submit: protectedProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input, ctx }) => {
        // Enforce that only the author (or admin) can submit their draft
        const article = await getArticleById(input.id);
        if (!article) throw new Error("Article not found");
        if (ctx.user?.role !== "admin" && ctx.user?.id !== article.authorId) {
          throw new Error("Unauthorized");
        }

        // Marking submission could be an explicit status change; here we keep 'draft' but record in audit later.
        await updateArticle(input.id, { status: "draft" } as any);
        return { success: true };
      }),

    // Approve (prepare for publish) - allowed for redacteur_en_chef or admin
    approve: protectedProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input, ctx }) => {
        const role = ctx.user?.role as string | undefined;
        if (role !== "redacteur_en_chef" && role !== "admin" && role !== "directeur_de_publication") {
          throw new Error("Unauthorized");
        }
        await updateArticle(input.id, { status: "published", publishedAt: new Date() } as any);
        return { success: true };
      }),

    // Publish - only directeur_de_publication or admin
    publish: protectedProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(async ({ input, ctx }) => {
        const role = ctx.user?.role as string | undefined;
        if (role !== "directeur_de_publication" && role !== "admin") {
          throw new Error("Unauthorized");
        }
        await updateArticle(input.id, { status: "published", publishedAt: new Date() } as any);
        return { success: true };
      }),
  }),

  // ============= CATEGORIES =============
  categories: router({
    // Get all categories
    list: publicProcedure.query(async () => {
      const categories = await getAllCategories();
      return categories;
    }),

    // Get category by slug
    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const category = await getCategoryBySlug(input.slug);
        return category;
      }),
  }),

  // ============= TAGS =============
  tags: router({
    // Get all tags
    list: publicProcedure.query(async () => {
      const tags = await getAllTags();
      return tags;
    }),
  }),

  // ============= NEWSLETTER =============
  newsletter: router({
    // Subscribe to newsletter
    subscribe: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          name: z.string().optional(),
          categories: z.array(z.number().int()).optional(),
        })
      )
      .mutation(async ({ input }) => {
        await subscribeNewsletter({
          email: input.email,
          name: input.name,
          categories: input.categories ? JSON.stringify(input.categories) : null,
        });

        return { success: true };
      }),

    // Unsubscribe from newsletter
    unsubscribe: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        await unsubscribeNewsletter(input.email);
        return { success: true };
      }),
  }),

  // ============= CONTACTS =============
  contacts: router({
    // Submit contact form
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1),
          email: z.string().email(),
          phone: z.string().optional(),
          subject: z.string().min(1),
          message: z.string().min(1),
        })
      )
      .mutation(async ({ input }) => {
        await createContact(input);
        return { success: true };
      }),

    // Get contacts (admin only)
    list: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user?.role !== "admin") {
        throw new Error("Unauthorized");
      }

      const contacts = await getContacts();
      return contacts;
    }),
  }),

  // ============= SAVED ARTICLES =============
  savedArticles: router({
    // Save an article
    save: protectedProcedure
      .input(z.object({ articleId: z.number().int() }))
      .mutation(async ({ input, ctx }) => {
        await saveArticle(ctx.user.id, input.articleId);
        return { success: true };
      }),

    // Unsave an article
    unsave: protectedProcedure
      .input(z.object({ articleId: z.number().int() }))
      .mutation(async ({ input, ctx }) => {
        await unsaveArticle(ctx.user.id, input.articleId);
        return { success: true };
      }),

    // Get user's saved articles
    list: protectedProcedure
      .input(
        z.object({
          limit: z.number().int().positive().default(20),
          offset: z.number().int().nonnegative().default(0),
        })
      )
      .query(async ({ input, ctx }) => {
        const articles = await getUserSavedArticles(ctx.user.id, input.limit, input.offset);
        return articles;
      }),
  }),

  // ============= COMMENTS =============
  comments: router({
    // Get article comments
    list: publicProcedure
      .input(
        z.object({
          articleId: z.number().int(),
          limit: z.number().int().positive().default(20),
          offset: z.number().int().nonnegative().default(0),
        })
      )
      .query(async ({ input }) => {
        const comments = await getArticleComments(input.articleId, input.limit, input.offset);
        return comments;
      }),

    // Create comment
    create: protectedProcedure
      .input(
        z.object({
          articleId: z.number().int(),
          content: z.string().min(1).max(1000),
        })
      )
      .mutation(async ({ input, ctx }) => {
        await createComment(input.articleId, ctx.user.id, input.content);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;

