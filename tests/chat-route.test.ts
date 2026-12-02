import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/chat/route";
import { isServable } from "@/lib/ai/providers";

const post = (body: string, headers: Record<string, string> = { "content-type": "application/json" }) =>
  POST(new Request("http://localhost/api/chat", { method: "POST", body, headers }));

describe("POST /api/chat", () => {
  beforeEach(() => vi.stubEnv("OMNIA_SIMULATION_ENABLED", "true"));
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("is disabled by default", async () => {
    vi.stubEnv("OMNIA_SIMULATION_ENABLED", "");
    expect((await post('{"message":"hi"}')).status).toBe(503);
  });
  it("returns a simulated reply with no-store caching and makes no network calls", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const res = await post('{"message":"hello"}');
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect((await res.json()).simulated).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
  it.each(["openai", "anthropic", "google"])("refuses live provider %s", async (p) => {
    const res = await post(JSON.stringify({ provider: p, message: "hi" }));
    expect(res.status).toBe(403);
    expect(isServable(p)).toBe(false);
  });
  it("rejects unknown providers, malformed JSON, wrong content type and oversize bodies", async () => {
    expect((await post('{"provider":"evil","message":"hi"}')).status).toBe(400);
    expect((await post("{nope")).status).toBe(400);
    expect((await post('{"message":"hi"}', { "content-type": "text/plain" })).status).toBe(415);
    expect((await post(JSON.stringify({ message: "a".repeat(20000) }))).status).toBe(413);
  });
  it("rejects GET", () => expect(GET().status).toBe(405));
});
