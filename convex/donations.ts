import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const list = query({
  args: {},
  handler: async (ctx) =>
    ctx.db.query("donationTiers").withIndex("by_order").collect(),
});

export const create = mutation({
  args: {
    label: v.string(),
    amountCents: v.number(),
    stripePriceId: v.optional(v.string()),
    stripePaymentLink: v.optional(v.string()),
    description: v.string(),
    order: v.number(),
  },
  handler: async (ctx, args) => ctx.db.insert("donationTiers", args),
});

export const update = mutation({
  args: {
    id: v.id("donationTiers"),
    label: v.string(),
    amountCents: v.number(),
    stripePriceId: v.optional(v.string()),
    stripePaymentLink: v.optional(v.string()),
    description: v.string(),
    order: v.number(),
  },
  handler: async (ctx, { id, ...rest }) => ctx.db.patch(id, rest),
});

export const remove = mutation({
  args: { id: v.id("donationTiers") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});