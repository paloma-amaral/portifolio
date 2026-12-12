import { AGREGO } from "@/lib/content";

export function AgregoSection() {
  return (
    <section id="agrego" aria-labelledby="titulo-agrego" className="section">
      <div className="wrap sec">
        <h2 id="titulo-agrego" className="h2">
          O que agrego
        </h2>
        <ul className="grid gap-x-12 gap-y-7 sm:grid-cols-2">
          {AGREGO.map((a) => (
            <li key={a.title} className="border-t border-[var(--border)] pt-4">
              <h3 className="font-semibold">{a.title}</h3>
              <p className="mt-1.5 text-[var(--text-2)]">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
