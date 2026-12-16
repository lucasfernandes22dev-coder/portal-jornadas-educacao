import { realpathSync, statSync } from "node:fs";
import path from "node:path";
import type { AccountView } from "@/lib/account-types";
import type { ParticipantRecord } from "@/lib/participant-records";
import type { ThemeId } from "@/lib/types";
import { themes } from "@/data/formations";
import { eventStatus } from "@/lib/domain";
import { db, portalState, requireRole } from "./store";

type HistoryRow = {
  id: string;
  personId: string | null;
  cpf: string;
  registrationId: string | null;
  eventId: string | null;
  themeId: ThemeId;
  journeyName: string;
  eventTitle: string;
  edition: string;
  eventDate: string;
  location: string;
  participation: ParticipantRecord["participation"];
};
type CertificateRow = {
  id: string;
  historyId: string;
  storageKey: string;
  downloadName: string;
  issuedAt: string;
  revokedAt: string | null;
};

export function privateCertificateFile(storageKey: string) {
  // Chaves de armazenamento são nomes opacos, nunca caminhos fornecidos por URL.
  if (!/^[a-zA-Z0-9_-]+\.pdf$/.test(storageKey)) return null;
  try {
    const root = realpathSync(
      path.resolve(
        /* turbopackIgnore: true */ process.env.PORTAL_CERTIFICATES_PATH ||
          ".local/certificados",
      ),
    );
    const file = realpathSync(path.join(root, storageKey));
    const relative = path.relative(root, file);
    if (!relative || relative.startsWith("..") || path.isAbsolute(relative))
      return null;
    const stat = statSync(file);
    return stat.isFile() && stat.size > 0 && stat.size <= 20 * 1024 * 1024
      ? file
      : null;
  } catch {
    return null;
  }
}

function ownHistory(account: AccountView) {
  return db()
    .prepare(
      "SELECT * FROM participant_history WHERE personId=? OR (personId IS NULL AND cpf=?) ORDER BY eventDate DESC,id",
    )
    .all(account.personId, account.cpf) as HistoryRow[];
}

export function ownCertificate(account: AccountView, id: string) {
  requireRole(account, "participante");
  const row = db()
    .prepare(
      `SELECT c.* FROM participant_certificates c JOIN participant_history h ON h.id=c.historyId
    WHERE c.id=? AND c.revokedAt IS NULL AND (h.personId=? OR (h.personId IS NULL AND h.cpf=?))`,
    )
    .get(id, account.personId, account.cpf) as CertificateRow | undefined;
  if (!row) return null;
  const file = privateCertificateFile(row.storageKey);
  return file
    ? {
        file,
        id: row.id,
        downloadName: row.downloadName,
        issuedAt: row.issuedAt,
      }
    : null;
}

export function participantRecords(account: AccountView): ParticipantRecord[] {
  requireRole(account, "participante");
  const state = portalState();
  const own = state.registrations.filter(
    (r) => r.participantId === account.personId,
  );
  const history = ownHistory(account).filter(
    (h) => own.find((r) => r.id === h.registrationId)?.status !== "cancelado",
  );
  const linked = new Set(history.map((h) => h.registrationId).filter(Boolean));
  const portalRecords: ParticipantRecord[] = own
    .filter((r) => r.status !== "cancelado" && !linked.has(r.id))
    .map((r) => {
      const event = state.events.find((e) => e.id === r.eventId);
      const theme = themes.find((t) => t.id === event?.themeId);
      return {
        id: `portal:${r.id}`,
        source: "portal",
        eventId: event?.id || null,
        ...(event?.journey?{event}:{}),
        registrationId: r.id,
        themeId: theme?.id || null,
        journeyName: theme?.title || "Jornada não informada",
        title: event?.title || "Evento indisponível",
        edition: event?.journey?.year?String(event.journey.year):"",
        date: event?.date || "",
        location: event?.location || "",
        registrationStatus: r.status,
        eventStatus: event
          ? eventStatus(event, state.registrations)
          : "Evento indisponível",
        participation: "nao_registrada",
        certificate: null,
        professional: {
          enrollment: r.enrollment || "",
          gre: r.gre,
          city: r.city,
          school: r.school,
          academic: r.academic,
          representative: r.representative,
        },
        activities: r.activityIds.map(
          (id) =>
            event?.activities.find((a) => a.id === id)?.title ||
            "Atividade removida",
        ),
      };
    });
  const historyRecords: ParticipantRecord[] = history.map((h) => {
    const registration = own.find((r) => r.id === h.registrationId);
    const event = state.events.find((e) => e.id === (registration?.eventId||h.eventId));
    return {
      id: `historico:${h.id}`,
      source: "historico",
      eventId: event?.id || null,
      ...(event?.journey?{event}:{}),
      registrationId: registration?.id || null,
      themeId: themes.some((t) => t.id === h.themeId) ? h.themeId : null,
      journeyName: h.journeyName || "Jornada não informada",
      title: h.eventTitle || "Evento não informado",
      edition: h.edition,
      date: h.eventDate,
      location: h.location,
      registrationStatus: registration?.status || null,
      eventStatus: event
        ? eventStatus(event, state.registrations)
        : "Registro histórico",
      participation: h.participation,
      // Estrutura preservada; certificação não está disponível nesta etapa.
      certificate: null,
      // O snapshot original é conservado na tabela; não se substitui pelo vínculo atual.
      professional: registration
        ? {
            enrollment: registration.enrollment || "",
            gre: registration.gre,
            city: registration.city,
            school: registration.school,
            academic: registration.academic,
            representative: registration.representative,
          }
        : null,
      activities:
        registration?.activityIds.map(
          (id) =>
            event?.activities.find((activity) => activity.id === id)?.title ||
            "Atividade removida",
        ) || [],
    };
  });
  return [...portalRecords, ...historyRecords].sort(
    (a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id),
  );
}
