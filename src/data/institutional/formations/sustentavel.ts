import type { Edition, FormationProfile } from "@/lib/formation-content";
import { gefdp, see } from "../institutions";
import { photosOf } from "./photos";

/** Fotos oficiais das pastas "Fotos da Jornada Sustentavel/<ano>". */
const photos2024 = photosOf("sustentavel", 2024, {
  1: "Convidados e integrantes do projeto Porto Cidade posam no palco, atrás de uma fileira de mudas de plantas.",
  2: "Convidado fala ao microfone diante do telão da Jornada Formativa Educação Sem Barreiras; outros convidados acompanham sentados.",
  3: "Grupo com roupas de materiais reaproveitados segura placas dos Objetivos de Desenvolvimento Sustentável; à frente, mudas de plantas.",
  4: "Convidados e equipe posam no palco, cada um com uma muda de planta nas mãos.",
  5: "Músicos com a camiseta do Porto de Cabedelo se apresentam no palco, vistos de trás, de frente para a plateia.",
  6: "Grupo de percussão com a camiseta Baticumlata se apresenta com tambores e outros instrumentos.",
  7: "Mudas de plantas em embalagens de papel, com cartões da Jornada Formativa, ao lado de placas dos Objetivos de Desenvolvimento Sustentável.",
});
// O original 11.png é a mesma foto 3 de 2024, tirada naquela edição; por isso o número não aparece aqui.
const photos2026 = photosOf("sustentavel", 2026, {
  1: "Palestrante com crachá da Jornada fala ao microfone no palco, diante do telão da Jornada Formativa Escola Sustentável.",
  2: "Participantes e equipe posam juntos no auditório lotado, a maioria com a camiseta da Jornada Formativa.",
  3: "Palestrante fala ao microfone em um púlpito de acrílico, diante do telão da Escola Sustentável.",
  4: "Seis pessoas posam com sacolas da Jornada diante do painel da Jornada Formativa Educação Sem Barreiras.",
  5: "Participante faz anotações na plateia, com a pasta da formação no colo.",
  6: "Convidada sentada no palco acompanha a apresentação, com o telão colorido da Escola Sustentável ao fundo.",
  7: "Palestrante fala ao microfone diante do telão verde com o selo da Escola Sustentável.",
  8: "Vista da plateia para o palco; o telão mostra o tema Minha Escola é Sustentável: consumo, descarte e cultura ambiental.",
  9: "Convidada fala ao microfone em uma roda de conversa no palco, ao lado de outro participante.",
  10: "Palestrante gesticula ao microfone diante do telão com o tema Minha Escola é Sustentável.",
  12: "Apresentação de projeto no palco, com uma jovem usando vestido feito de embalagens reaproveitadas.",
});

const tenPoints = { min: 0, max: 10, decimals: 2 };

/**
 * Histórico da Escola Sustentável. Preencher somente com registros confirmados pela equipe: a
 * edição sem nenhuma informação além do ano não aparece ao público. Indicadores, avaliações e
 * campos aceitos estão em src/lib/formation-content.ts. Fotos: arquivos em
 * public/formacoes/sustentavel/<ano>/, com `src`, `alt`, `width` e `height`.
 */
const editions: Edition[] = [
  {
    year: 2026,
    axis: "Consumo, descarte e cultura ambiental",
    description:
      "A proposta formativa aproxima a sustentabilidade das práticas cotidianas da comunidade escolar, incentivando hábitos conscientes de consumo, reaproveitamento de materiais e destinação adequada de resíduos.",
    photos: photos2026,
    // Dados oficiais e ano confirmados pela equipe em 30/12/2026.
    evaluation: {
      respondents: 383,
      scores: {
        geral: { value: 9.45, scale: tenPoints },
        pedagogica: { value: 9.46, scale: tenPoints },
        logistica: { value: 9.19, scale: tenPoints },
      },
    },
    materials: [
      {
        category: "Cartilha",
        title: "Cartilha de Orientação — Escola Sustentável — 2026",
        description:
          "Material de apoio aos profissionais da educação, contendo conceitos, orientações e sugestões de práticas pedagógicas para a promoção da sustentabilidade no ambiente escolar.",
        cover: {
          src: "/materiais/cartilha-escola-sustentavel-2026.webp",
          alt: "Capa da Cartilha de Orientação da Jornada Formativa Escola Sustentável",
          width: 640,
          height: 905,
        },
        formationId: "sustentavel",
        file: {
          href: "/materiais/cartilha-escola-sustentavel-2026.pdf",
          type: "PDF",
          bytes: 3419357,
          pages: 33,
        },
      },
    ],
  },
  // Não houve edição em 2025. Eixo temático e demais dados de 2024 aguardam a equipe.
  {
    year: 2024,
    description:
      "Edição realizada em 2024, ano de início da Jornada Formativa Educação Sem Barreiras.",
    photos: photos2024,
  },
];

export const sustentavel: FormationProfile = {
  tagline: "Educar no presente. Transformar o futuro.",
  about: {
    eyebrow: "SOBRE A FORMAÇÃO",
    title: "Conheça a Escola Sustentável",
    paragraphs: [
      "A Jornada Formativa Escola Sustentável integra o projeto Educação Sem Barreiras, desenvolvido pela Secretaria de Estado da Educação da Paraíba, por meio da Gerência Executiva de Formação e Desenvolvimento dos Profissionais da Educação (GEFDP).",
      "A iniciativa busca fortalecer a educação socioambiental na rede de ensino, capacitando os profissionais da educação para integrar os princípios da sustentabilidade às práticas pedagógicas e ao cotidiano escolar.",
      "Com uma abordagem que contempla as dimensões ambiental, social e econômica, a formação incentiva o desenvolvimento de ações voltadas à preservação do meio ambiente, ao consumo consciente, à responsabilidade coletiva e à formação de cidadãos críticos e comprometidos com a construção de um futuro sustentável.",
    ],
  },
  objectives: {
    eyebrow: "O QUE BUSCAMOS",
    title: "Objetivos da formação",
    items: [
      {
        icon: "consciencia",
        title: "Consciência socioambiental",
        text: "Desenvolver conhecimentos, valores e atitudes voltados à preservação ambiental.",
      },
      {
        icon: "praticas",
        title: "Práticas pedagógicas",
        text: "Integrar a sustentabilidade ao currículo e às diferentes áreas do conhecimento.",
      },
      {
        icon: "consumo",
        title: "Consumo responsável",
        text: "Incentivar a redução de desperdícios, a reutilização e o descarte adequado de resíduos.",
      },
      {
        icon: "engajamento",
        title: "Engajamento coletivo",
        text: "Envolver estudantes, educadores, gestores, famílias e comunidades.",
      },
      {
        icon: "ods",
        title: "Desenvolvimento sustentável",
        text: "Relacionar as ações escolares aos Objetivos de Desenvolvimento Sustentável da Agenda 2030.",
      },
      {
        icon: "protagonismo",
        title: "Protagonismo estudantil",
        text: "Estimular a participação dos estudantes na construção de soluções socioambientais.",
      },
    ],
  },
  pillars: {
    eyebrow: "DIMENSÕES QUE SE COMPLETAM",
    title: "Os três pilares da sustentabilidade",
    center: "Desenvolvimento Sustentável",
    items: [
      {
        icon: "ambiental",
        title: "Ambiental",
        text: "Preservação da natureza, biodiversidade e uso consciente dos recursos naturais.",
      },
      {
        icon: "diversidade",
        title: "Social",
        text: "Inclusão, equidade, cidadania e responsabilidade coletiva.",
      },
      {
        icon: "economico",
        title: "Econômico",
        text: "Utilização eficiente dos recursos, redução de desperdícios e soluções sustentáveis a longo prazo.",
      },
    ],
  },
  // Títulos definidos pela equipe; descrições resumidas dos capítulos 4 e 5 da cartilha de 2026.
  // `photo` é opcional: sem fotografia oficial, o cartão mostra só o ícone.
  practices: {
    eyebrow: "DA FORMAÇÃO À ESCOLA",
    title: "Sustentabilidade na prática escolar",
    items: [
      {
        icon: "horta",
        title: "Hortas escolares e agroecologia",
        text: "Cultivo de hortaliças e frutas com os estudantes, que aprendem sobre o ciclo dos alimentos, a alimentação saudável e o cuidado com os recursos naturais.",
      },
      {
        icon: "residuos",
        title: "Gestão de resíduos e reciclagem",
        text: "Redução, reutilização e reciclagem no dia a dia da escola, com coleta seletiva e orientação sobre a separação correta dos materiais.",
      },
      {
        icon: "agua",
        title: "Uso consciente de água e energia",
        text: "Campanhas de economia, projetos de reuso de água e acompanhamento participativo do consumo de energia.",
      },
      {
        icon: "projetos",
        title: "Projetos pedagógicos interdisciplinares",
        text: "Projetos que conectam a sustentabilidade às diferentes áreas do conhecimento e à realidade local dos estudantes.",
      },
    ],
  },
  history: { eyebrow: "NOSSA TRAJETÓRIA", title: "Histórico das edições" },
  results: { eyebrow: "RESULTADOS", title: "Escola Sustentável em números" },
  evaluations: { eyebrow: "QUEM PARTICIPA, AVALIA", title: "A formação na visão dos participantes" },
  materials: { eyebrow: "MATERIAIS DE APOIO", title: "Cartilhas e materiais pedagógicos" },
  gallery: { eyebrow: "REGISTROS DA EDIÇÃO", title: "Galeria de fotos" },
  commitment: {
    eyebrow: "QUEM REALIZA",
    title: "Realização institucional",
    text: "A Jornada Formativa Escola Sustentável é desenvolvida pela Secretaria de Estado da Educação da Paraíba, por meio da GEFDP.",
    values: [],
    institutions: [see, gefdp],
    credits: {
      title: "Colaboração na cartilha",
      names: [
        "Secretaria de Estado do Meio Ambiente e Sustentabilidade",
        "Universidade Federal da Paraíba (UFPB)",
      ],
    },
  },
  editions,
};
