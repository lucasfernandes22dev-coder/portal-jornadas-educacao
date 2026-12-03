import { requirePage } from "@/server/auth";
import { AccountFrame } from "@/components/account-frame";
export default async function Suporte() {
  const account = await requirePage("participante");
  return (
    <AccountFrame account={account} title="Suporte">
      <div className="form-card">
        <h2>Ajuda para acessar sua área</h2>
        <p>
          Se esquecer sua senha, solicite uma redefinição à administração do
          ambiente local. A nova senha será temporária e precisará ser alterada
          no primeiro acesso.
        </p>
        <p>
          Nenhum e-mail é enviado. O canal institucional de suporte ainda será
          definido; não há atendimento ou contato ficticiamente ativo.
        </p>
        <h3>Módulos futuros</h3>
        <p>
          Credenciamento, presença, avaliações e certificados não estão
          disponíveis nesta versão.
        </p>
      </div>
    </AccountFrame>
  );
}
