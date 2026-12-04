import { currentAccount, apiError, noStore } from "@/server/auth";
import { requireRole } from "@/server/store";
import { participantRecords } from "@/server/participant-records";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const account = requireRole(await currentAccount(), "participante");
    return Response.json(
      { records: participantRecords(account) },
      { headers: noStore },
    );
  } catch (error) {
    return apiError(error);
  }
}
