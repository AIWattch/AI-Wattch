import { ModelInfo } from "../shared/types";

// export const LLM_MODELS: ModelInfo[] = [
//   {
//     modelName: "GPT-5.4",
//     detectionName: "5.4,5.4 Thinking,5.4 Instant,5.4 Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5.4",
//   },
//   {
//     modelName: "GPT-5.3",
//     detectionName: "5.3,5.3 Thinking,5.3 Instant,5.3 Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5.3-chat-latest",
//   },
//   {
//     modelName: "GPT-5.2",
//     detectionName: "5.2,5.2 Thinking,5.2 Instant,5.2 Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5.2",
//   },
//   {
//     modelName: "GPT-5.1",
//     detectionName: "5.1,5.1 Thinking,5.1 Instant,5.1 Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5.1",
//   },
//   {
//     modelName: "GPT-5",
//     detectionName: "5,5 Thinking,5 Instant,5 Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5",
//   },
//   {
//     modelName: "GPT-4.1",
//     detectionName: "4.1,4.1 Thinking,4.1 Instant,4.1 Pro",
//     platform: "chatgpt",
//     modelId: "gpt-4.1",
//   },
//   {
//     modelName: "GPT-4.1 Mini",
//     detectionName: "4.1 Mini",
//     platform: "chatgpt",
//     modelId: "gpt-4.1-mini",
//   },
//   {
//     modelName: "GPT-4",
//     detectionName: "4,4 Thinking,4 Instant,4 Pro",
//     platform: "chatgpt",
//     modelId: "gpt-4-0125-preview",
//   },
//   {
//     modelName: "GPT-4o",
//     detectionName: "4o,4o Thinking,4o Instant,4o Pro",
//     platform: "chatgpt",
//     modelId: "gpt-4o",
//   },
//   {
//     modelName: "GPT-4o Mini",
//     detectionName: "4o Mini",
//     platform: "chatgpt",
//     modelId: "gpt-4o-mini",
//   },
//   {
//     modelName: "Gemini 3 Flash",
//     detectionName: "Gemini 3 Flash",
//     platform: "gemini",
//     modelId: "gemini-3-flash-preview",
//   },
//   {
//     modelName: "Gemini 2.0 Flash",
//     detectionName: "Gemini 2.0 Flash",
//     platform: "gemini",
//     modelId: "gemini-2.0-flash",
//   },
//   {
//     modelName: "Gemini 2.0 Flash 001",
//     detectionName: "Gemini 2.0 Flash",
//     platform: "gemini",
//     modelId: "gemini-2.0-flash-001",
//   },
//   {
//     modelName: "Gemini 2.0 Flash-Lite",
//     detectionName: "Gemini 2.0 Flash-Lite",
//     platform: "gemini",
//     modelId: "gemini-2.0-flash-lite",
//   },
//   {
//     modelName: "Gemini 2.0 Flash-Lite 001",
//     detectionName: "Gemini 2.0 Flash-Lite",
//     platform: "gemini",
//     modelId: "gemini-2.0-flash-lite-001",
//   },
//   {
//     modelName: "Gemini 2.5 Pro",
//     detectionName: "Gemini 2.5 Pro",
//     platform: "gemini",
//     modelId: "gemini-2.5-pro",
//   },
//   {
//     modelName: "Gemini 2.5 Flash",
//     detectionName: "Gemini 2.5 Flash",
//     platform: "gemini",
//     modelId: "gemini-2.5-flash",
//   },
//   {
//     modelName: "Gemini 2.5 Flash-Lite",
//     detectionName: "Gemini 2.5 Flash-Lite",
//     platform: "gemini",
//     modelId: "gemini-2.5-flash-lite",
//   },
//   {
//     modelName: "Gemini 3.1 Flash-Lite Preview",
//     detectionName: "Gemini 3.1 Flash-Lite Preview",
//     platform: "gemini",
//     modelId: "gemini-3.1-flash-lite-preview",
//   },
//   {
//     modelName: "Gemini 3.1 Pro",
//     detectionName: "Gemini 3.1 Pro",
//     platform: "gemini",
//     modelId: "gemini-3.1-pro-preview",
//   },

//   {
//     modelName: "Gemini 3 Pro Preview",
//     detectionName: "Gemini 3 Pro Preview",
//     platform: "gemini",
//     modelId: "gemini-3-pro-preview",
//   },
//   {
//     modelName: "Claude Sonnet 4.6",
//     detectionName: "Sonnet 4.6",
//     platform: "claude",
//     modelId: "claude-sonnet-4-6",
//   },
//   {
//     modelName: "Claude Opus 4.6",
//     detectionName: "Opus 4.6",
//     platform: "claude",
//     modelId: "claude-opus-4-6",
//   },
//   {
//     modelName: "Claude Opus 4.5",
//     detectionName: "Opus 4.5",
//     platform: "claude",
//     modelId: "claude-opus-4-5",
//   },
//   {
//     modelName: "Claude Haiku 4.5",
//     detectionName: "Haiku 4.5",
//     platform: "claude",
//     modelId: "claude-haiku-4-5",
//   },
//   {
//     modelName: "Claude Sonnet 4.5",
//     detectionName: "Sonnet 4.5",
//     platform: "claude",
//     modelId: "claude-sonnet-4-5",
//   },
//   {
//     modelName: "Claude Opus 4.1",
//     detectionName: "Opus 4.1",
//     platform: "claude",
//     modelId: "claude-opus-4-1",
//   },
//   {
//     modelName: "Claude Opus 4",
//     detectionName: "Opus 4",
//     platform: "claude",
//     modelId: "claude-opus-4-0",
//   },
//   {
//     modelName: "Claude Sonnet 4",
//     detectionName: "Sonnet 4",
//     platform: "claude",
//     modelId: "claude-sonnet-4-0",
//   },
//   {
//     modelName: "Claude Opus 3",
//     detectionName: "Opus 3",
//     platform: "claude",
//     modelId: "claude-opus-3",
//   },
//   {
//     modelName: "GPT-5 Pro",
//     detectionName: "5 Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5-pro",
//   },
//   {
//     modelName: "GPT-5 Mini",
//     detectionName: "5 Mini",
//     platform: "chatgpt",
//     modelId: "gpt-5-mini",
//   },
//   {
//     modelName: "GPT-5 Nano",
//     detectionName: "5 Nano",
//     platform: "chatgpt",
//     modelId: "gpt-5-nano",
//   },
//   {
//     modelName: "GPT-5.2 Pro",
//     detectionName: "5.2 Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5.2-pro",
//   },
//   {
//     modelName: "GPT-5.4 Pro",
//     detectionName: "5.4 Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5.4-pro",
//   },
//   {
//     modelName: "GPT-5.4 Mini",
//     detectionName: "5.4 Mini",
//     platform: "chatgpt",
//     modelId: "gpt-5.4-mini",
//   },
//   {
//     modelName: "GPT-5.4 Nano",
//     detectionName: "5.4 Nano",
//     platform: "chatgpt",
//     modelId: "gpt-5.4-nano",
//   },
//   {
//     modelName: "GPT-5.1-Codex-Max",
//     detectionName:
//       "5.1-Codex-Max,5.1-Codex-Max Thinking,5.1-Codex-Max Instant,5.1-Codex-Max Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5.1-codex-max",
//   },
//   {
//     modelName: "GPT-5.1-Codex-Mini",
//     detectionName:
//       "5.1-Codex-Mini,5.1-Codex-Mini Thinking,5.1-Codex-Mini Instant,5.1-Codex-Mini Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5.1-codex-mini",
//   },
//   {
//     modelName: "GPT-5.1-Codex",
//     detectionName:
//       "5.1-Codex,5.1-Codex Thinking,5.1-Codex Instant,5.1-Codex Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5.1-codex",
//   },
//   {
//     modelName: "GPT-5 Codex",
//     detectionName: "GPT-5 Codex",
//     platform: "chatgpt",
//     modelId: "gpt-5-codex",
//   },
//   {
//     modelName: "GPT-5.2-Codex",
//     detectionName:
//       "5.2-Codex,5.2-Codex Thinking,5.2-Codex Instant,5.2-Codex Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5.2-codex",
//   },
//   {
//     modelName: "GPT-5.3-Codex",
//     detectionName:
//       "5.3-Codex,5.3-Codex Thinking,5.3-Codex Instant,5.3-Codex Pro",
//     platform: "chatgpt",
//     modelId: "gpt-5.3-codex",
//   },
// ];

export const LLM_MODELS: ModelInfo[] = [
  {
    modelName: "GPT-5.5",
    detectionName: "5.5,5.5 Thinking,5.5 Instant,5.5 Pro",
    platform: "chatgpt",
    modelId: "gpt-5.5",
  },
  {
    modelName: "GPT-6.3 Astra",
    detectionName: "6.3 Astra",
    platform: "chatgpt",
    modelId: "gpt-6.3-astra",
  },
  {
    modelName: "GPT-5.6 Sol Pro",
    detectionName: "5.6 Pro",
    platform: "chatgpt",
    modelId: "gpt-5.6-sol-pro",
  },
  {
    modelName: "GPT-5.6 Sol",
    detectionName:
      "5.6,5.6 Thinking,5.6 Instant,5.6 Medium,5.6 High,5.6 Extra High",
    platform: "chatgpt",
    modelId: "gpt-5.6-sol",
  },
  {
    modelName: "GPT-5.5 Pro",
    detectionName: "GPT-5.5 Pro",
    platform: "chatgpt",
    modelId: "gpt-5.5-pro",
  },
  {
    modelName: "GPT-5.4 Pro",
    detectionName: "GPT-5.4 Pro",
    platform: "chatgpt",
    modelId: "gpt-5.4-pro",
  },
  {
    modelName: "GPT-5.4 Mini",
    detectionName: "GPT-5.4 Mini",
    platform: "chatgpt",
    modelId: "gpt-5.4-mini",
  },
  {
    modelName: "GPT-5.4 Nano",
    detectionName: "GPT-5.4 Nano",
    platform: "chatgpt",
    modelId: "gpt-5.4-nano",
  },
  {
    modelName: "GPT-5.4",
    detectionName: "5.4,5.4 Thinking,5.4 Instant,5.4 Pro",
    platform: "chatgpt",
    modelId: "gpt-5.4",
  },
  {
    modelName: "GPT-5.3-Codex",
    detectionName:
      "5.3-Codex,5.3-Codex Thinking,5.3-Codex Instant,5.3-Codex Pro",
    platform: "chatgpt",
    modelId: "gpt-5.3-codex",
  },
  {
    modelName: "GPT-5.3",
    detectionName: "5.3,5.3 Thinking,5.3 Instant,5.3 Pro",
    platform: "chatgpt",
    modelId: "gpt-5.3-chat-latest",
  },
  {
    modelName: "GPT-5.2-Codex",
    detectionName:
      "5.2-Codex,5.2-Codex Thinking,5.2-Codex Instant,5.2-Codex Pro",
    platform: "chatgpt",
    modelId: "gpt-5.2-codex",
  },
  {
    modelName: "GPT-5.2 Pro",
    detectionName: "GPT-5.2 Pro",
    platform: "chatgpt",
    modelId: "gpt-5.2-pro",
  },
  {
    modelName: "GPT-5.2",
    detectionName: "5.2,5.2 Thinking,5.2 Instant,5.2 Pro",
    platform: "chatgpt",
    modelId: "gpt-5.2",
  },
  {
    modelName: "GPT-5 Codex",
    detectionName: "GPT-5 Codex",
    platform: "chatgpt",
    modelId: "gpt-5-codex",
  },
  {
    modelName: "GPT-5.1-Codex-Max",
    detectionName:
      "5.1-Codex-Max,5.1-Codex-Max Thinking,5.1-Codex-Max Instant,5.1-Codex-Max Pro",
    platform: "chatgpt",
    modelId: "gpt-5.1-codex-max",
  },
  {
    modelName: "GPT-5.1-Codex-Mini",
    detectionName:
      "5.1-Codex-Mini,5.1-Codex-Mini Thinking,5.1-Codex-Mini Instant,5.1-Codex-Mini Pro",
    platform: "chatgpt",
    modelId: "gpt-5.1-codex-mini",
  },
  {
    modelName: "GPT-5.1-Codex",
    detectionName:
      "5.1-Codex,5.1-Codex Thinking,5.1-Codex Instant,5.1-Codex Pro",
    platform: "chatgpt",
    modelId: "gpt-5.1-codex",
  },
  {
    modelName: "GPT-5.1",
    detectionName: "5.1,5.1 Thinking,5.1 Instant,5.1 Pro",
    platform: "chatgpt",
    modelId: "gpt-5.1",
  },
  {
    modelName: "GPT-5 Pro",
    detectionName: "GPT-5 Pro",
    platform: "chatgpt",
    modelId: "gpt-5-pro",
  },
  {
    modelName: "GPT-5 Mini",
    detectionName: "GPT-5 Mini",
    platform: "chatgpt",
    modelId: "gpt-5-mini",
  },
  {
    modelName: "GPT-5 Nano",
    detectionName: "GPT-5 Nano",
    platform: "chatgpt",
    modelId: "gpt-5-nano",
  },
  {
    modelName: "GPT-5",
    detectionName: "5,5 Thinking,5 Instant,5 Pro",
    platform: "chatgpt",
    modelId: "gpt-5",
  },
  {
    modelName: "GPT-4.1 Mini",
    detectionName: "GPT-4.1 Mini",
    platform: "chatgpt",
    modelId: "gpt-4.1-mini",
  },
  {
    modelName: "GPT-4.1",
    detectionName: "4.1,4.1 Thinking,4.1 Instant,4.1 Pro",
    platform: "chatgpt",
    modelId: "gpt-4.1",
  },
  {
    modelName: "GPT-4o Mini",
    detectionName: "GPT-4o Mini",
    platform: "chatgpt",
    modelId: "gpt-4o-mini",
  },
  {
    modelName: "GPT-4o",
    detectionName: "4o,4o Thinking,4o Instant,4o Pro",
    platform: "chatgpt",
    modelId: "gpt-4o",
  },
  {
    modelName: "GPT-4",
    detectionName: "4,4 Thinking,4 Instant,4 Pro",
    platform: "chatgpt",
    modelId: "gpt-4-0125-preview",
  },
  {
    modelName: "Claude Sonnet 4.6",
    detectionName: "Sonnet 4.6",
    platform: "claude",
    modelId: "claude-sonnet-4-6",
  },
  {
    modelName: "Claude Opus 5.6",
    detectionName: "Opus 5.6",
    platform: "claude",
    modelId: "claude-opus-5-6",
  },
  {
    modelName: "Claude Sonnet 5.6",
    detectionName: "Sonnet 5.6",
    platform: "claude",
    modelId: "claude-sonnet-5-6",
  },
  {
    modelName: "Claude Fable 5.2",
    detectionName: "Fable 5.2",
    platform: "claude",
    modelId: "claude-fable-5-2",
  },
  {
    modelName: "Claude Haiku 5.5",
    detectionName: "Haiku 5.5",
    platform: "claude",
    modelId: "claude-haiku-5-5",
  },
  {
    modelName: "Claude Sonnet 5.5",
    detectionName: "Sonnet 5.5",
    platform: "claude",
    modelId: "claude-sonnet-5.5",
  },
  {
    modelName: "Claude Opus 5.5",
    detectionName: "Opus 5.5",
    platform: "claude",
    modelId: "claude-opus-5.5",
  },
  {
    modelName: "Claude Fable 5.1",
    detectionName: "Fable 5.1",
    platform: "claude",
    modelId: "claude-fable-5.1",
  },
  {
    modelName: "Claude Sonnet 5",
    detectionName: "Sonnet 5",
    platform: "claude",
    modelId: "claude-sonnet-5",
  },
  {
    modelName: "Claude Opus 5",
    detectionName: "Opus 5",
    platform: "claude",
    modelId: "claude-opus-5",
  },
  {
    modelName: "Claude Fable 5",
    detectionName: "Fable 5",
    platform: "claude",
    modelId: "claude-fable-5",
  },
  {
    modelName: "Claude Opus 4.8",
    detectionName: "Opus 4.8",
    platform: "claude",
    modelId: "claude-opus-4.8",
  },
  {
    modelName: "Claude Opus 4.7",
    detectionName: "Opus 4.7",
    platform: "claude",
    modelId: "claude-opus-4-7",
  },
  {
    modelName: "Claude Opus 4.6",
    detectionName: "Opus 4.6",
    platform: "claude",
    modelId: "claude-opus-4-6",
  },
  {
    modelName: "Claude Opus 4.5",
    detectionName: "Opus 4.5",
    platform: "claude",
    modelId: "claude-opus-4-5",
  },
  {
    modelName: "Claude Sonnet 4.5",
    detectionName: "Sonnet 4.5",
    platform: "claude",
    modelId: "claude-sonnet-4-5",
  },
  {
    modelName: "Claude Haiku 4.5",
    detectionName: "Haiku 4.5",
    platform: "claude",
    modelId: "claude-haiku-4-5",
  },
  {
    modelName: "Claude Opus 4.1",
    detectionName: "Opus 4.1",
    platform: "claude",
    modelId: "claude-opus-4-1",
  },
  {
    modelName: "Claude Opus 4",
    detectionName: "Opus 4",
    platform: "claude",
    modelId: "claude-opus-4-0",
  },
  {
    modelName: "Claude Sonnet 4",
    detectionName: "Sonnet 4",
    platform: "claude",
    modelId: "claude-sonnet-4-0",
  },
  {
    modelName: "Claude Opus 3",
    detectionName: "Opus 3",
    platform: "claude",
    modelId: "claude-opus-3",
  },
  {
    modelName: "Gemini 3.5 Flash",
    detectionName: "Gemini 3.5 Flash",
    platform: "gemini",
    modelId: "gemini-3.5-flash",
  },
  {
    modelName: "Gemini Helium",
    detectionName: "Helium",
    platform: "gemini",
    modelId: "gemini-helium",
  },
  {
    modelName: "Gemini 4 Hydrogen",
    detectionName: "Hydrogen",
    platform: "gemini",
    modelId: "gemini-4-hydrogen",
  },
  {
    modelName: "Gemini 4 Neon",
    detectionName: "Neon",
    platform: "gemini",
    modelId: "gemini-4-neon",
  },
  {
    modelName: "Gemini 4 Carbon",
    detectionName: "Carbon",
    platform: "gemini",
    modelId: "gemini-4-carbon",
  },
  {
    modelName: "Gemini 4 Argon",
    detectionName: "Argon",
    platform: "gemini",
    modelId: "gemini-4-argon",
  },
  {
    modelName: "Gemini 3.8 Flash",
    detectionName: "Flash",
    platform: "gemini",
    modelId: "gemini-3.8-flash",
  },
  {
    modelName: "Gemini 3.7 Flash",
    detectionName: "Flash",
    platform: "gemini",
    modelId: "gemini-3.7-flash",
  },
  {
    modelName: "Gemini 3.6 Flash",
    detectionName: "Flash",
    platform: "gemini",
    modelId: "gemini-3.6-flash",
  },
  {
    modelName: "Gemini 3.6 Thinking",
    detectionName: "Thinking",
    platform: "gemini",
    modelId: "gemini-3.6-thinking",
  },
  {
    modelName: "Gemini 3.5 Flash-Lite",
    detectionName: "Flash-Lite",
    platform: "gemini",
    modelId: "gemini-3.5-flash-lite",
  },

  {
    modelName: "Gemini 3.1 Pro",
    detectionName: "Pro",
    platform: "gemini",
    modelId: "gemini-3.1-pro-preview",
  },
  {
    modelName: "Gemini 3.1 Flash-Lite Preview",
    detectionName: "Gemini 3.1 Flash-Lite Preview",
    platform: "gemini",
    modelId: "gemini-3.1-flash-lite-preview",
  },
  {
    modelName: "Gemini 3 Pro Preview",
    detectionName: "Gemini 3 Pro Preview",
    platform: "gemini",
    modelId: "gemini-3-pro-preview",
  },
  {
    modelName: "Gemini 3 Flash",
    detectionName: "Gemini 3 Flash",
    platform: "gemini",
    modelId: "gemini-3-flash-preview",
  },
  {
    modelName: "Gemini 2.5 Pro",
    detectionName: "Gemini 2.5 Pro",
    platform: "gemini",
    modelId: "gemini-2.5-pro",
  },
  {
    modelName: "Gemini 2.5 Flash",
    detectionName: "Gemini 2.5 Flash",
    platform: "gemini",
    modelId: "gemini-2.5-flash",
  },
  {
    modelName: "Gemini 2.5 Flash-Lite",
    detectionName: "Gemini 2.5 Flash-Lite",
    platform: "gemini",
    modelId: "gemini-2.5-flash-lite",
  },
  {
    modelName: "Gemini 2.0 Flash",
    detectionName: "Gemini 2.0 Flash",
    platform: "gemini",
    modelId: "gemini-2.0-flash",
  },
  {
    modelName: "Gemini 2.0 Flash",
    detectionName: "Gemini 2.0 Flash",
    platform: "gemini",
    modelId: "gemini-2.0-flash-001",
  },
  {
    modelName: "Gemini 2.0 Flash-Lite",
    detectionName: "Gemini 2.0 Flash-Lite",
    platform: "gemini",
    modelId: "gemini-2.0-flash-lite",
  },
  {
    modelName: "Gemini 2.0 Flash-Lite",
    detectionName: "Gemini 2.0 Flash-Lite",
    platform: "gemini",
    modelId: "gemini-2.0-flash-lite-001",
  },
] as const;

export const getDefaultModel = (platform?: "chatgpt" | "claude" | "gemini") => {
  if (platform === "chatgpt")
    return LLM_MODELS.find((m) => m.platform === "chatgpt")!;
  if (platform === "gemini")
    return LLM_MODELS.find((m) => m.platform === "gemini")!;
  return LLM_MODELS.find((m) => m.platform === "claude")!;
};

export const getAllModelsByPlatform = (
  platform: "chatgpt" | "claude" | "gemini",
) => {
  return LLM_MODELS.filter((model) => model.platform === platform);
};

// export const DEFAULT_DETECTION_MODEL = {
//   chatgpt: LLM_MODELS[1],
//   claude: LLM_MODELS[22],
//   gemini: LLM_MODELS[10],
// };

export const DEFAULT_DETECTION_MODEL = {
  chatgpt: LLM_MODELS.find((m) => m.platform === "chatgpt")!,
  claude: LLM_MODELS.find((m) => m.platform === "claude")!,
  gemini: LLM_MODELS.find((m) => m.platform === "gemini")!,
} as const;

export const DEFAULT_TOKEN_ESTIMATION = {
  factor: 4, // 4 characters per token
  baseTokens: 10, // base tokens per request
};
