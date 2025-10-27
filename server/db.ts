import { eq, desc, and, like, sql, inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  articles,
  categories,
  tags,
  articleTags,
  newsletters,
  contacts,
  savedArticles,
  comments,
  InsertArticle,
  InsertCategory,
  InsertNewsletter,
  InsertContact,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============= ARTICLES =============

export async function getPublishedArticles(limit: number = 10, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select({
      id: articles.id,
      title: articles.title,
      slug: articles.slug,
      summary: articles.summary,
      coverImage: articles.coverImage,
      categoryId: articles.categoryId,
      authorId: articles.authorId,
      featured: articles.featured,
      viewCount: articles.viewCount,
      publishedAt: articles.publishedAt,
      createdAt: articles.createdAt,
    })
    .from(articles)
    .where(eq(articles.status, "published"))
    .orderBy(desc(articles.publishedAt))
    .limit(limit)
    .offset(offset);
}

export async function getFeaturedArticles(limit: number = 5) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select({
      id: articles.id,
      title: articles.title,
      slug: articles.slug,
      summary: articles.summary,
      coverImage: articles.coverImage,
      categoryId: articles.categoryId,
      featured: articles.featured,
      publishedAt: articles.publishedAt,
    })
    .from(articles)
    .where(and(eq(articles.status, "published"), eq(articles.featured, true)))
    .orderBy(desc(articles.publishedAt))
    .limit(limit);
}

export async function getArticleBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(articles)
    .where(and(eq(articles.slug, slug), eq(articles.status, "published")))
    .limit(1);

  if (result.length === 0) return null;

  // Increment view count
  await db
    .update(articles)
    .set({ viewCount: sql`${articles.viewCount} + 1` })
    .where(eq(articles.id, result[0].id));

  return result[0];
}

export async function getArticleById(id: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(articles)
    .where(eq(articles.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getArticlesByCategory(categoryId: number, limit: number = 10, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select({
      id: articles.id,
      title: articles.title,
      slug: articles.slug,
      summary: articles.summary,
      coverImage: articles.coverImage,
      categoryId: articles.categoryId,
      featured: articles.featured,
      viewCount: articles.viewCount,
      publishedAt: articles.publishedAt,
    })
    .from(articles)
    .where(and(eq(articles.categoryId, categoryId), eq(articles.status, "published")))
    .orderBy(desc(articles.publishedAt))
    .limit(limit)
    .offset(offset);
}

export async function searchArticles(query: string, limit: number = 20, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select({
      id: articles.id,
      title: articles.title,
      slug: articles.slug,
      summary: articles.summary,
      coverImage: articles.coverImage,
      categoryId: articles.categoryId,
      publishedAt: articles.publishedAt,
    })
    .from(articles)
    .where(
      and(
        eq(articles.status, "published"),
        like(articles.title, `%${query}%`)
      )
    )
    .orderBy(desc(articles.publishedAt))
    .limit(limit)
    .offset(offset);
}

export async function createArticle(data: InsertArticle) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(articles).values(data);

  // Try to return the inserted article object. The `slug` column is unique,
  // so selecting by slug is a reliable way to retrieve the newly created row.
  try {
    const inserted = await db.select().from(articles).where(eq(articles.slug, data.slug)).limit(1);
    return inserted.length > 0 ? inserted[0] : result;
  } catch (error) {
    // If select fails for any reason, return the raw insert result as a fallback
    return result;
  }
}

export async function updateArticle(id: number, data: Partial<InsertArticle>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.update(articles).set(data).where(eq(articles.id, id));
}

// ============= CATEGORIES =============

export async function getAllCategories() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(categories).orderBy(categories.name);
}

export async function getCategoryBySlug(slug: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(categories)
    .where(eq(categories.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function createCategory(data: InsertCategory) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(categories).values(data);
}

// ============= TAGS =============

export async function getAllTags() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(tags).orderBy(tags.name);
}

// ============= NEWSLETTER =============

export async function subscribeNewsletter(data: InsertNewsletter) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .insert(newsletters)
    .values(data)
    .onDuplicateKeyUpdate({
      set: {
        subscribed: true,
        updatedAt: new Date(),
      },
    });
}

export async function unsubscribeNewsletter(email: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .update(newsletters)
    .set({ subscribed: false })
    .where(eq(newsletters.email, email));
}

// ============= CONTACTS =============

export async function createContact(data: InsertContact) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(contacts).values(data);
}

export async function getContacts(limit: number = 50, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(contacts)
    .orderBy(desc(contacts.createdAt))
    .limit(limit)
    .offset(offset);
}

export async function getAllUsers(limit: number = 100, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select({
      id: users.id,
      openId: users.openId,
      name: users.name,
      email: users.email,
      role: users.role,
      lastSignedIn: users.lastSignedIn,
      createdAt: users.createdAt,
    })
    .from(users)
    .orderBy(desc(users.createdAt))
    .limit(limit)
    .offset(offset);
}

// ============= SAVED ARTICLES =============

export async function saveArticle(userId: number, articleId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(savedArticles).values({ userId, articleId });
}

export async function unsaveArticle(userId: number, articleId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .delete(savedArticles)
    .where(and(eq(savedArticles.userId, userId), eq(savedArticles.articleId, articleId)));
}

export async function getUserSavedArticles(userId: number, limit: number = 20, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select({
      id: articles.id,
      title: articles.title,
      slug: articles.slug,
      summary: articles.summary,
      coverImage: articles.coverImage,
      categoryId: articles.categoryId,
      publishedAt: articles.publishedAt,
    })
    .from(articles)
    .innerJoin(savedArticles, eq(articles.id, savedArticles.articleId))
    .where(eq(savedArticles.userId, userId))
    .orderBy(desc(savedArticles.createdAt))
    .limit(limit)
    .offset(offset);
}

// ============= COMMENTS =============

export async function getArticleComments(articleId: number, limit: number = 20, offset: number = 0) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select({
      id: comments.id,
      content: comments.content,
      userId: comments.userId,
      createdAt: comments.createdAt,
    })
    .from(comments)
    .where(and(eq(comments.articleId, articleId), eq(comments.status, "approved")))
    .orderBy(desc(comments.createdAt))
    .limit(limit)
    .offset(offset);
}

export async function createComment(articleId: number, userId: number, content: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .insert(comments)
    .values({
      articleId,
      userId,
      content,
      status: "pending",
    });
}

