import {
  Building2,
  ClipboardCheck,
  HeartHandshake,
  MapPinned,
  MessagesSquare,
  Presentation,
  School,
  Search,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { StepIcon as IconName } from "@/lib/jornadas-content";

const icons: Record<IconName, LucideIcon> = {
  diagnostico: Search,
  formacao: Presentation,
  compartilhamento: MessagesSquare,
  acompanhamento: ClipboardCheck,
  secretaria: Building2,
  regionais: MapPinned,
  escolas: School,
  estudantes: Users,
  diversidade: HeartHandshake,
};
export function StepIcon({ name, size = 28 }: { name: IconName; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}
