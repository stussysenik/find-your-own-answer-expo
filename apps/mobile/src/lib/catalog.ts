/**
 * UI-facing catalog of focus modes and models. The *behaviour* of each lives
 * server-side in packages/backend/convex/config.ts (search on/off, prompts,
 * query suffixes); the client only needs ids + labels for the pickers. Keep the
 * ids here identical to the backend.
 */

export type FocusMode = 'all' | 'academic' | 'writing' | 'youtube' | 'reddit';

export interface FocusModeUI {
  id: FocusMode;
  label: string;
  glyph: string;
}

export const FOCUS_MODES: FocusModeUI[] = [
  { id: 'all', label: 'All', glyph: '🌐' },
  { id: 'academic', label: 'Academic', glyph: '🎓' },
  { id: 'writing', label: 'Writing', glyph: '✍️' },
  { id: 'youtube', label: 'YouTube', glyph: '▶️' },
  { id: 'reddit', label: 'Reddit', glyph: '💬' },
];

export interface ModelUI {
  id: string;
  label: string;
  blurb: string;
}

export const MODELS: ModelUI[] = [
  { id: 'moonshotai/kimi-k2-instruct', label: 'Kimi K2', blurb: 'Moonshot · long context' },
  { id: 'meta/llama-3.3-70b-instruct', label: 'Llama 3.3 70B', blurb: 'Meta · all-rounder' },
  { id: 'deepseek-ai/deepseek-r1', label: 'DeepSeek R1', blurb: 'Deliberate reasoner' },
  { id: 'qwen/qwen2.5-72b-instruct', label: 'Qwen 2.5 72B', blurb: 'Fast · multilingual' },
];

export const DEFAULT_MODEL = MODELS[0].id;

export const SUGGESTIONS: { glyph: string; text: string; focus: FocusMode }[] = [
  { glyph: '🛰️', text: 'What launched on the latest SpaceX mission?', focus: 'all' },
  { glyph: '🧠', text: 'Explain transformers like I have 5 minutes', focus: 'writing' },
  { glyph: '📄', text: 'Recent papers on retrieval-augmented generation', focus: 'academic' },
  { glyph: '🍿', text: 'Best videos to learn Blender from scratch', focus: 'youtube' },
];
