import type { Edition, FormationProfile } from "@/lib/formation-content";
import { gefdp, see } from "../institutions";
import { photosOf } from "./photos";

/** Fotos oficiais da pasta "Jornada Formativa Minha Escola é Antirracista/2025". */
const photos2025 = photosOf("antirracista", 2025, {
  1: "Cinco pessoas posam diante do auditório cheio; duas seguram a Cartilha de Orientação Minha Escola é Antirracista.",
  2: "Palestrante, de costas para a câmera, fala ao microfone para o auditório cheio.",
  3: "Grupo de participantes com crachás posa no palco, diante do telão da Jornada Formativa Educação Sem Barreiras.",
  4: "Vista da plateia para o palco, onde duas pessoas conversam sentadas ao lado do telão da Jornada Formativa.",
  5: "Cinco pessoas posam diante do auditório cheio; uma delas segura a cartilha da formação.",
  6: "Palestrante de boina fala ao microfone para a plateia; balões coloridos enfeitam a borda do palco.",
  7: "Três participantes sentados na plateia mostram a cartilha da formação.",
});

/**
 * Histórico da Minha Escola é Antirracista. Preencher somente com registros confirmados pela
 * equipe; campos aceitos em src/lib/formation-content.ts. Aguardam confirmação: período e eixo
 * temático de 2025 e a existência de outras edições.
 */
const editions: Edition[] = [
  {
    year: 2025,
    description:
      "Educação para as relações étnico-raciais, com foco no fortalecimento de práticas pedagógicas antirracistas, na valorização da diversidade cultural e no enfrentamento da discriminação racial no ambiente escolar.",
    photos: photos2025,
    materials: [
      {
        category: "Cartilha",
        title: "Cartilha de Orientação — Minha Escola é Antirracista",
        description:
          "Material de apoio aos profissionais da educação, com fundamentos sobre as relações étnico-raciais, letramento racial, gestão escolar antirracista, orientações para o enfrentamento à discriminação e sugestões de atividades pedagógicas interdisciplinares.",
        cover: {
          src: "/materiais/cartilha-minha-escola-e-antirracista-2025.webp",
          alt: "Capa da Cartilha de Orientação da Jornada Formativa Minha Escola é Antirracista",
          width: 640,
          height: 905,
        },
        formationId: "antirracista",
        // Cópia otimizada; o original, de 68 MB, fica fora do repositório (docs/VALIDACAO.md).
        file: {
          href: "/materiais/cartilha-minha-escola-e-antirracista-2025.pdf",
          type: "PDF",
          bytes: 8379864,
          pages: 46,
        },
      },
    ],
  },
];

export const antirracista: FormationProfile = {
  tagline: "Educar para a diversidade. Transformar pela equidade.",
  intro:
    "Construindo uma educação comprometida com a igualdade racial, a valorização das identidades e o enfrentamento de todas as formas de racismo.",
  about: {
    eyebrow: "SOBRE A FORMAÇÃO",
    title: "Conheça a Minha Escola é Antirracista",
    paragraphs: [
      "A Jornada Formativa Minha Escola é Antirracista integra o projeto Educação Sem Barreiras, desenvolvido pela Secretaria de Estado da Educação da Paraíba, por meio da Gerência Executiva de Formação e Desenvolvimento dos Profissionais da Educação (GEFDP).",
      "A formação tem como propósito fortalecer a educação para as relações étnico-raciais, capacitando professores, gestores e demais profissionais da educação para reconhecer, prevenir e enfrentar o racismo no ambiente escolar.",
      "A iniciativa promove a valorização das histórias, culturas, identidades e saberes dos povos africanos, afro-brasileiros, indígenas, quilombolas, ciganos e demais comunidades tradicionais, incentivando práticas pedagógicas comprometidas com a diversidade, a equidade e a justiça social.",
      "Por meio da reflexão crítica e do desenvolvimento de estratégias educacionais, a Jornada busca contribuir para a construção de escolas acolhedoras, inclusivas e comprometidas com o respeito às diferenças.",
    ],
  },
  objectives: {
    eyebrow: "O QUE BUSCAMOS",
    title: "Objetivos da formação",
    items: [
      {
        icon: "praticas",
        title: "Letramento racial",
        text: "Desenvolver a compreensão crítica sobre as relações étnico-raciais e as diferentes manifestações do racismo.",
      },
      {
        icon: "equidade",
        title: "Equidade racial",
        text: "Promover práticas educacionais que reconheçam as desigualdades históricas e contribuam para a igualdade de oportunidades.",
      },
      {
        icon: "diversidade",
        title: "Valorização da diversidade",
        text: "Reconhecer e valorizar as diferentes culturas, identidades, ancestralidades e saberes presentes na sociedade.",
      },
      {
        icon: "representatividade",
        title: "Representatividade",
        text: "Ampliar a presença de referências negras, indígenas e de outros grupos historicamente marginalizados no currículo e nos materiais pedagógicos.",
      },
      {
        icon: "enfrentamento",
        title: "Enfrentamento ao racismo",
        text: "Fortalecer estratégias de prevenção, acolhimento e enfrentamento à discriminação racial e à intolerância religiosa.",
      },
      {
        icon: "escolas",
        title: "Gestão escolar antirracista",
        text: "Incentivar o desenvolvimento de ações institucionais permanentes que promovam o respeito, a inclusão e a justiça social.",
      },
    ],
  },
  // Organização editorial dos conteúdos da cartilha para o portal; não é metodologia oficial.
  pillars: {
    eyebrow: "CAMINHOS QUE SE COMPLETAM",
    title: "Pilares da educação antirracista",
    center: "Educação Antirracista",
    items: [
      {
        icon: "reconhecer",
        title: "Reconhecer",
        text: "Compreender as desigualdades raciais, identificar preconceitos e reconhecer as diferentes manifestações do racismo.",
      },
      {
        icon: "valorizar",
        title: "Valorizar",
        text: "Fortalecer as identidades, a ancestralidade, a diversidade cultural e a representatividade no ambiente escolar.",
      },
      {
        icon: "transformar",
        title: "Transformar",
        text: "Desenvolver ações pedagógicas e institucionais que enfrentem a discriminação e promovam a equidade racial.",
      },
    ],
  },
  // As fotos oficiais mostram o encontro, não estas práticas; por isso os cartões ficam só com o ícone.
  practices: {
    eyebrow: "DA FORMAÇÃO À ESCOLA",
    title: "Educação antirracista na prática escolar",
    items: [
      {
        icon: "literatura",
        title: "Literatura e representatividade",
        text: "Incentivar a leitura e a análise de obras de autores negros e indígenas, valorizando diferentes perspectivas, histórias e experiências culturais.",
      },
      {
        icon: "ciencia",
        title: "Ciência e ancestralidade",
        text: "Reconhecer as contribuições de cientistas, intelectuais e pesquisadores negros e indígenas para a produção do conhecimento.",
      },
      {
        icon: "arte",
        title: "Arte, cultura e identidade",
        text: "Promover atividades que valorizem as manifestações culturais africanas, afro-brasileiras, indígenas e ciganas, fortalecendo a identidade e o pertencimento.",
      },
      {
        icon: "projetos",
        title: "Projetos interdisciplinares",
        text: "Desenvolver atividades que integrem as relações étnico-raciais aos diferentes componentes curriculares, estimulando a reflexão crítica e o protagonismo estudantil.",
      },
    ],
  },
  history: { eyebrow: "NOSSA TRAJETÓRIA", title: "Histórico das edições" },
  results: { eyebrow: "RESULTADOS", title: "Minha Escola é Antirracista em números" },
  evaluations: { eyebrow: "QUEM PARTICIPA, AVALIA", title: "Avaliação dos participantes" },
  materials: { eyebrow: "MATERIAIS DE APOIO", title: "Cartilhas e materiais pedagógicos" },
  gallery: { eyebrow: "REGISTROS DA EDIÇÃO", title: "Galeria de fotos" },
  commitment: {
    eyebrow: "QUEM REALIZA",
    title: "Realização e colaboração institucional",
    text: "A Jornada Formativa Minha Escola é Antirracista é desenvolvida pela Secretaria de Estado da Educação da Paraíba, por meio da GEFDP.",
    values: [],
    institutions: [see, gefdp],
    credits: {
      title: "Colaboração na elaboração e revisão da cartilha",
      names: ["Secretaria da Mulher e da Diversidade Humana (SEMDH)"],
    },
  },
  editions,
};
