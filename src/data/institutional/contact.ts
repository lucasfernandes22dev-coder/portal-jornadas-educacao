/** Dados institucionais do rodapé, fornecidos pelo usuário em 29/12/2026. */
const email = "gefdp@see.pb.gov.br";
export const contact = {
  email,
  government: "Governo do Estado da Paraíba",
  secretariat: "Secretaria de Estado da Educação da Paraíba",
  department:
    "Gerência Executiva de Formação e Desenvolvimento dos Profissionais da Educação (GEFDP)",
  address: ["Centro Administrativo Integrado - Bloco 01 - 3º\u00a0andar", "CEP: 58015-900 | João Pessoa/PB"],
  site: { label: "www.paraiba.pb.gov.br", href: "https://www.paraiba.pb.gov.br" },
  channels: [
    { name: "E-mail", label: email, href: `mailto:${email}` },
    { name: "Instagram", label: "@educaformapb", href: "https://www.instagram.com/educaformapb/" },
  ],
};
