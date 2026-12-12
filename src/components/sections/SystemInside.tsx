import { Reveal, SpotCard } from "@/components/ui/motion";

/* Tudo aqui vem do que está confirmado no código e no uso real do sistema. */
const FLOW = [
  { step: "Entrada", text: "Extrato colado em lote e planilhas .xlsx importadas" },
  { step: "Interface", text: "Next.js, React, TypeScript e Tailwind" },
  { step: "Banco de dados", text: "Supabase (PostgreSQL) com regras de segurança por linha" },
  { step: "Saída", text: "Relatórios, fechamento por empresa e do grupo e notificações push" },
];

const MODULES = [
  {
    group: "Financeiro",
    items: [
      "Contas a pagar",
      "Conciliação bancária com regras de de-para",
      "Conferência de caixa",
      "Impostos e parcelamentos",
      "Contrato de mútuo entre empresas do grupo",
      "Fechamento por empresa e do grupo",
    ],
  },
  {
    group: "Operação e pessoas",
    items: [
      "Folha de pagamento e provisões",
      "Escalas",
      "Estoque",
      "Frota",
      "Produção e fichas técnicas",
      "Margem de produtos",
    ],
  },
];

const QUALITY = [
  "Regras de segurança por linha no PostgreSQL",
  "Backup",
  "Log de auditoria",
  "17 verificações e testes automatizados a cada build",
  "Ambiente de demonstração com dados fictícios",
];

export function SystemInside() {
  return (
    <div className="mb-10">
      <h3 className="label mb-4">Por dentro do sistema</h3>

      <Reveal>
        <ol className="grid gap-3 md:grid-cols-4">
          {FLOW.map((f, i) => (
            <li key={f.step} className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-2)] p-5">
              <p className="label !text-[var(--accent)]">
                {i + 1}. {f.step}
              </p>
              <p className="mt-2">{f.text}</p>
              {i < FLOW.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-[var(--accent)] md:block"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {MODULES.map((m, i) => (
          <Reveal key={m.group} delay={i * 0.08}>
            <SpotCard className="h-full p-6">
              <h4 className="font-display text-lg font-semibold">{m.group}</h4>
              <ul className="mt-4 flex flex-wrap gap-2">
                {m.items.map((it) => (
                  <li key={it} className="skill-tag">
                    {it}
                  </li>
                ))}
              </ul>
            </SpotCard>
          </Reveal>
        ))}
        <Reveal delay={0.16}>
          <SpotCard className="h-full p-6">
            <h4 className="font-display text-lg font-semibold">Segurança e qualidade</h4>
            <ul className="mt-4 space-y-2">
              {QUALITY.map((q) => (
                <li key={q} className="flex gap-3">
                  <span aria-hidden="true" className="text-[var(--accent)]">
                    ✓
                  </span>
                  {q}
                </li>
              ))}
            </ul>
          </SpotCard>
        </Reveal>
      </div>
    </div>
  );
}
