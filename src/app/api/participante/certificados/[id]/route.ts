import { currentAccount, apiError } from "@/server/auth";
import { AccessError, requireRole } from "@/server/store";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Endereço legado preservado sem disponibilizar documentos nesta etapa.
export async function GET() {
  try {
    requireRole(await currentAccount(), "participante");
    throw new AccessError("Documento não disponível.", 404);
  } catch (error) {
    return apiError(error);
  }
}
