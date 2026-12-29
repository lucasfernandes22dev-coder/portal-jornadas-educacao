import type { Institution, JornadasContent, ThemeFact } from "@/lib/jornadas-content";
/**
 * Fonte única das Jornadas Formativas: `themes` aparece em Como Funciona e o restante na página
 * inicial, conforme docs/ESPECIFICACAO_HOME_JORNADAS.md. Listas vazias ficam ocultas na página pública:
 * preencher somente com números, resultados, fotos e documentos oficiais.
 */
const see: Institution = {
  icon: "secretaria",
  acronym: "SEE/PB",
  name: "Secretaria de Estado da Educação",
};
const gefdp: Institution = {
  icon: "formacao",
  acronym: "GEFDP",
  name: "Gerência Executiva de Formação e Desenvolvimento dos Profissionais da Educação",
};
const semdh: Institution = {
  icon: "diversidade",
  acronym: "SEMDH",
  name: "Secretaria da Mulher e da Diversidade Humana",
};

/**
 * Informações de cada jornada no cartão aberto de Nossas formações. Preencher `value` somente com
 * dados oficiais; vazio, aparece como "A definir".
 */
const pendingFacts = (): ThemeFact[] => [
  { label: "Público", value: "" },
  { label: "Carga horária", value: "" },
  { label: "Modalidade", value: "" },
  { label: "Período", value: "" },
];

export const jornadasContent: JornadasContent = {
  // A logo ao lado já traz o nome do projeto; o texto não o repete.
  hero: {
    title: "Formar para transformar",
    text: "Construir uma educação mais inclusiva, consciente e comprometida com a diversidade.",
    action: "Conheça nossas jornadas",
  },
  overview: {
    eyebrow: "CONHEÇA A JORNADA FORMATIVA",
    title: "Visão geral",
    paragraphs: [
      "A Jornada Formativa Educação sem Barreiras teve início em 2024 como projeto piloto, estruturado a partir de metodologias inovadoras e do diálogo contínuo com especialistas e profissionais de referência. A experiência possibilitou o aprofundamento de temas transversais essenciais para a educação na Paraíba.",
      "A iniciativa busca capacitar os profissionais da educação para abordar e integrar temas transversais sensíveis e fundamentais à formação dos estudantes, estimulando uma cidadania crítica e consciente.",
      "A proposta fortalece o papel da escola na construção de uma sociedade mais inclusiva, diversa e comprometida com o respeito às diferenças, promovendo espaços de reflexão, aprendizagem e transformação das práticas pedagógicas.",
    ],
  },
  // As quatro formações vêm de `themes` (ordem, textos e informações); "Detalhes" leva a cada uma
  // na página Jornada.
  formations: {
    eyebrow: "JORNADAS FORMATIVAS",
    title: "Nossas formações",
    intro: "Quatro temáticas transversais, cada uma com sua identidade, para transformar o cotidiano das escolas. Escolha uma para conhecer.",
    action: "Detalhes",
    pending: "A definir",
  },
  // Organização editorial da metodologia descrita na cartilha; não é classificação normativa.
  pillars: {
    eyebrow: "COMO FUNCIONA",
    title: "Quatro pilares da formação",
    items: [
      {
        icon: "diagnostico",
        title: "Diagnóstico",
        text: "Identificação das necessidades da rede estadual e dos desafios relacionados às temáticas transversais, subsidiando o planejamento das ações formativas.",
      },
      {
        icon: "formacao",
        title: "Formação",
        text: "Encontros conduzidos por especialistas e profissionais de referência, promovendo aprendizagens, reflexões e desenvolvimento profissional.",
      },
      {
        icon: "compartilhamento",
        title: "Compartilhamento",
        text: "Intercâmbio de conhecimentos, experiências pedagógicas e disponibilização de materiais orientadores para apoiar as práticas educacionais.",
      },
      {
        icon: "acompanhamento",
        title: "Acompanhamento",
        text: "Acompanhamento das ações desenvolvidas nas escolas, fortalecendo a aplicação dos conhecimentos adquiridos durante as formações.",
      },
    ],
  },
  // Representação geral da proposta pedagógica, sem atribuir competências administrativas.
  flow: {
    title: "Da formação à prática escolar",
    items: [
      {
        icon: "secretaria",
        title: "SEE/PB",
        text: "Planejamento e organização das ações formativas.",
      },
      {
        icon: "regionais",
        title: "GREs",
        text: "Articulação regional e mobilização dos profissionais da educação.",
      },
      {
        icon: "escolas",
        title: "ESCOLAS",
        text: "Desenvolvimento das práticas e ações pedagógicas relacionadas às temáticas.",
      },
      {
        icon: "estudantes",
        title: "ESTUDANTES",
        text: "Formação cidadã, respeito à diversidade e transformação do ambiente escolar.",
      },
    ],
  },
  // Previstos: profissionais atendidos, jornadas realizadas, certificados emitidos, GREs
  // contempladas, municípios alcançados e satisfação dos participantes.
  indicators: {
    eyebrow: "ALCANCE E RESULTADOS",
    title: "A formação que alcança toda a rede",
    items: [],
    breakdowns: [],
  },
  // Desde 18/12/2026, a pedido do usuário, a página mostra só título, introdução e o carrossel de
  // fotos (src/data/institutional/jornada-galeria.ts); os anos abaixo ficam guardados, fora da página.
  timeline: {
    eyebrow: "NOSSA TRAJETÓRIA",
    title: "Uma história de transformação",
    intro:
      "Conheça a evolução da Jornada Formativa Educação sem Barreiras, desde sua criação até a consolidação das ações de formação continuada na rede estadual.",
    items: [
      {
        year: 2024,
        title: "O início do projeto",
        text: "A Jornada Formativa Educação sem Barreiras teve início como projeto piloto, utilizando metodologias inovadoras e o diálogo contínuo com especialistas e profissionais de referência, proporcionando o aprofundamento de temas transversais essenciais para a educação paraibana.",
      },
      {
        year: 2025,
        title: "Continuidade e consolidação",
        text: "A continuidade da Jornada Formativa Educação sem Barreiras foi planejada como uma trilha de formações ao longo do ano letivo, contemplando diagnósticos da rede, sessões formativas, intercâmbio de conhecimentos, materiais orientadores e acompanhamento das ações implementadas nas escolas.",
      },
      // Sem título e texto, o ano não aparece ao público.
      { year: 2026, title: "", text: "" },
      { year: 2027, title: "", text: "" },
    ],
  },
  // Mapa após as fotos; os dados saem da planilha da equipe por scripts/gerar-mapa-escolas.mjs.
  reach: {
    eyebrow: "NOSSO ALCANCE",
    title: "Mapa de Alcance da Jornada Formativa",
    intro:
      "Acompanhe a quantidade de escolas em cada município da Paraíba.",
    source:
      "Fontes: planilha “Escolas da Paraíba”, da equipe de formação; limites municipais do IBGE.",
  },
  themes: {
    eyebrow: "TEMÁTICAS TRANSVERSAIS",
    title: "Diferentes temáticas, um mesmo propósito",
    items: [
      {
        formationId: "sustentavel",
        text: "Educação ambiental, sustentabilidade e responsabilidade socioambiental no contexto escolar.",
        facts: pendingFacts(),
      },
      {
        formationId: "antirracista",
        text: "Valorização da diversidade, promoção da equidade racial e enfrentamento ao racismo no ambiente educacional.",
        facts: pendingFacts(),
      },
      {
        formationId: "paz",
        text: "Fortalecimento do diálogo, do respeito, da convivência e da construção de ambientes escolares acolhedores.",
        facts: pendingFacts(),
      },
      {
        formationId: "mulher",
        text: "Conscientização, prevenção e desenvolvimento de práticas educacionais voltadas ao enfrentamento da violência contra a mulher.",
        facts: pendingFacts(),
      },
    ],
  },
  evaluations: {
    eyebrow: "QUEM PARTICIPA, AVALIA",
    title: "A formação na visão dos profissionais",
    items: [],
    testimonials: [],
  },
  gallery: {
    eyebrow: "GALERIA DE EVENTOS",
    title: "Momentos que transformam",
    photos: [],
  },
  materials: {
    eyebrow: "MATERIAIS DE APOIO",
    title: "Para baixar e consultar",
    items: [],
  },
  // Logo abaixo das fotos da trajetória, a pedido do usuário (29/12/2026).
  commitment: {
    eyebrow: "REALIZAÇÃO INSTITUCIONAL",
    title: "Compromisso com a educação paraibana",
    text: "A Jornada Formativa Educação sem Barreiras reafirma o compromisso com uma formação continuada e qualificada dos profissionais da educação, fortalecendo a escola como espaço de:",
    values: ["Aprendizagem", "Transformação social", "Inclusão", "Respeito à diversidade"],
    institutions: [see, gefdp, semdh],
  },
  // No lugar de "Sobre o Portal", a pedido do usuário (29/12/2026).
  support: {
    eyebrow: "FALE COM A EQUIPE",
    title: "Suporte e Dúvidas",
    text: "Entre em contato com o suporte para tirar dúvidas sobre o portal e sobre as formações.",
    action: "Falar com o suporte",
    note: "Em breve: central de atendimento em página própria, com número de protocolo para acompanhar cada solicitação.",
    topics: [
      {
        title: "Parte técnica",
        text: "Acesso, senha, inscrições e funcionamento das telas do portal.",
      },
      {
        title: "Parte pedagógica",
        text: "Temáticas das jornadas, programação das formações e práticas nas escolas.",
      },
    ],
  },
};
