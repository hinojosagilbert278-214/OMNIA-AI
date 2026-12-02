import CommandCenter from "@/components/CommandCenter";
import { PROVIDERS } from "@/lib/ai/providers";

export default function Home() {
  return (
    <main>
      <h1>OMNIA AI</h1>
      <p className="tag">One Intelligence. Multiple Engines.</p>
      <CommandCenter />
      <section className="card" aria-label="Providers">
        <h2>Model providers</h2>
        <ul>
          {PROVIDERS.map((p) => (
            <li key={p.id}>
              {p.name} <span className="badge">{p.status.replace("_", " ")}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
