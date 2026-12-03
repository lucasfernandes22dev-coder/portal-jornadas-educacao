import { currentAccount, jsonBody, apiError, noStore } from "@/server/auth";
import { ready, visibleState, mutatePortal } from "@/server/store";
import { portalActionSchema } from "@/server/portal-schema";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    await ready();
    return Response.json(visibleState(await currentAccount()), {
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
