import type { Edition, FormationProfile } from "@/lib/formation-content";
import { gefdp, see } from "../institutions";
import { photosOf } from "./photos";

/**
 * Fotos oficiais da pasta "Jornada Formativa Prevenção e Enfrentamento à Violência Contra a
 * Mulher/2026". Na 7, o telefone e o e-mail que apareciam no telão estão desfocados.
 */
const photos2026 = photosOf("mulher", 2026, {
  1: "Convidada em pé fala ao microfone no palco; outras duas acompanham sentadas, diante do telão da Jornada Formativa.",
  2: "Quarteto de cordas se apresenta no palco, diante do telão da Jornada Formativa.",
  3: "Palestrante fala ao microfone em um púlpito de acrílico, ao lado do telão com o slide Culminância.",
  4: "Participantes, convidados e equipe posam juntos no auditório lotado.",
  5: "Convidada fala ao microfone no palco, com o telão da Jornada Formativa ao fundo e duas convidadas sentadas.",
  6: "Palestrante sorri ao falar ao microfone diante do telão roxo da Jornada Formativa.",
  7: "Quatro integrantes do Serviço de Saúde Emocional no palco; uma delas fala ao microfone.",
  8: "Convidado de boina fala ao microfone no palco, de frente para a plateia; balões cor-de-rosa e azuis enfeitam a borda.",
  9: "Convidada fala ao microfone diante do telão do projeto Antes que Aconteça nas Escolas; outro convidado acompanha em pé.",
  10: "Convidado de boina, em primeiro plano, fala ao microfone para o auditório cheio.",
  11: "Mulher com a camiseta da campanha Antes que Aconteça fala ao microfone; ao fundo, convidadas aplaudem.",
  12: "Plateia cheia acompanha o evento; vários participantes registram o momento com o celular.",
  13: "Participantes e equipe posam no auditório; à frente, duas pessoas mostram a cartilha cor-de-rosa da formação.",
  14: "Músicos tocam violino, violoncelos e contrabaixo durante o evento.",
  15: "Palestrante de casaco vermelho, de costas, apresenta o slide O programa que fortalece nossa atuação.",
});

const tenPoints = { min: 0, max: 10, decimals: 2 };

/**
 * Histórico da formação. Preencher somente com registros confirmados pela equipe; campos aceitos em
 * src/lib/formation-content.ts. Aguardam confirmação: período, carga horária e eixo temático de
 * 2026 e a realização em outros anos (a cartilha de 2025 cita a temática no planejamento de 2024).
 */
const editions: Edition[] = [
  {
    year: 2026,
    description:
      "Edição realizada em 2026, com foco na prevenção da violência de gênero, na promoção da equidade e na construção de ambientes escolares seguros e acolhedores.",
    photos: photos2026,
    // Dados informados pela equipe; ano confirmado em 30/12/2026. São 511 participantes no evento:
    // não se sabe quantos responderam à avaliação.
    evaluation: {
      attendees: 511,
      scores: {
        geral: { value: 97, scale: { min: 0, max: 100, unit: "%" } },
        pedagogica: { value: 9.67, scale: tenPoints },
        logistica: { value: 9.44, scale: tenPoints },
      },
      note: "A formação apresentou resultados positivos de satisfação e qualidade pedagógica. Os indicadores contribuem para o aprimoramento contínuo das ações formativas e para o fortalecimento das iniciativas educacionais voltadas à prevenção e ao enfrentamento da violência contra a mulher.",
    },
    materials: [
      {
        category: "Cartilha · 2ª edição",
        title: "Cartilha de Orientação — Prevenção e Enfrentamento à Violência contra a Mulher",
        description:
          "Material orientador destinado aos profissionais da educação, abordando as diferentes formas de violência contra a mulher, seus impactos no ambiente escolar, estratégias de prevenção, equidade de gênero, redes de proteção e sugestões de práticas pedagógicas.",
        cover: {
          src: "/materiais/cartilha-prevencao-violencia-contra-a-mulher-2025.webp",
          alt: "Capa da Cartilha de Orientação da Jornada Formativa Prevenção e Enfrentamento à Violência contra a Mulher",
          width: 640,
          height: 905,
        },
        formationId: "mulher",
        // Ano da cartilha. Fica aqui para não publicar uma edição de 2025 ainda não confirmada.
        year: 2025,
        file: {
          href: "/materiais/cartilha-prevencao-violencia-contra-a-mulher-2025.pdf",
          type: "PDF",
          bytes: 1352711,
          pages: 28,
        },
      },
    ],
  },
];

export const mulher: FormationProfile = {
  tagline: "Educar para o respeito. Transformar para proteger.",
  intro:
    "Fortalecendo o papel da educação na prevenção da violência de gênero, na promoção da equidade e na construção de ambientes escolares seguros e acolhedores.",
  about: {
    eyebrow: "SOBRE A FORMAÇÃO",
    title: "Conheça a formação",
    paragraphs: [
      "A Jornada Formativa Prevenção e Enfrentamento à Violência contra a Mulher integra o projeto Educação Sem Barreiras, desenvolvido pela Secretaria de Estado da Educação da Paraíba, por meio da Gerência Executiva de Formação e Desenvolvimento dos Profissionais da Educação (GEFDP).",
      "A iniciativa tem como objetivo capacitar os profissionais da educação para compreender, identificar, prevenir e enfrentar as diferentes manifestações da violência contra a mulher, reconhecendo seus impactos na vida das estudantes e de toda a comunidade escolar.",
      "A formação promove reflexões sobre equidade de gênero, direitos das mulheres, desconstrução de estereótipos e prevenção de comportamentos discriminatórios, incentivando práticas pedagógicas que fortaleçam o respeito, a cidadania e a dignidade humana.",
      "Por meio da articulação entre educação, políticas públicas e redes de proteção, a Jornada busca contribuir para a construção de escolas seguras, inclusivas e comprometidas com uma sociedade livre de violência.",
    ],
  },
  objectives: {
    eyebrow: "O QUE BUSCAMOS",
    title: "Objetivos da formação",
    items: [
      {
        icon: "conscientizacao",
        title: "Conscientização",
        text: "Promover a compreensão das diferentes formas de violência contra a mulher e de seus impactos sociais e educacionais.",
      },
      {
        icon: "prevencao",
        title: "Prevenção da violência",
        text: "Incentivar ações educativas que contribuam para a prevenção da violência de gênero no ambiente escolar e na sociedade.",
      },
      {
        icon: "equidade",
        title: "Equidade de gênero",
        text: "Desconstruir estereótipos e preconceitos, promovendo relações pautadas no respeito e na igualdade de oportunidades.",
      },
      {
        icon: "acolhimento",
        title: "Acolhimento e proteção",
        text: "Fortalecer a capacidade da comunidade escolar de reconhecer situações de violência e promover um acolhimento respeitoso.",
      },
      {
        icon: "direitos",
        title: "Direitos e cidadania",
        text: "Ampliar o conhecimento sobre os direitos das mulheres, as políticas públicas e os mecanismos institucionais de proteção.",
      },
      {
        icon: "praticas",
        title: "Práticas pedagógicas",
        text: "Integrar a temática ao currículo escolar por meio de projetos interdisciplinares, atividades educativas e ações de conscientização.",
      },
    ],
  },
  // Adaptação editorial dos conteúdos da cartilha para o portal; não é metodologia oficial.
  pillars: {
    eyebrow: "CAMINHOS QUE SE COMPLETAM",
    title: "Pilares da formação",
    // Espaços fixos: o diagrama quebra a linha nos espaços comuns.
    center: "Educação para\u00a0o\u00a0respeito",
    items: [
      {
        icon: "prevencao",
        title: "Prevenir",
        text: "Promover conhecimento, conscientização e práticas educativas voltadas à construção de relações respeitosas.",
      },
      {
        icon: "acolhimento",
        title: "Acolher",
        text: "Fortalecer a escuta, o respeito e a construção de ambientes seguros para a comunidade escolar.",
      },
      {
        icon: "enfrentamento",
        title: "Enfrentar",
        text: "Estimular ações institucionais articuladas com as redes de proteção e enfrentamento à violência contra a mulher.",
      },
    ],
  },
  // As fotos oficiais mostram o encontro, não estas práticas; por isso os cartões ficam só com o ícone.
  practices: {
    eyebrow: "DA FORMAÇÃO À ESCOLA",
    title: "Da formação à prática escolar",
    items: [
      {
        icon: "compartilhamento",
        title: "Diálogo e conscientização",
        text: "Realizar rodas de conversa, debates, palestras e atividades que promovam reflexões sobre respeito, direitos e equidade de gênero.",
      },
      {
        icon: "projetos",
        title: "Projetos interdisciplinares",
        text: "Integrar a temática aos diferentes componentes curriculares por meio de projetos, pesquisas e produções pedagógicas.",
      },
      {
        icon: "arte",
        title: "Arte e expressão",
        text: "Incentivar produções artísticas, literárias, culturais e audiovisuais como instrumentos de conscientização e transformação social.",
      },
      {
        icon: "escolas",
        title: "Escola acolhedora",
        text: "Fortalecer práticas de escuta, respeito e acolhimento, articulando a comunidade escolar com as redes especializadas de proteção.",
      },
    ],
  },
  history: { eyebrow: "NOSSA TRAJETÓRIA", title: "Histórico das edições" },
  results: { eyebrow: "RESULTADOS", title: "A formação em números" },
  evaluations: { eyebrow: "QUEM PARTICIPA, AVALIA", title: "A formação na visão dos participantes" },
  materials: { eyebrow: "MATERIAIS DE APOIO", title: "Cartilhas e materiais pedagógicos" },
  gallery: { eyebrow: "REGISTROS DA EDIÇÃO", title: "Galeria de fotos" },
  // Outras parcerias (a cartilha cita SEMDH e Polícia Militar) dependem de confirmação da equipe.
  commitment: {
    eyebrow: "QUEM REALIZA",
    title: "Realização institucional",
    text: "A Jornada Formativa Prevenção e Enfrentamento à Violência contra a Mulher é desenvolvida pela Secretaria de Estado da Educação da Paraíba, por meio da GEFDP.",
    values: [],
    institutions: [see, gefdp],
  },
  editions,
};
