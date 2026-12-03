"use client";
import Link from "next/link";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container page-content empty-state">
      <h1>Não foi possível abrir esta página.</h1>
      <p role="alert">
        Ocorreu um erro no protótipo. Tente novamente ou volte ao início.
      </p>
      <div className="button-row">
        <button className="button" onClick={reset}>
          Tentar novamente
        </button>
        <Link href="/">Voltar ao início</Link>
      </div>
    </div>
  );
}
