import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const list = query({
  args: {},
  handler: async (ctx) => ctx.db.query("team").withIndex("by_order").collect(),
});

export const create = mutation({
  args: {
    name: v.string(),
    role: v.string(),
    bio: v.string(),
    photoId: v.optional(v.id("_storage")),
    order: v.number(),
  },
  handler: async (ctx, args) => ctx.db.insert("team", args),
});

export const update = mutation({
  args: {
    id: v.id("team"),
    name: v.string(),
    role: v.string(),
    bio: v.string(),
    photoId: v.optional(v.id("_storage")),
    order: v.number(),
  },
  handler: async (ctx, { id, ...rest }) => ctx.db.patch(id, rest),
});

export const remove = mutation({
  args: { id: v.id("team") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});