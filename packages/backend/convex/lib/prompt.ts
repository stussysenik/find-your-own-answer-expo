/**
 * Builds the answer-engine system prompt. Mirrors Perplexica's approach: give
 * the model numbered context blocks and require inline [n] citations so the UI
 * can link answers back to sources.
 */
import { focusModeById, type FocusMode } from "../config.js";
import type { WebResult } from "./websearch.js";

export function buildSystemPrompt(
  focusMode: FocusMode,
  results: WebResult[],
): string {
  const mode = focusModeById(focusMode);

  const base = [
    `You are ${mode.persona}.`,
    "Answer the user's question clearly and concisely in well-structured Markdown.",
    "Lead with the direct answer, then add supporting detail. Use short paragraphs and bullet lists where helpful.",
  ];

  if (results.length === 0) {
    base.push(
      mode.search
        ? "No web results were available, so answer from your own knowledge and say so briefly if the question needs fresh data."
        : "Answer directly from your own capabilities.",
    );
    return base.join("\n");
  }

  const context = results
    .map(
      (r) =>
        `[${r.rank}] ${r.title}\nURL: ${r.url}${r.snippet ? `\n${r.snippet}` : ""}`,
    )
    .join("\n\n");

  base.push(
    "Use ONLY the numbered context below as your factual source.",
    "Cite every claim inline with bracketed numbers like [1] or [2][3] that map to the context items.",
    "Do not invent citations. If the context does not cover something, say so.",
    "",
    "Context:",
    context,
  );
  return base.join("\n");
}
