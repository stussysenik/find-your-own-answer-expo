/**
 * Pluggable web search. Perplexica uses SearXNG; we keep that as the first
 * choice, fall back to Tavily, and otherwise degrade gracefully to no sources
 * (the answer becomes a pure-LLM response). Everything here is fetch-only so it
 * runs in Convex's default runtime.
 */

export interface WebResult {
  title: string;
  url: string;
  snippet?: string;
  rank: number;
}

const MAX_RESULTS = 6;

export async function webSearch(query: string): Promise<WebResult[]> {
  const searxng = process.env.SEARXNG_URL?.replace(/\/$/, "");
  const tavily = process.env.TAVILY_API_KEY;

  try {
    if (searxng) return await searchSearxng(searxng, query);
    if (tavily) return await searchTavily(tavily, query);
  } catch (err) {
    // Search is best-effort; never let it sink the whole answer.
    console.error("web search failed:", err);
  }
  return [];
}

async function searchSearxng(base: string, query: string): Promise<WebResult[]> {
  const url = `${base}/search?q=${encodeURIComponent(query)}&format=json&safesearch=1`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`searxng ${res.status}`);
  const data = (await res.json()) as { results?: Array<Record<string, unknown>> };
  return (data.results ?? [])
    .slice(0, MAX_RESULTS)
    .map((r, i) => ({
      title: String(r.title ?? r.url ?? "Untitled"),
      url: String(r.url ?? ""),
      snippet: typeof r.content === "string" ? r.content : undefined,
      rank: i + 1,
    }))
    .filter((r) => r.url);
}

async function searchTavily(apiKey: string, query: string): Promise<WebResult[]> {
  const res = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: apiKey,
      query,
      max_results: MAX_RESULTS,
      search_depth: "basic",
    }),
  });
  if (!res.ok) throw new Error(`tavily ${res.status}`);
  const data = (await res.json()) as {
    results?: Array<{ title?: string; url?: string; content?: string }>;
  };
  return (data.results ?? [])
    .slice(0, MAX_RESULTS)
    .map((r, i) => ({
      title: r.title ?? r.url ?? "Untitled",
      url: r.url ?? "",
      snippet: r.content,
      rank: i + 1,
    }))
    .filter((r) => r.url);
}
