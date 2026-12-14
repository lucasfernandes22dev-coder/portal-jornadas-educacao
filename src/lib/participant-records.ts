import type { ThemeId } from "./types";

export type ParticipantRecord = {
  event?: import("./types").PortalEvent;
  id: string;
  source: "portal" | "historico";
  eventId: string | null;
  registrationId: string | null;
  themeId: ThemeId | null;
  journeyName: string;
  title: string;
  edition: string;
  date: string;
  location: string;
  registrationStatus: "inscrito" | "cancelado" | null;
  eventStatus: string;
  participation: "confirmada" | "nao_confirmada" | "nao_registrada";
  certificate: { id: string; issuedAt: string } | null;
  professional: {
    enrollment: string;
    gre: string;
    city: string;
    school: string;
    academic: string;
    representative: string;
  } | null;
  activities: string[];
};

export function recordYears(records: ParticipantRecord[]) {
  return [
    ...new Set([
      2025,
      2026,
      2027,
      ...records
        .map(recordYear)
        .filter((year): year is number => year !== null),
    ]),
  ].sort((a, b) => a - b);
}

export function recordYear(record: Pick<ParticipantRecord, "date">) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.date)) return null;
  const date = new Date(record.date + "T12:00:00Z");
  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== record.date
  )
    return null;
  return Number(record.date.slice(0, 4));
}

export function currentParticipantYear(date = new Date()) {
  return Number(
    new Intl.DateTimeFormat("pt-BR", {
      year: "numeric",
      timeZone: "America/Fortaleza",
    }).format(date),
  );
}

export function initialRecordYear(years: number[], current: number) {
  return years.includes(current)
    ? current
    : [...years].sort(
        (a, b) => Math.abs(a - current) - Math.abs(b - current),
      )[0];
}
