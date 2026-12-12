import { ImageResponse } from "next/og";

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#17181a",
          color: "#f5f5f3",
          borderLeft: "16px solid #d9a441",
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 700 }}>Paloma Amaral</div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#d9a441" }}>
          Analista Financeiro e de Processos
        </div>
        <div style={{ fontSize: 28, marginTop: 40, color: "#c9cbcf" }}>
          Financeiro de 5 empresas · sistema de gestão em produção
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
