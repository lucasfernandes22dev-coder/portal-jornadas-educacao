import { requirePage } from "@/server/auth";
import { redirect } from "next/navigation";
export default async function Admin() {
  await requirePage("staff");
  redirect("/admin/participantes");
}
