export const importColumns = [
  {
    key: "name",
    label: "Nome completo",
    required: true,
    example: "Profissional Exemplo",
    description: "Nome completo, preservando acentos.",
  },
  {
    key: "cpf",
    label: "CPF",
    required: true,
    example: "000.000.000-00 (somente teste isolado)",
    description:
      "Texto com 11 dígitos. Pontos e hífen são normalizados. Novos cadastros exigem dígitos verificadores válidos; exemplos inválidos são aceitos apenas nos testes isolados.",
  },
  {
    key: "email",
    label: "E-mail",
    required: true,
    example: "profissional@example.com",
    description: "Endereço de e-mail com formato válido.",
  },
  {
    key: "inep",
    label: "Código INEP",
    required: true,
    example: "00000001",
    description:
      "Texto com exatamente oito dígitos, pertencente ao vínculo profissional.",
  },
  {
    key: "enrollment",
    label: "Matrícula funcional",
    required: false,
    example: "000087",
    description:
      "Texto opcional com até 20 dígitos. Não é necessária para criar o vínculo.",
  },
  {
    key: "gre",
    label: "GRE",
    required: false,
    example: "GRE Exemplo A",
    description: "Nome ou identificação da gerência regional.",
  },
  {
    key: "city",
    label: "Município",
    required: false,
    example: "Município Exemplo",
    description: "Município do vínculo.",
  },
  {
    key: "school",
    label: "Escola",
    required: false,
    example: "Escola Exemplo",
    description: "Nome da escola do vínculo.",
  },
  {
    key: "function",
    label: "Função",
    required: false,
    example: "Docente",
    description: "Função exercida neste vínculo.",
  },
  {
    key: "curricular",
    label: "Componente curricular",
    required: false,
    example: "Matemática",
    description: "Componente curricular deste vínculo, quando aplicável.",
  },
  {
    key: "phone",
    label: "Telefone",
    required: false,
    example: "(00) 00000-0000",
    description:
      "Contato opcional. Não preencher com valor inventado quando ausente.",
  },
  {
    key: "academic",
    label: "Formação acadêmica",
    required: false,
    example: "Licenciatura (exemplo)",
    description: "Formação acadêmica informada pela instituição.",
  },
  {
    key: "nationality",
    label: "Nacionalidade",
    required: false,
    example: "Brasileira (exemplo)",
    description: "Nacionalidade, quando informada.",
  },
  {
    key: "gender",
    label: "Gênero",
    required: false,
    example: "Deixar vazio quando ausente",
    description: "Informação opcional. Deixar vazio quando não disponível.",
  },
  {
    key: "representative",
    label: "Representação escolar",
    required: false,
    example: "Representante da escola (exemplo)",
    description: "Representação escolar neste vínculo, quando informada.",
  },
] as const;
export type ImportField = (typeof importColumns)[number]["key"];
export type ImportCategory =
  "novo" | "existente" | "vinculo" | "duplicado" | "inconsistente";
export const importCategoryLabels: Record<ImportCategory, string> = {
  novo: "Novo cadastro",
  existente: "Registro existente",
  vinculo: "Possível novo vínculo",
  duplicado: "Duplicidade",
  inconsistente: "Inconsistência",
};
export type ImportPreview = {
  token: string;
  totalRows: number;
  counts: Record<ImportCategory, number>;
  rows: {
    line: number;
    name: string;
    cpf: string;
    category: ImportCategory;
    reason: string;
  }[];
  issues: { line: number; reason: string }[];
  canImport: boolean;
  notice: string;
};
