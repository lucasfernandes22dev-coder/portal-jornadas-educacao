import type { StaticImageData } from "next/image";
import type { Picture } from "@/lib/jornadas-content";
import foto01 from "@/assets/jornada-fotos/galeria/01.webp";
import foto02 from "@/assets/jornada-fotos/galeria/02.webp";
import foto03 from "@/assets/jornada-fotos/galeria/03.webp";
import foto04 from "@/assets/jornada-fotos/galeria/04.webp";
import foto05 from "@/assets/jornada-fotos/galeria/05.webp";
import foto06 from "@/assets/jornada-fotos/galeria/06.webp";
import foto07 from "@/assets/jornada-fotos/galeria/07.webp";
import foto08 from "@/assets/jornada-fotos/galeria/08.webp";
import foto09 from "@/assets/jornada-fotos/galeria/09.webp";
import foto10 from "@/assets/jornada-fotos/galeria/10.webp";
import foto12 from "@/assets/jornada-fotos/galeria/12.webp";
import foto13 from "@/assets/jornada-fotos/galeria/13.webp";
import foto14 from "@/assets/jornada-fotos/galeria/14.webp";
import foto15 from "@/assets/jornada-fotos/galeria/15.webp";
import foto16 from "@/assets/jornada-fotos/galeria/16.webp";
import foto17 from "@/assets/jornada-fotos/galeria/17.webp";
import foto18 from "@/assets/jornada-fotos/galeria/18.webp";
import foto19 from "@/assets/jornada-fotos/galeria/19.webp";
import foto20 from "@/assets/jornada-fotos/galeria/20.webp";
import foto21 from "@/assets/jornada-fotos/galeria/21.webp";
import foto22 from "@/assets/jornada-fotos/galeria/22.webp";
import foto23 from "@/assets/jornada-fotos/galeria/23.webp";

const picture = (
  { src, width, height, blurDataURL }: StaticImageData,
  alt: string,
): Picture => ({ src, width, height, blurDataURL, alt });

/**
 * Fotos da pasta "Fotos da Tela Galeria Inicial", na ordem dos arquivos originais, para o
 * carrossel da Nossa Trajetória. Origem e preparo em src/assets/jornada-fotos/README.md.
 */
export const trajetoriaFotos: Picture[] = [
  picture(foto01, "Duas participantes seguram uma sacola da Jornada Formativa em meio ao público de um auditório; uma veste a camiseta da campanha Antes que Aconteça."),
  picture(foto02, "Palestrante fala ao microfone em um púlpito de acrílico, diante do telão da Jornada Formativa Escola Sustentável."),
  picture(foto03, "Palestrante fala ao microfone diante do telão da Jornada Formativa Prevenção e Enfrentamento à Violência contra a Mulher."),
  picture(foto04, "Participantes sentados na plateia sorriem; um deles mostra a cartilha cor-de-rosa da formação."),
  picture(foto05, "Palestrante com crachá da Jornada fala ao microfone no palco, diante do telão da Jornada Formativa Escola Sustentável."),
  picture(foto06, "Mulher com a camiseta da campanha Antes que Aconteça fala ao microfone; ao fundo, convidadas aplaudem."),
  picture(foto07, "Auditório lotado de profissionais da educação, muitos com a camiseta da Jornada Formativa."),
  picture(foto08, "Quarteto de cordas, com violinos, viola e violoncelo, se apresenta no palco."),
  picture(foto09, "Palestrante gesticula ao microfone diante do telão com o tema Minha Escola é Sustentável."),
  picture(foto10, "Palestrante fala ao microfone ao lado do telão durante uma apresentação."),
  picture(foto12, "Participante com a camiseta da Jornada Formativa experimenta óculos de realidade virtual em uma exposição de banners."),
  picture(foto13, "Palestrante fala ao microfone diante do telão verde da Jornada Formativa."),
  picture(foto14, "Palestrante conversa com um grupo de participantes sentados em uma sala de formação."),
  picture(foto15, "No credenciamento, uma participante recebe materiais da Jornada Formativa."),
  picture(foto16, "Participante fala ao microfone de frente para o auditório lotado."),
  picture(foto17, "Equipe posa com sacolas da Jornada diante do painel da Jornada Formativa Educação sem Barreiras."),
  picture(foto18, "Palestrante fala no púlpito ao lado do telão com o slide Culminância."),
  picture(foto19, "Palestrante fala ao microfone no palco durante uma roda de conversa, com convidadas sentadas ao lado."),
  picture(foto20, "Palestrante fala ao microfone sentada no palco, ao lado de um convidado, em uma roda de conversa."),
  picture(foto21, "Estudantes se apresentam no palco segurando placas dos Objetivos de Desenvolvimento Sustentável."),
  picture(foto22, "Vista do fundo de um auditório lotado de profissionais da educação durante a formação."),
  picture(foto23, "Participantes acompanham a formação na plateia, segurando a cartilha cor-de-rosa."),
];
