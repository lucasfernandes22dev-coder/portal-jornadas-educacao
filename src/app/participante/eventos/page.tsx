import Link from "next/link";
import { requirePage } from "@/server/auth";
import { portalState } from "@/server/store";
import { eventStatus, formatDate } from "@/lib/domain";
import { AccountFrame } from "@/components/account-frame";
export default async function Eventos() {
  const account = await requirePage("participante");
  const state = portalState();
  const events = state.events.filter(
    (e) => eventStatus(e, state.registrations) === "Inscrições abertas",
  );
  return (
    <AccountFrame account={account} title="Eventos disponíveis">
      <p>Agenda fictícia com inscrições abertas. Datas e vagas são exemplos.</p>
      {events.length ? (
        events.map((e) => (
          <article className="registration-card" key={e.id}>
            <h2>{e.title}</h2>
            <p>
              {formatDate(e.date)} · {e.modality}
            </p>
            <Link className="text-link" href={`/eventos/${e.id}`}>
              Ver detalhes e inscrição
            </Link>
          </article>
        ))
      ) : (
        <p className="notice">Nenhum evento aberto no momento.</p>
      )}
    </AccountFrame>
  );
}
