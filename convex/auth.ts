import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Simple credential demo: compare against env-stored admin user/pass.
// For a real deployment use Convex Auth — this is for demo only.
export const login = mutation({
  args: { username: v.string(), password: v.string() },
  handler: async (ctx, { username, password }) => {
    const expectedUser = process.env.ADMIN_USERNAME ?? "admin";
    const expectedPass = process.env.ADMIN_PASSWORD ?? "summit2026";
    if (username !== expectedUser || password !== expectedPass) {
      throw new Error("Invalid credentials");
    }
    const token =
      Math.random().toString(36).slice(2) +
      Math.random().toString(36).slice(2) +
      Date.now().toString(36);
    const now = Date.now();
    await ctx.db.insert("adminSessions", {
      token,
      createdAt: now,
      expiresAt: now + 1000 * 60 * 60 * 12, // 12 hours
    });
    return token;
  },
});

export const validate = query({
  args: { token: v.string() },
  handler: async (ctx, { token }) => {
    const session = await ctx.db
      .query("adminSessions")
      .withIndex("by_token", (q) => q.eq("token", token))
      .first();
    if (!session) return false;
    if (session.expiresAt < Date.now()) return false;
    return true;
  },
});

export const logout = mutation({
  args: { token: v.string() },
  handler: async (ctx, { token }) => {
    const session = await ctx.db
      .query("adminSessions")
      .withIndex("by_token", (q) => q.eq("token", token))
      .first();
    if (session) await ctx.db.delete(session._id);
    return true;
  },
});