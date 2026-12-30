import { BookOpen, Languages, MapPinned, MessagesSquare, School, type LucideIcon } from "lucide-react";
import { formationOf, type FormationId } from "@/data/formations";
import { ThemeSymbol } from "./theme-symbol";

/** Ícones comuns das formações ainda sem símbolo oficial. */
const icons: Partial<Record<FormationId, LucideIcon>> = {
  diretores: School,
  "gerencias-regionais": MapPinned,
  "lingua-inglesa": Languages,
  espanhol: MessagesSquare,
};

/** Símbolo oficial da formação ou, enquanto não houver, um ícone comum. */
export function FormationIcon({ id, size }: { id: FormationId; size: number }) {
  if (!formationOf(id).provisional) return <ThemeSymbol theme={id} size={size} />;
  const Icon = icons[id] ?? BookOpen;
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}
