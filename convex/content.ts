import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

// Why cards
export const listWhyCards = query({
  args: {},
  handler: async (ctx) =>
    ctx.db.query("whyCards").withIndex("by_order").collect(),
});
export const createWhyCard = mutation({
  args: { icon: v.string(), heading: v.string(), description: v.string(), order: v.number() },
  handler: async (ctx, args) => ctx.db.insert("whyCards", args),
});
export const updateWhyCard = mutation({
  args: { id: v.id("whyCards"), icon: v.string(), heading: v.string(), description: v.string(), order: v.number() },
  handler: async (ctx, { id, ...rest }) => ctx.db.patch(id, rest),
});
export const removeWhyCard = mutation({
  args: { id: v.id("whyCards") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});

// Key issues
export const listKeyIssues = query({
  args: {},
  handler: async (ctx) =>
    ctx.db.query("keyIssues").withIndex("by_order").collect(),
});
export const createKeyIssue = mutation({
  args: { title: v.string(), description: v.string(), icon: v.string(), order: v.number() },
  handler: async (ctx, args) => ctx.db.insert("keyIssues", args),
});
export const updateKeyIssue = mutation({
  args: { id: v.id("keyIssues"), title: v.string(), description: v.string(), icon: v.string(), order: v.number() },
  handler: async (ctx, { id, ...rest }) => ctx.db.patch(id, rest),
});
export const removeKeyIssue = mutation({
  args: { id: v.id("keyIssues") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});

// Regional focus
export const listRegional = query({
  args: {},
  handler: async (ctx) =>
    ctx.db.query("regionalFocus").withIndex("by_order").collect(),
});
export const createRegional = mutation({
  args: { region: v.string(), summary: v.string(), issues: v.array(v.string()), order: v.number() },
  handler: async (ctx, args) => ctx.db.insert("regionalFocus", args),
});
export const updateRegional = mutation({
  args: { id: v.id("regionalFocus"), region: v.string(), summary: v.string(), issues: v.array(v.string()), order: v.number() },
  handler: async (ctx, { id, ...rest }) => ctx.db.patch(id, rest),
});
export const removeRegional = mutation({
  args: { id: v.id("regionalFocus") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});

// Engage cards
export const listEngage = query({
  args: {},
  handler: async (ctx) =>
    ctx.db.query("engageCards").withIndex("by_order").collect(),
});
export const createEngage = mutation({
  args: { icon: v.string(), heading: v.string(), description: v.string(), ctaLabel: v.string(), ctaUrl: v.string(), order: v.number() },
  handler: async (ctx, args) => ctx.db.insert("engageCards", args),
});
export const updateEngage = mutation({
  args: { id: v.id("engageCards"), icon: v.string(), heading: v.string(), description: v.string(), ctaLabel: v.string(), ctaUrl: v.string(), order: v.number() },
  handler: async (ctx, { id, ...rest }) => ctx.db.patch(id, rest),
});
export const removeEngage = mutation({
  args: { id: v.id("engageCards") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});

// Media items
export const listMedia = query({
  args: {},
  handler: async (ctx) =>
    ctx.db.query("mediaItems").withIndex("by_order").collect(),
});
export const listMediaByCategory = query({
  args: {
    category: v.union(
      v.literal("books"),
      v.literal("research"),
      v.literal("reports"),
      v.literal("videos"),
      v.literal("articles")
    ),
  },
  handler: async (ctx, { category }) =>
    ctx.db
      .query("mediaItems")
      .withIndex("by_category", (q) => q.eq("category", category))
      .collect(),
});
export const createMedia = mutation({
  args: {
    category: v.union(
      v.literal("books"),
      v.literal("research"),
      v.literal("reports"),
      v.literal("videos"),
      v.literal("articles")
    ),
    title: v.string(),
    description: v.string(),
    thumbnailId: v.optional(v.id("_storage")),
    url: v.optional(v.string()),
    publishedAt: v.string(),
    order: v.number(),
  },
  handler: async (ctx, args) => ctx.db.insert("mediaItems", args),
});
export const updateMedia = mutation({
  args: {
    id: v.id("mediaItems"),
    category: v.union(
      v.literal("books"),
      v.literal("research"),
      v.literal("reports"),
      v.literal("videos"),
      v.literal("articles")
    ),
    title: v.string(),
    description: v.string(),
    thumbnailId: v.optional(v.id("_storage")),
    url: v.optional(v.string()),
    publishedAt: v.string(),
    order: v.number(),
  },
  handler: async (ctx, { id, ...rest }) => ctx.db.patch(id, rest),
});
export const removeMedia = mutation({
  args: { id: v.id("mediaItems") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});

// About pages
export const listAbout = query({
  args: {},
  handler: async (ctx) => ctx.db.query("aboutPages").collect(),
});
export const getAboutBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) =>
    ctx.db.query("aboutPages").withIndex("by_slug", (q) => q.eq("slug", slug)).first(),
});
export const upsertAbout = mutation({
  args: {
    slug: v.string(),
    title: v.string(),
    subtitle: v.string(),
    body: v.string(),
    order: v.number(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("aboutPages")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first();
    if (existing) {
      await ctx.db.patch(existing._id, args);
      return existing._id;
    }
    return await ctx.db.insert("aboutPages", args);
  },
});
export const removeAbout = mutation({
  args: { id: v.id("aboutPages") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});