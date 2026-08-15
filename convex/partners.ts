import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const list = query({
  args: {},
  handler: async (ctx) =>
    ctx.db.query("partners").withIndex("by_order").collect(),
});

export const create = mutation({
  args: {
    name: v.string(),
    tier: v.union(
      v.literal("platinum"),
      v.literal("gold"),
      v.literal("silver"),
      v.literal("community")
    ),
    logoId: v.optional(v.id("_storage")),
    url: v.optional(v.string()),
    order: v.number(),
  },
  handler: async (ctx, args) => ctx.db.insert("partners", args),
});

export const update = mutation({
  args: {
    id: v.id("partners"),
    name: v.string(),
    tier: v.union(
      v.literal("platinum"),
      v.literal("gold"),
      v.literal("silver"),
      v.literal("community")
    ),
    logoId: v.optional(v.id("_storage")),
    url: v.optional(v.string()),
    order: v.number(),
  },
  handler: async (ctx, { id, ...rest }) => ctx.db.patch(id, rest),
});

export const remove = mutation({
  args: { id: v.id("partners") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});