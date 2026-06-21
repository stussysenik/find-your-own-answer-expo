import { v } from "convex/values";
import { query, mutation, internalMutation } from "./_generated/server";
import { focusModes } from "./schema";

const focusModeValidator = v.union(...focusModes.map((m) => v.literal(m)));

/** Most-recent-first list for the sidebar / history. */
export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("threads").withIndex("by_updated").order("desc").take(100);
  },
});

export const get = query({
  args: { threadId: v.id("threads") },
  handler: async (ctx, { threadId }) => ctx.db.get(threadId),
});

/**
 * Public: create an empty thread up front so the client can subscribe to its
 * messages *before* the streaming `search.ask` action runs. This is what makes
 * the very first answer stream live instead of appearing all at once.
 */
export const start = mutation({
  args: { query: v.string(), focusMode: focusModeValidator },
  handler: async (ctx, { query, focusMode }) => {
    const now = Date.now();
    const title = query.trim().replace(/\s+/g, " ");
    return await ctx.db.insert("threads", {
      title: title.length > 60 ? `${title.slice(0, 57)}…` : title,
      focusMode,
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const remove = mutation({
  args: { threadId: v.id("threads") },
  handler: async (ctx, { threadId }) => {
    const messages = await ctx.db
      .query("messages")
      .withIndex("by_thread", (q) => q.eq("threadId", threadId))
      .collect();
    await Promise.all(messages.map((m) => ctx.db.delete(m._id)));
    await ctx.db.delete(threadId);
  },
});

/** Rename — used after the first answer to derive a real title. */
export const rename = internalMutation({
  args: { threadId: v.id("threads"), title: v.string() },
  handler: async (ctx, { threadId, title }) => {
    await ctx.db.patch(threadId, { title, updatedAt: Date.now() });
  },
});

/** Internal: create a thread (called by the search action). */
export const create = internalMutation({
  args: { title: v.string(), focusMode: focusModeValidator },
  handler: async (ctx, { title, focusMode }) => {
    const now = Date.now();
    return await ctx.db.insert("threads", {
      title,
      focusMode,
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const touch = internalMutation({
  args: { threadId: v.id("threads") },
  handler: async (ctx, { threadId }) => {
    await ctx.db.patch(threadId, { updatedAt: Date.now() });
  },
});
