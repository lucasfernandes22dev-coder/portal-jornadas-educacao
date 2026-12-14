import type { DatabaseSync } from "node:sqlite";

/** Migração atômica: copia todos os vínculos, preservando IDs e campos antigos. */
export function migrateProfessionalLinks(conn: DatabaseSync) {
  const columns = conn.prepare("PRAGMA table_info(links)").all();
  if (columns.some((column) => column.name === "inep")) return;
  conn.exec(`BEGIN IMMEDIATE;
    CREATE TABLE links_v12(
      id TEXT PRIMARY KEY, personId TEXT NOT NULL REFERENCES people(id),
      enrollment TEXT NOT NULL DEFAULT '', gre TEXT NOT NULL DEFAULT '',
      city TEXT NOT NULL DEFAULT '', school TEXT NOT NULL DEFAULT '',
      representative TEXT NOT NULL DEFAULT '', inep TEXT NOT NULL DEFAULT '',
      function TEXT NOT NULL DEFAULT '', curricular TEXT NOT NULL DEFAULT ''
    );
    INSERT INTO links_v12(id,personId,enrollment,gre,city,school,representative)
      SELECT id,personId,enrollment,gre,city,school,representative FROM links;
    DROP TABLE links;
    ALTER TABLE links_v12 RENAME TO links;
    CREATE INDEX links_person ON links(personId);
    CREATE UNIQUE INDEX links_enrollment ON links(personId,enrollment) WHERE enrollment<>'';
    CREATE UNIQUE INDEX links_institution ON links(personId,inep,function,curricular) WHERE enrollment='' AND inep<>'';
    PRAGMA user_version=2;
    COMMIT;`);
}

/** Aditiva: uma credencial por pessoa, vínculos de acesso independentes. */
export function migrateAccessRoles(conn: DatabaseSync) {
  if (Number(conn.prepare("PRAGMA user_version").get()?.user_version) >= 3) return;
  conn.exec(`BEGIN IMMEDIATE;
    CREATE TABLE account_roles(
      accountId TEXT NOT NULL REFERENCES accounts(id),
      role TEXT NOT NULL CHECK(role IN ('admin','supervisor','participante')),
      status TEXT NOT NULL CHECK(status IN ('ativo','bloqueado')),
      PRIMARY KEY(accountId,role)
    );
    CREATE UNIQUE INDEX account_roles_staff ON account_roles(accountId) WHERE role IN ('admin','supervisor');
    INSERT INTO account_roles SELECT id,role,status FROM accounts;
    CREATE TABLE collaborators(
      accountId TEXT PRIMARY KEY REFERENCES accounts(id), name TEXT NOT NULL,
      email TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '', sector TEXT NOT NULL DEFAULT '',
      teamFunction TEXT NOT NULL DEFAULT '', createdAt TEXT NOT NULL, updatedAt TEXT NOT NULL
    );
    INSERT INTO collaborators(accountId,name,email,phone,createdAt,updatedAt)
      SELECT a.id,p.name,p.email,p.phone,a.createdAt,a.updatedAt FROM accounts a JOIN people p ON p.id=a.personId WHERE a.role IN ('admin','supervisor');
    ALTER TABLE sessions ADD COLUMN accessRole TEXT NOT NULL DEFAULT '';
    UPDATE sessions SET accessRole=(SELECT role FROM accounts WHERE accounts.id=sessions.accountId);
    PRAGMA user_version=3;
    COMMIT;`);
}
export function migrateJourneyAssets(conn:DatabaseSync) {
  if(Number(conn.prepare("PRAGMA user_version").get()?.user_version)>=4)return;
  conn.exec(`BEGIN IMMEDIATE;
    CREATE TABLE journey_assets(id TEXT PRIMARY KEY,eventId TEXT NOT NULL,slot TEXT NOT NULL,
      storageKey TEXT NOT NULL,mime TEXT NOT NULL,width INTEGER NOT NULL,height INTEGER NOT NULL,
      bytes INTEGER NOT NULL,createdBy TEXT NOT NULL REFERENCES accounts(id),createdAt TEXT NOT NULL);
    CREATE INDEX journey_assets_event ON journey_assets(eventId);
    CREATE INDEX journey_assets_key ON journey_assets(storageKey);
    ALTER TABLE participant_history ADD COLUMN eventId TEXT;
    CREATE INDEX participant_history_event ON participant_history(eventId);
    PRAGMA user_version=4;COMMIT;`);
}
