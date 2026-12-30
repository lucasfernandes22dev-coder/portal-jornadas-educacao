import {
  BookOpen,
  Building2,
  ClipboardCheck,
  Coins,
  Droplets,
  Earth,
  HeartHandshake,
  Leaf,
  MapPinned,
  Megaphone,
  MessagesSquare,
  Presentation,
  Puzzle,
  Recycle,
  School,
  Search,
  ShoppingBasket,
  Sprout,
  TreePine,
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
  consciencia: Leaf,
  praticas: BookOpen,
  consumo: ShoppingBasket,
  engajamento: Users,
  ods: Earth,
  protagonismo: Megaphone,
  ambiental: TreePine,
  economico: Coins,
  horta: Sprout,
  residuos: Recycle,
  agua: Droplets,
  projetos: Puzzle,
};
export function StepIcon({ name, size = 28 }: { name: IconName; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}
