import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * The data model is intentionally tiny: a thread is a conversation, a message
 * is one turn. Assistant messages stream in-place — `content` grows and
 * `status` flips from "streaming" to "complete" — so a single reactive query
 * powers the whole answer surface (no separate results screen, no SSE).
 */

export const focusModes = [
  "all",
  "academic",
  "writing",
  "youtube",
  "reddit",
] as const;

export const sourceValidator = v.object({
  title: v.string(),
  url: v.string(),
  snippet: v.optional(v.string()),
  // Where in the search result list it came from (for citation numbering).
  rank: v.optional(v.number()),
});

export default defineSchema({
  threads: defineTable({
    title: v.string(),
    focusMode: v.union(...focusModes.map((m) => v.literal(m))),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_updated", ["updatedAt"]),

  messages: defineTable({
    threadId: v.id("threads"),
    role: v.union(v.literal("user"), v.literal("assistant")),
    content: v.string(),
    sources: v.optional(v.array(sourceValidator)),
    // assistant lifecycle: searching → streaming → complete (or error)
    status: v.union(
      v.literal("searching"),
      v.literal("streaming"),
      v.literal("complete"),
      v.literal("error"),
    ),
    error: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_thread", ["threadId", "createdAt"]),
});
