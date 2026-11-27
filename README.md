# find your own answer

A native answer engine streams sourced replies onto one thumb-reachable surface.

**Reviewed 2026-11-27** · 2026-06-21 → 2026-06-21 · 4 commits

- **What it is** — Expo app and Convex backend that search the web and stream NIM-generated answers with citations
- **Focus** — removing screen hops between asking a question and reading its sources
- **Learning outcome** — turning reactive database writes into token streaming without SSE or WebSockets
- **Innovation** — a Convex action patches the assistant message on a throttle; `messages.listByThread` does the streaming
- **Build** — one-day build, 4 commits

## Screenshots / evidence

No captured visual surface — only Expo template assets are committed.

## Run

```sh
pnpm install
pnpm backend:dev
cd packages/backend
npx convex env set NVIDIA_API_KEY nvapi-xxxxxxxx
pnpm --filter mobile ios
```

## Details

- Search falls back from SearXNG to Tavily to graceful degradation; keys stay server-side
- Without a NIM key the assistant turn records an `error` status naming the missing variable
