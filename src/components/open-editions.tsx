import type { PortalEvent } from "@/lib/types";
import { EventCard } from "./event-card";

/** Edições da formação com inscrições abertas ou o aviso Em breve. */
export function OpenEditions({ open }: { open: PortalEvent[] }) {
  if (!open.length)
    return (
      <p className="muted">Em breve. Não há edições com inscrições abertas no momento.</p>
    );
  return (
    <div className="event-grid">
      {open.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
