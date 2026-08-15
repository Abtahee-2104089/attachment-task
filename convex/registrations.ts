import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const create = mutation({
  args: {
    firstName: v.string(),
    lastName: v.string(),
    email: v.string(),
    whatsapp: v.string(),
    organisation: v.optional(v.string()),
    attendingAs: v.string(),
  },
  handler: async (ctx, args) =>
    ctx.db.insert("registrations", { ...args, createdAt: Date.now() }),
});

export const list = query({
  args: {},
  handler: async (ctx) =>
    ctx.db.query("registrations").order("desc").collect(),
});