"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SHOW_PROJECTS } from "@/lib/content";

const ALL_LINKS = [
  { href: "/#agrego", label: "O que agrego" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/#experiencia", label: "Experiência" },
  { href: "/#formacao", label: "Formação" },
  { href: "/#contato", label: "Contato" },
];

const LINKS = ALL_LINKS.filter((l) => SHOW_PROJECTS || l.href !== "/#projetos");

/* Barra inferior do celular. Os ícones usam traço reto, no mesmo tom do restante do site. */
const ALL_TABS = [
  { id: "inicio", label: "Início", icon: "M3 11l9-7 9 7M5 10v10h14V10" },
  { id: "projetos", label: "Projetos", icon: "M3 6h6l2 2h10v11H3z" },
  { id: "experiencia", label: "Experiência", icon: "M3 8h18v12H3zM8 8V4h8v4M3 13h18" },
  { id: "formacao", label: "Formação", icon: "M2 9l10-5 10 5-10 5zM6 11v5l6 3 6-3v-5" },
  { id: "contato", label: "Contato", icon: "M3 5h18v14H3zM3 6l9 7 9-7" },
];

const TABS = ALL_TABS.filter((t) => SHOW_PROJECTS || t.id !== "projetos");

function useActiveSection() {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const line = window.innerHeight * 0.4;
      let current = TABS[0].id;
      for (const t of TABS) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top <= line) current = t.id;
      }
      setActive(atEnd ? "contato" : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return active;
}

export function Header() {
  const active = useActiveSection();

  return (
    <>
      <header className="no-print sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="wrap flex h-14 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight whitespace-nowrap">
            <span aria-hidden="true" className="mark" />
            Paloma Amaral
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-6 md:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-[var(--text-2)] hover:text-[var(--text-1)]">
                {l.label}
              </a>
            ))}
            <Link href="/curriculo" className="link text-sm font-semibold">
              Currículo
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/curriculo" className="btn-secondary btn-sm md:hidden">
              Currículo
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <nav
        aria-label="Seções"
        className="no-print fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border)] bg-[var(--bg-2)] pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="grid auto-cols-fr grid-flow-col">
          {TABS.map((t) => {
            const on = active === t.id;
            return (
              <li key={t.id}>
                <a
                  href={`/#${t.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`flex h-16 flex-col items-center justify-center gap-1 border-t-2 text-[0.72rem] ${
                    on
                      ? "border-[var(--gold)] font-semibold text-[var(--text-1)]"
                      : "border-transparent text-[var(--text-3)]"
                  }`}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    aria-hidden="true"
                  >
                    <path d={t.icon} />
                  </svg>
                  {t.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
