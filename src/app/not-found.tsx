import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-wrap flex flex-1 flex-col items-start justify-center gap-5 py-24">
      <p className="label">Erro 404</p>
      <h1 className="display-lg">Página não encontrada.</h1>
      <p className="lead max-w-lg">O endereço não existe ou foi movido.</p>
      <Link href="/" className="btn-primary">
        Voltar ao início
      </Link>
    </main>
  );
}
