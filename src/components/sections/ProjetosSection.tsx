import { PROJECTS } from "@/lib/content";

export function ProjetosSection() {
  return (
    <section id="projetos" aria-labelledby="titulo-projetos" className="section">
      <div className="wrap sec">
        <h2 id="titulo-projetos" className="h2">
          Projetos
        </h2>
        <ul>
          {PROJECTS.map((p) => (
            <li key={p.id} className="border-t border-[var(--border)] py-5 first:border-t-0 first:pt-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-sm text-[var(--text-3)]">{p.status}</p>
              </div>
              <p className="mt-2 max-w-[68ch] text-[var(--text-2)]">{p.text}</p>
              {(p.tech || p.links.length > 0) && (
                <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                  {p.tech && <span className="text-[var(--text-3)]">{p.tech}</span>}
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link py-2 font-medium md:py-0">
                      {l.label} ↗
                    </a>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
