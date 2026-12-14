import path from "node:path";
import { db, seed, transaction } from "../src/server/store";
const expected = path.resolve(".local/e2e.sqlite");
if (
  process.env.PORTAL_TEST_MODE !== "1" ||
  path.resolve(process.env.PORTAL_DB_PATH || "") !== expected
)
  throw new Error("Restauração permitida somente na base isolada de testes.");
async function reset() {
  transaction(() => {
    for (const table of [
      "sessions",
      "journey_assets",
      "participant_certificates",
      "participant_history",
      "links",
      "collaborators",
      "account_roles",
      "accounts",
      "people",
      "audit",
      "attempts",
      "portal",
    ])
      db().exec(`DELETE FROM ${table}`);
  });
  await seed();
  db().close();
}
reset().catch(() => {
  process.stderr.write("Falha ao restaurar a base isolada de testes.\n");
  process.exitCode = 1;
});
