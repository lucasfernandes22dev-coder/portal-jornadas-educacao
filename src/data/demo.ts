import type { PortalEvent, Registration, ThemeId } from "@/lib/types";

export const DEMO_TODAY = "2026-12-01";
export const themes: {
  id: ThemeId;
  title: string;
  titleLead: string;
  titleEmphasis: string;
  short: string;
  description: string;
  color: string;
}[] = [
  {
    id: "paz",
    title: "Cultura de Paz nas Escolas",
    titleLead: "Cultura de",
    titleEmphasis: "Paz nas Escolas",
    short: "Cultura de paz",
    description:
      "Escuta, diálogo e convivência para transformar o cotidiano escolar.",
    color: "#533A91",
  },
  {
    id: "antirracista",
    title: "Minha Escola é Antirracista",
    titleLead: "Minha Escola",
    titleEmphasis: "é Antirracista",
    short: "Educação antirracista",
    description:
      "Práticas pedagógicas que reconhecem identidades e promovem a equidade.",
    color: "#EE8662",
  },
  {
    id: "sustentavel",
    title: "Escola Sustentável",
    titleLead: "Escola",
    titleEmphasis: "Sustentável",
    short: "Sustentabilidade",
    description:
      "Novos olhares para o cuidado com a vida e com o nosso território.",
    color: "#49D6C4",
  },
  {
    id: "mulher",
    title: "Prevenção e Enfrentamento à Violência Contra a Mulher",
    titleLead: "Prevenção e",
    titleEmphasis: "Enfrentamento à Violência Contra a Mulher",
    short: "Proteção às mulheres",
    description:
      "Educação, acolhimento e prevenção para uma sociedade mais justa.",
    color: "#EE8AE5",
  },
];

// Referências inteiramente inventadas. Não representam a rede estadual.
export const institutions = [
  {
    gre: "GRE Exemplo A",
    cities: [
      {
        name: "Município Horizonte (fictício)",
        schools: ["Escola Exemplo Aurora", "Escola Exemplo Semente"],
      },
      {
        name: "Município Caminhos (fictício)",
        schools: ["Escola Exemplo Caminhos"],
      },
    ],
  },
  {
    gre: "GRE Exemplo B",
    cities: [
      {
        name: "Município Encontro (fictício)",
        schools: ["Escola Exemplo Encontro", "Escola Exemplo Saberes"],
      },
    ],
  },
];
export const demoProfile = {
  id: "participante-demo",
  name: "Participante Exemplo",
  cpf: "000.000.000-00",
  email: "participante@example.com",
  phone: "(00) 00000-0000",
  enrollment: "000001",
};
export const academicOptions = [
  "Graduação (exemplo)",
  "Especialização (exemplo)",
  "Mestrado (exemplo)",
  "Doutorado (exemplo)",
];
export const representativeOptions = [
  "Representante da escola (exemplo)",
  "Não representante (exemplo)",
];

const base = {
  time: "08:00",
  endTime: "17:00",
  modality: "Presencial" as const,
  capacity: 80,
  registrationStart: "2026-12-01",
  registrationEnd: "2026-12-10",
  closed: false,
  gre: institutions[0].gre,
  city: institutions[0].cities[0].name,
  school: institutions[0].cities[0].schools[0],
  speakers: "Equipe Formadora Exemplo (fictícia)",
  program:
    "08h · Acolhimento e abertura\n09h · Conversa com a equipe formadora\n12h · Intervalo\n14h · Trocas e práticas pedagógicas\n16h30 · Encerramento",
};
// Edição histórica com inscrição: conservada nos dados, fora da agenda pública.
export const unlistedDemoEventIds = new Set(["encontro-de-saberes"]);

export const demoEvents: PortalEvent[] = [
  {
    ...base,
    id: "dialogos-para-a-paz",
    themeId: "paz",
    title: "Diálogos que constroem uma cultura de paz",
    date: "2026-12-12",
    location: "Centro de Formação Exemplo · Auditório",
    description:
      "Um encontro para compartilhar experiências de escuta, mediação de conflitos e convivência. Vamos construir, juntos, caminhos para uma escola mais acolhedora.",
    activities: [
      {
        id: "escuta",
        title: "Oficina de escuta e diálogo",
        time: "14:00–15:00",
        speaker: "Formador Exemplo A",
        capacity: 30,
      },
      {
        id: "mediacao",
        title: "Oficina de mediação de conflitos",
        time: "15:15–16:15",
        speaker: "Formadora Exemplo B",
        capacity: 30,
      },
    ],
  },
  {
    ...base,
    id: "praticas-antirracistas",
    themeId: "antirracista",
    title: "Práticas antirracistas na sala de aula",
    date: "2026-12-15",
    registrationEnd: "2026-12-14",
    location: "Escola Exemplo Semente · Espaço de encontros",
    school: institutions[0].cities[0].schools[1],
    description:
      "Uma jornada de reflexão e construção de práticas pedagógicas comprometidas com a equidade racial e com a valorização das identidades.",
    activities: [],
  },
  {
    ...base,
    id: "territorios-sustentaveis",
    themeId: "sustentavel",
    title: "Escola e território: futuros sustentáveis",
    date: "2026-12-18",
    registrationEnd: "2026-12-17",
    location: "Ambiente virtual demonstrativo",
    modality: "Online",
    gre: institutions[1].gre,
    city: institutions[1].cities[0].name,
    school: institutions[1].cities[0].schools[0],
    description:
      "Educação ambiental conectada ao território. Uma oportunidade de trocar ideias sobre projetos sustentáveis e participação da comunidade escolar.",
    activities: [],
  },
  {
    ...base,
    id: "educar-para-proteger",
    themeId: "mulher",
    title: "Educar para acolher e proteger",
    date: "2026-12-20",
    registrationEnd: "2026-12-19",
    location: "Centro de Formação Exemplo · Sala de diálogo",
    description:
      "Formação demonstrativa sobre educação para o respeito, prevenção e acolhimento no ambiente escolar.",
    capacity: 1,
    activities: [],
  },
  {
    ...base,
    id: "encontro-de-saberes",
    themeId: "paz",
    title: "Encontro de saberes e convivência",
    date: "2026-11-20",
    registrationStart: "2026-11-01",
    registrationEnd: "2026-11-19",
    closed: true,
    location: "Escola Exemplo Caminhos",
    city: institutions[0].cities[1].name,
    school: institutions[0].cities[1].schools[0],
    description:
      "Edição anterior fictícia para demonstrar o histórico de eventos e de inscrições.",
    activities: [],
  },
];
export const demoRegistrations: Registration[] = [
  {
    id: "inscricao-demo-1",
    eventId: "educar-para-proteger",
    participantId: "outra-pessoa-demo",
    activityIds: [],
    status: "inscrito",
    gre: institutions[0].gre,
    city: institutions[0].cities[0].name,
    school: institutions[0].cities[0].schools[0],
    academic: academicOptions[0],
    representative: representativeOptions[0],
    nationality: "Brasileira (exemplo)",
    gender: "",
  },
  {
    id: "inscricao-demo-2",
    eventId: "encontro-de-saberes",
    participantId: demoProfile.id,
    activityIds: [],
    status: "inscrito",
    gre: institutions[0].gre,
    city: institutions[0].cities[1].name,
    school: institutions[0].cities[1].schools[0],
    academic: academicOptions[0],
    representative: representativeOptions[0],
    nationality: "",
    gender: "",
  },
];
