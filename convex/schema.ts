import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // ──────────────────────────────────────────────────────────────
  // Site-wide settings (event date, branding, contact, social)
  // ──────────────────────────────────────────────────────────────
  settings: defineTable({
    key: v.string(),
    value: v.any(),
  }).index("by_key", ["key"]),

  // ──────────────────────────────────────────────────────────────
  // Speakers (homepage "Featured" flag controls homepage display)
  // ──────────────────────────────────────────────────────────────
  speakers: defineTable({
    name: v.string(),
    title: v.string(),
    organization: v.string(),
    bio: v.string(),
    photoId: v.optional(v.id("_storage")),
    featured: v.boolean(),
    order: v.number(),
  }).index("by_order", ["order"]),

  // ──────────────────────────────────────────────────────────────
  // Organizing Team
  // ──────────────────────────────────────────────────────────────
  team: defineTable({
    name: v.string(),
    role: v.string(),
    bio: v.string(),
    photoId: v.optional(v.id("_storage")),
    order: v.number(),
  }).index("by_order", ["order"]),

  // ──────────────────────────────────────────────────────────────
  // Advisory Council
  // ──────────────────────────────────────────────────────────────
  advisory: defineTable({
    name: v.string(),
    title: v.string(),
    organization: v.string(),
    bio: v.string(),
    photoId: v.optional(v.id("_storage")),
    order: v.number(),
  }).index("by_order", ["order"]),

  // ──────────────────────────────────────────────────────────────
  // Programme: day → sessions
  // ──────────────────────────────────────────────────────────────
  programmeDays: defineTable({
    day: v.number(), // 1 or 2
    date: v.string(), // human-readable date
    title: v.string(),
    order: v.number(),
  }).index("by_order", ["order"]),

  sessions: defineTable({
    dayId: v.id("programmeDays"),
    startTime: v.string(),
    endTime: v.string(),
    title: v.string(),
    description: v.string(),
    speakerNames: v.array(v.string()),
    location: v.string(),
    order: v.number(),
  })
    .index("by_day", ["dayId"])
    .index("by_order", ["order"]),

  // ──────────────────────────────────────────────────────────────
  // Partners & Sponsors
  // ──────────────────────────────────────────────────────────────
  partners: defineTable({
    name: v.string(),
    tier: v.union(v.literal("platinum"), v.literal("gold"), v.literal("silver"), v.literal("community")),
    logoId: v.optional(v.id("_storage")),
    url: v.optional(v.string()),
    order: v.number(),
  })
    .index("by_tier", ["tier"])
    .index("by_order", ["order"]),

  // ──────────────────────────────────────────────────────────────
  // Donation tiers (editable from admin)
  // ──────────────────────────────────────────────────────────────
  donationTiers: defineTable({
    label: v.string(), // "Small", "Medium", "Large", "Custom"
    amountCents: v.number(), // 0 for "Other / Custom"
    stripePriceId: v.optional(v.string()), // pre-created Stripe Price ID
    stripePaymentLink: v.optional(v.string()), // alternative: payment link
    description: v.string(),
    order: v.number(),
  }).index("by_order", ["order"]),

  // ──────────────────────────────────────────────────────────────
  // Why This Summit (3 rationale cards)
  // ──────────────────────────────────────────────────────────────
  whyCards: defineTable({
    icon: v.string(), // lucide icon name
    heading: v.string(),
    description: v.string(),
    order: v.number(),
  }).index("by_order", ["order"]),

  // ──────────────────────────────────────────────────────────────
  // Key Issues (dark-themed section)
  // ──────────────────────────────────────────────────────────────
  keyIssues: defineTable({
    title: v.string(),
    description: v.string(),
    icon: v.string(),
    order: v.number(),
  }).index("by_order", ["order"]),

  // ──────────────────────────────────────────────────────────────
  // Regional Focus
  // ──────────────────────────────────────────────────────────────
  regionalFocus: defineTable({
    region: v.string(),
    summary: v.string(),
    issues: v.array(v.string()),
    order: v.number(),
  }).index("by_order", ["order"]),

  // ──────────────────────────────────────────────────────────────
  // Engage cards
  // ──────────────────────────────────────────────────────────────
  engageCards: defineTable({
    icon: v.string(),
    heading: v.string(),
    description: v.string(),
    ctaLabel: v.string(),
    ctaUrl: v.string(),
    order: v.number(),
  }).index("by_order", ["order"]),

  // ──────────────────────────────────────────────────────────────
  // Media & Publications (5 categories)
  // ──────────────────────────────────────────────────────────────
  mediaItems: defineTable({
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
  })
    .index("by_category", ["category"])
    .index("by_order", ["order"]),

  // ──────────────────────────────────────────────────────────────
  // About-page rich content
  // ──────────────────────────────────────────────────────────────
  aboutPages: defineTable({
    slug: v.string(), // overview | resolution | five-year-plan | partnership
    title: v.string(),
    subtitle: v.string(),
    body: v.string(),
    order: v.number(),
  }).index("by_slug", ["slug"]),

  // ──────────────────────────────────────────────────────────────
  // Registrations (server-side record; primary POST is to Google Form)
  // ──────────────────────────────────────────────────────────────
  registrations: defineTable({
    firstName: v.string(),
    lastName: v.string(),
    email: v.string(),
    whatsapp: v.string(),
    organisation: v.optional(v.string()),
    attendingAs: v.string(),
    createdAt: v.number(),
  }).index("by_email", ["email"]),

  // ──────────────────────────────────────────────────────────────
  // Admin sessions (simple credential demo)
  // ──────────────────────────────────────────────────────────────
  adminSessions: defineTable({
    token: v.string(),
    createdAt: v.number(),
    expiresAt: v.number(),
  }).index("by_token", ["token"]),
});