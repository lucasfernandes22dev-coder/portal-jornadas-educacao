import type { Role } from "./account-types";

export const roleLabels: Record<Role, string> = {
  admin: "Administrador",
  supervisor: "Supervisor",
  participante: "Participante",
};
export const isStaffRole = (role: Role): role is "admin" | "supervisor" =>
  role !== "participante";
const staff: readonly Role[] = ["admin", "supervisor"];
const admin: readonly Role[] = ["admin"];
export const permissionRoles = {
  "participants:read": staff,
  "participants:create": admin,
  "participants:update": admin,
  "participants:import": admin,
  "participants:reset": admin,
  "participants:status": admin,
  "collaborators:read": admin,
  "collaborators:create": admin,
  "collaborators:update": admin,
  "collaborators:role": admin,
  "collaborators:reset": admin,
  "collaborators:status": admin,
  "events:read": staff,
  "events:update": staff,
  "events:create": staff,
  "events:publish": staff,
  "events:duplicate": staff,
  "events:archive": staff,
  "events:identity": staff,
  "events:restore": admin,
  "events:delete": admin,
  "registrations:read": staff,
  "registrations:manage": staff,
  "registrations:export": admin,
  "password:self": ["admin", "supervisor", "participante"],
  // Capacidade reservada; não cria rotas, telas ou serviços desses módulos.
  "future:checkin": staff,
  "future:evaluations:read": staff,
  "future:reports:read": staff,
} satisfies Record<string, readonly Role[]>;
export type Permission = keyof typeof permissionRoles;
export function can(role: Role, permission: Permission) {
  return (permissionRoles[permission] as readonly Role[]).includes(role);
}
const navigation = [
  {
    href: "/admin/jornadas", label: "Gestão de Formações", profileLabel: "Gestão de Formações", permission: "events:read",
  },
  {
    href: "/admin/participantes",
    label: "Gestão de participantes",
    profileLabel: "Gestão de Participantes",
    permission: "participants:read",
  },
  {
    href: "/admin/colaboradores",
    label: "Colaboradores",
    profileLabel: "Colaboradores",
    permission: "collaborators:read",
  },
  {
    href: "/admin/importar",
    label: "Importar base",
    profileLabel: "Importar Base",
    permission: "participants:import",
  },
  {
    href: "/admin/alterar-senha",
    label: "Alterar senha",
    profileLabel: "Alterar senha",
    permission: "password:self",
  },
] as const;
export function staffNavigation(role: Role) {
  return isStaffRole(role)
    ? navigation.filter((item) => can(role, item.permission))
    : [];
}
