import { EDUCATION, SKILLS } from "@/lib/content";

export function AboutSection() {
  return (
    <section id="formacao" aria-labelledby="titulo-formacao" className="section">
      <div className="wrap sec">
        <h2 id="titulo-formacao" className="h2">
          Formação e competências
        </h2>
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <h3 className="label mb-4">Formação</h3>
            <ul className="space-y-4">
              {EDUCATION.degrees.map((d) => (
                <li key={d.title}>
                  <p className="font-semibold leading-tight">{d.title}</p>
                  <p className="text-sm text-[var(--text-2)]">{d.org}</p>
                  <p className="text-sm text-[var(--text-3)]">{d.period}</p>
                </li>
              ))}
            </ul>
            <h3 className="label mb-3 mt-7">Cursos</h3>
            <ul className="dash space-y-1 text-[var(--text-2)]">
              {EDUCATION.courses.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label mb-4">Competências</h3>
            <dl className="space-y-4">
              {SKILLS.map((g) => (
                <div key={g.group}>
                  <dt className="font-semibold">{g.group}</dt>
                  <dd className="text-[var(--text-2)]">{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
