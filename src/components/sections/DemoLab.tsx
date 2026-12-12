"use client";

import { useMemo, useState } from "react";

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const DEMO_TABS = ["Conferência de caixa", "Contas a pagar", "Conciliação bancária"] as const;
const TABS = DEMO_TABS;

/* ───────── 1. Conferência de caixa ───────── */
const CAIXA0 = [
  { k: "Dinheiro", sistema: 1840.5, contado: 1840.5 },
  { k: "Débito", sistema: 2315.8, contado: 2315.8 },
  { k: "Crédito", sistema: 1420, contado: 1420 },
  { k: "Pix", sistema: 960.3, contado: 960.3 },
  { k: "Alimentação", sistema: 310, contado: 295 },
];

function Caixa() {
  const [rows, setRows] = useState(CAIXA0);
  const total = rows.reduce((s, r) => s + (r.contado - r.sistema), 0);
  const ok = Math.abs(total) < 0.005;
  return (
    <div>
      <p className="mb-4 text-[var(--text-2)]">
        Compare o que o sistema registrou com o que foi contado ou conferido no banco. Altere um valor e veja a diferença.
      </p>
      <div className="border border-[var(--border)]">
        <div className="hidden grid-cols-4 gap-3 bg-[var(--bg-3)] p-3 text-sm font-semibold text-[var(--text-2)] sm:grid">
          <span>Forma</span>
          <span className="text-right">Sistema</span>
          <span className="text-right">Conferido</span>
          <span className="text-right">Diferença</span>
        </div>
        <ul>
          {rows.map((r, i) => {
            const d = r.contado - r.sistema;
            const good = Math.abs(d) < 0.005;
            return (
              <li
                key={r.k}
                className="grid grid-cols-2 items-center gap-x-3 gap-y-2 border-t border-[var(--border)] p-3 text-sm first:border-t-0 sm:grid-cols-4 sm:border-t sm:first:border-t"
              >
                <span className="font-semibold">{r.k}</span>
                <span className="text-right tabular-nums text-[var(--text-2)] sm:text-[var(--text-1)]">
                  <span className="text-xs sm:hidden">Sistema </span>
                  {brl(r.sistema)}
                </span>
                <span className="flex items-center gap-2 sm:justify-end">
                  <span className="text-xs text-[var(--text-3)] sm:hidden">Conferido</span>
                  <input
                    aria-label={`Valor conferido de ${r.k}`}
                    type="number"
                    step="0.01"
                    value={r.contado}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      setRows(rows.map((x, j) => (j === i ? { ...x, contado: Number.isFinite(v) ? v : 0 } : x)));
                    }}
                    className="w-28 border border-[var(--border)] bg-[var(--bg)] px-2 py-1.5 text-right tabular-nums"
                  />
                </span>
                <span className="text-right">
                  <span
                    className={`inline-block px-2 py-0.5 text-xs font-semibold tabular-nums ${
                      good ? "bg-[var(--ok-bg)] text-[var(--ok-fg)]" : "bg-[var(--bad-bg)] text-[var(--bad-fg)]"
                    }`}
                  >
                    {good ? "Fecha" : (d > 0 ? "+" : "") + brl(d)}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className={`mt-4 p-3 text-sm ${ok ? "bg-[var(--ok-bg)] text-[var(--ok-fg)]" : "bg-[var(--warn-bg)] text-[var(--warn-fg)]"}`}>
        {ok ? (
          <strong>Caixa fechado: tudo confere.</strong>
        ) : (
          <>
            <strong>Diferença total de {brl(total)}.</strong> Antes de fechar, comparo com as vendas do sistema e
            investigo com a equipe.
          </>
        )}
      </div>
      <button type="button" className="btn-secondary btn-sm mt-4" onClick={() => setRows(CAIXA0)}>
        Restaurar valores
      </button>
    </div>
  );
}

/* ───────── 2. Contas a pagar por prioridade ───────── */
const CONTAS = [
  { id: 1, f: "Distribuidora Alfa", v: 3927, dias: -30 },
  { id: 2, f: "Autopeças Central", v: 2000, dias: -12 },
  { id: 3, f: "Energia elétrica", v: 1860, dias: -5 },
  { id: 4, f: "Folha: encargos", v: 4200, dias: 0 },
  { id: 5, f: "Atacado Santa Rita", v: 1250, dias: 0 },
  { id: 6, f: "Transportes Norte", v: 762.3, dias: 2 },
  { id: 7, f: "Aluguel", v: 3500, dias: 5 },
  { id: 8, f: "Café do Sítio", v: 540, dias: 9 },
];

function Contas() {
  const [saldo, setSaldo] = useState(9000);
  const [aprov, setAprov] = useState<Record<number, boolean>>(() =>
    Object.fromEntries(CONTAS.map((c) => [c.id, true])),
  );
  const plano = useMemo(() => {
    const ordenadas = [...CONTAS].sort((x, y) => x.dias - y.dias);
    const pagas = new Set<number>();
    let gasto = 0;
    for (const c of ordenadas) {
      if (aprov[c.id] && saldo - gasto >= c.v) {
        pagas.add(c.id);
        gasto += c.v;
      }
    }
    return ordenadas.map((c) => ({ ...c, pago: pagas.has(c.id), resto: saldo - gasto }));
  }, [saldo, aprov]);
  const restante = plano[0]?.resto ?? saldo;
  const vencidasAbertas = plano.filter((c) => c.dias < 0 && !c.pago).length;
  const label = (d: number) => (d < 0 ? `vencida há ${-d} d` : d === 0 ? "vence hoje" : `vence em ${d} d`);

  return (
    <div>
      <p className="mb-4 text-[var(--text-2)]">
        Apresento as contas por prioridade (vencidas primeiro) conforme o saldo do dia. A diretoria decide o que aprova e
        eu pago. Mude o saldo ou tire uma aprovação.
      </p>
      <label className="mb-1 flex items-center justify-between text-sm font-semibold">
        <span>Saldo disponível hoje</span>
        <span className="tabular-nums text-[var(--accent)]">{brl(saldo)}</span>
      </label>
      <input
        type="range"
        min={0}
        max={20000}
        step={250}
        value={saldo}
        onChange={(e) => setSaldo(Number(e.target.value))}
        aria-label="Saldo disponível hoje"
        className="mb-5 w-full accent-[var(--accent)]"
      />
      <ul className="space-y-2">
        {plano.map((c) => (
          <li
            key={c.id}
            className={`grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-1.5 border p-3 text-sm transition sm:grid-cols-[auto_1fr_auto_6.5rem] ${
              c.pago ? "border-[var(--ok-fg)]/40 bg-[var(--ok-bg)]" : "border-[var(--border)] bg-[var(--bg-2)]"
            }`}
          >
            <input
              type="checkbox"
              checked={aprov[c.id]}
              onChange={(e) => setAprov({ ...aprov, [c.id]: e.target.checked })}
              aria-label={`Diretoria aprova pagar ${c.f}`}
              className="h-5 w-5 accent-[var(--accent)]"
            />
            <div className="min-w-0">
              <p className="font-semibold text-[var(--text-1)]">{c.f}</p>
              <p className={c.dias < 0 ? "text-[var(--bad-fg)]" : "text-[var(--text-3)]"}>{label(c.dias)}</p>
            </div>
            <p className="tabular-nums font-semibold text-[var(--text-1)]">{brl(c.v)}</p>
            <span
              className={`col-start-2 col-span-2 justify-self-start px-3 py-0.5 text-center text-xs font-semibold sm:col-auto sm:w-full sm:justify-self-stretch ${
                c.pago ? "bg-[var(--ok-fg)] text-[var(--ok-bg)]" : "bg-[var(--bg-3)] text-[var(--text-2)]"
              }`}
            >
              {c.pago ? "Paga" : aprov[c.id] ? "Aguarda" : "Não aprovada"}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="bg-[var(--bg-3)] p-3">
          <p className="text-[var(--text-3)]">Saldo após pagamentos</p>
          <p className="text-lg font-bold tabular-nums">{brl(restante)}</p>
        </div>
        <div className="bg-[var(--bg-3)] p-3">
          <p className="text-[var(--text-3)]">Vencidas ainda em aberto</p>
          <p className={`text-lg font-bold ${vencidasAbertas ? "text-[var(--bad-fg)]" : "text-[var(--ok-fg)]"}`}>{vencidasAbertas}</p>
        </div>
      </div>
    </div>
  );
}

/* ───────── 3. Conciliação bancária ───────── */
const EXTRATO = [
  { id: "e1", d: "02/12", t: "PIX recebido", v: 1250 },
  { id: "e2", d: "03/12", t: "Boleto pago", v: -3927 },
  { id: "e3", d: "04/12", t: "Crédito de maquininha", v: 2315.8 },
  { id: "e4", d: "05/12", t: "Tarifa bancária", v: -89.9 },
  { id: "e5", d: "06/12", t: "Transferência enviada", v: -1420 },
];
const SISTEMA = [
  { id: "s1", t: "Venda no cartão (lote 12/12)", v: 2315.8 },
  { id: "s2", t: "Pagamento fornecedor B", v: -1420 },
  { id: "s3", t: "Recebimento cliente A", v: 1250 },
  { id: "s4", t: "Pagamento fornecedor A", v: -3927 },
];

function Conciliacao() {
  const [selE, setSelE] = useState<string | null>(null);
  const [selS, setSelS] = useState<string | null>(null);
  const [pares, setPares] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("Clique em uma linha do extrato e na linha do sistema que corresponde.");
  const tryMatch = (e: string | null, s: string | null) => {
    if (!e || !s) return;
    const ev = EXTRATO.find((x) => x.id === e)!.v;
    const sv = SISTEMA.find((x) => x.id === s)!.v;
    if (Math.abs(ev - sv) < 0.005) {
      setPares((p) => ({ ...p, [e]: s }));
      setMsg("Conciliado.");
    } else setMsg("Os valores não batem. Confira data, valor e descrição.");
    setSelE(null);
    setSelS(null);
  };
  const matchedS = Object.values(pares);
  const done = Object.keys(pares).length === 4;
  return (
    <div>
      <p className="mb-4 text-[var(--text-2)]">
        Ligue cada linha do extrato bancário ao lançamento do sistema. O que não tem correspondência fica para
        lançamento manual.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <p className="label mb-2">Extrato do banco</p>
          <ul className="space-y-2">
            {EXTRATO.map((x) => {
              const m = pares[x.id];
              return (
                <li key={x.id}>
                  <button
                    type="button"
                    disabled={!!m}
                    onClick={() => {
                      setSelE(x.id);
                      tryMatch(x.id, selS);
                    }}
                    className={`flex w-full items-center justify-between gap-3 border p-3 text-left text-sm transition ${
                      m
                        ? "border-[var(--ok-fg)]/40 bg-[var(--ok-bg)]"
                        : selE === x.id
                          ? "border-[var(--accent)] bg-[var(--bg-3)]"
                          : "border-[var(--border)] bg-[var(--bg-2)] hover:border-[var(--accent)]"
                    }`}
                  >
                    <span>
                      <span className="block font-semibold">{x.t}</span>
                      <span className="text-[var(--text-3)]">{x.d}</span>
                    </span>
                    <span className={`tabular-nums font-semibold ${x.v < 0 ? "text-[var(--bad-fg)]" : "text-[var(--ok-fg)]"}`}>
                      {brl(x.v)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <p className="label mb-2">Lançamentos do sistema</p>
          <ul className="space-y-2">
            {SISTEMA.map((x) => {
              const m = matchedS.includes(x.id);
              return (
                <li key={x.id}>
                  <button
                    type="button"
                    disabled={m}
                    onClick={() => {
                      setSelS(x.id);
                      tryMatch(selE, x.id);
                    }}
                    className={`flex w-full items-center justify-between gap-3 border p-3 text-left text-sm transition ${
                      m
                        ? "border-[var(--ok-fg)]/40 bg-[var(--ok-bg)]"
                        : selS === x.id
                          ? "border-[var(--accent)] bg-[var(--bg-3)]"
                          : "border-[var(--border)] bg-[var(--bg-2)] hover:border-[var(--accent)]"
                    }`}
                  >
                    <span className="font-semibold">{x.t}</span>
                    <span className={`tabular-nums font-semibold ${x.v < 0 ? "text-[var(--bad-fg)]" : "text-[var(--ok-fg)]"}`}>
                      {brl(x.v)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <p className="mt-4 bg-[var(--bg-3)] p-3 text-sm" role="status">
        {done
          ? "Quatro conciliadas. Sobrou a tarifa bancária (R$ 89,90): sem correspondência no sistema, ela fica para lançamento manual."
          : msg}
      </p>
      <button
        type="button"
        className="btn-secondary btn-sm mt-4"
        onClick={() => {
          setPares({});
          setSelE(null);
          setSelS(null);
          setMsg("Clique em uma linha do extrato e na linha do sistema que corresponde.");
        }}
      >
        Recomeçar
      </button>
    </div>
  );
}

export function DemoLab({ tab, onTab }: { tab: number; onTab: (i: number) => void }) {
  return (
    <div id="demo" className="min-w-0 border border-[var(--border)] bg-[var(--bg-2)] p-4 sm:p-6">
      <div role="tablist" aria-label="Demonstrações" className="tabs mb-5">
        {TABS.map((t, i) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={i === tab}
            onClick={() => onTab(i)}
            className="tab"
          >
            {t}
          </button>
        ))}
      </div>
      {tab === 0 && <Caixa />}
      {tab === 1 && <Contas />}
      {tab === 2 && <Conciliacao />}
      <p className="mt-6 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-3)]">
        Demonstração com dados fictícios, criada para mostrar a rotina. Nenhum valor ou nome é de cliente ou de empresa
        real.
      </p>
    </div>
  );
}
