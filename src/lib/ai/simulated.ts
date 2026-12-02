export interface SimulatedReply {
  provider: "omnia-sim";
  simulated: true;
  reply: string;
}

/** Deterministic, offline engine. Makes no network calls and reads no credentials. */
export function simulatedReply(message: string): SimulatedReply {
  const preview = message.length > 120 ? `${message.slice(0, 120)}…` : message;
  return {
    provider: "omnia-sim",
    simulated: true,
    reply: `[SIMULATED] OMNIA received: "${preview}". No live AI model was used.`,
  };
}
