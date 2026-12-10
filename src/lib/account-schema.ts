import { z } from "zod";
export const normalizeCpf = (value: string) => value.replace(/\D/g, "");
const text = z.string().trim().max(160);
const optionalText = text.default("");
export function validCpf(value: string) {
  const cpf = normalizeCpf(value);
  if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) return false;
  for (const length of [9, 10]) {
    let sum = 0;
    for (let index = 0; index < length; index++)
      sum += Number(cpf[index]) * (length + 1 - index);
    const digit = (sum * 10) % 11;
    if ((digit === 10 ? 0 : digit) !== Number(cpf[length])) return false;
  }
  return true;
}
const cpfText = z
  .string()
  .trim()
  .max(24)
  .regex(/^[\d.\-\s]+$/, "CPF inválido.")
  .transform(normalizeCpf);
export const profileSchema = z.object({
  email: z.string().trim().email("E-mail inválido.").max(160),
  phone: z.string().trim().max(40).default(""),
  academic: optionalText,
  nationality: optionalText,
  gender: optionalText,
});
export const linkSchema = z.object({
  id: z.string().max(80).default(""),
  enrollment: text
    .regex(/^\d{0,20}$/, "Matrícula deve conter até 20 dígitos.")
    .default(""),
  inep: text
    .regex(/^(\d{8})?$/, "Código INEP deve conter oito dígitos.")
    .default(""),
  gre: optionalText,
  city: optionalText,
  school: optionalText,
  function: optionalText,
  curricular: optionalText,
  representative: optionalText,
});
export function linkIdentity(link: {
  enrollment: string;
  inep?: string;
  function?: string;
  curricular?: string;
  id?: string;
}) {
  return link.enrollment
    ? `matricula:${link.enrollment}`
    : link.inep
      ? JSON.stringify([link.inep, link.function || "", link.curricular || ""])
      : `legado:${link.id || ""}`;
}
const personBase = profileSchema.extend({
  name: text.min(1, "Nome completo é obrigatório."),
  links: z.array(linkSchema).min(1).max(50),
});
function verifyLinks(
  value: { links: z.infer<typeof linkSchema>[] },
  context: z.RefinementCtx,
  legacy: boolean,
) {
  const used = new Set<string>();
  value.links.forEach((link, index) => {
    if (!link.inep && !(legacy && link.id))
      context.addIssue({
        code: "custom",
        path: ["links", index, "inep"],
        message: "Código INEP é obrigatório para novos vínculos.",
      });
    const key = linkIdentity(link);
    if (used.has(key))
      context.addIssue({
        code: "custom",
        path: ["links", index],
        message: "Vínculo ou matrícula duplicada nesta pessoa.",
      });
    used.add(key);
  });
}
export function createPersonSchema(synthetic = false) {
  return personBase
    .extend({
      cpf: cpfText.refine(
        (value) => validCpf(value) || (synthetic && /^000\d{8}$/.test(value)),
        "CPF inválido: confira os dígitos verificadores.",
      ),
    })
    .superRefine((value, context) => verifyLinks(value, context, false));
}
export function createCollaboratorSchema(synthetic = false) {
  return z.object({
    name: text.min(1, "Nome completo é obrigatório."),
    cpf: cpfText.refine((value) => validCpf(value) || (synthetic && /^000\d{8}$/.test(value)), "CPF inválido: confira os dígitos verificadores."),
    email: profileSchema.shape.email,
    phone: profileSchema.shape.phone,
    role: z.enum(["admin", "supervisor"]),
    sector: optionalText,
    teamFunction: optionalText,
  });
}
export const collaboratorUpdateSchema = createCollaboratorSchema().extend({
  cpf: cpfText.refine((value) => /^\d{11}$/.test(value), "CPF inválido."),
});
export type CollaboratorInput = z.infer<ReturnType<typeof createCollaboratorSchema>>;
export const personSchema = createPersonSchema();
// CPF já cadastrado identifica o legado; não autoriza criar outra conta.
export const existingPersonImportSchema = personBase
  .extend({ cpf: cpfText.refine((value) => /^\d{11}$/.test(value), "CPF inválido.") })
  .superRefine((value, context) => verifyLinks(value, context, false));
// Cadastros antigos conservam CPF/INEP incompletos; somente novos vínculos exigem INEP.
export const personUpdateSchema = personBase
  .extend({
    cpf: cpfText.refine((value) => /^\d{11}$/.test(value), "CPF inválido."),
  })
  .superRefine((value, context) => verifyLinks(value, context, true));
export type PersonInput = z.infer<typeof personSchema>;
export const passwordSchema = z
  .string()
  .min(15, "Use uma senha com pelo menos 15 caracteres.")
  .max(128, "Use no máximo 128 caracteres.");
export const loginSchema = z.object({
  cpf: z.string().max(24),
  password: z.string().min(1).max(128),
  role: z.enum(["participante", "admin", "supervisor"]),
});
