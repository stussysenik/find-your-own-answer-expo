import { v } from "convex/values";
import { action } from "./_generated/server";
import { internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import { streamText } from "ai";
import { getModel } from "./lib/nim.js";
import { webSearch } from "./lib/websearch.js";
import { buildSystemPrompt } from "./lib/prompt.js";
import { focusModeById, DEFAULT_MODEL } from "./config.js";
import { focusModes } from "./schema";

const focusModeValidator = v.union(...focusModes.map((m) => v.literal(m)));

/** Flush at most this often while streaming, to bound mutation volume. */
const FLUSH_MS = 120;

/**
 * The single entry point the client calls. Creates the thread + user message,
 * runs web search for the focus mode, then streams the model's answer straight
 * into the assistant message doc. Reactive queries do the rest — the client
 * just watches `messages.listByThread`.
 */
export const ask = action({
  args: {
    threadId: v.optional(v.id("threads")),
    query: v.string(),
    focusMode: focusModeValidator,
    modelId: v.optional(v.string()),
  },
  handler: async (
    ctx,
    args,
  ): Promise<{ threadId: Id<"threads">; messageId: Id<"messages"> }> => {
    const mode = focusModeById(args.focusMode);
    const modelId = args.modelId ?? DEFAULT_MODEL;

    const threadId: Id<"threads"> =
      args.threadId ??
      (await ctx.runMutation(internal.threads.create, {
        title: deriveTitle(args.query),
        focusMode: args.focusMode,
      }));

    await ctx.runMutation(internal.messages.addUser, {
      threadId,
      content: args.query,
    });
    const messageId: Id<"messages"> = await ctx.runMutation(
      internal.messages.createAssistant,
      { threadId },
    );

    try {
      // 1. Search (best-effort; empty array if disabled or it fails).
      const searchQuery = mode.querySuffix
        ? `${args.query} ${mode.querySuffix}`
        : args.query;
      const results = mode.search ? await webSearch(searchQuery) : [];

      await ctx.runMutation(internal.messages.setSources, {
        messageId,
        sources: results.map(({ title, url, snippet, rank }) => ({
          title,
          url,
          snippet,
          rank,
        })),
      });

      // 2. Build conversation context from prior turns.
      const history = await ctx.runQuery(internal.messages.history, { threadId });
      const messages = history
        .filter((m) => m._id !== messageId && m.content.trim().length > 0)
        .map((m) => ({ role: m.role, content: m.content }));

      // 3. Stream the answer, flushing to the doc on a throttle.
      const { textStream } = streamText({
        model: getModel(modelId),
        system: buildSystemPrompt(args.focusMode, results),
        messages,
        temperature: 0.4,
      });

      let full = "";
      let lastFlush = 0;
      for await (const delta of textStream) {
        full += delta;
        const now = Date.now();
        if (now - lastFlush >= FLUSH_MS) {
          lastFlush = now;
          await ctx.runMutation(internal.messages.appendContent, {
            messageId,
            content: full,
          });
        }
      }

      await ctx.runMutation(internal.messages.finalize, {
        messageId,
        content: full,
      });
      await ctx.runMutation(internal.threads.touch, { threadId });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      await ctx.runMutation(internal.messages.fail, { messageId, error: message });
    }

    return { threadId, messageId };
  },
});

function deriveTitle(query: string): string {
  const trimmed = query.trim().replace(/\s+/g, " ");
  return trimmed.length > 60 ? `${trimmed.slice(0, 57)}…` : trimmed;
}
