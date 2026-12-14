import { currentAccount, jsonBody, apiError, noStore } from "@/server/auth";
import { ready, visibleState, mutatePortal } from "@/server/store";
import { portalActionSchema } from "@/server/portal-schema";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    await ready();
    // ?detalhes=1 só tem efeito para quem pode ler inscrições (verificado em visibleState).
    const staffDetails = new URL(request.url).searchParams.get("detalhes") === "1";
    return Response.json(visibleState(await currentAccount(), { staffDetails }), {
      headers: noStore,
    });
  } catch (e) {
    return apiError(e);
  }
}
export async function POST(request: Request) {
  try {
    const action = portalActionSchema.parse(await jsonBody(request));
    return Response.json(mutatePortal(await currentAccount(), action), {
      headers: noStore,
    });
  } catch (e) {
    return apiError(e);
  }
}
