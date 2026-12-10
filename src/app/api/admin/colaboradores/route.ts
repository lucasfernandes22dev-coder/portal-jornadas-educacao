import { z } from "zod";
import { apiError, currentAccount, jsonBody, noStore } from "@/server/auth";
import { AccessError, requirePermission } from "@/server/store";
import {
  collaboratorView,
  listCollaborators,
  manageCollaborator,
} from "@/server/collaborators";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    requirePermission(await currentAccount(), "collaborators:read");
    const id = new URL(request.url).searchParams.get("id");
    if (id) {
      const collaborator = collaboratorView(z.string().max(100).parse(id));
      if (!collaborator)
        throw new AccessError("Colaborador não encontrado.", 404);
      return Response.json({ collaborator }, { headers: noStore });
    }
    return Response.json(
      { collaborators: listCollaborators() },
      { headers: noStore },
    );
  } catch (error) {
    return apiError(error);
  }
}
export async function POST(request: Request) {
  try {
    const actor = requirePermission(
      await currentAccount(),
      "collaborators:read",
    );
    const body = await jsonBody(request);
    return Response.json(
      await manageCollaborator(actor, body, async () =>
        requirePermission(await currentAccount(), "collaborators:read"),
      ),
      { headers: noStore },
    );
  } catch (error) {
    if (error instanceof z.ZodError)
      return apiError(
        new AccessError(
          error.issues
            .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
            .join("; "),
        ),
      );
    return apiError(error);
  }
}
