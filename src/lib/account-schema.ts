import { z } from "zod";
import { institutions } from "@/data/demo";
export const normalizeCpf = (value: string) => value.replace(/\D/g, "");
const text = z.string().trim().max(160);
export const fictitiousCpf = z
  .string()
  .transform(normalizeCpf)
  .refine(
    (v) => /^000\d{8}$/.test(v),
    "Use somente um CPF fictício começando por 000 (11 dígitos).",
  );
export const profileSchema = z.object({
  email: z
    .string()
    .trim()
    .email()
    .max(160)
    .refine(
      (v) => v.endsWith("@example.com"),
      "Use e-mail fictício @example.com.",
    ),
  phone: z
    .string()
    .max(24)
    .refine(
      (v) => !/[1-9]/.test(v),
      "Use telefone ilustrativo somente com zeros.",
    ),
  academic: text.min(1),
  nationality: text,
  gender: text,
});
export const linkSchema = z
  .object({
    id: z.string().max(80).optional(),
    enrollment: z
      .string()
      .regex(
        /^\d{1,20}$/,
        "Informe uma matrícula de exemplo, preservando zeros.",
      ),
    gre: text,
    city: text,
    school: text,
    representative: text.min(1),
  })
  .refine(
    (v) =>
      institutions
        .find((g) => g.gre === v.gre)
        ?.cities.find((c) => c.name === v.city)
        ?.schools.includes(v.school),
    "Escolha GRE, município e escola de exemplo compatíveis.",
  );
export const personSchema = profileSchema
  .extend({
    name: text
      .min(3)
      .refine(
        (v) => /exemplo|fict[ií]ci/i.test(v),
        "Use um nome explicitamente fictício (Exemplo ou Fictício).",
      ),
    cpf: fictitiousCpf,
    links: z.array(linkSchema).min(1).max(10),
  })
  .refine(
    (v) => new Set(v.links.map((l) => l.enrollment)).size === v.links.length,
    "Não repita a mesma matrícula nesta pessoa.",
  );
export const passwordSchema = z
  .string()
  .min(15, "Use uma senha com pelo menos 15 caracteres.")
  .max(128, "Use no máximo 128 caracteres.");
export const loginSchema = z.object({
  cpf: z.string().max(24),
  password: z.string().min(1).max(128),
  role: z.enum(["participante", "admin"]),
});
