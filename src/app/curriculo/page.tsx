import Link from "next/link";
import type { Metadata } from "next";
import { CV, SITE, SHOW_PROJECTS } from "@/lib/content";
import { PrintButton } from "@/components/ui/PrintButton";

export const metadata: Metadata = {
  title: "Currículo",
  description: `Currículo de ${SITE.name}: ${SITE.cvRole}.`,
  alternates: { canonical: "/curriculo" },
};

const H2 = "font-display font-bold text-lg uppercase tracking-wide border-b border-[var(--border)] pb-1 mb-3";

export default function CurriculoPage() {
  return (
    <main className="cv section-wrap max-w-3xl py-10 md:py-16">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="link-accent">
          ← Voltar ao site
        </Link>
        <PrintButton />
      </div>

      <header className="mb-5">
        <h1 className="font-display font-bold text-3xl">{SITE.name.toUpperCase()}</h1>
        <p className="text-lg font-medium">{SITE.cvRole}</p>
        <p className="text-[var(--text-2)]">
          {SITE.location} |{" "}
          <a className="link-accent" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          {SITE.linkedin && (
            <>
              {" | "}
              <a className="link-accent" href={SITE.linkedin}>
                LinkedIn
              </a>
            </>
          )}
        </p>
      </header>

      <section className="cv-sec mb-5">
        <h2 className={H2}>Resumo profissional</h2>
        <p>{CV.summary}</p>
        <p className="mt-2">
          <strong>Objetivo:</strong> {CV.objective}
        </p>
      </section>

      <section className="cv-sec mb-5">
        <h2 className={H2}>Experiência profissional</h2>
        {CV.experience.map((job) => (
          <div key={job.title + job.period} className="cv-job mb-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-semibold">{job.title}</h3>
              <span className="whitespace-nowrap font-medium">{job.period}</span>
            </div>
            <p className="italic text-[var(--text-2)]">{job.org}</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5">
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {SHOW_PROJECTS && (
        <section className="cv-sec mb-5">
          <h2 className={H2}>Projetos</h2>
          <ul className="list-disc space-y-0.5 pl-5">
            {CV.projects.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="cv-sec mb-5">
        <h2 className={H2}>Formação e cursos</h2>
        <ul className="space-y-0.5">
          {[...CV.education, ...CV.courses].map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </section>

      <section className="cv-sec">
        <h2 className={H2}>Habilidades</h2>
        <ul className="space-y-0.5">
          {CV.skills.map((s) => (
            <li key={s.group}>
              <strong>{s.group}:</strong> {s.text}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
