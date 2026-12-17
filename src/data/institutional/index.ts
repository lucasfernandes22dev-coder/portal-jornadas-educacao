import {
  institutionalContent,
  type InstitutionalContent,
} from "@/lib/institutional";
import type { CategoryId, FormationId } from "../formations";

/**
 * Conteúdos fornecidos pela equipe. Sem entrada, ou com campo vazio, o bloco não aparece ao
 * público. Não preencher com exemplos: textos, números, fotos e materiais devem ser oficiais.
 */
/** As Jornadas Formativas têm conteúdo em `jornadas.ts`, usado no Início e em Como Funciona. */
type SimpleCategoryId = Exclude<CategoryId, "jornadas">;
const categories: Partial<Record<SimpleCategoryId, Partial<InstitutionalContent>>> = {};
const formations: Partial<Record<FormationId, Partial<InstitutionalContent>>> = {};

export const categoryContent = (id: SimpleCategoryId) =>
  institutionalContent(categories[id]);
export const formationContent = (id: FormationId) =>
  institutionalContent(formations[id]);
