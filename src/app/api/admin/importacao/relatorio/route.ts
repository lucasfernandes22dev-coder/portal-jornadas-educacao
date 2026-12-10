import { currentAccount, apiError, noStore } from "@/server/auth";
import { requirePermission, AccessError } from "@/server/store";
import { inconsistencyReport } from "@/server/participant-import";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    const actor = requirePermission(await currentAccount(false), "participants:import");
    const token = new URL(request.url).searchParams.get("token") || "";
    if (token.length > 100) throw new AccessError("Prévia indisponível.", 410);
    const content = await inconsistencyReport(token, actor);
    requirePermission(await currentAccount(false), "participants:import");
    return new Response(new Uint8Array(content), { headers: {
      ...noStore, "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="RELATORIO_INCONSISTENCIAS.xlsx"', "X-Content-Type-Options": "nosniff",
    } });
  } catch (error) { return apiError(error); }
}
