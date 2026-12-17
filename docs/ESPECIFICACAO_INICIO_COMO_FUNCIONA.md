# Reestruturação do Portal de Formações — Página inicial e Como Funciona

Utilizar como referência a versão V1.4 existente no repositório do Portal das Jornadas de Educação.

Antes de iniciar, consultar o AGENTS.md, a documentação e a implementação atual.

Reaproveitar os componentes e funcionalidades existentes, preservando as otimizações de desempenho, segurança e permissões.

## 1. Cabeçalho principal

Organizar o menu público na seguinte ordem:

- Início.
- Sobre o Portal.
- Como Funciona.
- Eventos.

Adicionar a nova página Como Funciona.

Preservar o botão Área do participante para visitantes e o menu de perfil personalizado para usuários autenticados.

Aplicar a organização nas versões desktop e mobile.

## 2. Página inicial

Modificar a abertura da página inicial para apresentar automaticamente a formação que possua inscrições abertas.

Não utilizar a data ou o mês de realização como critério principal de seleção.

Considerar somente eventos publicados, com período de inscrição vigente e disponibilidade de vagas.

Quando houver uma formação disponível, utilizar sua arte e identidade visual na abertura.

Não apresentar expressões como "Formação em destaque", "Evento do mês" ou similares.

Quando houver vários eventos com inscrições abertas, permitir alternância entre eles.

Quando não houver inscrições abertas, apresentar a imagem institucional padrão. Enquanto a imagem definitiva não for disponibilizada, utilizar a abertura institucional existente.

Não utilizar imagens fictícias.

## 3. Botões da abertura

Quando houver uma formação com inscrições abertas, apresentar:

- Inscrever-se.
- Conhecer o evento.

O botão Inscrever-se deverá direcionar para a página operacional do evento, com informações de realização, programação e inscrição.

Caso o usuário não esteja autenticado, direcionar para o login e retornar automaticamente ao evento selecionado após a autenticação.

Preservar a alteração obrigatória de senha no primeiro acesso.

Validar o destino de retorno no servidor, permitindo somente rotas internas autorizadas.

O botão Conhecer o evento deverá direcionar para a página institucional permanente da formação correspondente.

## 4. Conteúdo inferior da página inicial

Não apresentar cartões individuais das jornadas ou das demais formações abaixo da abertura.

Não apresentar uma divisão por categorias na página inicial.

Reservar esse espaço para conteúdos institucionais gerais sobre as Jornadas Formativas.

Preparar a estrutura para receber posteriormente:

- Apresentação geral.
- Objetivos.
- Histórico institucional.
- Indicadores consolidados.
- Resultados das ações formativas.
- Outros conteúdos fornecidos pela equipe.

Não inventar informações ou quantitativos.

Preservar o restante da estrutura institucional aprovada.

## 5. Página Como Funciona

Criar uma nova página pública denominada Como Funciona.

Sugestão de rota: /como-funciona.

Organizar a página em três abas internas:

1. Jornadas Formativas.
2. Formação de Lideranças.
3. Talk & Learn.

Cada aba deverá apresentar um espaço destinado à explicação geral da categoria e à apresentação das formações correspondentes.

Não exigir autenticação para consultar os conteúdos institucionais.

## 6. Jornadas Formativas

Apresentar inicialmente as quatro formações existentes:

- Escola Sustentável.
- Minha Escola é Antirracista.
- Cultura de Paz nas Escolas.
- Prevenção e Enfrentamento à Violência contra a Mulher.

Reutilizar as artes e identidades temáticas oficiais existentes.

Preparar a possibilidade de inclusão da quinta jornada posteriormente, sem exibir uma formação fictícia ou sem identificação.

Cada formação deverá possuir um acesso para sua página institucional específica.

## 7. Formação de Lideranças

Apresentar:

- Formações dos Diretores.
- Formação Inicial das Gerências Regionais de Educação.

Preparar a estrutura de apresentação geral e as páginas específicas de cada formação.

Enquanto não forem disponibilizadas as artes e informações oficiais, utilizar uma apresentação neutra e simplificada.

Não adicionar fotografias de banco de imagens ou identidades visuais fictícias.

## 8. Talk & Learn

Apresentar:

- Workshop de Língua Inglesa.
- Workshop de Espanhol.

Preparar a estrutura de apresentação geral e as páginas específicas de cada workshop.

Enquanto não forem disponibilizadas as artes e informações oficiais, manter os campos de conteúdo vazios, sem fotografias ou materiais fictícios.

## 9. Páginas institucionais das formações

Criar uma página permanente para cada formação.

Separar conceitualmente:

- Categoria institucional.
- Formação permanente.
- Evento ou edição específica.

A página institucional deverá permitir apresentar:

- Nome da formação.
- Identidade visual.
- Banner institucional.
- Sobre o projeto.
- Histórico e origem.
- Objetivos.
- Público-alvo.
- Dados e indicadores.
- Participação por GRE, município e escola.
- Resultados de avaliações anteriores.
- Cartilhas e materiais para download.
- Fotografias das edições anteriores.
- Histórico organizado por ano.
- Acesso às inscrições disponíveis.

As páginas deverão permanecer acessíveis independentemente da existência de inscrições abertas.

Não criar uma página duplicada para o mesmo conteúdo institucional.

O botão Conhecer o evento da página inicial e os acessos da página Como Funciona deverão direcionar para a mesma página institucional correspondente.

## 10. Identidade visual das páginas institucionais

Aplicar a identidade visual específica de cada formação, incluindo, quando disponíveis:

- Paleta de cores.
- Artes.
- Selos.
- Banners.
- Elementos gráficos.
- Botões.
- Detalhes decorativos.

Preservar as quatro identidades temáticas existentes.

Para as novas formações sem identidade definida, utilizar um padrão institucional neutro.

Não inventar novas marcas.

Manter:

- Anton nos títulos.
- Montserrat Bold nos subtítulos e destaques.
- Montserrat Regular nos textos.

## 11. Cabeçalho temático fixo

Nas páginas institucionais das formações, implementar um cabeçalho temático que acompanhe a rolagem.

Disponibilizar atalhos para as seções existentes na página.

Manter o botão Inscrever-se visível durante a navegação.

Quando houver inscrições abertas, direcionar para o evento correspondente.

Caso existam várias edições com inscrições abertas, permitir selecionar a edição desejada.

Quando não houver inscrições disponíveis, apresentar Em breve, sem permitir acesso a inscrições encerradas ou indisponíveis.

Garantir responsividade e evitar que o cabeçalho cubra os conteúdos da página.

## 12. Conteúdos ainda não disponibilizados

Não preencher campos ausentes com:

- Fotografias genéricas.
- Textos históricos fictícios.
- Dados inventados.
- Cartilhas inexistentes.
- Depoimentos fictícios.
- Indicadores demonstrativos apresentados como resultados reais.

Manter os campos vazios na estrutura administrativa.

Na página pública, ocultar galerias, materiais e demais componentes sem conteúdo cadastrado.

As informações serão adicionadas progressivamente pela equipe.

## 13. Página de Eventos

Preservar a finalidade operacional da página Eventos.

Manter os cartões, capas, datas, horários, situação das inscrições e informações das edições.

Preparar a estrutura para receber eventos das três categorias institucionais.

Não reintroduzir os filtros públicos anteriormente removidos.

Não substituir as páginas operacionais de eventos pelas páginas institucionais.

## 14. Preparação da gestão administrativa

Preparar a estrutura de dados para que futuramente administradores e supervisores possam gerenciar os conteúdos institucionais de cada categoria e formação.

Reaproveitar a estrutura existente da Gestão de Jornadas.

Não reconstruir os editores de eventos e inscrições já aprovados.

Não implementar um sistema administrativo completo de gerenciamento de conteúdos nesta primeira entrega, sem aprovação específica.

## 15. Preservação e segurança

Preservar:

- Contas e autenticação.
- Permissões administrativas.
- Gestão de colaboradores.
- Gestão de participantes.
- Importação de bases.
- Jornadas existentes.
- Inscrições e cancelamentos.
- Artes personalizadas.
- Palestrantes.
- Programação.
- Formulários configuráveis.
- Registros de auditoria.

Não apagar ou recriar o banco de dados.

Não utilizar dados reais durante os testes.

## 16. Validação

Testar:

- Nova ordem do cabeçalho.
- Página inicial com inscrições abertas.
- Página inicial sem inscrições abertas.
- Vários eventos disponíveis.
- Exclusão de eventos encerrados ou lotados da abertura.
- Botão Inscrever-se.
- Retorno automático após autenticação.
- Primeiro acesso com alteração de senha.
- Botão Conhecer o evento.
- Navegação pelas três abas de Como Funciona.
- Acesso às oito formações identificadas.
- Identidades visuais das jornadas.
- Páginas sem imagens ou conteúdos cadastrados.
- Cabeçalho temático fixo.
- Situação Em breve.
- Preservação das páginas operacionais dos eventos.
- Responsividade, acessibilidade e desempenho.

Atualizar a documentação, as regras de negócio e o CHANGELOG.

Apresentar um resumo das alterações e dos testes realizados.

Não realizar commit ou push antes da aprovação do usuário.
