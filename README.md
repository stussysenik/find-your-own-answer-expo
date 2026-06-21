# find your own answer

A **Perplexica-style AI answer engine, native-first** — ask a question, get a
sourced, cited answer searched live and streamed back. Built to feel like native
writing, with one design rule above all: **eliminate UI travel** — asking and
reading happen on a single thumb-reachable surface, no screen hops.

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Monorepo | **Turborepo + pnpm** | `apps/*` + `packages/*` |
| App | **Expo SDK 56 · expo-router · React 19.2 · React Compiler** | cross-platform (iOS/Android/web) from one tree |
| Backend / data | **Convex** | reactive queries = streaming UI for free; end-to-end TypeScript |
| LLM | **Vercel AI SDK → NVIDIA NIM** (AI Gateway optional) | open-weight models (Kimi K2, Llama 3.3, DeepSeek R1, Qwen), keys stay server-side |
| Search | **SearXNG → Tavily → graceful degrade** | Perplexica-style meta-search, pluggable |
| Styling | **Token-based theme** (light/dark) | zero native-config risk on bleeding-edge RN 0.85; shaped so Tamagui/Unistyles can drop in later |

### Why the answer streams without SSE

The Convex action runs search → streams NIM tokens → **patches the assistant
message doc** on a throttle. The client just subscribes to
`messages.listByThread`; reactive re-renders turn DB writes into live token
streaming. No HTTP streaming, no websockets to manage. See
`packages/backend/convex/search.ts`.

## Layout

```
apps/mobile/            Expo app
  src/app/              expo-router routes (index = the surface, history = modal)
  src/components/       composer, focus chips, answer, sources, model picker …
  src/lib/              convex client, UI catalog, types
packages/backend/       Convex
  convex/schema.ts      threads + messages
  convex/search.ts      search → stream → patch (the heart)
  convex/lib/           nim provider · web search · prompt builder
```

## Run it

```bash
pnpm install

# 1. Backend — starts a local anonymous Convex deployment (no login needed)
pnpm backend:dev          # prints a CONVEX_URL like http://127.0.0.1:3212

# 2. Point the app at it (already set for the local default)
#    apps/mobile/.env.local → EXPO_PUBLIC_CONVEX_URL=http://127.0.0.1:3212

# 3. Add a (free) NVIDIA NIM key to the Convex deployment, server-side:
cd packages/backend
npx convex env set NVIDIA_API_KEY nvapi-xxxxxxxx     # https://build.nvidia.com
#   optional: web search
npx convex env set TAVILY_API_KEY tvly-xxxx          # or SEARXNG_URL=...

# 4. App
pnpm --filter mobile ios      # or: android / web
```

Without a key the app still runs — the assistant turn records a friendly
`status: "error"` explaining exactly what to set (graceful degradation, verified).

## Verified

- `pnpm --filter mobile exec tsc --noEmit` — clean
- `expo export --platform ios` — bundles (1710 modules, Hermes)
- Backend pipeline exercised via `convex run` **and** through the live UI
  (Convex reactivity: question → streamed/erroring answer on one surface)

## Roadmap (deferred, intentionally)

- Swap the token theme for **Tamagui** once its RN 0.85 peer support is confirmed
  (the UI is a thin projection of tokens, so this is contained).
- Follow-up turns already work (thread history is fed back to the model).
- Add streaming **stop**, citation tap-to-scroll, and image/video focus modes.
