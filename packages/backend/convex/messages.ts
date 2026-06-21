import { v } from "convex/values";
import { query, internalMutation, internalQuery } from "./_generated/server";
import { sourceValidator } from "./schema";

/** Reactive feed for a thread — the whole answer surface reads from this. */
export const listByThread = query({
  args: { threadId: v.id("threads") },
  handler: async (ctx, { threadId }) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_thread", (q) => q.eq("threadId", threadId))
      .order("asc")
      .collect();
  },
});

export const history = internalQuery({
  args: { threadId: v.id("threads") },
  handler: async (ctx, { threadId }) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_thread", (q) => q.eq("threadId", threadId))
      .order("asc")
      .collect();
  },
});

export const addUser = internalMutation({
  args: { threadId: v.id("threads"), content: v.string() },
  handler: async (ctx, { threadId, content }) => {
    return await ctx.db.insert("messages", {
      threadId,
      role: "user",
      content,
      status: "complete",
      createdAt: Date.now(),
    });
  },
});

export const createAssistant = internalMutation({
  args: { threadId: v.id("threads") },
  handler: async (ctx, { threadId }) => {
    return await ctx.db.insert("messages", {
      threadId,
      role: "assistant",
      content: "",
      status: "searching",
      createdAt: Date.now(),
    });
  },
});

export const setSources = internalMutation({
  args: {
    messageId: v.id("messages"),
    sources: v.array(sourceValidator),
  },
  handler: async (ctx, { messageId, sources }) => {
    await ctx.db.patch(messageId, { sources, status: "streaming" });
  },
});

/** Replace content as it streams. We send the full accumulated string so the
 *  patch is idempotent and ordering-safe. */
export const appendContent = internalMutation({
  args: { messageId: v.id("messages"), content: v.string() },
  handler: async (ctx, { messageId, content }) => {
    await ctx.db.patch(messageId, { content, status: "streaming" });
  },
});

export const finalize = internalMutation({
  args: { messageId: v.id("messages"), content: v.string() },
  handler: async (ctx, { messageId, content }) => {
    await ctx.db.patch(messageId, { content, status: "complete" });
  },
});

export const fail = internalMutation({
  args: { messageId: v.id("messages"), error: v.string() },
  handler: async (ctx, { messageId, error }) => {
    await ctx.db.patch(messageId, { status: "error", error });
  },
});
