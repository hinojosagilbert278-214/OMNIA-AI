import { describe, expect, it } from "vitest";
import { MAX_MESSAGE_CHARS, validateChatRequest } from "@/lib/ai/validate";

describe("validateChatRequest", () => {
  it("accepts a valid request and defaults provider", () => {
    expect(validateChatRequest({ message: " hi " })).toEqual({
      ok: true,
      value: { provider: "omnia-sim", message: "hi" },
    });
  });
  it.each([null, [], "x", 5, {}, { message: 1 }, { message: "  " }, { message: "a", extra: 1 }, { message: "a", provider: 3 }])(
    "rejects %j",
    (input) => expect(validateChatRequest(input).ok).toBe(false),
  );
  it("rejects oversized messages", () => {
    expect(validateChatRequest({ message: "a".repeat(MAX_MESSAGE_CHARS + 1) }).ok).toBe(false);
  });
  it("ignores prototype pollution keys as unknown fields", () => {
    expect(validateChatRequest(JSON.parse('{"message":"a","__proto__":{"x":1},"constructor":1}')).ok).toBe(false);
  });
});
