# Reorganização do portal — Jornada Formativa como foco da página inicial

Solicitação recebida em 17/12/2026. Referência: atualização de 16/12/2026.

> Ajuste posterior, pedido pelo usuário no mesmo dia: o título passa a "Visão geral" e fotos da Jornada ocupam o lugar do cartão Parceria institucional.

Reorganizar a localização dos conteúdos institucionais já desenvolvidos, retomando a Jornada Formativa Educação sem Barreiras como foco principal da página inicial.

## 1. Página inicial

Transferir para a página inicial todas as seções institucionais de Como Funciona → Jornadas Formativas, com exceção de Temáticas Transversais:

- Abertura institucional da Jornada Formativa.
- O projeto — Visão geral.
- Parceria institucional.
- Quatro pilares da formação.
- Fluxo de implementação.
- Educação sem Barreiras em números.
- Nossa trajetória.
- Avaliação das formações.
- Momentos das Jornadas.
- Materiais de apoio.
- Realização institucional.

Preservar integralmente textos, estilos, cores, componentes, espaçamentos e animações. Não redesenhar as seções. Substituir o espaço provisório da home destinado às Jornadas Formativas pelos componentes reais.

## 2. Abertura dinâmica

Preservar a regra atual dos eventos com inscrições abertas.

Com inscrições abertas: arte e identidade visual do evento, botões Inscrever-se e Conhecer o evento, retorno automático após autenticação e conteúdos institucionais abaixo.

Sem inscrições abertas: abertura institucional da Jornada Formativa Educação sem Barreiras, com a logo oficial e os quatro selos.

Não apresentar duas aberturas institucionais consecutivas, nem expressões como Formação em destaque ou Evento do mês.

## 3. Ordem das seções

1. Abertura dinâmica ou institucional.
2. O projeto — Visão geral e parceria institucional.
3. Quatro pilares da formação.
4. Fluxo de implementação.
5. Educação sem Barreiras em números.
6. Nossa trajetória.
7. Avaliação das formações.
8. Momentos das Jornadas.
9. Materiais de apoio.
10. Realização institucional.
11. Rodapé existente.

Seções sem conteúdo oficial continuam ocultas automaticamente.

## 4. Aba Como Funciona

Preservar as abas Jornadas Formativas, Formação de Lideranças e Talk & Learn.

Em Jornadas Formativas, manter exclusivamente Temáticas Transversais — Diferentes temáticas, um mesmo propósito, com os quatro cartões: Escola Sustentável; Minha Escola é Antirracista; Cultura de Paz nas Escolas; Prevenção e Enfrentamento à Violência contra a Mulher. Manter artes oficiais, descrições, estilos e botões Conhecer a formação.

Não duplicar conteúdos entre as duas páginas. Preservar as páginas individuais e suas identidades. Não adicionar a quinta jornada enquanto sua identificação oficial não for disponibilizada.

## 5. Formação de Lideranças e Talk & Learn

Sem alterações nesta etapa.

## 6. Navegação

Preservar a ordem Início, Sobre o Portal, Como Funciona e Eventos. O botão Conheça nossas jornadas leva à aba Jornadas Formativas de Como Funciona, com a rota e o parâmetro existentes. Revisar links internos e âncoras das seções transferidas.

## 7. Reutilização técnica

Reutilizar `src/components/institutional/jornadas/` e a fonte central `src/data/institutional/jornadas.ts`. Separar a composição das seções institucionais da composição de Temáticas Transversais. Não duplicar componentes, estilos, textos ou fontes de dados. Preservar componentes de servidor; cliente somente para o que for interativo. Sem alterações no banco de dados.

## 8. Identidade visual e desempenho

Preservar Anton e Montserrat, paleta institucional, identidade das quatro jornadas, logomarca GEFDP no cabeçalho, logo da Jornada Formativa, artes e selos oficiais, animações CSS, responsividade, preferência de movimento reduzido e otimizações de imagens e carregamento.

Verificar o desempenho da home antes e depois. Evitar carregar recursos de galerias, indicadores e materiais com as respectivas seções vazias.

## 9. Restrições

Não modificar área do participante, Gestão de Formações, gestão de participantes e de colaboradores, importação de bases, autenticação, permissões, inscrições, página operacional de Eventos, páginas individuais das formações ou banco de dados. Não implementar novas funcionalidades. Não inventar textos, indicadores, cartilhas ou fotografias.

## 10. Validação

Testar home com e sem inscrições abertas, os dois botões do evento, a transferência das seções, ausência de duplicação, linha do tempo na home, Como Funciona somente com Temáticas Transversais na aba Jornadas Formativas, preservação das outras abas, navegação às páginas individuais, ocultação das seções vazias, links e âncoras, responsividade e desempenho.

Executar lint, build, verificação de tipos e somente os testes relacionados. Atualizar README, documentação e CHANGELOG. Apresentar resumo e capturas. Não realizar commit ou push antes da aprovação do usuário.
