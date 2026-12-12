import Image from "next/image";
import { HERO, SITE } from "@/lib/content";

export function HeroSection() {
  return (
    <section id="inicio" aria-labelledby="titulo-principal" className="wrap pb-12 pt-10 md:pb-16 md:pt-16">
      <div className="grid grid-cols-[1fr_auto] items-start gap-x-5 gap-y-6 md:grid-cols-[1fr_200px] md:gap-x-16">
        <div>
          <h1 id="titulo-principal" className="h1">
            {SITE.name}
          </h1>
          <p className="mt-2 text-lg text-[var(--text-2)]">{HERO.role}</p>
        </div>

        <div className="w-24 border border-[var(--border)] md:row-span-2 md:w-auto">
          <Image
            src="/images/paloma-retrato-2.webp"
            alt="Foto de Paloma Amaral"
            width={900}
            height={1057}
            sizes="(min-width: 768px) 200px, 96px"
            priority
            className="block aspect-[4/5] h-auto w-full object-cover"
          />
        </div>

        <div className="col-span-2 md:col-span-1">
          <p className="lead">{HERO.lead}</p>
          <p className="mt-5 flex items-start gap-2.5 text-sm text-[var(--text-2)]">
            <span aria-hidden="true" className="mark mt-1.5" />
            <span>
              {HERO.availability} · {SITE.location}
            </span>
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="/Paloma-Amaral-Curriculo.pdf" download className="btn-primary">
              Baixar currículo (PDF)
            </a>
            <a href="#contato" className="btn-secondary">
              Entrar em contato
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
