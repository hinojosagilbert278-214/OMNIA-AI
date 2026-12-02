export type ProviderStatus = "simulated" | "requires_credentials";

export interface Provider {
  id: string;
  name: string;
  status: ProviderStatus;
  /** Only providers with live=false may be served by the M0 chat endpoint. */
  live: boolean;
}

export const PROVIDERS: readonly Provider[] = Object.freeze([
  { id: "omnia-sim", name: "OMNIA Simulated Engine", status: "simulated", live: false },
  { id: "openai", name: "OpenAI", status: "requires_credentials", live: true },
  { id: "anthropic", name: "Anthropic", status: "requires_credentials", live: true },
  { id: "google", name: "Google", status: "requires_credentials", live: true },
]);

export function getProvider(id: string): Provider | undefined {
  return PROVIDERS.find((p) => p.id === id);
}

export function isServable(id: string): boolean {
  const p = getProvider(id);
  return !!p && !p.live && p.status === "simulated";
}
