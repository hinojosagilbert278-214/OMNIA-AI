export const MAX_BODY_BYTES = 8 * 1024;
export const MAX_MESSAGE_CHARS = 4000;

export interface ChatRequest {
  provider: string;
  message: string;
}

export type ValidationResult =
  | { ok: true; value: ChatRequest }
  | { ok: false; error: string };

export function validateChatRequest(input: unknown): ValidationResult {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, error: "Body must be a JSON object." };
  }
  const obj = input as Record<string, unknown>;
  const allowed = new Set(["provider", "message"]);
  if (Object.keys(obj).some((k) => !allowed.has(k))) {
    return { ok: false, error: "Unknown fields are not allowed." };
  }
  const provider = obj.provider ?? "omnia-sim";
  if (typeof provider !== "string" || provider.length > 64) {
    return { ok: false, error: "Invalid provider." };
  }
  if (typeof obj.message !== "string") {
    return { ok: false, error: "Message must be a string." };
  }
  const message = obj.message.trim();
  if (message.length === 0) return { ok: false, error: "Message is empty." };
  if (message.length > MAX_MESSAGE_CHARS) {
    return { ok: false, error: "Message is too long." };
  }
  return { ok: true, value: { provider, message } };
}
