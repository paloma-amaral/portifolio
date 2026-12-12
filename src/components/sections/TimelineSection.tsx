import { EXPERIENCE } from "@/lib/content";

const SHOWN = 4;

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="dash space-y-1.5 text-[var(--text-2)]">
      {items.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  );
}

export function TimelineSection() {
  return (
    <section id="experiencia" aria-labelledby="titulo-experiencia" className="section">
      <div className="wrap sec">
        <h2 id="titulo-experiencia" className="h2">
          Experiência
        </h2>
        <ol>
          {EXPERIENCE.map((job, i) => {
            const first = job.bullets.slice(0, SHOWN);
            const rest = job.bullets.slice(SHOWN);
            return (
              <li
                key={job.title + job.period}
                className="grid gap-1 border-t border-[var(--border)] py-5 first:border-t-0 first:pt-0 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-6"
              >
                <p className="text-sm tabular-nums text-[var(--text-3)] sm:pt-0.5">
                  {job.period}
                  {i === 0 && (
                    <>
                      {" "}
                      <span className="badge ml-1 text-[var(--text-1)]">Atual</span>
                    </>
                  )}
                </p>
                <div>
                  <h3 className="font-semibold">{job.title}</h3>
                  <p className="mb-3 text-sm text-[var(--text-2)]">{job.org}</p>
                  <Bullets items={first} />
                  {rest.length > 0 && (
                    <details className="more mt-3">
                      <summary className="link inline-block text-sm font-medium">
                        <span className="more-open">Ver mais {rest.length} atividades</span>
                        <span className="more-close">Ver menos</span>
                      </summary>
                      <div className="mt-3">
                        <Bullets items={rest} />
                      </div>
                    </details>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
