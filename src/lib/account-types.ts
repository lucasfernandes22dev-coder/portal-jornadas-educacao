export type Role = "participante" | "admin" | "supervisor";
export type StaffRole = Exclude<Role, "participante">;
export type ProfessionalLink = {
  id: string;
  personId: string;
  enrollment: string;
  gre: string;
  city: string;
  school: string;
  representative: string;
  inep?: string;
  function?: string;
  curricular?: string;
};
export type AccountView = {
  id: string;
  personId: string;
  role: Role;
  status: "ativo" | "bloqueado";
  mustChange: boolean;
  /** Registro legado preservado; não condiciona acesso ou edição cadastral. */
  confirmed: boolean;
  lastAccess: string | null;
  createdAt: string;
  updatedAt: string;
  lastReset: string | null;
  name: string;
  cpf: string;
  email: string;
  phone: string;
  academic: string;
  nationality: string;
  gender: string;
  links: ProfessionalLink[];
};
export type AuditView = {
  id: string;
  actor: string;
  action: string;
  target: string;
  details: string;
  createdAt: string;
};
export type CollaboratorView = Pick<AccountView, "id" | "personId" | "name" | "cpf" | "email" | "phone" | "status" | "mustChange" | "createdAt" | "updatedAt"> & {
  role: StaffRole;
  sector: string;
  teamFunction: string;
};
