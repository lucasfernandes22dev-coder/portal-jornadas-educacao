import fs from "node:fs";
import path from "node:path";
import { db, ready, transaction } from "../src/server/store";
if (
  process.env.PORTAL_TEST_MODE !== "1" ||
  path.resolve(process.env.PORTAL_DB_PATH || "") !==
    path.resolve(".local/e2e.sqlite")
)
  throw new Error(
    "Exemplos técnicos permitidos somente na base isolada de testes.",
  );
async function main() {
  await ready();
  const directory = path.resolve(".local/certificados-e2e");
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(
    path.join(directory, "teste-download.pdf"),
    "%PDF-1.4\n% ARQUIVO TECNICO DE TESTE. SEM VALIDADE INSTITUCIONAL. NAO E UM CERTIFICADO.\n%%EOF\n",
  );
  transaction(() => {
    const insert = db().prepare(
      "INSERT INTO participant_history(id,personId,cpf,registrationId,themeId,journeyName,eventTitle,edition,eventDate,location,participation,professionalSnapshot,createdAt) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)",
    );
    const rows = [
      [
        "own-2025",
        null,
        "00000000000",
        null,
        "paz",
        "Cultura de Paz nas Escolas",
        "Registro histórico de teste 2025",
        "Edição de teste 2025",
        "2025-08-10",
        "Local original de teste",
        "confirmada",
      ],
      [
        "pending-2026",
        "participante-demo",
        "00000000000",
        null,
        "sustentavel",
        "Escola Sustentável",
        "Participação de teste 2026",
        "Edição 2026",
        "2026-07-13",
        "Local original 2026",
        "confirmada",
      ],
      [
        "other-2025",
        "outra-pessoa-demo",
        "00000000001",
        null,
        "mulher",
        "Proteção às mulheres",
        "Registro exclusivo de outra pessoa",
        "Edição 2025",
        "2025-09-01",
        "Outro local",
        "confirmada",
      ],
      [
        "dynamic-2028",
        "participante-demo",
        "00000000000",
        null,
        "antirracista",
        "Minha Escola é Antirracista",
        "Registro técnico 2028",
        "Edição 2028",
        "2028-02-02",
        "",
        "nao_registrada",
      ],
      [
        "missing-2025",
        "participante-demo",
        "00000000000",
        null,
        "paz",
        "Cultura de Paz",
        "Arquivo ausente",
        "Edição 2025",
        "2025-01-01",
        "",
        "confirmada",
      ],
      [
        "revoked-2025",
        "participante-demo",
        "00000000000",
        null,
        "paz",
        "Cultura de Paz",
        "Documento revogado",
        "Edição 2025",
        "2025-01-02",
        "",
        "confirmada",
      ],
      [
        "unsafe-2025",
        "participante-demo",
        "00000000000",
        null,
        "paz",
        "Cultura de Paz",
        "Caminho recusado",
        "Edição 2025",
        "2025-01-03",
        "",
        "confirmada",
      ],
      [
        "linked-2026",
        "participante-demo",
        "00000000000",
        "inscricao-demo-2",
        "paz",
        "Cultura de Paz",
        "Registro vinculado à inscrição anterior",
        "Edição preservada",
        "2026-11-20",
        "Local preservado",
        "nao_registrada",
      ],
    ];
    for (const row of rows)
      insert.run(
        ...row,
        JSON.stringify({
          school: "Escola original preservada",
          enrollment: "000087",
        }),
        new Date().toISOString(),
      );
    const cert = db().prepare(
      "INSERT INTO participant_certificates VALUES(?,?,?,?,?,?)",
    );
    for (const [id, history, key, revoked] of [
      ["cert-own", "own-2025", "teste-download.pdf", null],
      ["cert-other", "other-2025", "teste-download.pdf", null],
      ["cert-missing", "missing-2025", "ausente.pdf", null],
      [
        "cert-revoked",
        "revoked-2025",
        "teste-download.pdf",
        new Date().toISOString(),
      ],
      ["cert-unsafe", "unsafe-2025", "../../portal.sqlite", null],
    ])
      cert.run(
        id,
        history,
        key,
        "teste-download-sem-validade.pdf",
        new Date().toISOString(),
        revoked,
      );
  });
  db().close();
}
main().catch(() => {
  process.stderr.write("Falha ao preparar dados técnicos isolados.\n");
  process.exitCode = 1;
});
