import Link from "next/link";
import { CONTACT, SITE } from "@/lib/content";
import { CopyEmail } from "@/components/ui/CopyEmail";

export function ContactSection() {
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="band">
      <div className="wrap sec py-12 md:py-16">
        <h2 id="titulo-contato" className="h2">
          Contato
        </h2>
        <div>
          <p className="lead">{CONTACT.text}</p>

          <a
            href={`mailto:${SITE.email}`}
            className="mt-6 inline-block break-all text-[clamp(1.2rem,3.4vw,1.75rem)] font-semibold tracking-tight text-[var(--accent)] underline decoration-1 underline-offset-[0.25em]"
          >
            {SITE.email}
          </a>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={`mailto:${SITE.email}`} className="btn-primary">
              Enviar e-mail
            </a>
            <a href="/Paloma-Amaral-Curriculo.pdf" download className="btn-secondary">
              Baixar currículo (PDF)
            </a>
            {SITE.linkedin && (
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                LinkedIn ↗
              </a>
            )}
            <CopyEmail email={SITE.email} />
          </div>

          <p className="mt-6 text-sm text-[var(--text-3)]">
            {SITE.location} ·{" "}
            <Link href="/curriculo" className="link inline-block py-2 md:py-0">
              ver currículo na tela
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
