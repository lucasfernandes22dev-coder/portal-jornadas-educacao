# Histórico

## 2026-12-30 — Página própria da Violência contra a Mulher

A pedido do usuário. Entrega local, sem commit ou push.

- **Página** (`/formacoes/mulher`): mesma estrutura e componentes das outras duas, nas cores e com o selo oficiais. Conteúdo em `src/data/institutional/formations/mulher.ts`.
- **Pilares**: Prevenir, Acolher e Enfrentar, com Educação para o respeito ao centro. É adaptação editorial da cartilha para o portal.
- **Edições**: só 2026, ano confirmado pelo usuário. 2024 (planejamento) e 2025 (cartilha) não aparecem como edições sem confirmação; faltam também período, carga horária e eixo temático.
- **Avaliação de 2026**: satisfação de 97%, média pedagógica 9,67 e logística 9,44, nas escalas originais. Os 511 aparecem como participantes no evento, não como respondentes: `attendees` e o texto complementar (`note`) são campos novos e opcionais da avaliação.
- **Galeria 2026**: as 15 fotos da pasta oficial, em WebP de 1600 × 1131 px, sem metadados. Na foto 7, telefone e e-mail exibidos no telão foram desfocados, com aprovação do usuário; o original não mudou.
- **Cartilha 2025, 2ª edição**: PDF original (28 páginas) e capa, com Visualizar e Baixar.
- **Só nesta página**: título da abertura menor, por ser longo, e círculos dos pilares mais claros, para o contraste do texto.
- **Testes**: resultados em VALIDACAO.md.

## 2026-12-30 — Avaliação dos participantes na Escola Sustentável

A pedido do usuário, com dados oficiais e ano (2026) confirmados por ele. Entrega local, sem commit ou push.

- **A formação na visão dos participantes**, dentro do Histórico das edições, no painel do ano escolhido: 383 respondentes em destaque e três notas em barras, na escala de 0 a 10: satisfação geral 9,45, pedagógica 9,46 e logística 9,19. Some ao escolher 2024, sem avaliação.
- **Respondentes** não entram como inscritos ou credenciados; o cartão diz isso.
- **Visual**, refeito depois da primeira versão: respondentes com as ondas e o selo da formação; satisfação geral em cartão escuro, com a nota em destaque; barras divididas em dez partes, que se preenchem com a rolagem. Depois compactado, para o painel do ano caber na tela do computador.
- **Componente**: `evaluation-results.tsx`, já existente, foi redesenhado. `Média pedagógica` e `Média logística` são critérios novos em `formation-content.ts`; a fonte passou a ser opcional. Nenhuma outra página tem avaliações, então nada mudou nelas.
- **Testes**: unidade 15/15; E2E `formations` 16/16; lint, tipos e build. Repetidos com o visual final; depois deles, só um ajuste para telas de até 360 px, conferido em captura.

## 2026-12-30 — Página própria da Minha Escola é Antirracista

A pedido do usuário. Entrega local, sem commit ou push.

- **Página** (`/formacoes/antirracista`): mesma estrutura e componentes da Escola Sustentável, já com os últimos ajustes, nas cores e com o selo oficiais da formação. Conteúdo em `src/data/institutional/formations/antirracista.ts`.
- **Abertura**: aceita uma descrição curta abaixo do subtítulo (`intro`, opcional). A Escola Sustentável não usa e não mudou.
- **Pilares**: Reconhecer, Valorizar e Transformar, com Educação Antirracista ao centro. É organização editorial da cartilha para o portal, não metodologia oficial.
- **Edições**: só 2025. Período, eixo temático e outros anos aguardam a equipe. Resultados e avaliações ficam ocultos enquanto não houver dados.
- **Galeria 2025**: as 7 fotos da pasta oficial, em WebP de 1600 × 1131 px, sem metadados. Com um só ano, os botões de ano não aparecem.
- **Práticas**: cartões só com ícone, porque as fotos oficiais mostram o encontro, não as práticas.
- **Cartilha 2025**: cópia otimizada de 8 MB no lugar dos 68 MB, com capa, Visualizar e Baixar. O original não foi alterado e fica fora do Git.
- **Código**: `photos.ts` reúne a montagem dos caminhos das fotos, antes só na Escola Sustentável; novos ícones em `step-icon.tsx`.
- **Testes**: resultados em VALIDACAO.md.

## 2026-12-30 — Selo e inscrições na página da Escola Sustentável

A pedido do usuário. Entrega local, sem commit ou push. Só esta página mudou.

- **Conheça a Escola Sustentável**: o selo oficial da formação no lugar da logo da Jornada Formativa, abaixo do título.
- **Inscrições**: saiu a seção inferior. "Inscrever-se" ou "Inscrições em breve" continua na abertura, com as mesmas regras.
- **Segundo cabeçalho**: saiu a barra com os atalhos das seções. As demais formações mantêm a delas.
- **Testes**: unidade `formations` 9/9 e E2E `formations` 14/14, com acessibilidade e rolagem horizontal de 320 a 1440 px; lint, tipos e build aprovados. Na última rodada, uma falha isolada de conexão (`ECONNRESET`) no login de teste; o cenário passou nas 6 repetições.

## 2026-12-30 — Ajustes na página da Escola Sustentável

A pedido do usuário. Entrega local, sem commit ou push.

- **Abertura**: sem a arte principal; título maior à esquerda e selo ampliado à direita. Sem inscrições abertas, a abertura e a barra desta página mostram "Inscrições em breve". O botão de inscrição não mudou.
- **Sobre**: logo da Jornada Formativa Educação Sem Barreiras abaixo do título, com o componente já usado no portal.
- **Edições**: 2024 e 2026. Não houve edição em 2025. Falta o eixo temático de 2024.
- **Galeria por ano** (`edition-gallery.tsx`): botões 2024 e 2026, começando pelo ano mais recente com fotos. A troca recomeça na primeira foto, e só as fotos do ano escolhido são carregadas. São 7 fotos de 2024 e 11 de 2026; a foto dos estudantes com placas dos ODS estava nas duas pastas e ficou só em 2024.
- **Materiais**: logo abaixo da galeria, separados por ano quando houver mais de um. A galeria ganhou fundo claro, para não emendar com o histórico.
- **Barra da formação**: atalhos mais próximos e rolagem discreta, no lugar da barra branca que aparecia no computador. Vale para todas as formações.
- **Testes**: resultados em VALIDACAO.md.

## 2026-12-30 — Página própria da Escola Sustentável

A pedido do usuário. Entrega local, sem commit ou push.

- **Página** (`/formacoes/sustentavel`): abertura com arte, selo, subtítulo e inscrição; sobre; seis objetivos; diagrama dos três pilares; quatro práticas; histórico; cartilha; inscrições; realização e créditos. A barra da formação lista só as seções presentes.
- **Modelo reutilizável**: `src/lib/formation-content.ts` e `src/components/institutional/formacao/`. O conteúdo fica em `src/data/institutional/formations/sustentavel.ts`. As demais formações continuam com a página anterior até receberem conteúdo.
- **Edições**: só 2026 aparece. 2024 e 2025 estão preparados e ocultos, sem confirmação dos registros. Resultados e avaliações existem no código, acompanham o ano escolhido e ficam ocultos enquanto não houver dados.
- **Galeria 2026**: as 12 fotos da pasta "Fotos da Jornada Sustentavel", no carrossel da home, com miniaturas, pausa e grade completa. Cópias WebP de 1600 × 1131 px, sem metadados, em `public/formacoes/sustentavel/2026/` (2,7 MB no total), com textos alternativos que não nomeiam pessoas.
- **Cartilha 2026**: PDF original (33 páginas) e capa em `public/materiais/`, com Visualizar e Baixar.
- **Carrossel, também na home**: o número da foto passou a ser branco, legível em qualquer jornada; no celular, contador e botões ficam em uma linha, sem ícones, longe das setas.
- **Descrições das quatro práticas**: a especificação trazia só os títulos; os textos resumem os capítulos 4 e 5 da cartilha e precisam da revisão da equipe.
- **Componentes compartilhados**: carrossel com rótulo próprio, créditos na realização institucional e material único com capa ao lado do texto. A pasta `Detalhes das Jornadas/` ficou fora do Git, como as demais de originais.
- **Testes**: unidade 17/17; E2E de `formations`, `jornadas-institutional` e `portal-theme` com 36 aprovados e 2 pulados; lint, tipos e build. Depois da galeria, repetidos unidade `formations` e `jornadas-institutional` (13/13), E2E `formations` (14/14) e `jornadas-institutional` (12 aprovados, 2 pulados), lint, tipos e build. Detalhes em VALIDACAO.md.
## 2026-12-29 — Título da página Jornadas em uma linha

A pedido do usuário. Entrega local, sem commit ou push.

- **Página Jornadas**: o sobretítulo "Temáticas Transversais" virou "Jornadas Formativas", e "Diferentes temáticas, um mesmo propósito" fica em uma linha quando a largura permite.

## 2026-12-29 — Filtros da página Jornadas menores e com as ondas

A pedido do usuário. Entrega local, sem commit ou push.

- **Filtros**: cartões mais baixos, com nome e símbolos na mesma linha.
- **Fundo**: as ondas da Jornada Formativa, iguais às da abertura da página inicial, sempre nas cores originais (laranja, lilás, verde e azul), mesmo com outra jornada em destaque. O desenho passou para `journey-waves.tsx`, usado nos dois lugares.
- **Testes**: E2E de `formations`, `jornadas-institutional` e `portal-theme` com 34 aprovados e 2 pulados; lint, tipos e build.

## 2026-12-29 — Página Jornadas: filtros em destaque e novos cartões

A pedido do usuário. Entrega local, sem commit ou push.

- **Nome**: "Jornada" virou "Jornadas" no menu, no título da página e no caminho das formações. O endereço `/como-funciona` não mudou.
- **Topo**: saíram "Educação sem Barreiras" e "Conheça nossos projetos e formações". Ficam os filtros, agora cartões com os símbolos e a quantidade de formações.
- **Formações**: o mesmo cartão nas três categorias, com faixas e selo oficiais ao lado do texto. Lideranças e Talk & Learn usam ícones comuns, por ainda não terem identidade oficial.
- **Código**: `formation-cards.tsx` substitui `theme-cards.tsx`; estilos antigos retirados.
- **Testes**: unitários aprovados; E2E de `formations`, `header-profile`, `jornadas-institutional`, `portal` e `portal-theme` com 60 aprovados e 2 pulados; lint, tipos e build.
- **Registro**: as entregas abaixo de 2026-12-29 foram enviadas à main no commit 8e67fc4.

## 2026-12-29 — Suporte e Dúvidas no lugar de Sobre o Portal

A pedido do usuário, a partir de uma imagem de referência. Entrega local, sem commit ou push.

- **Suporte e Dúvidas** (`#suporte`): cartão com o atendimento, a parte técnica e a parte pedagógica, nas cores do tema. Os textos foram adaptados, porque os da referência tratam de outro sistema.
- **Central de atendimento**: ainda não existe. "Falar com o suporte" fica desativado, com o aviso Em breve, e o e-mail da GEFDP aparece como contato.
- **Sobre o Portal** (`#sobre`) saiu da página, com seus estilos.
- **Perguntas frequentes**: "Como falar com a equipe?" dizia que não havia contato real; agora indica o e-mail.
- **Testes**: unitários 70/70; E2E de `header-profile`, `jornadas-institutional`, `portal` e `portal-theme` com 48 aprovados e 2 pulados; lint, tipos e build.

## 2026-12-29 — Endereço e Fale Conosco no rodapé

A pedido do usuário, a partir de uma imagem de referência. Entrega local, sem commit ou push.

- **Rodapé**: entram Governo do Estado da Paraíba, endereço, site, e-mail e Instagram. Marca, logo da GEFDP, atalhos e fundo escuro continuam. Os dados ficam em `src/data/institutional/contact.ts`.
- **Fora desta entrega**: Suporte (chamado e protocolo) e Validar um certificado aparecem na referência, mas o portal ainda não tem essas páginas.
- **Testes**: unitários 70/70; E2E de `portal` e `portal-theme` com 24 aprovados, incluindo contraste nas cores de cada jornada; lint, tipos e build.

## 2026-12-29 — Mapa de Alcance em duas colunas

A pedido do usuário. Entrega local, sem commit ou push.

- **Layout**: título, total e município da vez à esquerda; mapa à direita. Antes, tudo ficava à esquerda, com metade da tela vazia. No celular continua em uma coluna.
- **Correção**: a passagem automática podia não começar após uma rolagem rápida. `useOnScreen` lia o primeiro aviso de visibilidade, e não o mais recente; o carrossel das fotos usa o mesmo código. É a causa provável da falha intermitente do teste no celular: depois da correção, 13 execuções sem falha.
- **Testes**: unitários 70/70; E2E de `jornadas-institutional` com 12 aprovados e 2 pulados; lint, tipos e build.

## 2026-12-29 — Compromisso abaixo das fotos e mapa mais compacto

A pedido do usuário. Entrega local, sem commit ou push.

- **Compromisso com a educação paraibana**: passou para baixo de Uma história de transformação. O fundo mudou de roxo para lilás claro, porque a seção das fotos já é roxa.
- **Mapa de Alcance**: desenho com até 540px de largura (antes, cerca de 800px), números e nome menores e menos espaço em volta.
- **Testes**: unitários 70/70; E2E de `jornadas-institutional` e `portal-theme` com 22 aprovados e 2 pulados; lint, tipos e build.

## 2026-12-29 — Da formação à prática escolar dentro da Visão geral

A pedido do usuário. Entrega local, sem commit ou push.

- **Visão geral**: à direita do texto entra o fluxo SEE/PB, GREs, Escolas e Estudantes, em coluna, com ícones ligados por uma linha. Os textos não mudaram, e a seção própria do fluxo saiu da página.
- **Testes**: unitários 70/70; E2E de `jornadas-institutional`, `formations`, `portal-theme` e `portal` com 48 aprovados e 2 pulados; lint, tipos e build. O cenário do mapa falhou uma vez no celular e não se repetiu em 16 execuções; a causa não foi confirmada, e agora ele mantém o mapa na tela enquanto espera. O da rolagem deixou de distinguir `-0` de `0`.
- **Retirados da página**: os números de demonstração (inscrições, formações e municípios) e a lista Onde as formações acontecem. `overview-figures.tsx` e `src/lib/overview-figures.ts` continuam no projeto, sem uso.

## 2026-12-29 — Compromisso com a educação paraibana em nova posição

A pedido do usuário. Entrega local, sem commit ou push.

- **Posição**: a seção (`#realizacao`) saiu do fim da home e fica logo abaixo de Nossas formações.
- **Visual**: faixa na cor do tema, com título e texto lado a lado, os quatro valores em etiquetas e um cartão por instituição, com ícone. Se `logo` for preenchido, a logomarca substitui o ícone.
- **Conteúdo**: mesmas palavras do texto oficial; o fim da frase virou a lista de valores. O sobretítulo "Realização institucional" é o nome da seção na especificação.
- **Mapa de Alcance**: fundo cinza-claro, para não emendar com Sobre o Portal, também branco.
- **Testes**: unitários 70/70; E2E de `jornadas-institutional`, `formations` e `portal-theme` com 34 aprovados e 2 pulados; lint, tipos e build. Depois do ajuste da entrelinha do título, repetidos o cenário das seções da home e o build.
- **Código**: `institutional-closing.tsx` virou `institutional-commitment.tsx`, e `closing` virou `commitment` nos dados.

## 2026-12-29 — Mapa de Alcance sem filtro e sem botão de pausa

A pedido do usuário. Substitui o item "Controle" da entrada seguinte. Entrega local, sem commit ou push.

- Saíram o campo **Escolher município** e o botão **Pausar/Reproduzir**. A passagem automática continua e espera com o cursor sobre um município. Um toque ou clique no mapa leva ao município, e a passagem segue dali.
- **Testes**: unitários 70/70; E2E de `jornadas-institutional` aprovados (o cenário do mapa foi ajustado e repetido nas duas telas); lint, tipos e build.
- **Limite de acessibilidade**: sem o botão, não há como pausar pelo teclado (critério 2.2.2 da WCAG), e leitores de tela recebem só o município do momento. Com movimento reduzido, a passagem fica parada.

## 2026-12-29 — Mapa de Alcance com municípios passando sozinhos

A pedido do usuário. Complementa a entrada seguinte. Entrega local, sem commit ou push.

- **Total em cima**: "603 escolas em 223 municípios" fica sempre visível, acima do mapa.
- **Passagem automática**: um município a cada 2,5 segundos, dos que têm mais escolas aos que têm menos, com GRE, nome, quantidade e destaque no mapa. Espera com o cursor sobre um município, com o campo em foco, fora da tela ou com a aba oculta.
- **Controle**: botão Pausar/Reproduzir. Escolher um município, no mapa ou no campo, fixa nele. Com movimento reduzido, começa parado.
- **Teste da rolagem**: falhava porque girava a roda antes de a página ligar a parada (45 a 90 ms de diferença, medidos). Agora espera a parada estar ativa; o recurso não mudou.
- **Código**: a detecção de movimento reduzido e de elemento na tela saiu do carrossel de fotos para `src/lib/use-playback.ts`, usada pelos dois.

## 2026-12-29 — Mapa de Alcance mais simples

A pedido do usuário, com imagem de referência. Substitui o visual descrito na entrada seguinte. Entrega local, sem commit ou push.

- **Visual**: silhueta lisa da Paraíba e, ao lado, só a GRE, o nome do município e o número de escolas em tamanho grande. Sem escolha, aparece o total do estado. O município escolhido fica na cor do tema, e os demais da mesma GRE, num tom mais claro.
- **Uso**: o cursor mostra e o clique fixa. O campo **Escolher município** atende teclado, toque e leitores de tela.
- **Testes**: unitários 70/70; E2E de `jornadas-institutional` com 12 aprovados e 2 pulados. Depois da seta no campo de escolha, o cenário do mapa foi repetido (2/2), com lint, tipos e build.
- **Retirados**: nomes das escolas, lista com busca, faixas de cor, legenda, cartões e nomes de cidades no mapa. `mapa-escolas.json` foi excluído, e o script gera só `mapa-municipios.json`.

## 2026-12-29 — Mapa de Alcance da Jornada Formativa

A pedido do usuário. Entrega local, sem commit ou push.

- **Seção nova na home** (`#alcance`), logo depois das fotos de Uma história de transformação: totais (603 escolas, 223 municípios e 16 GREs), mapa da Paraíba com cinco faixas de cor por quantidade de escolas e painel com busca. Escolher um município, no mapa ou na lista, mostra a GRE e os nomes das escolas.
- **Dados**: `scripts/gerar-mapa-escolas.mjs` lê a planilha de `Dados das Formações/` e a malha municipal pública do IBGE, cruza as duas pelo código do município e grava `src/data/institutional/mapa-municipios.json` e `mapa-escolas.json`. Rodar de novo quando a planilha mudar. O script para se houver linha incompleta, INEP repetido ou município desconhecido.
- **A conferir com a equipe**: a planilha lista a ECI Professor Walter Gomes de Albuquerque (INEP 25136143) em Lagoa pela 3ª GRE, e as outras duas escolas de Lagoa pela 8ª. O dado foi mantido como está.
- **Componentes**: `reach-map.tsx` (servidor), `reach-explorer.tsx` (cliente) e regras em `src/lib/reach-map.ts`. Sem biblioteca nova. Os nomes das escolas só são baixados ao abrir o primeiro município.
- **Acessibilidade**: a lista traz os mesmos números do mapa para teclado e leitores de tela. As cores seguem o tema do portal, com a escala conferida em todas as jornadas.
- **Testes**: unitários de `jornadas-institutional` 5/5; E2E de `jornadas-institutional`, `portal`, `formations` e `portal-theme` com 48 aprovados e 2 pulados. Depois do ajuste final na posição dos nomes das cidades, o cenário do mapa foi repetido (2/2), com lint, tipos e build.
- **Privacidade**: `Dados das Formações/` ficou fora do Git e do pacote do build. Os arquivos gerados têm só nomes de escolas, municípios e GREs.

## 2026-12-28 — Símbolo do cabeçalho mostra a formação em destaque

A pedido do usuário. Entrega local, sem commit ou push.

- **Cabeçalho** (`shell.tsx`, `journey-brand.tsx`): o símbolo à esquerda do logo acompanha o tema do portal. Com uma jornada em destaque (troca automática, selo escolhido, evento aberto ou página da formação), aparece o símbolo dela num círculo da sua cor, como nos selos. Na cor institucional volta o símbolo da Jornada Formativa. A troca tem entrada suave, que fica desligada com movimento reduzido. Passar o mouse mostra "Formação em destaque: …", e leitores de tela recebem o mesmo texto, fora do link do logo. `JourneyBrand` ganhou a prop `mark`, e o símbolo virou `JourneyMark`.
- **Testes**: `portal-theme.spec.ts` confere o símbolo e o texto do cabeçalho para cada selo e a volta ao institucional. E2E de `portal-theme` e `portal`: 24 aprovados; lint, tipos e build.

## 2026-12-28 — Visão geral com dados, formações nas cores do portal e fotos sem zoom

A pedido do usuário. Entrega local, sem commit ou push.

- **Visão geral** (`overview-figures.tsx` e `src/lib/overview-figures.ts`): no lugar das três fotos, três números (inscrições ativas, formações e municípios) e a lista **Onde as formações acontecem**, com município, GRE, quantidade de formações e locais (as on-line ficam à parte). Tudo vem dos eventos publicados no portal, hoje de demonstração e fictícios. Sem eventos, aparece um aviso de lista vazia. As fotos continuam em `src/assets/jornada-fotos/`, sem uso; `overview-photos.tsx` foi removido.
- **Nossas formações segue as cores**: a jornada aberta é a do tema atual do portal. Abre sozinha na troca automática de cores e ao escolher um selo, e fecha na cor institucional. Clicar num cartão aplica as cores da jornada, e clicar de novo, no X ou em Esc volta às institucionais. Com inscrições abertas, a cor é a do evento em destaque, e o painel acompanha.
- **Quatro pilares mais perto**: o espaço entre Nossas formações e os Pilares caiu de 256px para 144px (96px no celular), por meio de `className` em `Section`. O conteúdo dos pilares não mudou.
- **Fotos sem zoom**: a foto ativa de Uma história de transformação perdeu a aproximação lenta (`aproxima`) e agora só troca por opacidade. As miniaturas da galeria não crescem mais ao passar o mouse.
- **Testes**: unitário de `overviewFigures` (agrupamento, contagem e eventos fora da lista). E2E da Visão geral e da sincronia de Nossas formações com selos e cores. Em `portal-theme.spec.ts`, o selo é procurado no seu grupo, porque os cartões têm os mesmos nomes. Unitários de `jornadas-institutional` 4/4; E2E de `jornadas-institutional`, `portal-theme` e `portal` com 34 aprovados e 2 pulados; lint, tipos e build.

## 2026-12-28 — Menu enxuto e Nossas formações expansíveis

A pedido do usuário. Entrega local, sem commit ou push.

- **Menu**: saiu "Sobre o Portal" (a seção `#sobre` continua na home). "Como Funciona" passou a se chamar **Jornada** no menu, no título da página, no `h1` acessível e na trilha das páginas de formação. O endereço `/como-funciona` foi mantido.
- **Nossas formações** (`formation-showcase.tsx`, agora componente cliente): quatro cartões compactos lado a lado (arte, símbolo e nome). Ao clicar, abre-se logo abaixo da linha do cartão um painel na cor da jornada, com descrição, informações e o botão **Detalhes**. Clicar de novo, no X ou em Esc fecha o painel e devolve o foco ao cartão. A ordem do painel acompanha as colunas (4, 2 até 1100px, 1 até 640px).
- **Informações para preencher**: cada item de `themes`, em `src/data/institutional/jornadas.ts`, ganhou `facts` (Público, Carga horária, Modalidade, Período). Vazias, aparecem como "A definir". Preencher apenas com dados oficiais.
- `themeAnchor` mudou para `src/lib/jornadas-content.ts`, para continuar disponível ao componente de servidor das Temáticas Transversais.
- **Âncora na página Jornada**: `CategoryTabs` leva à vista a âncora do endereço depois que as abas aparecem. Sem o pré-carregamento do link (que agora só existe com o painel aberto), o Next às vezes rolava antes de o cartão existir.
- **Acessibilidade e tipografia**: botões em Montserrat Bold, com o nome em Anton dentro deles; caixas de informação claras com texto escuro (contraste AA em todas as jornadas).
- **Testes**: E2E atualizados (menu sem "Sobre o Portal", "Jornada" e cartões expansíveis com teclado). `jornadas-institutional`, `header-profile`, `formations` e `portal`: 48 aprovados e 2 pulados. Lint, tipos e build.

## 2026-12-28 — Assinatura institucional na abertura

A pedido do usuário. Entrega local, sem commit ou push.

- **Abertura da home** (`jornada-hero.tsx`): o fundo de ondas cresceu para receber, centralizada abaixo do cartão branco, a assinatura branca (Jornada Formativa · GEFDP · SEE · Governo da Paraíba), com até 760px de largura.
- **Ativo novo**: `src/assets/branding/gefdp-logo-branca.png`, cópia binária de `Artes das Jornadas/Logo da GFDP ESTADO.png`. O componente fica em `brand-assets.tsx` (`GefdpSignatureWhite`), e a classe `.gefdp-signature-white` recorta as margens transparentes. Uma sombra leve mantém o branco legível sobre as ondas claras.
- Só aparece na abertura institucional (sem inscrições abertas); o destaque de eventos não mudou.
- **Verificação**: lint, tipos e build; E2E de `jornadas-institutional` com 10 aprovados e 2 pulados; capturas conferidas em 1400px e 390px.
- **Ajuste seguinte**: a abertura passou a ocupar a altura da tela abaixo do cabeçalho (`min-height: calc(100svh - var(--header-height))`), sem a faixa branca ao fim. A assinatura ficou menor (até 600px) e foi para uma cápsula escura translúcida (`.signaturePill`), que a destaca sobre qualquer cor das ondas. O PNG passou a ser servido sem recompressão (`unoptimized`, 83 KB), para os textos finos da GEFDP ficarem nítidos. Lint, tipos e build; E2E de `jornadas-institutional` com 10 aprovados e 2 pulados; capturas em 1894 × 910, 1366 × 768 e 390 × 844.
- **Correção**: uma regra `width: 100%` no contêiner da abertura anulava o limite de 1200px de `.container` e alargava o cartão até 1536px em telas grandes, achatando a composição. A regra saiu; o cartão voltou às proporções aprovadas. Conferido por captura em 1894 × 910 e 390 × 844.

## 2026-12-18 — Nossas formações na página inicial

A pedido do usuário. Entrega local, sem commit ou push até a aprovação.

- **Seção nova** (`#formacoes`), entre Visão geral e Quatro pilares (`formation-showcase.tsx`). São quatro cartões, um por formação: fundo na cor da jornada (`--theme`), arte oficial, símbolo num círculo branco, nome, texto das Temáticas Transversais e botão "Detalhes".
- **Detalhes** leva a `/como-funciona?aba=jornadas#jornada-<id>`. Os cartões das Temáticas Transversais ganharam essa âncora (`themeAnchor`), e o cartão de chegada recebe um contorno na cor da jornada (`:target`).
- **Conteúdo**: o título fica em `jornadasContent.formations` (sobretítulo, título, introdução e texto do botão). Formações e textos vêm de `themes`, sem duplicar dados; formações provisórias ficam de fora.
- **Responsivo**: 4 colunas, 2 até 1100px e 1 até 640px. Com movimento reduzido, os cartões não sobem nem ampliam a arte.
- **Testes**: E2E com os quatro cartões, os endereços de Detalhes e a chegada ao cartão da Cultura de Paz; colunas por largura. A checagem de âncoras da home passou a considerar só links da própria página. Unitários 68/68; E2E de `jornadas-institutional`, `portal` e `formations` com 36 aprovados e 2 pulados; lint, tipos e build.

## 2026-12-18 — Ajustes para a suíte completa

- A galeria da Nossa Trajetória agora diz "Escolha uma foto para ver em tamanho maior." O texto anterior ("em destaque") esbarrava na regra da home de não usar "destaque" (`tests/e2e/formations.spec.ts`).
- `formations.spec.ts` agora procura as seções em `main > .home-snap > section`, o invólucro da parada da rolagem.
- Suíte completa: unitários 68/68; E2E 114 aprovados e 2 pulados antes destes dois ajustes, depois `formations.spec.ts` com 12/12; lint, tipos e build.

## 2026-12-18 — Sobretítulo em cor própria

A pedido do usuário. Entrega local, sem commit ou push até a aprovação.

- **Texto**: o sobretítulo da Visão geral passou de "CONHEÇA" para "CONHEÇA A JORNADA FORMATIVA" (`src/data/institutional/jornadas.ts`).
- **Cores**: sobretítulo e título agora têm cores diferentes em todo título com sobretítulo: seções das Jornadas Formativas, `.section-heading`, `.page-heading` e cartões de Materiais de apoio. Foram criadas duas variáveis de tema:
  - `--portal-eyebrow`, para fundos claros: no tema institucional é o rosa-orquídea #a13b9a; nas jornadas, a cor de destaque (`accent`) escurecida até contraste AA.
  - `--portal-eyebrow-on-primary`, para seções com a cor da jornada: no institucional é o rosa claro #f5b8e6; nas jornadas, a cor de destaque escurecida sobre a cor principal.
  - Primeiro o institucional usou verde-azulado (#0a7166) e turquesa (#49d6c4); o usuário achou que verde não combinava com o roxo, e os dois foram trocados pelos tons de rosa.
  As duas acompanham a transição da troca de cores.
- **Testes**: contraste ≥4,5 das duas variáveis em `tests/portal-theme.test.ts`; E2E de `jornadas-institutional.spec.ts` e `portal-theme.spec.ts` (18 aprovados, 2 pulados no celular), lint, tipos e build.

## 2026-12-18 — Faixa colorida no cabeçalho e laterais esmaecidas no carrossel

A pedido do usuário, com imagens de referência. Entrega local, sem commit ou push até a aprovação.

- **Cabeçalho**: faixa de 4px na base (`.site-header::after` em `globals.css`) com as quatro cores das ondas do tema (`--portal-wave-1` a `4`), em blocos com transição curta entre eles. Como essas variáveis são animadas, a faixa acompanha a troca de cores da jornada. A borda de 1px continua por baixo, para não alterar `--header-height`. Na tela baixa (≤420px de altura), o cabeçalho deixa de ser fixo, mas segue `relative`, para a faixa continuar no lugar.
- **Nossa Trajetória**: a foto anterior e a próxima agora ficam encostadas na principal e passam 60px por trás dela (`z-index`). Ocupam 78% da altura da principal, não têm cantos arredondados e somem em degradê na direção das bordas da tela (`mask-image`). Abaixo de 1100px continuam ocultas.
- **Testes**: E2E de `jornadas-institutional.spec.ts` (8 aprovados, 2 pulados no celular) e `portal-theme.spec.ts` (aprovados), lint, tipos e build.

## 2026-12-18 — Parada suave da rolagem na home

A pedido do usuário, inspirado na rolagem de auxility.ca, que usa o snap direcional do GSAP ScrollTrigger. Entrega local, sem commit ou push até a aprovação.

- **Comportamento.** Quando a rolagem com a roda do mouse termina e o centro da próxima seção, no sentido da rolagem, está a até 40% da altura visível do meio da tela, a página desliza até centralizá-la. Rolando sem parar, passa direto; longe de uma seção, fica onde parou; nunca puxa de volta.
- **Alcance.** Só na home (seções em `.home-snap`, invólucro com `display: contents`) e só com a roda: toque, teclado e links seguem livres. Desligado com movimento reduzido.
- **Implementação.** `src/components/scroll-brake.tsx`, sem biblioteca nova. O `scroll-snap` do CSS foi testado e descartado: com seções de ~700 px, cada giro da roda voltava à seção anterior e a página ficava presa no topo.
- **Testes.** Novo cenário em `tests/e2e/jornadas-institutional.spec.ts` (computador): parada no centro, sem parada longe de seções e sem parada com movimento reduzido.

## 2026-12-18 — Carrossel de fotos na Nossa Trajetória

A pedido do usuário. Entrega local, sem commit ou push até a aprovação.

- **Carrossel.** Em Uma história de transformação, na home: foto principal grande e as demais em miniatura. A cada 6 s a próxima passa à posição principal, com transição suave e leve aproximação; uma barra mostra o tempo até a troca. Setas, clique na miniatura e setas do teclado também trocam a foto; a faixa de miniaturas acompanha a foto atual.
- **Pausa.** A troca automática para com o cursor ou o foco sobre o carrossel, fora da tela, com a aba do navegador oculta e pelo botão Pausar. Com movimento reduzido no sistema, começa parada. Fora da reprodução, leitores de tela anunciam a foto atual.
- **Fotos.** As 22 da pasta "Fotos da Tela Galeria Inicial", convertidas para WebP sem metadados em `src/assets/jornada-fotos/galeria/`, com textos alternativos em `src/data/institutional/jornada-galeria.ts`. Só a foto atual, a anterior e a próxima ficam carregadas na posição principal.
- **Estrutura.** Novo `trajectory-carousel.tsx`; `JourneyTimeline` recebe as fotos pela composição da home, fora de `jornadas.ts`, que os testes de unidade importam sem suporte a imagens. A galeria Momentos das Jornadas continua oculta e vazia.
- **Tamanho e nitidez.** A pedido do usuário, o carrossel ficou mais estreito que o container (centralizado) e as fotos foram reconvertidas com mais qualidade (WebP 90, 1600 px; os arquivos de origem somam ~5,2 MB). A foto principal é servida com qualidade 90, permitida em `images.qualities` do `next.config.ts` (`[75, 90]`); as demais imagens do portal seguem com 75.
- **Sem os anos.** A pedido do usuário, a seção mostra só título, introdução e carrossel. Saíram as abas 2024/2025 e o cartão com ano, título e texto, com o CSS correspondente. Os textos aprovados continuam em `jornadas.ts` (`timeline.items`), fora da página; a seção aparece quando há fotos.
- **Cabe na tela.** A pedido do usuário, a largura da foto acompanha a altura da tela (entre 560 e 1000 px), para título, foto e miniaturas aparecerem juntos.
- **Ver galeria.** Botão ao lado de Pausar abre todas as fotos em grade; a escolhida vai para o destaque e a janela fecha. As imagens da grade só carregam ao abrir, e o carrossel não avança com ela aberta.
- **Laterais.** A pedido do usuário, a foto anterior e a próxima aparecem menores e esmaecidas dos dois lados da principal, ocupando a largura da tela; um clique nelas troca a foto. Abaixo de 1100 px, só a principal. A troca automática passou de 6 s para 5 s.
- **Troca automática de cores.** A pedido do usuário, a home sem inscrições abertas alterna as cores do portal: institucional por 8 s, uma jornada por 6 s, de volta à institucional e a próxima jornada (Antirracista, Escola Sustentável e Enfrentamento à Violência contra a Mulher; a Cultura de Paz usa a paleta institucional). Para ao escolher um selo, com "Parar troca de cores" abaixo dos selos ou com movimento reduzido, e não grava a preferência. Tempos em `cycleTiming` (`src/lib/portal-theme.ts`).
- **Testes.** O cenário da home em `tests/e2e/jornadas-institutional.spec.ts` verifica a ausência dos anos, as miniaturas, a troca, a pausa e a escolha pela galeria. `tests/e2e/portal-theme.spec.ts` ganhou o cenário da troca automática de cores, e o dos selos espera só as imagens visíveis (as laterais ocultas no celular não são baixadas). `tests/portal-theme.test.ts` confere as jornadas da troca.

## 2026-12-17 — Identidade visual dinâmica

Origem: ESPECIFICACAO_IDENTIDADE_DINAMICA.md. Entrega local, sem commit ou push até a aprovação.

- **Selos.** Na abertura institucional, os quatro selos oficiais viraram botões que aplicam ao portal as cores da jornada, com arco circular, contorno pulsante, nome ao passar o cursor e marca de seleção. Segundo clique ou Restaurar cores institucionais volta ao padrão. As artes não mudaram.
- **Inscrições abertas.** A home usa as cores da formação do evento exibido e acompanha Evento anterior e Próximo evento. Formação sem identidade oficial mantém o padrão.
- **Navegação.** A escolha vale para as páginas públicas durante a sessão, inclusive ao recarregar. Páginas de formação e de evento usam a identidade da própria formação. Na área do participante e na administração, só cabeçalho e rodapé acompanham.
- **Sistema de cores.** Variáveis `--portal-*` em `src/app/portal-theme.css`; tonalidades derivadas do catálogo em `src/lib/portal-theme.ts`. Troca em 0,4 s, sem recarregar.
- **Logo da Jornada Formativa.** A pedido do usuário, acompanha o tema no cabeçalho e na abertura, no mesmo tom dos títulos. No rodapé continua branca.
- **Cabeçalho fixo.** A pedido do usuário, o cabeçalho acompanha a rolagem até o fim em todas as páginas. Nas formações, a barra da formação fica logo abaixo; no celular, só ela fica fixa, para sobrar espaço de leitura. Em telas com até 420 px de altura, o cabeçalho rola com a página.
- **Sombras.** A pedido do usuário, sombra discreta e única (`--shadow`) nas fotos e nos cartões das páginas públicas.
- **Sem recolorir.** Logo da GEFDP, selos, artes, fotos, situação dos eventos, erro e confirmação.
- **Testes.** `tests/portal-theme.test.ts` e `tests/e2e/portal-theme.spec.ts`; auxiliares de eventos movidos para `fixtures.ts`.

## 2026-12-17 — Jornada Formativa como foco da página inicial

Origem: ESPECIFICACAO_HOME_JORNADAS.md. Aprovada e enviada à main em 17/12/2026.

- **Home.** As seções institucionais das Jornadas saem de Como Funciona e passam para a página inicial, com os mesmos textos e estilos: visão geral e parceria, pilares, fluxo, números, trajetória, avaliações, galeria, materiais e realização. As quatro sem conteúdo oficial seguem ocultas.
- **Abertura.** Com inscrições abertas, continua a do evento. Sem nenhuma, entra a abertura da Jornada Formativa, com logo e quatro selos, no lugar de "Aprender juntos". As duas nunca aparecem juntas. Conheça nossas jornadas leva a `/como-funciona?aba=jornadas`.
- **Visual da abertura.** A pedido do usuário, ondas e cores da Arte 1 da Jornada Formativa, com o conteúdo em cartão branco. O texto não repete mais o nome do projeto, que fica na logo: "Formar para transformar" e a frase já aprovada.
- **Cabeçalho.** A pedido do usuário, volta a logo da Jornada Formativa, com símbolo e letras menores. A logo da GEFDP permanece no rodapé.
- **Visão geral.** A pedido do usuário, o título fica só "Visão geral" e três fotos da Jornada Formativa entram no lugar do cartão Parceria institucional, com a altura do texto ao lado. SEE/PB, GEFDP e SEMDH continuam na realização institucional. Excluído `institutional-partners.tsx`. Origem e preparo das fotos em `src/assets/jornada-fotos/README.md`.
- **Espaçamento.** A pedido do usuário, mais respiro entre as seções da home: de 80 para 128 px acima e abaixo de cada faixa no computador e de 56 para 84 px no tablet e celular; títulos mais afastados do conteúdo.
- **Como Funciona.** A aba Jornadas Formativas mantém somente Temáticas Transversais. Formação de Lideranças e Talk & Learn não mudaram.
- **Removidos da home.** Espaço provisório das Jornadas, faixa institucional entre a abertura e o projeto e os dois cartões reservados de materiais e memórias, substituídos pelas seções reais. Sobre o Portal, destino do menu, e as perguntas frequentes ficam após a realização institucional.
- **Desempenho.** O código da galeria é um arquivo separado, baixado só quando houver fotografias. As duas primeiras artes de Como Funciona, agora no topo, carregam sem adiamento.
- **Limpeza.** Excluídos `original-intro.tsx`, `home-intro.css` e o conteúdo vazio `homeContent`.

## 2026-12-16 — Página institucional das Jornadas Formativas

Origem: ESPECIFICACAO_JORNADAS_INSTITUCIONAL.md. Aprovada e enviada à main em 17/12/2026. Altera somente a aba Jornadas Formativas de Como Funciona.

- **Seções visíveis.** Abertura, visão geral com parceria institucional, quatro pilares, fluxo até a prática escolar, linha do tempo (2024 e 2025), quatro temáticas e realização institucional.
- **Seções preparadas e ocultas.** Números, avaliações, galeria e materiais não geram marcação enquanto não houver conteúdo oficial. Os anos 2026 e 2027 da linha do tempo aparecem quando tiverem título e texto.
- **Estrutura.** Componentes em `src/components/institutional/jornadas/`, textos em `src/data/institutional/jornadas.ts` e tipos em `src/lib/jornadas-content.ts`. `src/data/institutional.ts` passou a `src/data/institutional/index.ts`.
- **Movimento.** A pedido do usuário, animações curtas em CSS (`src/app/motion.css`): troca de abas, anos e eventos, abertura de menus e janelas, resposta dos botões e cartões que surgem na rolagem. Sem biblioteca nova; a preferência de movimento reduzido desliga tudo.
- **Cabeçalho de todo o portal.** A pedido do usuário, sai a faixa "Protótipo local" e a logo da GEFDP ocupa o canto superior esquerdo, no lugar da logo da Jornada Formativa, com link para a home. A logo da Jornada Formativa e o aviso de protótipo continuam no rodapé.
- **Topo de Como Funciona.** A pedido do usuário, saem o caminho "Início / Como Funciona" e o título visível, e o texto passa a "Conheça nossos projetos e formações". "Educação sem Barreiras" ficou maior e com menos espaço ao redor. O título continua disponível para leitores de tela.
- **Abertura das Jornadas.** A pedido do usuário, a imagem roxa dá lugar à logo da Jornada Formativa com os quatro selos das temáticas.
- **Substituições na aba.** Os cartões com selo dão lugar às artes oficiais, com botão Conhecer a formação. Sem banco de dados, dependência ou área administrativa nova.

## 2026-12-16 — Página inicial por inscrições abertas, Como Funciona e páginas das formações

Origem: ESPECIFICACAO_INICIO_COMO_FUNCIONA.md. Aprovada e enviada à main em 17/12/2026.

- **Menu.** Início, Sobre o Portal, Como Funciona e Eventos, em desktop e celular. Área do participante e menu de perfil preservados.
- **Abertura da home.** Passa a mostrar eventos publicados com inscrições abertas e vagas, sem considerar a data de realização; substitui a regra do mês vigente da entrega anterior. Encerrados, lotados e "em breve" saem da abertura. Sem inscrições abertas, permanece "Aprender juntos".
- **Botões.** Inscrever-se leva à página do evento, passando pelo login e pela troca de senha quando preciso. Conhecer o evento leva à página institucional da formação.
- **Restante da home.** Saem os cartões por categoria; entra o espaço institucional das Jornadas Formativas, com aviso de conteúdo a publicar.
- **Como Funciona** (`/como-funciona`). Três abas acessíveis por teclado e por endereço (`?aba=`). `/formacoes` redireciona para lá.
- **Páginas institucionais** (`/formacoes/<id>`). Oito páginas permanentes, com identidade, cabeçalho temático fixo, atalhos, escolha entre edições abertas e "Em breve". Blocos sem conteúdo não aparecem.
- **Estrutura de conteúdo.** Tipo em `src/lib/institutional.ts` e dados em `src/data/institutional.ts`, vazios até o envio da equipe.
- **Formações sem identidade oficial.** Removidos os selos, símbolos, faixas e descrições provisórios da entrega anterior. A apresentação agora é neutra, só com o nome.

## 2026-12-16 — Reestruturação para Portal de Formações, etapas 1 a 3

Origem: ESPECIFICACAO_REESTRUTURACAO_FORMACOES.md. Etapas 4 a 8 não iniciadas (ROADMAP.md).

- **Categorias, formações e eventos.** Novo catálogo único `src/data/formations.ts`: três categorias e nove formações. Tipos, validações do servidor, paletas e telas derivam dele. O campo existente `themeId` do evento passa a identificar a formação; sem migração SQL e sem regravar eventos, inscrições ou históricos. "Nova Jornada Formativa" fica disponível na gestão e fora do catálogo público até ter temática.
- **Home dinâmica.** A abertura destaca os eventos publicados do mês (fuso de Fortaleza), com capa e cores da edição, alternância manual entre eles, Inscrever-se e Conhecer o evento. Inscrições em breve, encerradas ou esgotadas substituem o botão por mensagem. Sem evento no mês, permanece a abertura "Aprender juntos", até o envio da imagem institucional padrão.
- **Login com retorno.** Quem inicia a inscrição sem sessão faz login, troca a senha se necessário e volta ao formulário do evento. O destino aceita somente páginas de evento do portal, sem redirecionamento externo.
- **Eventos e gestão.** Agenda em seções por categoria, sem filtros públicos. Gestão de Jornadas renomeada para Gestão de Formações, com filtros de categoria e formação e criação agrupada; endereços `/admin/jornadas` e permissões inalterados. "Simular inscrição" passa a "Inscrever-se".
- **Identidade.** As quatro jornadas não mudam. As demais formações usam tons neutros, símbolos e capa provisórios, sem simular marcas oficiais.
- **Testes.** Novos `tests/formations.test.ts` e `tests/e2e/formations.spec.ts`; testes anteriores ajustados aos novos nomes e quantidades. Resultados em VALIDACAO.md.

## 2026-12-14 — Segurança, desempenho e pacote visual 1 (branch `melhorias/seguranca-desempenho-visual`)

Origem: revisão independente solicitada pelo usuário; sem servidor, banco externo ou publicação.

- **Segurança.** Hash de comparação para CPF inexistente gerado aleatoriamente (não depende mais de `conta-admin-demo`, que causaria erro 500 se removida). Limites de login: 5 falhas por CPF+cliente, 20 por CPF, 30 por cliente e disjuntor global de 500 em 15 min (antes, 60 falhas globais bloqueavam todo o portal). O cliente só é identificado com `PORTAL_CLIENT_IP_HEADER` (proxy confiável); sem ele, o comportamento local equivale ao anterior. Admin de exemplo passa a exigir troca de senha quando `PORTAL_ORIGIN` está definido (portal exposto fora do loopback). Cookie `Secure` automático com `PORTAL_ORIGIN` HTTPS. Cabeçalhos globais `Content-Security-Policy` (somente origem própria), `Permissions-Policy` e `Strict-Transport-Security` (apenas com origem HTTPS); prévia incorporada preserva `frame-ancestors 'self'`.
- **Desempenho.** Projeção enviada ao navegador agrega a ocupação de terceiros por evento/atividades (`count`), em vez de uma linha por inscrição; contagem de vagas centralizada em `activeCount`. Equipe recebe inscrições detalhadas somente em `/admin/eventos` (gestão legada) ou com `/api/portal?detalhes=1`; demais páginas não carregam dados pessoais de todas as inscrições. Rota de artes consulta somente a edição pedida via SQLite (`json_each`) e permite cache privado de 1 dia para artes de edições publicadas (IDs imutáveis); rascunhos/arquivadas continuam `no-store`.
- **Visual (pacote 1).** Botões em pílula na cor roxa aprovada `#533A91` (contorno roxo no secundário), H1/H2 em caixa alta, texto principal `#2B2245` e secundário `#5F5679` derivados do roxo. Cores, artes e selos das quatro jornadas inalterados. Faixa "Protótipo local" mantida até homologação.
- **Testes.** Novo `tests/hardening.test.ts` (agregação sem dados pessoais e com vagas iguais, CPF inexistente, limites por cliente, condição de exposição). E2E que liam inscrições detalhadas como equipe passam a usar `?detalhes=1`. Build aprovado e 82 E2E aprovados (desktop e celular). Resultados em VALIDACAO.md.

## 2026-12-14 — V1.4: capas unificadas, abas e palestrantes

- Capa única reutilizada em Eventos, Gestão de Jornadas, Minhas Inscrições e prévia de identidade. Sem personalização, usa a arte original já aprovada na gestão. Substituição/restauração exige um único salvamento; banner permanece independente. Atualização de foco existente reflete a capa atual sem alterar snapshots históricos.
- Editar evento reorganizado em Informações gerais, Identidade Visual, Programação e Palestrantes e Equipe, com formulário ativo único, rascunho preservado entre abas, rodapé fixo, teclado e indicação de pendência. Editar inscrição e cartões/filtros/ações administrativos preservados.
- Lista existente de palestrantes ampliada com função/cargo obrigatório, instituição e foto opcionais, ordem e prévia. Fotografia com enquadramento visual, troca/remoção, processamento e armazenamento privado existentes; referência só aplicada ao salvar. Duplicação remapeia foto/palestrante; remoção conserva responsáveis e registros anteriores.
- Detalhe público destaca palestrantes em até quatro colunas, sem seção vazia ou dados inventados; botão de inscrição junto ao título, informações em resumo compacto e programação/equipe existentes preservadas. Nenhuma alteração de regras de autenticação, formulário configurável, elegibilidade ou vagas.
- Sem migração SQL, novos cadastros paralelos, fotos reais nos testes ou módulos futuros. Fontes, identidade, home, cabeçalho/rodapé e artes institucionais preservados. Resultados/capturas e medições em VALIDACAO.md e DESEMPENHO_CAPAS_PALESTRANTES_V1_4.md. Commit/push aguardam aprovação.

## 2026-12-14 — Refinamento visual e otimização da Gestão de Jornadas V1.4

- Tabela substituída por cartões responsivos em 1–4 colunas, com capas, publicação, inscrições e ocupação real; filtros compactos e ações separadas. Inscritos reutiliza a gestão existente; Mais opções consulta o estado atual antes de oferecer operações protegidas.
- Criação compacta por modelo, título e ano. Edição pública/programação/identidade e configuração de inscrição em janelas independentes, com rolagem interna, teclado, estados de erro e proteção contra descarte. Prévia da inscrição usa alterações ainda não salvas e não cria registros.
- Campos institucionais configuráveis, sempre somente leitura; ausência de informação exigida orienta regularização administrativa. Seis tipos de pergunta complementar, ordem/ativação/opções, validação no servidor e snapshots versionados para preservar respostas anteriores. Consulta/CSV autorizados reutilizados, sem expor respostas na projeção pública.
- Resumos iniciais, editores/dados sob demanda, atualização somente do cartão alterado e eliminação da consulta inicial duplicada ao portal. Uploads preparados sem aplicar alterações até salvar; miniaturas privadas com autorização e cache local. Rastreamento do build exclui arquivos operacionais privados.
- Home, cabeçalho, tipografia/paleta, layout público dos detalhes, contas, vínculos, inscrições, auditoria e restrições do supervisor preservados. Nenhum módulo futuro ou implantação. Medições e testes reais documentados em DESEMPENHO_V1_4.md/VALIDACAO.md. Commit e push aguardam aprovação.

## 2026-12-10 — V1.4: Gestão, criação e personalização de Jornadas

- Nova Gestão de Jornadas para admin/supervisor nos menus compartilhados; busca, filtros temáticos/anuais/publicação, ocupação real, seleção dos quatro modelos e rascunhos persistentes. Temáticas e evento histórico oculto preservados.
- Editor incremental de informações gerais, identidade, programação/equipe e inscrições. Campos opcionais não bloqueiam rascunhos; essenciais validados na publicação. Atividades com tipos, horários, salas, responsável, vagas e inscrição específica opcional.
- Seis artes por edição e paletas originais restauráveis; prévia imediata das cores, contraste calculado e encaixe integral das imagens. Sharp valida assinatura/MIME/extensão, decodificação, tamanho e dimensões; armazenamento privado fora do Git/public.
- Identidade compartilhada aplicada aos cartões, detalhe, formulário/vínculos/atividades/confirmação e Minhas Inscrições. Home, fontes locais e marcas institucionais preservadas.
- Elegibilidade opcional baseada no cadastro do servidor, aceitando vínculo apenas com INEP sem restrição adicional. Vagas, cancelamentos, reinscrição, auditoria e proteção contra duplicidade preservados.
- Prévia protegida desktop/mobile da versão salva, sem inscrições reais. Publicação, encerramento e arquivo separados; duplicação com novos IDs e sem registros pessoais. Exclusão administrativa impedida com inscrições inclusive canceladas, históricos ou certificados.
- Migração V4 aditiva/idempotente e metadados opcionais por edição, sem recriar eventos. API antiga não contorna publicação/identidade, e restauração preserva edições e registros associados.
- Documentação atualizada; resultados reais da validação em VALIDACAO.md. Sem módulos futuros, dados reais, serviços externos ou implantação. Commit/push desta V1.4 aguardam aprovação.

## 2026-12-10 — envio das atualizações autorizado

- Usuário autorizou commit e push da atualização atual, incluindo V1.3 de Supervisor/Colaboradores e revisões pendentes de cabeçalho e V1.2 de cadastro/importação, com testes e documentação. Repositório privado e branch main preservados; sem alterações adicionais no funcionamento ou na identidade visual.
- Mantidas as exclusões de bancos, backups, bases de participantes, ambientes, segredos, artefatos de teste e referências privadas. Somente o modelo Excel vazio autorizado é versionável. Validações da implementação permanecem registradas abaixo; situação exata do envio deve ser consultada no Git. Nenhuma implantação do site autorizada ou realizada neste processo.

## 2026-12-10 — V1.3: Supervisor e Gestão de Colaboradores

- Autenticação existente ampliada para admin/supervisor/participante, com uma credencial por CPF e contexto explícito na sessão. Entrada administrativa resolve o papel cadastrado no banco e mantém senha obrigatória/login/logout existentes. Nenhuma autenticação paralela, foto ou dados reais.
- Matriz e navegação centralizadas em lib/permissions.ts e docs/PERMISSOES.md. Administrador recebe Colaboradores; supervisor tem somente participantes em consulta, senha e saída, com perfil correspondente no cabeçalho. Visitantes/participantes e seus menus preservados. Eventos e Inscrições continua fora dos menus.
- Nova página/API Colaboradores exclusiva de administrador: contagens reais, pesquisa nome/CPF/e-mail, filtros perfil/situação, cadastro/consulta/edição, mudança admin/supervisor, reset de terceiros, ativação/desativação, confirmação e estados de erro/vazio. Quatro obrigatórios (nome/CPF/e-mail/perfil), telefone/setor/função opcionais; sem campos escolares ou logs na interface.
- Supervisor consulta dados institucionais sem ações de escrita; servidor recusa importação, modelo/relatório, cadastro/edição/reset/bloqueio e colaboradores, inclusive por POST direto. A gestão interna preservada permite consultar/editar evento existente e gerenciar inscrições; criação/restauração não são permitidas. Apenas permissões futuras de credenciamento, avaliações e relatórios preparadas, sem implementar módulos.
- Migração aditiva, atômica e idempotente user_version=3: account_roles, collaborators e sessions.accessRole. Contas anteriores recebem os vínculos correspondentes; perfis operacionais usam contatos separados do cadastro institucional. Backup consistente e SHA-256 das colunas anteriores das nove tabelas confirmaram preservação integral de contas/hashes/sessão/vínculos/eventos/inscrições/auditoria. Sem supervisor fixo ou inscrição automática na base local.
- Segundo acesso reutiliza conta/hash, preserva dados do outro contexto, exige troca e revoga sessões. Habilitação individual nos dois sentidos; importador sinaliza CPF só de colaborador para revisão manual e nunca cria perfil elevado. Listas de participantes selecionam vínculo explícito, não mera existência de credencial. Senha é compartilhada; situação é independente por vínculo.
- Mudança de papel/situação revoga todas as sessões, e reativação não recupera tokens antigos. Último administrador ativo protegido dentro de BEGIN IMMEDIATE, incluindo duas despromoções concorrentes. Alteração do próprio perfil encerra a sessão e retorna ao login. Sem exclusão de colaboradores/contas; auditoria preservada e senhas não registradas.
- 36 testes unitários aprovados (5,45 s), 60 E2E completos aprovados (4,5 min), mais quatro cenários complementares desktop/mobile aprovados (19,2 s). Lint, tipos e build aprovados. Versão compilada verificada com login/senha, menus em cinco larguras, separação, 403, revogação, reativação, promoção, último administrador 409 e logout; sem erros JavaScript observados.
- Conferidos 34 manifests de build: zero arquivos privados/temporários/ambientes, modelo vazio preservado. Comparados 97 arquivos anteriores: todos mantidos e alterações limitadas ao escopo; home, eventos públicos, páginas do participante, ativos, fontes e CSS global inalterados. Documentação atualizada. Sem publicação, commit ou push; envio aguarda aprovação.

## 2026-12-10 — V1.2: administração e importação institucional

- Perfil administrativo reutiliza avatar/nome da conta autenticada e menu de Gestão de Participantes, Importar Base, Alterar senha e Sair. Nome acessível inclui identificação administrativa; preservados visitante/participante, teclado, fechamento, sessão e logout.
- Login e `/admin` abrem Gestão de Participantes. Eventos e Inscrições sai dos menus desktop/mobile; gestão anterior preservada na rota protegida `/admin/eventos`, com dados, inscrições, oficinas e CSV intactos. Removida somente a apresentação dos logs; auditoria permanece no banco/API autorizada.
- Cadastro manual/importação exige somente nome, CPF, e-mail e INEP. Demais campos opcionais e vazios, sem defaults inventados. INEP/função/componente persistidos por vínculo e apresentados no perfil somente leitura. Novos vínculos aceitam INEP sem matrícula; legados incompletos continuam preservados/editáveis.
- Migração atômica e idempotente de links, user_version=2: IDs e sete campos anteriores conservados; índices parciais permitem múltiplos vínculos com matrícula vazia. Escrita não exclui vínculos omitidos. Backup consistente local e SHA-256 das colunas anteriores confirmaram sete tabelas preservadas, incluindo hashes, eventos/inscrições e 29 registros de auditoria; integridade/FKs aprovadas, sem INEP inventado nos três vínculos antigos.
- Modelo vazio MODELO_CADASTRO_PARTICIPANTES.xlsx, Participantes/Instruções, 15 colunas, quatro obrigatórias destacadas e CPF/INEP/matrícula texto. Download administrativo protegido; única exceção específica de XLSX no Git. Arquivos de participantes/bancos/backups continuam excluídos.
- Importador CSV/XLSX com normalização/validação, acentos/zeros, cinco categorias exclusivas, total e relatório Excel. Prévia sem gravação e token vinculado ao administrador, 15 minutos e uso único. Confirmação explícita importa válidos em transação, revalida a base, recusa sessão alterada e não sobrescreve cadastros/senhas. Contas existentes podem receber novos vínculos; duplicados/conflitos são informados e não gravados.
- Limites: 5 MB, 10.000 linhas, 30 colunas, 1.000 novas contas por confirmação e 50 vínculos por pessoa. Scrypt sequencial limita memória. Classificação/listagem usam consultas em lote; telas com 50 linhas por página, filtros administrativos incluem valores importados e tabelas móveis recebem acesso por teclado.
- Lint/tipos/build aprovados; 25 testes unitários e 48 E2E completos aprovados. Conferidos também build em execução, modelo/relatório, confirmação, logout e cabeçalho em cinco larguras. Prévia de 10.000 linhas sintéticas: 164 ms; base de 10.000 contas sintéticas: listagem 108 ms e prévia 191 ms, sem gravação na prévia. Resultados e limitações em VALIDACAO.md.
- Corrigido alerta de rastreamento do build na comparação de caminhos do banco: manifests finais não incluem dados locais, temporários ou referências privadas; modelo vazio está incluído na rota. Sem mudanças em home, cartões/detalhes, fontes globais, regras de inscrição ou novos módulos. Preservadas as alterações anteriores do cabeçalho do participante. Documentação atualizada; commit/push aguardam aprovação.

## 2026-12-09 — perfil do participante no cabeçalho

- Cabeçalho utiliza a conta da sessão já validada no servidor pelo layout/contexto existente. Visitante, administrador e participante com troca obrigatória pendente conservam Início, Sobre o portal, Eventos e Área do participante; contas participantes liberadas recebem avatar circular de usuário, primeiro/último nome e seta à direita. Sem nome fixo, CPF/contatos no cabeçalho, upload ou campos novos.
- Novo ParticipantHeaderProfile com nome completo, identificação Participante, Meus dados, Minhas inscrições, Meus certificados e Sair. Atalhos reutilizam rotas protegidas existentes. Menu fecha por seleção, clique externo, saída do foco ou Escape, com retorno de foco no Escape e suporte a Enter/Espaço, Tab, setas, Home/End. Perfil e navegação móvel não ficam abertos simultaneamente.
- Logout reaproveita POST /api/acesso, revogação do token e remoção do cookie; após confirmação limpa a apresentação da conta e retorna à home por router.replace/refresh. Falha mantém mensagem e nova tentativa. Atualizações antigas do contexto são descartadas para impedir que resposta iniciada antes da saída restaure o nome depois dela. Login/senha mantêm os fluxos existentes e nova renderização do servidor; administração não muda.
- CSS Modules preserva política global Anton/Montserrat e paleta. Nome compacto truncado no computador/tablet; em até 580 px avatar/seta mantêm nome acessível e nome completo no menu. Ajustada somente a distância entre elementos do cabeçalho autenticado em telas menores, sem mudar a marca, visitantes, home, eventos ou páginas internas.
- Lint, tipos e build aprovados; 15 testes unitários aprovados (2,01 s); suíte completa com 40 cenários E2E aprovada (3,3 min), incluindo oito do cabeçalho em desktop/celular. Primeiro acesso, login, sessão nas páginas públicas, atalhos, teclado, nomes extensos em sete larguras, logout/falha/resposta antiga, isolamento, administração e fluxos de inscrição cobertos. Axe/tipografia nas 18 rotas existentes e menu aberto aprovados nos critérios examinados. Build local conferido com login habitual e menu em 320/390/768/1024/1440 px, logout e proteção da sessão.
- Comparação SHA-256 confirmou dados das sete tabelas locais relevantes e código de home, fontes, CSS global, cartões/detalhes de eventos, páginas internas, servidor/APIs e esquema inalterados. Alterados somente Shell/PortalProvider e criados componente/CSS do perfil, além de testes/documentação. Documentação atualizada. Sem commit/push até aprovação desta revisão pelo usuário.

## 2026-12-04 — envio das revisões locais autorizado

- Usuário autorizou o commit e push de todas as alterações pendentes com “chat manda tudo pro git”. Incluídos os ajustes de navegação/tipografia e home, perfil institucional somente para leitura, simplificação/separação das páginas do participante, cancelamento sem cartão, certificados somente visuais e correções finais de menu/quatro jornadas, com seus testes e documentação.
- Destino preservado: repositório privado portal-jornadas-educacao, branch main. Nenhuma publicação do site ou mudança funcional adicional. Mantidas as exclusões de bancos, ambientes, segredos, bases/planilhas, artefatos locais e referências privadas; exemplos fictícios anteriormente aprovados permanecem. Estado de sincronização e SHA devem ser consultados pelo Git após o envio, conforme PUBLICACAO_GITHUB.md.

## 2026-12-04 — ícone do conteúdo removido, ordem pública e quatro jornadas

- Removido somente o desenho Award do conteúdo de Meus Certificados. Preservados título, mensagem, menu, ícone do menu e espaçamentos: elemento neutro de 44 × 44 px conserva o espaço anterior, sem expor ícone ou novo texto à acessibilidade. Comparação antes/depois no build confirmou posição e dimensões idênticas do conteúdo, contêiner vazio e mensagem em 390/1280 px.
- Reordenada a lista compartilhada do cabeçalho para Início → Sobre o portal → Eventos, em desktop/mobile. Link de acesso à Área do participante continua no final e com as mesmas classes/estrutura. Nenhum texto do portal ou CSS global foi alterado.
- Investigados dados demonstrativos, seed/restauração e documento portal da base local. Não há evento com título literal “Jornada Formativa Cultura de Paz”; o quinto cartão é a edição histórica fictícia `encontro-de-saberes` (“Encontro de saberes e convivência”), que usa o selo da temática paz e possui uma inscrição vinculada. O evento oficial atual de paz é `dialogos-para-a-paz`, preservado. Nenhuma exclusão de evento ou inscrição foi realizada.
- Registrado o ID histórico em `unlistedDemoEventIds`, junto aos dados demonstrativos, e aplicado somente à projeção da listagem pública. A base inicial/restaurada e o banco local mantêm o registro histórico para consultas, detalhes, administração e inscrições; a agenda exibe um cartão de cada uma das quatro temáticas oficiais. A ocultação por ID independe de data, título, armazenamento ou sessão, mantendo o resultado após reinício/restauração e sem ocultar toda a temática paz.
- Quatro cenários E2E direcionados aprovados (20,2 s), desktop/mobile: ordem do menu, entrada de certificados preservada, conteúdo sem SVG, quatro temáticas únicas, ausência do cartão histórico, registros internos preservados, recarga e links Conhecer o evento/detalhes. Lint, tipos, build e 15 testes unitários aprovados (1,58 s). Reinício real pelo atalho em 127.0.0.1:3000 confirmado com quatro cartões e nova ordem.
- Apenas quatro arquivos de aplicação alterados nesta etapa; home, cartões públicos, detalhes, fontes, estilos e regras de autenticação/inscrição preservados. SHA-256 das sete tabelas locais relevantes idêntico ao estado anterior, incluindo documento integral de eventos/inscrições e auditoria. README e validação atualizados. Sem commit/push; aguardando aprovação do usuário.

## 2026-12-04 — inscrições e certificados separados, cancelamento sem cartão e eventos sem filtros

- Menu desktop/mobile com Meu perfil, Minhas Inscrições e Meus Certificados; senha/saída preservadas. Meu perfil continua sendo a entrada de login/troca obrigatória e conserva seus cartões institucionais de consulta. Nova página de certificados apenas visual, com ícone e mensagem “Nenhum certificado disponível”, sem filtros, anos, documentos, indicadores ou ações.
- Minhas Inscrições mantém layout, cartões temáticos e divisão anual, retirando elementos de certificação e a opção Canceladas. Após cancelamento confirmado pelo servidor, o cartão inteiro desaparece imediatamente sem depender de outra consulta. A projeção de registros também omite canceladas e históricos associados, inclusive após recarga. Ao cancelar o último registro de um ano adicional, a aba permanece acessível com vazio durante a visita; na recarga, os anos são derivados novamente dos registros não cancelados.
- Regras existentes de cancelamento, liberação de vaga/oficina, elegibilidade, período e reinscrição preservadas. Registros, snapshots, metadados e auditoria não são excluídos. Nova inscrição gera outro registro, reapresenta cartão e ocupa uma vaga; transação impede duplicidade ativa, inclusive em requisições concorrentes. Administração continua consultando o cancelamento.
- API anterior de download desativada: mantém proteção de sessão/perfil/senha e retorna 404 sem ler arquivos. Infraestrutura/metadados internos anteriores preservados, sem migração ou exclusão. Não implementados emissão, geração, importação ou download de certificados.
- Eventos público apresenta todos os eventos cadastrados ordenados por data, sem busca, filtros, limpeza ou wrapper vazio, ignorando parâmetros antigos de filtro na URL. EventCard, Conhecer o evento, detalhes, regras de vagas e filtros administrativos intactos. Não alterados home, fontes, paleta, ativos, perfil, regras de autenticação ou estrutura do banco.
- Lint, tipos e build aprovados. Quinze testes unitários aprovados (2,09 s). Rodada E2E completa com 30 cenários aprovada (3,0 min); após o ajuste da última aba anual, seis cenários direcionados aprovados (28,1 s), incluindo dois novos desktop/celular. Ao todo, 32 cenários distintos validados, sem apresentar a rodada completa como de 32. Axe/tipografia e ausência de rolagem horizontal verificados nas 18 rotas principais; capturas inspecionadas.
- SHA-256 confirmou as sete tabelas locais relevantes e todos os arquivos fora do escopo inalterados em relação ao início desta revisão. Documentação de requisitos/regras, decisões, design, dados, autenticação, implementação, roadmap, README e validação atualizada. Alterações anteriores preservadas. Sem commit/push; aguardando aprovação do usuário.

## 2026-12-04 — área do participante e central anual de inscrições/certificados

- Menu principal do participante reduzido a Meu perfil e Minhas Inscrições e Certificados; Alterar senha e Sair abaixo. Login, troca obrigatória e raiz da área levam ao perfil institucional de consulta, com múltiplos vínculos e aviso de privacidade preservados. Endereços antigos redirecionam, mantendo as proteções de acesso.
- Central reúne inscrições próprias e histórico, com abas 2025/2026/2027, ano atual por padrão, anos adicionais derivados dos registros e “Sem data” para registros sem data válida. Cartões reutilizam identidades das jornadas e apresentam edição/data/local, situações e disponibilidade do documento, com estados vazios. Mantidos snapshots, atividades, filtro de situação e cancelamento confirmado. Chamadas de consulta das inscrições passam a apontar diretamente para a central.
- Modelo aditivo de histórico com metadados originais, participação explícita, inscrição opcional, snapshot e vínculo por pessoa/CPF normalizado; metadados de certificados associados ao histórico. Tabelas inicialmente vazias, sem alteração ou exclusão dos registros anteriores. Uma inscrição ligada ao histórico aparece uma só vez, preservando suas atividades e seu contexto profissional.
- Consulta e download privados validados no servidor por sessão, perfil, senha obrigatória e titularidade. PDFs fora de public/Git, chaves opacas, contenção de caminho real, limite de 20 MiB, recusa de ausentes/revogados e respostas sem cache. Download auditado. Sem documento, participação confirmada mostra “Certificado aguardando disponibilização”. Não há emissão fictícia, upload ou módulo administrativo de importação histórica.
- Lint, tipos e build aprovados; 14 testes unitários aprovados na rodada final (1,62 s). Suíte completa de navegador: 28 cenários aprovados (3,0 min); reexecução final dos quatro cenários da central aprovada em desktop/celular (21,4 s). Download real de arquivo técnico sem validade institucional testado somente na base E2E. Verificação do build compilado em loopback aprovada. Acessibilidade automática e ausência de rolagem horizontal verificadas; capturas inspecionadas.
- Comparação por SHA-256 confirmou pessoas, contas, vínculos, auditoria e documento de eventos/inscrições locais inalterados. Home, agenda/detalhes públicos, fontes, ativos e código administrativo preservados nesta etapa. Atualizados requisitos, decisões, desenho/modelo, guia de autenticação, implementação, roadmap, README e validação. Especificação recebida preservada. Sem commit/push, aguardando aprovação do usuário.

## 2026-12-03 — cadastro institucional somente para leitura pelo participante

- Simplificado primeiro acesso para login → troca obrigatória → painel. Retiradas dependências de confirmação cadastral das páginas, APIs, visibilidade das inscrições, navegação e status administrativo. Contas antigas com `confirmed=false` deixam de ficar bloqueadas após trocar a senha. Coluna/valores históricos preservados; endereço antigo redireciona ao painel, respeitando login/troca.
- Meu perfil e vínculos agora usam cartões/listas de consulta, sem formulário, campos desabilitados ou ações de adicionar/editar/excluir. Separados dados pessoais/profissionais; vazios exibem “Não informado”. Incluídos o aviso discreto solicitado sobre gestão pela Secretaria e o aviso de privacidade informativo no painel/perfil, sem checkbox ou atualização cadastral obrigatória.
- Desativadas no servidor as ações legadas `profile`, `links` e `confirm` de `/api/acesso` (403 para sessão autenticada). Preservadas alteração da própria senha, redefinição administrativa com revogação/troca obrigatória e edição/importação autorizadas pela API administrativa existente. O administrador não consulta senha pessoal.
- Seleção de vínculo institucional próprio e snapshot na inscrição mantidos, sem alteração do formulário/regras de inscrição. Preservados componentes administrativos de edição de vínculos e logs históricos. INEP/função/componente ainda ausentes da base aparecem “Não informado”; sem campos inventados, migração ou exclusão de registros.
- Sem mudanças nesta etapa em home, eventos públicos/detalhes, estilos globais, cores/fontes, arquivos de dados ou dependências. Mantidas as revisões anteriores ainda locais. Novo componente de consulta reutiliza os estilos existentes.
- Lint, build, tipos e 12 testes unitários aprovados. E2E: 22 cenários aprovados na rodada completa (2,1 min); os dois de cadastro institucional passaram após corrigir a identificação da inscrição no teste e reexecutar em desktop/celular (16,8 s). Primeiro acesso, senha pessoal, reset, edição administrativa, chamadas diretas negadas, múltiplos vínculos e inscrição cobertos. Resultados completos em VALIDACAO.md.
- Verificação adicional do build aprovada em base isolada. Impressões digitais da base de uso local confirmaram pessoas, vínculos e auditoria inalterados. Guia de autenticação, requisitos, decisões, modelo/documentação de implementação e README atualizados. Sem commit/push até aprovação do usuário.

## 2026-12-03 — remoção pontual de Agenda formativa · Exemplos da home

- Identificado que “Agenda formativa” e “Exemplos” são o título combinado de um único bloco da inicial. Removidos esse bloco, os três cartões, sua chamada, aviso e botão “Ver todos os eventos”, além do contêiner com fundo/divisores e do CSS exclusivo `.events-section`.
- Removidos somente os imports e o cálculo de próximos eventos que ficaram sem uso em `HomeSections`. Mantido o estado necessário aos indicadores existentes. Jornadas passam diretamente a Sobre o portal, preservando os espaçamentos próprios das seções restantes, sem wrapper ou espaço reservado.
- Nesta solicitação, apenas dois arquivos de aplicação mudaram: `home-sections.tsx` e `globals.css`. Comparação com o estado local anterior confirmou que todo o restante do código, incluindo ajustes anteriores ainda não publicados, foi preservado. Eventos, detalhes, participante, administração, gerenciamento, dados e regras não foram modificados.
- Comparadas nove áreas restantes em 320, 390, 768, 1024 e 1440 px: mesmo conteúdo, classes, links, imagens, estilos computados e dimensões. Sem rolagem horizontal ou erros JavaScript observados; axe aprovado em 390/1440 px. Inspecionadas capturas desktop e celular.
- Lint, build e tipos aprovados; dois testes existentes de navegação desktop/mobile aprovados em 13,0 s. Documentação e resultados atualizados. Nenhum teste permanente, dependência, funcionalidade, commit ou push adicionado nesta etapa; publicação aguarda aprovação do usuário.

## 2026-12-03 — navegação pública simplificada e tipografia padronizada

- Retirado Formações do menu compartilhado desktop/mobile e do rodapé. A chamada secundária da abertura agora é “Conhecer as jornadas”, apontando para `#jornadas` na própria home. Preservados abertura “Aprender juntos”, quatro selos, seções, catálogo interno, componentes, dados e ativos das quatro jornadas.
- Removidos GRE, município e escola da agenda pública, incluindo importação/listas, estados, condições e a linha de controles. Mantidos busca, temática, modalidade, período, limpeza, vazio e cartões originais com “Conhecer o evento”. Filtros da administração e dos cadastros/vínculos preservados.
- Centralizadas famílias e pesos em `globals.css`: Anton 400 nativa nos títulos principais, seções, banners e números; Montserrat 700 em subtítulos, menus, botões e destaques; Montserrat 400 em textos, formulários, dados de tabelas e complementos. Retiradas definições de família/peso dos SVGs e dos CSS de layout; sem síntese de negrito ou nova fonte. Arquivos locais e licenças intactos.
- Código do detalhe individual e dos cartões de eventos intacto; o detalhe recebe somente a política tipográfica global. Nenhuma alteração em banco/esquema, servidor, dados, autenticação, inscrições, permissões ou dependências.
- Lint, build e tipos aprovados. Rodada completa: 22 cenários E2E aprovados, dois de navegação interrompidos por seletor exato inadequado no teste. Corrigido para papel/nome acessível; ambos reexecutados e aprovados em 15,4 s, sem mudança funcional adicional. Tipografia, axe e responsividade aprovados nas 17 telas principais; fluxos de primeiro acesso/gestão existentes também preservados. Detalhes em VALIDACAO.md.
- Inspeção do build em 35 combinações de página/largura (320, 390, 768, 1024 e 1440 px), incluindo os cinco detalhes de eventos: HTTP 200, fontes locais carregadas, sem rolagem horizontal e sem erros JavaScript observados. Navegação mobile por teclado, links públicos e acessos dos cartões conferidos. Capturas em `tmp/`, fora do Git.
- DESIGN.md, REQUISITOS.md, README.md e validação atualizados. Alterações mantidas locais para aprovação do usuário antes de novo commit/push ao repositório privado.

## 2026-12-03 — primeiro commit/push autorizados pelo usuário

- Aprovado o manifesto de 115 arquivos para o repositório privado `lucasfernandes22dev-coder/portal-jornadas-educacao`, branch `main`, mantendo as exclusões e somente exemplos fictícios de credenciais.
- Atualizada a documentação de autorização, sem modificar o conjunto aprovado, a lógica do site ou a identidade visual. Primeiro commit preparado para varredura de conteúdo e histórico antes do envio, seguida de comparação dos SHAs local/remoto e estado da árvore de trabalho.

## 2026-12-03 — preparação para GitHub privado, aguardando confirmação

- Verificada ausência de Git instalado e de histórico/repositório local. Ferramentas portáteis oficiais preparadas fora do projeto, com SHA-256 verificado. Git local inicializado em `main`, sem commit ou push.
- `.gitignore` ampliado para ambientes, credenciais/chaves, bancos/journals/dumps, planilhas, importações/exportações/backups, editor e artefatos. Mantidos `src/data/`, código, testes, documentação e ativos web autorizados. Arquivos locais preservados.
- Usuário confirmou manter apenas exemplos fictícios de credenciais existentes. Preparados varredura de segredos/CPFs e manifesto do índice para revisão antes do envio. Nenhuma lógica de aplicação ou identidade visual alterada.
- Documentado o procedimento em PUBLICACAO_GITHUB.md e o manifesto em ARQUIVOS_PARA_GITHUB.md. Conta autenticada e remoto privado/vazio criado em `lucasfernandes22dev-coder/portal-jornadas-educacao`, branch padrão `main`. Configurado `origin` e identidade de commit com noreply, sem modificar configuração global. Commit/push dependem da confirmação expressa do usuário.

## 2026-12-03 — V1.1 local de autenticação e gestão de participantes

- Restaurada por escolha explícita do usuário a abertura “Aprender juntos” com quadro dos quatro selos, faixa institucional, seções e rodapé; catálogo/cartões anteriores retomados. Fontes Anton/Montserrat, paleta e cabeçalho compacto preservados. Artes JPG recebidas permanecem guardadas, sem uso atual.
- Implementados login CPF/senha no servidor, sessão revogável por cookie HttpOnly, senha temporária, troca obrigatória, conferência cadastral/aviso de privacidade, logout e proteção de páginas/APIs. Senhas scrypt com sal; hash de tokens, expiração/inatividade, origem e limite transacional de tentativas.
- Criados ambientes próprios de participante e administração. Perfil, múltiplos vínculos/matrículas, eventos, inscrições próprias, cancelamento e histórico de inscrições; administração com busca/filtros, cadastro/edição, redefinição individual, bloqueio/desbloqueio, último acesso e auditoria sem senhas.
- Persistência SQLite local centraliza contas/vínculos/sessões e o documento de eventos/inscrições existente. Snapshot da inscrição obtido no servidor a partir de vínculo do titular; dados de outros participantes omitidos da consulta pública. Dados sobrevivem à recarga/reinício.
- Importação CSV/XLSX com limites, prévia sem escrita, validação fictícia, agrupamento de matrículas e confirmação em transação. Incluídos ExcelJS, Zod e server-only; corrigida dependência transitiva UUID. `.local/` ignorada.
- Executados lint, 12 testes unitários, 24 E2E desktop/celular, axe, build, tipos, auditoria de dependências e verificação do build local: aprovados. Zero vulnerabilidades conhecidas na auditoria final. Resultados e limites reais em VALIDACAO.md; inventário em ARQUIVOS_V1_1.md; credenciais e rotas em AUTENTICACAO.md.
- Especificação recebida preservada e documentação atualizada, distinguindo escopo vigente dos registros históricos. Atalho existente reaberto e preservado. Sem dados reais, produção, banco externo, e-mails, credenciamento, presença, QR, avaliações, certificados ou push.

## 2026-12-03 — inicial apenas com arte e GEFDP; novas artes no catálogo
- Ampliada a abertura de 1200 para até 1600 px, mantendo imagem inteira, cantos arredondados, sombra e assinatura GEFDP. Inicial sem botões, seções inferiores ou rodapé; menu e aviso de protótipo preservados.
- Conteúdo anterior guardado em `HomeSections`, fora da renderização atual. Rotas internas continuam disponíveis e conservam seus rodapés. Retirado do menu o link para a seção “Sobre” temporariamente ausente.
- Analisados os cinco novos JPGs em `Artes das Jornadas/` e incorporadas cópias sem edição em `src/assets/journeys/`, com procedência e SHA-256. Marca geral no catálogo e quatro artes temáticas nos cartões, preservando títulos e ações HTML.
- Criado `JourneyArtwork` reutilizável. PNG principal preservado na home; PDFs e referências anteriores permanecem fora dos ativos web. Sem módulos futuros, dependências, alterações de domínio, publicação ou push.
- Atualizado o cenário existente de navegação para verificar home simplificada e cartões no catálogo. Lint, tipos e build aprovados; 12 testes de navegador aprovados em 34,7 s, com axe sem violações nos critérios examinados.

## 2026-12-03 — abertura sem botões e imagem ampliada
- Lint, checagem de tipos e build aprovados.
- Retirados os dois botões da abertura conforme solicitado. A arte ocupa toda a largura disponível (até 1200 px), centralizada, com cantos arredondados e sombra preservados; GEFDP abaixo e cabeçalho menor mantidos.
- Removidos imports e estilos exclusivos das ações e da grade lateral. Atualizado `sizes` da imagem para a largura integral. PNG original e navegação do cabeçalho preservados.
- Inspeção em 320, 390, 768, 1280 e 1440 px: imagem centralizada, largura integral, ausência de botões e sem rolagem horizontal. Executados quatro testes existentes de navegação/acessibilidade em desktop e celular, aprovados em 18,8 s. Resultados finais em VALIDACAO.md.
- Sem alteração de regras, dados fictícios, dependências ou módulos; nenhuma publicação ou push.

## 2026-12-03 — arte arredondada com sombra, ações à direita e cabeçalho menor
- Confirmado com o usuário o uso da arte inteira com cantos arredondados e sombra, sem recorte circular. Retirado o painel roxo adicional e reposicionadas as ações à direita da imagem no computador; em telas de até 800 px, ações abaixo da arte.
- Incorporada a versão atualizada pelo usuário de `Logo das formações.png` (1640 × 811), com SHA-256 conferido e procedência atualizada. Imagem sem edição ou recorte; catálogo também recebe o arquivo atualizado.
- Sombra suave aplicada por CSS somente à imagem, com página branca ao redor. Preservada a assinatura GEFDP abaixo da abertura.
- Reduzida a marca no cabeçalho e sua altura; ajustada a posição do menu móvel. Estilos limitados ao cabeçalho, preservando a marca do rodapé e os rótulos de navegação.
- Inspeção em dez larguras, de 320 a 1440 px: imagem proporcional, sombra presente, fundo adicional transparente, ações nas posições esperadas e ausência de rolagem horizontal. Links e menu de tablet verificados. Resultados finais em VALIDACAO.md.
- Lint, tipos e build aprovados; 12 testes de navegador aprovados (48,1 s), incluindo axe nas sete telas em desktop e celular.
- Sem mudanças de domínio, módulos futuros, dependências, publicação ou push.

## 2026-12-03 — arte principal central com botões dentro do banner
- Atendido o refinamento solicitado: logo das formações inteira, ampliada e centralizada na abertura, com “Explorar eventos” e “Conhecer as formações” sobre a base livre da imagem. Retirado o texto lateral; GEFDP centralizada abaixo preservada.
- Em telas de até 768 px, a base roxa do mesmo banner acomoda botões empilhados para não cobrir marcas e selos. Mantidos links reais, texto alternativo, título semântico para leitores de tela e foco visível.
- `FormationIdentity` recebe `sizes` específico para a abertura de até 1200 px; catálogo e PNGs originais preservados. Removidos estilos da composição anterior.
- Testados os dois acessos e layout em dez larguras de 320 a 1440 px; arte em proporção 16:9, ações dentro do banner, assinatura abaixo e nenhuma rolagem horizontal nas verificações. Capturas em `tmp/logos/banner-central-*.png`.
- Lint, checagem independente de tipos e build aprovados. 12 testes de navegador aprovados (52,7 s), com axe sem violações nas sete telas em desktop/celular. Resultado e limite da rodada inicial de tipos registrados em VALIDACAO.md.
- Sem novas dependências, módulos futuros, alterações de domínio, publicação ou push.

## 2026-12-02 — abertura conforme o print enviado
- Recebida a referência de estilo do site Antes que Aconteça. Reorganizada somente a abertura da home em painel lavanda suave com cantos arredondados: arte original das formações à esquerda e apresentação/ações à direita, empilhadas no celular.
- Logo original da GEFDP centralizada abaixo do painel, conforme solicitado. Retirados o quadro anterior de quatro selos, a faixa textual institucional e a repetição da arte na seção de formações da home; catálogo e rodapé preservados.
- Criado componente `HomeIntro`, reutilizando os ativos existentes, sem alterações nos PNGs. Legenda opcional em `FormationIdentity`; imagem inicial carregada imediatamente. Removidos os estilos exclusivos da abertura antiga.
- Preservadas fontes Anton/Montserrat, paleta aprovada, navegação, quatro cartões, fluxos e dados fictícios. Sem módulos futuros, dependências, publicação ou push.
- Lint e tipos aprovados; 12 testes de navegador aprovados (38,9 s), incluindo acessibilidade automatizada nas sete telas em desktop/celular; build aprovado. Inspeção adicional em 320, 390, 768, 800, 900, 1024, 1280 e 1440 px: imagens carregadas, GEFDP abaixo do painel, sem rolagem horizontal ou erros de JavaScript observados.

## 2026-12-02 — logos fornecidas da GEFDP e das formações
- Analisados os dois novos PNGs e o PDF da caneca em `Artes das Jornadas/`. Incorporados somente os PNGs explicitamente fornecidos para uso no protótipo, com cópias idênticas aos originais e procedência/SHA-256 em `src/assets/branding/README.md`.
- Incluída a assinatura original da GEFDP na faixa institucional da home e no rodapé. Uma janela CSS oculta apenas margens transparentes; painel branco preserva as cores e o contraste da assinatura no rodapé.
- Aplicada a composição completa “Frente Estratégica Formação · Jornada Formativa” no início e no catálogo de formações, com legenda, texto alternativo e imagens responsivas via `next/image`. Carregamento imediato no catálogo e sob demanda na seção da home.
- Preservados paleta, Anton/Montserrat, cabeçalho, selos existentes, fluxos e dados fictícios. Sem módulos futuros, novas dependências, upload, publicação ou push. PDFs e referências privadas continuam fora dos ativos web.
- Lint, tipos e build aprovados; 12 testes de navegador aprovados (40,4 s), incluindo axe nas sete telas em desktop e celular. Inspeção adicional da home/catálogo em 320, 390, 768, 900, 1024 e 1440 px sem rolagem horizontal, imagens quebradas ou solicitações externas observadas.

## 2026-12-02 — fontes Anton e Montserrat
- Atendida a seleção de fontes do usuário: Anton Regular nos títulos principais, seções e destaques temáticos; Montserrat Regular/Bold nos textos, menus, formulários, marca e selos.
- Incluídos arquivos oficiais do repositório Google Fonts e licenças OFL em `src/app/fonts/`, com procedência e hashes. Carregamento por `next/font/local`, sem dependência do Google durante navegação ou build e sem instalar fontes no Windows.
- Anton usada no peso oficial Regular (400), sem simular uma variante Bold. Montserrat utiliza Regular (400) e Bold (700); removidos pesos intermediários anteriores e desabilitada síntese de fonte.
- Ajustados espaçamento dos títulos, dimensões das legendas e distribuição dos cartões para acomodar a largura da Montserrat. Menu recolhível passa a atender tablets até 1000 px, preservando a marca em uma linha.
- Lint, checagem de tipos e build aprovados; 12 testes de navegador aprovados (50,1 s), com axe sem violações nas sete telas examinadas em desktop e celular. Inspeção adicional das fontes e layout em 320, 390, 768, 900, 1024 e 1440 px.
- Confirmados carregamento efetivo de Anton/Montserrat e requisições de fontes apenas ao servidor local. Documentados execução e limites em README, DESIGN, DECISOES, IMPLEMENTACAO e VALIDACAO.
- Paleta, símbolos, dados fictícios e regras de inscrição preservados. Sem módulos futuros, novas dependências npm, serviços externos, publicação ou push. Homologação institucional permanece pendente.

## 2026-12-02 — identidade das jornadas a partir das novas artes
- Analisadas localmente as oito páginas dos quatro PDFs de `Artes das Jornadas/Capa - Artes das Jornadas/`. Registrada a orientação de usar essas artes para a identidade das jornadas e aguardar outra referência para o estilo geral do site.
- Substituídos os ícones genéricos por selos circulares com dois anéis, texto ao redor e símbolos preenchidos, com bandeira e símbolo feminino inclinados, punho erguido e folhas.
- Aplicada a marca “Jornada Formativa — Educação Sem Barreiras” e o monograma F com capelo no cabeçalho, rodapé e apresentação; incluído ícone SVG para a aba do navegador.
- Criados componentes reutilizáveis de marca, selo e faixas temáticas; atualizados catálogo, cartões e detalhes dos eventos com títulos e fundos inspirados nas capas. Paleta aprovada e base neutra preservadas.
- Mantidos os PDFs originais fora dos ativos públicos; incluída a nova pasta de artes no `.gitignore`. Sem cópia de brasões, fontes incorporadas ou assinaturas governamentais para o portal.
- Corrigido o nome acessível da marca após a primeira análise axe e o corte de legenda de evento observado na largura de 320 px. Revisadas também as larguras de 768, 1024 e 1440 px, sem rolagem horizontal da página ou IDs SVG duplicados nas telas examinadas.
- Verificação final com lint, tipos, 8 testes de domínio, 12 testes de navegador (38,3 s) e build aprovados; axe sem violações nas sete telas em desktop e celular. Navegador integrado segue indisponível; usadas capturas locais.
- Atualizados README, DESIGN, DECISOES, IMPLEMENTACAO e VALIDACAO. Tipografia permanece adaptação com fontes do sistema; homologação institucional e referência geral do site continuam pendentes. Sem alterações nas regras de inscrição, módulos futuros, dependências ou serviços externos.
- Recriado o atalho `Portal das Jornadas` após constatar sua ausência na Área de Trabalho, com o mesmo destino do lançador existente. Removidos individualmente os temporários da análise; quatro PDFs originais preservados.

## 2026-12-02 — atalho para abrir o portal
- Criado `Portal das Jornadas.lnk` na Área de Trabalho, apontando para `scripts/abrir-portal.cmd`.
- Adicionado lançador local que encontra o Node instalado/portátil, inicia o código atual em modo de desenvolvimento e aguarda a página responder antes de abrir o navegador padrão.
- Reutilizada a execução quando o portal já responde na porta 3000; outro aplicativo nessa porta gera mensagem de erro. Mantido acesso somente em 127.0.0.1 e telemetria do Next.js desativada.
- Documentados uso do ícone, encerramento do servidor e necessidade de atualizar o atalho caso a pasta seja movida. Nenhuma dependência instalada ou configuração global alterada.
- Sintaxe do lançador, inicialização, resposta HTTP 200 e reutilização do servidor verificadas. Lint, checagem de tipos e build executados novamente e aprovados.

## 2026-12-02 — revisão incremental e nova validação da etapa 1
- Relidos AGENTS.md, README.md, PROMPT_INICIAL.md e todos os documentos de docs/; analisados os quatro PNGs e as renderizações locais do PDF e AI de referencias/ com Poppler.
- Preservada a implementação encontrada, incluindo arquitetura modular, paleta aprovada, telas, perfis fictícios e estado somente em memória. Nenhuma referência privada copiada para public/.
- Centralizadas as validações de eventos em `eventError`, compartilhada pelo editor administrativo e pelo reducer. Reforçada a preservação de oficinas com inscrições ativas também nas alterações do estado.
- Rejeitados conteúdo obrigatório vazio, datas inexistentes, horários inválidos, vínculos inconsistentes, oficinas duplicadas e capacidades não inteiras ou fora dos limites já definidos no formulário.
- Adicionados testes de regressão para oficinas ocupadas e validação administrativa: 8 testes de domínio e 12 testes de navegador aprovados, em desktop e celular; axe sem violações nas sete telas examinadas.
- Executados novamente lint, checagem de tipos e build, todos aprovados. Executado servidor local de produção em 127.0.0.1:3000, com HTTP 200 nas sete rotas principais e HTTP 404 para página inexistente e tentativa de acesso a uma referência privada.
- Atualizados README.md, IMPLEMENTACAO.md e VALIDACAO.md com execução, cenários manuais, resultados desta revisão e limites. Navegador integrado indisponível; inspeção visual realizada nas capturas locais dos testes.
- Mantidas as dependências existentes e as pendências institucionais. Sem módulos futuros, banco, autenticação real, publicação, envio de arquivos a serviços externos ou push.

## 2026-12-01 — protótipo local da etapa 1
- Lidos os documentos iniciais e analisadas as referências PNG, PDF e AI localmente; nenhuma arte privada copiada para ativos públicos.
- Criada a aplicação com Next.js, React, TypeScript e Tailwind, dados fictícios separados da interface e componentes reutilizáveis.
- Implementados início, catálogo das quatro formações com a paleta aprovada, agenda filtrável, detalhes e link próprio dos eventos.
- Adicionados filtros dependentes de GRE/município/escola de exemplo, estados vazio, lotado, encerrado e tratamento de erro/404.
- Criada inscrição demonstrativa com perfil pessoal fixo, CPF inválido ilustrativo, validação de e-mail, vínculo profissional e oficinas opcionais. Sem persistência ou coleta de CPF real.
- Implementada área do participante com histórico, snapshot institucional e cancelamento; administração básica com criação/edição de eventos e oficinas, gestão de inscrições e CSV fictício.
- Estado mantido apenas em memória por aba, referência de datas fixa em 01/12/2026 e restauração dos exemplos. Nenhuma autenticação real, reserva temporária ou serviço externo conectado.
- Preparado Node.js portátil no perfil local, sem alterar PATH global; incluídos script de ambiente, lockfile, testes de domínio e de navegador em desktop/celular com análise axe.
- Corrigidas incompatibilidade inicial de ícone, aviso de lint e problemas semânticos identificados pelos testes de acessibilidade.
- Documentados execução, testes, arquitetura e limites em README.md, IMPLEMENTACAO.md e VALIDACAO.md. Resultados efetivamente verificados estão em VALIDACAO.md.
- Módulos futuros, banco, publicação e push não realizados. Validações institucionais e de produção permanecem pendentes.

## 2026-12-01 — documentação inicial
- Consolidado fluxo atual, campos do Even3 e escopo incremental.
- Registradas quatro temáticas, referência visual e paleta inicial aprovada.
- Preparadas instruções e prompt de início para Codex.
- Nenhum código de aplicação criado ou testado ainda.
