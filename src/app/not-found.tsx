import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container page-content empty-state">
      <div className="eyebrow">PÁGINA NÃO ENCONTRADA</div>
      <h1>Vamos encontrar outro caminho.</h1>
      <p>Este endereço não está disponível no protótipo.</p>
      <Link href="/" className="button">
        Voltar ao início
      </Link>
    </div>
  );
}
