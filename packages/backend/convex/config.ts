/**
 * Model registry + focus-mode behaviour. Plain data so both the action and the
 * client can reason about it. NVIDIA NIM is OpenAI-compatible, so every model
 * here is addressed by its NIM model id.
 */

export type ModelId = string;

export interface ModelDef {
  /** NIM model id, e.g. "moonshotai/kimi-k2-instruct". */
  id: ModelId;
  /** Friendly label for the UI picker. */
  label: string;
  /** Short tagline shown under the label. */
  blurb: string;
}

/** Free / open-weight models hosted on NVIDIA NIM (build.nvidia.com). */
export const MODELS: ModelDef[] = [
  {
    id: "moonshotai/kimi-k2-instruct",
    label: "Kimi K2",
    blurb: "Moonshot · strong reasoning, long context",
  },
  {
    id: "meta/llama-3.3-70b-instruct",
    label: "Llama 3.3 70B",
    blurb: "Meta · reliable all-rounder",
  },
  {
    id: "deepseek-ai/deepseek-r1",
    label: "DeepSeek R1",
    blurb: "DeepSeek · deliberate, shows its work",
  },
  {
    id: "qwen/qwen2.5-72b-instruct",
    label: "Qwen 2.5 72B",
    blurb: "Alibaba · fast, multilingual",
  },
];

export const DEFAULT_MODEL: ModelId = MODELS[0].id;

export const NIM_BASE_URL = "https://integrate.api.nvidia.com/v1";

export type FocusMode = "all" | "academic" | "writing" | "youtube" | "reddit";

export interface FocusModeDef {
  id: FocusMode;
  label: string;
  /** Emoji used as a lightweight inline icon (no asset pipeline needed). */
  glyph: string;
  /** Whether this mode runs a web search before answering. */
  search: boolean;
  /** Appended to the search query to bias results (site filters etc.). */
  querySuffix?: string;
  /** Steers the system prompt. */
  persona: string;
}

export const FOCUS_MODES: FocusModeDef[] = [
  {
    id: "all",
    label: "All",
    glyph: "🌐",
    search: true,
    persona: "a sharp research assistant searching the whole web",
  },
  {
    id: "academic",
    label: "Academic",
    glyph: "🎓",
    search: true,
    querySuffix: "site:arxiv.org OR site:semanticscholar.org OR research paper",
    persona:
      "a meticulous academic assistant who prioritises peer-reviewed and primary sources",
  },
  {
    id: "writing",
    label: "Writing",
    glyph: "✍️",
    search: false,
    persona:
      "a thoughtful writing assistant — you do not need the web, just write well",
  },
  {
    id: "youtube",
    label: "YouTube",
    glyph: "▶️",
    search: true,
    querySuffix: "site:youtube.com",
    persona: "a guide who finds and summarises the most useful videos",
  },
  {
    id: "reddit",
    label: "Reddit",
    glyph: "💬",
    search: true,
    querySuffix: "site:reddit.com",
    persona:
      "a guide who surfaces real human opinions and discussion from communities",
  },
];

export function focusModeById(id: FocusMode): FocusModeDef {
  return FOCUS_MODES.find((m) => m.id === id) ?? FOCUS_MODES[0];
}
