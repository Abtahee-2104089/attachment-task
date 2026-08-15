import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const listDays = query({
  args: {},
  handler: async (ctx) =>
    ctx.db.query("programmeDays").withIndex("by_order").collect(),
});

export const listSessions = query({
  args: {},
  handler: async (ctx) =>
    ctx.db.query("sessions").withIndex("by_order").collect(),
});

export const getDayWithSessions = query({
  args: { dayId: v.id("programmeDays") },
  handler: async (ctx, { dayId }) => {
    const day = await ctx.db.get(dayId);
    const sessions = await ctx.db
      .query("sessions")
      .withIndex("by_day", (q) => q.eq("dayId", dayId))
      .collect();
    return { day, sessions };
  },
});

export const createDay = mutation({
  args: {
    day: v.number(),
    date: v.string(),
    title: v.string(),
    order: v.number(),
  },
  handler: async (ctx, args) => ctx.db.insert("programmeDays", args),
});

export const updateDay = mutation({
  args: {
    id: v.id("programmeDays"),
    day: v.number(),
    date: v.string(),
    title: v.string(),
    order: v.number(),
  },
  handler: async (ctx, { id, ...rest }) => ctx.db.patch(id, rest),
});

export const removeDay = mutation({
  args: { id: v.id("programmeDays") },
  handler: async (ctx, { id }) => {
    const sessions = await ctx.db
      .query("sessions")
      .withIndex("by_day", (q) => q.eq("dayId", id))
      .collect();
    await Promise.all(sessions.map((s) => ctx.db.delete(s._id)));
    await ctx.db.delete(id);
  },
});

export const createSession = mutation({
  args: {
    dayId: v.id("programmeDays"),
    startTime: v.string(),
    endTime: v.string(),
    title: v.string(),
    description: v.string(),
    speakerNames: v.array(v.string()),
    location: v.string(),
    order: v.number(),
  },
  handler: async (ctx, args) => ctx.db.insert("sessions", args),
});

export const updateSession = mutation({
  args: {
    id: v.id("sessions"),
    dayId: v.id("programmeDays"),
    startTime: v.string(),
    endTime: v.string(),
    title: v.string(),
    description: v.string(),
    speakerNames: v.array(v.string()),
    location: v.string(),
    order: v.number(),
  },
  handler: async (ctx, { id, ...rest }) => ctx.db.patch(id, rest),
});

export const removeSession = mutation({
  args: { id: v.id("sessions") },
  handler: async (ctx, { id }) => ctx.db.delete(id),
});