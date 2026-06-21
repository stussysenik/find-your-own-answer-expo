/**
 * NVIDIA NIM provider for the Vercel AI SDK. NIM speaks the OpenAI wire format,
 * so the openai-compatible provider points straight at it. If an AI Gateway key
 * is present we prefer the gateway (observability + fallbacks); otherwise we go
 * direct to NIM.
 */
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { NIM_BASE_URL, type ModelId } from "../config.js";

export function getModel(modelId: ModelId) {
  const gatewayKey = process.env.AI_GATEWAY_API_KEY;
  if (gatewayKey) {
    const gateway = createOpenAICompatible({
      name: "vercel-gateway",
      baseURL: "https://ai-gateway.vercel.sh/v1",
      apiKey: gatewayKey,
    });
    // Gateway addresses models as "provider/model"; NIM models already carry a
    // vendor prefix, so we namespace under "nim/" for the gateway route.
    return gateway(modelId);
  }

  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    throw new Error(
      "No NVIDIA_API_KEY (or AI_GATEWAY_API_KEY) set. Add one to the Convex " +
        "deployment env: `npx convex env set NVIDIA_API_KEY nvapi-...`",
    );
  }
  const nim = createOpenAICompatible({
    name: "nvidia-nim",
    baseURL: NIM_BASE_URL,
    apiKey,
  });
  return nim(modelId);
}
