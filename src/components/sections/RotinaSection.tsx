"use client";

import { useState } from "react";
import { DemoLab } from "./DemoLab";

export function RotinaSection() {
  const [tab, setTab] = useState(0);

  return (
    <section id="rotina" aria-labelledby="titulo-rotina" className="section">
      <div className="wrap sec">
        <div>
          <h2 id="titulo-rotina" className="h2">
            Rotina na prática
          </h2>
          <p className="mt-2 text-sm text-[var(--text-3)]">Três atividades do dia a dia, com dados fictícios.</p>
        </div>
        <DemoLab tab={tab} onTab={setTab} />
      </div>
    </section>
  );
}
