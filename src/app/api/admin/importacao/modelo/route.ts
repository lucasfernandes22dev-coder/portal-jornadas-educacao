import { readFile } from "node:fs/promises";
import path from "node:path";
import { currentAccount, apiError, noStore } from "@/server/auth";
import { requirePermission } from "@/server/store";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    requirePermission(await currentAccount(false), "participants:import");
    const content = await readFile(path.join(process.cwd(), "src/assets/templates/MODELO_CADASTRO_PARTICIPANTES.xlsx"));
    requirePermission(await currentAccount(false), "participants:import");
    return new Response(new Uint8Array(content), { headers: {
      ...noStore, "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="MODELO_CADASTRO_PARTICIPANTES.xlsx"', "X-Content-Type-Options": "nosniff",
    } });
  } catch (error) { return apiError(error); }
}
