import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("speakers").withIndex("by_order").collect();
  },
});

export const listFeatured = query({
  args: {},
  handler: async (ctx) => {
    const all = await ctx.db.query("speakers").withIndex("by_order").collect();
    return all.filter((s) => s.featured).slice(0, 5);
  },
});

export const get = query({
  args: { id: v.id("speakers") },
  handler: async (ctx, { id }) => ctx.db.get(id),
});

export const create = mutation({
  args: {
    name: v.string(),
    title: v.string(),
    organization: v.string(),
    bio: v.string(),
    photoId: v.optional(v.id("_storage")),
    featured: v.boolean(),
    order: v.number(),
  },
  handler: async (ctx, args) => ctx.db.insert("speakers", args),
});

export const update = mutation({
  args: {
    id: v.id("speakers"),
    name: v.string(),
    title: v.string(),
    organization: v.string(),
    bio: v.string(),
    photoId: v.optional(v.id("_storage")),
    featured: v.boolean(),
    order: v.number(),
  },
  handler: async (ctx, { id, ...rest }) => ctx.db.patch(id, rest),
});

export const remove = mutation({
  args: { id: v.id("speakers") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});