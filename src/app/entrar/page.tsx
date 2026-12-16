import { LoginForm } from "@/components/auth-forms";
import { safeReturnPath } from "@/lib/return-path";
export default async function Entrar({
  searchParams,
}: {
  searchParams: Promise<{ proximo?: string | string[] }>;
}) {
  return (
    <LoginForm
      role="participante"
      returnPath={safeReturnPath((await searchParams).proximo)}
    />
  );
}
