import path from "node:path";
import { randomUUID } from "node:crypto";
import { createPersonSchema, type PersonInput } from "@/lib/account-schema";
import type { AccountView } from "@/lib/account-types";
import { audit, db, saveLinks } from "./store";
import { hashPassword, temporaryPassword } from "./password";

export function allowsSyntheticIdentifiers() {
  const file = path.resolve(
    /* turbopackIgnore: true */
    process.env.PORTAL_DB_PATH || ".local/portal.sqlite",
  );
  return (
    process.env.PORTAL_TEST_MODE === "1" &&
    file !== path.resolve(/* turbopackIgnore: true */ ".local/portal.sqlite") &&
    /(?:e2e|test|unit|migration)/i.test(file));
}
export function serverPersonSchema() {
  return createPersonSchema(allowsSyntheticIdentifiers());
}
export async function preparePeople(people: PersonInput[]) {
  const prepared = [];
  // Sequencial: cada scrypt tem memória limitada, sem milhares de hashes concorrentes.
  for (const person of people) {
    const password = temporaryPassword();
    prepared.push({
      person,
      password,
      hash: await hashPassword(password),
      id: randomUUID(),
      personId: randomUUID(),
    });
  }
  return prepared;
}
export function insertPreparedPeople(
  actor: AccountView,
  prepared: Awaited<ReturnType<typeof preparePeople>>,
  imported = false,
) {
  const now = new Date().toISOString();
  for (const item of prepared) {
    const p = item.person;
    db()
      .prepare("INSERT INTO people VALUES(?,?,?,?,?,?,?,?)")
      .run(
        item.personId,
        p.cpf,
        p.name,
        p.email,
        p.phone,
        p.academic,
        p.nationality,
        p.gender,
      );
    db()
      .prepare("INSERT INTO accounts VALUES(?,?,?,?,?,?,?,?,?,?,?)")
      .run(
        item.id,
        item.personId,
        "participante",
        "ativo",
        item.hash,
        1,
        0,
        null,
        now,
        now,
        null,
      );
    db().prepare("INSERT INTO account_roles VALUES(?,'participante','ativo')").run(item.id);
    saveLinks(
      item.personId,
      p.links.map((link) => ({ ...link, id: "" })),
    );
    audit(
      actor.id,
      imported ? "participante_importado" : "participante_criado",
      item.id,
    );
  }
  return prepared.map((item) => ({
    id: item.id,
    name: item.person.name,
    cpf: item.person.cpf,
    password: item.password,
  }));
}
