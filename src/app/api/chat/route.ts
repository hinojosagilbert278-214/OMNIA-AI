import { NextResponse } from "next/server";
import { getProvider, isServable } from "@/lib/ai/providers";
import { simulatedReply } from "@/lib/ai/simulated";
import { MAX_BODY_BYTES, validateChatRequest } from "@/lib/ai/validate";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

function json(body: unknown, status: number) {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

export async function POST(request: Request) {
  if (process.env.OMNIA_SIMULATION_ENABLED !== "true") {
    return json({ error: "Simulation endpoint is disabled." }, 503);
  }
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json({ error: "Content-Type must be application/json." }, 415);
  }
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > MAX_BODY_BYTES) return json({ error: "Payload too large." }, 413);

  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) {
    return json({ error: "Payload too large." }, 413);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return json({ error: "Malformed JSON." }, 400);
  }
  const result = validateChatRequest(parsed);
  if (!result.ok) return json({ error: result.error }, 400);

  const { provider, message } = result.value;
  if (!getProvider(provider)) return json({ error: "Unknown provider." }, 400);
  if (!isServable(provider)) {
    return json({ error: "Provider is not available in this build." }, 403);
  }
  return json(simulatedReply(message), 200);
}

export function GET() {
  return json({ error: "Method not allowed." }, 405);
}
