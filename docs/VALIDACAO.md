# Validação local

## Preparação para GitHub privado — 03/12/2026

Nenhuma lógica, componente ou identidade visual foi alterada nesta tarefa. Revisados Git/ignores e documentação; código preexistente preparado no índice sem commits. O histórico inicial é vazio. Remoto privado criado na conta autenticada, branch padrão `main`, sem conteúdo; acesso HTTPS de leitura confirmado.

Gitleaks 8.30.1 no índice (`git --pre-commit --staged`, redação de segredos ativada): aprovado, sem segredos detectados. Revisão adicional do conteúdo do índice: nenhum arquivo proibido, credencial em URL, chave privada ou sequência com dígitos verificadores de CPF válidos encontrada. Somente credenciais fictícias explicitamente aprovadas pelo usuário permanecem no conteúdo. Conferidos também os nove arquivos binários de ativos/fontes contra o índice, sem alteração. A verificação não é uma garantia matemática de ausência de dados sensíveis; relatórios completos ficam em `tmp/`, excluída.

`git check-ignore` confirmou exclusão de ambientes, credenciais/chaves, bancos/journals, planilhas/importações, referências e configurações do editor. `src/data/` permanece incluída, contendo somente os exemplos do código. `next-env.d.ts` é ignorado por ser gerado pelo Next.js, preservando o arquivo local.

Reexecutados `npm.cmd run lint`, `npm.cmd run build` e `npm.cmd run typecheck`: todos aprovados, lint sem avisos e build sem alertas. A suíte funcional não foi repetida, pois a tarefa não altera o funcionamento; a rodada V1.1 abaixo registra os 12 testes unitários e 24 E2E aprovados anteriormente. O servidor local foi encerrado durante o build e reaberto pelo atalho, com HTTP 200 e abertura “Aprender juntos” confirmados.

Na etapa de preparação descrita acima não houve envio de código. Depois da apresentação do manifesto ARQUIVOS_PARA_GITHUB.md, o usuário autorizou o primeiro commit/push. O histórico do primeiro commit será novamente examinado antes do envio. A conclusão do envio exige SHA local/remoto idêntico e árvore limpa; nenhuma implantação do site está autorizada.


## V1.1 — autenticação, gestão e restauração da abertura — 03/12/2026

Esta rodada descreve a versão vigente. As rodadas visuais abaixo registram revisões anteriores substituídas pela abertura original escolhida pelo usuário.

| Verificação | Resultado real |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros/avisos |
| `npm.cmd test` | 12 testes aprovados: oito de domínio e quatro de contas; última rodada 1,64 s |
| `npm.cmd run test:e2e` | 24 testes aprovados em 2,4 min; Chromium desktop e celular |
| axe | Sem violações nos critérios WCAG 2 A/AA e 2.1 A/AA examinados em 17 telas principais e nas duas etapas de primeiro acesso, nos dois projetos |
| Responsividade E2E | Sem rolagem horizontal nas telas verificadas; inspeção das capturas da abertura, conferência móvel e gestão administrativa |
| `npm.cmd run build` | Aprovado; rodada final sem avisos do Turbopack |
| `npm.cmd run typecheck` após build | Aprovado, zero erros |
| `npm.cmd audit --json` | Zero vulnerabilidades conhecidas, incluindo desenvolvimento; resultado em `tmp/npm-audit-v11-final.json` |
| Build com `next start`, loopback 3200 | Páginas públicas HTTP 200; proteção/redirecionamentos, senha temporária → senha nova → conferência → liberação, cookie HttpOnly/SameSite, no-store, isolamento administrativo, logout e recusa de origem externa aprovados; visão geral sem erro de JavaScript observado |

Os 24 cenários percorrem cadastro/login, primeiro acesso e privacidade obrigatórios; sessão e logout; vínculo de outra pessoa recusado; snapshots profissionais obtidos do vínculo próprio mesmo diante de valores adulterados; ocupação pública sem identificador de vínculo/matrícula; edição de perfil e múltiplas matrículas com zeros; criação, edição, reset, bloqueio/desbloqueio e auditoria administrativa; importação XLSX/CSV e rejeição sem escrita parcial; limite por CPF e tentativas concorrentes. Preservam também navegação pública, filtros, vagas, oficinas, inscrições, cancelamentos, exportação e edição de evento ocupado.

Os quatro testes de conta verificam hash com sal, senha incorreta, sessão armazenada como verificador, inatividade/revogação, consulta periódica sem renovar atividade, autorização/primeiro acesso/redação pública, rollback e restrições de dados fictícios. Os testes de domínio preservam as regras anteriores. Todos os testes de conta/E2E usam bancos isolados; o teste do build também usou `.local/e2e.sqlite`. Nenhuma senha da base de uso local foi alterada para validar o fluxo.

Problemas encontrados e corrigidos durante a implementação: comparação de Origin com hostname interno do Next (passou a validar Host de loopback/origem explícita); linhas SQLite com protótipo nulo incompatíveis com props de componentes cliente (convertidas em DTOs comuns); tipos de callbacks assíncronos e sincronização inicial do contexto; retirada de campos de vínculo de respostas públicas; reserva transacional das tentativas antes do cálculo de hash. O primeiro build alertou sobre rastreamento amplo pelo caminho dinâmico da base; a chamada foi marcada `turbopackIgnore`, pois a base nasce em execução e não deve entrar no pacote. Lint, unidades, build e tipos passaram novamente após essa marcação, que não altera o comportamento dos fluxos já testados.

Auditoria inicial identificou alerta moderado transitivo de UUID via ExcelJS. Aplicado override de uuid 11.1.1 compatível com o uso de v4 da biblioteca; importação XLSX passou e auditoria final zerou. Na checagem adicional de produção, o primeiro script procurou um título incorreto; ajustado para o título real e a verificação passou. O servidor temporário e o navegador desse script foram encerrados.

Capturas locais: `tmp/home-{desktop,mobile}.png`, `tmp/v11-senha-{desktop,mobile}.png`, `tmp/v11-conferencia-{desktop,mobile}.png` e `tmp/tela-*-{desktop,mobile}.png`. Saída de testes/rastros em `test-results/`. Reaberto o lançador da Área de Trabalho após as verificações. Nenhuma publicação, envio de e-mail, conexão externa de banco ou push.

Limites: Chromium emulado não substitui dispositivo físico, leitor de tela ou revisão humana completa de acessibilidade. Testes automatizados e auditoria de dependências não são certificação de segurança. Não houve teste de carga ou revisão independente. Node 24 `node:sqlite` pode emitir aviso experimental; o override do ExcelJS precisa ser revisto nas futuras atualizações. Homologação institucional e infraestrutura/privacidade/segurança para produção permanecem pendentes, detalhadas em AUTENTICACAO.md.


## Inicial simplificada e novas artes — 03/12/2026

Após reabrir pelo atalho, HTTP 200 confirmado. Medição final: imagem de 1376 px em viewport de 1440 px e 1600 px em viewport de 1920 px, sem rolagem horizontal e sem rodapé na inicial. Conferidos os cinco JPGs copiados: todos com SHA-256 idêntico a um dos cinco originais fornecidos.

Inicial restrita à composição principal ampliada e assinatura GEFDP, sem seções inferiores ou rodapé. Conteúdo anterior preservado em `home-sections.tsx`, sem importação pela rota atual. Novas artes locais JPG aplicadas ao catálogo e cartões, inteiras e com nomes HTML preservados.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run test:e2e` | 12 testes aprovados, 34,7 segundos |
| axe nas sete telas, desktop e celular | Zero violações nos critérios automatizados examinados |
| `npm.cmd run build` | Aprovado |
| `npm.cmd run typecheck` após o build | Aprovado, zero erros |
| Home e catálogo adicionais | 320, 390, 768, 1024, 1440, 1878 e 1920 px: sem rolagem horizontal e imagens carregadas |
| Conteúdo da inicial | Somente `HomeIntro` no conteúdo principal; sem grade temática, grade de eventos, suporte ou rodapé |

O cenário de navegação existente foi ajustado à solicitação: verifica a ausência das seções/rodapé na home e os quatro cartões com artes no catálogo antes de continuar pelos filtros. Demais cenários preservados. Na primeira inspeção, a largura máxima herdada de `.container` limitava o crescimento; explicitado `max-width: none` na abertura para permitir até 1600 px. Capturas em `tmp/logos/home-simples-*.png`. Sem repetição dos testes de domínio, cujas regras não mudaram. Capturas Chromium e axe não substituem avaliação manual com leitor de tela, dispositivo físico ou homologação institucional.

## Abertura sem botões — 03/12/2026

`npm.cmd run build` e `npm.cmd run typecheck` executados após os testes, ambos aprovados.

Retiradas as duas ações laterais e ampliada a imagem para toda a largura do contêiner, até 1200 px, preservando a arte, a sombra, os cantos arredondados, o título acessível e a GEFDP abaixo. Inspeção em 320, 390, 768, 1280 e 1440 px confirmou centralização, largura integral, ausência de links/botões dentro da abertura e nenhuma rolagem horizontal. Capturas em `tmp/logos/imagem-central-sem-botoes-*.png`.

Lint aprovado, sem erros ou avisos. Executada a seleção dos testes existentes com `npm.cmd run test:e2e -- --grep 'home, navegação|acessibilidade automatizada'`: quatro testes aprovados em 18,8 segundos, incluindo navegação e axe nas sete telas em desktop e celular, sem violações nos critérios automatizados examinados. A suíte completa e os testes de domínio não foram repetidos nesta alteração visual. Nenhum teste novo ou dependência adicionada. Capturas Chromium locais não substituem teste com leitor de tela, aparelho físico ou homologação institucional.

## Arte com sombra, ações à direita e cabeçalho menor — 03/12/2026

Confirmado pelo usuário o formato com arte inteira, cantos arredondados e sombra. Utilizada a versão atualizada de `Logo das formações.png`, de 1640 × 811, sem edição de pixels. SHA-256 idêntico entre origem e ativo: `cd2e28391e4813eb366add8261c0df1c29a2afb22874499d3e93984f1576bc88`. O painel não tem fundo adicional; o roxo visível pertence à imagem.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run test:e2e` | 12 testes aprovados, 48,1 segundos |
| `npm.cmd run build` | Aprovado |
| `npm.cmd run typecheck` após o build | Aprovado, zero erros |
| axe nas sete telas em desktop e celular | Zero violações nos critérios automatizados examinados |
| Layout adicional | 320, 390, 580, 768, 800, 801, 900, 1024, 1280 e 1440 px: sem rolagem horizontal, imagem proporcional e sombra presente |
| Posição das ações | À direita da imagem acima de 800 px; abaixo em telas menores, sem sobreposição |
| Fundo da abertura | Transparente sobre a página branca, confirmado por estilo computado |
| Marca no cabeçalho | “Formativa” em 18 px; cabeçalho em 80 px no computador e 76 px com menu móvel, além da borda de 1 px |
| Links e navegação | Os dois acessos da abertura aprovados nas dez larguras; menu e navegação de tablet aprovados em 900 px |

Capturas examinadas em desktop e celular, em `tmp/logos/sombra-*.png` e `cabecalho-*.png`; script temporário `tmp/inspecionar-sombra.mjs`. Testes existentes preservados, sem novas dependências. Regras de domínio não alteradas, sem repetição dos testes isolados. Verificação visual por Chromium local; sem teste em dispositivo físico ou leitor de tela. A análise automatizada não constitui homologação institucional ou certificação de acessibilidade.

## Banner principal centralizado — 03/12/2026

Aplicada a imagem original das formações como destaque central da abertura, sem texto lateral, com duas ações dentro do banner e GEFDP abaixo. Imagem inteira e em proporção 16:9. Em até 768 px, uma extensão de fundo roxo acomoda as ações sem cobrir o conteúdo da arte.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` após o build | Aprovado, zero erros e avisos |
| `npm.cmd run typecheck` após o build | Aprovado, zero erros |
| `npm.cmd run test:e2e` | 12 testes aprovados, 52,7 segundos |
| axe nas sete telas em desktop e celular | Zero violações nos critérios automatizados examinados |
| `npm.cmd run build` | Aprovado, incluindo TypeScript e geração das páginas |
| Layout e links adicionais | Aprovados em 320, 390, 580, 700, 701, 768, 900, 1024, 1280 e 1440 px |
| Posicionamento | Banner centralizado, imagem sem deformação, botões dentro da área visual e abaixo das marcas/selos, GEFDP abaixo do banner |
| Navegação pelas ações | Ambos os links abriram os destinos corretos nas dez larguras |

A inspeção inicial em 701 px mostrou que os botões se aproximavam do conteúdo da arte; ampliado o limite do layout empilhado para 768 px e repetida a inspeção, aprovada. Capturas locais em `tmp/logos/banner-central-*.png` e script temporário `tmp/inspecionar-banner.mjs`. Os cenários de testes existentes foram preservados; testes de domínio não repetidos, pois as regras não mudaram.

Na primeira execução, o lint passou, mas a checagem de tipos encontrou inconsistências nos arquivos de rotas gerados em `.next/`, enquanto o servidor de desenvolvimento estava ativo. O build posterior regenerou os tipos e passou; a checagem independente foi repetida ao final, com o servidor parado. Nenhuma alteração nas regras de tipos da aplicação ou na configuração TypeScript para contornar o problema. A verificação visual usou capturas Chromium locais, sem teste em aparelho físico ou leitor de tela e sem homologação institucional.

## Abertura conforme o print — 02/12/2026

Nova composição da home validada após seguir o print fornecido: arte original das formações à esquerda, texto/ações à direita, assinatura GEFDP abaixo do painel. Layout empilhado em até 800 px. Removida a repetição do banner na seção das quatro formações, mantendo o catálogo e todos os fluxos.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run typecheck` | Aprovado, zero erros |
| `npm.cmd run test:e2e` | 12 testes aprovados, 38,9 segundos |
| axe nas sete telas, desktop e celular | Zero violações nos critérios automatizados examinados |
| `npm.cmd run build` | Aprovado |
| Inspeção adicional da abertura | 320, 390, 768, 800, 900, 1024, 1280 e 1440 px: HTTP 200, imagens carregadas, assinatura abaixo do painel e ausência de rolagem horizontal |
| Erros JavaScript na inspeção | Nenhum observado |

Inspecionadas visualmente capturas de desktop e celulares estreitos; arquivos em `tmp/logos/abertura-*.png`, script temporário em `tmp/inspecionar-abertura.mjs`. Portal reaberto pelo atalho da Área de Trabalho após o build, com HTTP 200 e nova abertura confirmados. Navegador integrado sem evidência de recuperação; usadas capturas locais em Chromium. Os testes existentes não foram alterados e as regras de domínio não mudaram; seus testes isolados não foram repetidos. Avisos NO_COLOR/FORCE_COLOR não impediram a suíte. Não houve teste em aparelho físico ou leitor de tela, homologação institucional ou publicação.

## Logos fornecidas — 02/12/2026

Analisados localmente os PNGs da GEFDP e das formações e o PDF da caneca. Somente os dois PNGs autorizados foram incorporados. SHA-256 das cópias conferido contra os originais; valores em `src/assets/branding/README.md`. A arte das formações é exibida inteira. A assinatura GEFDP conserva seu conteúdo e proporção; apenas as margens transparentes são ocultadas por CSS.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run typecheck` | Aprovado, zero erros |
| `npm.cmd run test:e2e` | 12 testes aprovados, 40,4 segundos |
| axe nas sete telas, desktop e celular | Zero violações nos critérios automatizados examinados |
| `npm.cmd run build` | Aprovado |
| Layout adicional | Home e catálogo em 320, 390, 768, 900, 1024 e 1440 px: sem rolagem horizontal; novas imagens carregadas e com texto alternativo |
| Fidelidade | Inspecionadas capturas da faixa institucional, arte completa e assinatura no rodapé em desktop e celular; sem deformação ou corte do conteúdo da logo observado |
| Rede na inspeção adicional | Nenhuma requisição externa ou falha de carregamento observada; imagens otimizadas pelo servidor local |

Capturas específicas em `tmp/logos/` e script de inspeção temporário `tmp/inspecionar-logos.mjs`. O navegador integrado continuava indisponível no ambiente; usadas capturas Chromium locais. Depois da suíte, ajustado somente o carregamento da arte no catálogo para `eager`, atendendo ao aviso de LCP do Next.js; lint, tipos e build repetidos após esse ajuste. Portal reaberto pelo atalho da Área de Trabalho, com HTTP 200 na home e no catálogo e imagens carregadas; confirmados `lazy` na home e `eager` no catálogo. As regras de domínio não mudaram e seus testes não foram repetidos nesta tarefa. A validação automatizada não substitui teste com leitor de tela, dispositivo físico ou homologação institucional. O PDF da caneca e demais referências não são servidos pela aplicação; nenhuma publicação realizada.

## Tipografia Anton/Montserrat — 02/12/2026

Aplicadas as famílias indicadas pelo usuário, com arquivos locais e licenças preservadas. As verificações foram feitas após carregar as fontes no navegador, incluindo `document.fonts.ready` na inspeção específica.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run typecheck` | Aprovado, zero erros |
| `npm.cmd run test:e2e` | 12 testes aprovados, 50,1 segundos |
| axe em sete telas, desktop e celular | Zero violações detectadas nos critérios WCAG 2 A/AA e WCAG 2.1 A/AA examinados |
| `npm.cmd run build` | Aprovado com as fontes locais, sem obter fontes durante o build |
| Fontes efetivamente carregadas | `document.fonts`: Montserrat, pesos 400–700, e Anton, peso 400, com status `loaded`; corpo em Montserrat e título em Anton |
| Requisições de fonte | Somente dois arquivos TTF em `127.0.0.1:3000/_next/static/media/`; nenhuma falha de carregamento ou solicitação de fonte externa observada |
| Layout adicional | Início, formações, eventos e detalhe da temática mulher em 320, 390, 768, 900, 1024 e 1440 px: sem rolagem horizontal da página ou estouro das legendas/títulos examinados após os ajustes |
| Menu de tablet | Abertura do menu e navegação para Eventos aprovadas em 900 px |

A primeira inspeção detectou legendas maiores que a área dos cartões em 320, 900 e 1024 px. Ajustadas a largura dos selos/legendas e a grade para duas colunas em tablets. Após os testes completos, ajustado também o cabeçalho para menu recolhível até 1000 px e marca sem quebra, e repetidos lint, tipos e build. Os cenários dos testes existentes não foram alterados. As regras de domínio não mudaram e seus testes não foram repetidos nesta tarefa.

O portal foi reaberto pelo atalho da Área de Trabalho, com HTTP 200 confirmado em 127.0.0.1:3000. As capturas específicas da tipografia estão em `tmp/fontes-*.png`. A janela local ficou aberta para conferência pelo usuário.

Arquivos originais obtidos do repositório Google Fonts, com licenças e SHA-256 registrados em `src/app/fonts/README.md`. Não foi usada uma variante “Anton Bold”, pois a família oficial oferece Regular. Não houve upload de referências, instalação global de fontes, dependência npm nova ou alteração de regras de cadastro. A inspeção visual utilizou capturas Chromium; não constitui teste com leitor de tela ou certificação de acessibilidade. A referência geral do site e a homologação institucional continuam pendentes.

## Identidade das jornadas — 02/12/2026

Analisadas capa e verso dos quatro novos PDFs, com Poppler e pdfplumber locais. Aplicadas as adaptações vetoriais nas marcas, selos, catálogo, apresentação e eventos. Os testes finais usaram os comandos padrão do projeto, sem alterar seus cenários ou expectativas.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run typecheck` | Aprovado, zero erros |
| `npm.cmd test` | 8 testes aprovados |
| `npm.cmd run test:e2e` | 12 testes aprovados, 38,3 segundos |
| axe em sete telas, desktop e celular | Zero violações WCAG 2 A/AA e WCAG 2.1 A/AA detectadas |
| `npm.cmd run build` | Aprovado, incluindo geração de `/icon.svg` |
| Inspeção adicional de layout | Início, formações, eventos e detalhe da temática mulher em 320, 768, 1024 e 1440 px: sem rolagem horizontal da página, cortes nas legendas examinadas ou IDs SVG duplicados |
| Capturas e inspeção visual | Início, catálogo e detalhes examinados em desktop e celular; selos, títulos e marca preservados nas larguras conferidas |
| Privacidade dos materiais | PDFs e imagens originais não copiados para `public/`; nova pasta de artes ignorada pelo Git; nenhuma chamada externa ou fonte remota adicionada |

Nas primeiras rodadas, o axe apontou que o nome acessível dos links da marca não continha seu texto visível. A implementação foi corrigida para derivar o nome do próprio conteúdo, mantendo indicação de retorno ao início. A inspeção de 320 px também revelou corte da legenda “Sustentabilidade” em um cartão; foram ajustados largura do selo, distribuição e tamanho da legenda. Ambos os problemas foram corrigidos antes da rodada final acima.

Uma rodada intermediária reutilizou o servidor existente em 127.0.0.1:3000 por configuração temporária em `tmp/`. Para a rodada final, a execução local foi encerrada temporariamente, e `npm.cmd run test:e2e` iniciou/encerrou seu servidor em 127.0.0.1:3100. O build foi executado em seguida. O atalho da Área de Trabalho pode abrir normalmente a versão atual em modo de desenvolvimento.

O navegador integrado retornou “The browser access host is unavailable”; a verificação visual foi feita nas capturas dos testes Chromium locais. Sem testes em dispositivo físico, Safari ou leitor de tela. Os selos são adaptações vetoriais, com tipografia do sistema, e não equivalem à homologação de uma marca web. O estilo geral do site aguarda a próxima referência do usuário. Nenhum módulo futuro, integração ou autenticação real foi introduzido.

## Atalho da Área de Trabalho — 02/12/2026

Criado e lido novamente pelo Windows o arquivo `Portal das Jornadas.lnk`, com destino em `scripts/abrir-portal.cmd` e diretório de trabalho do projeto. O lançador foi executado a partir do CMD: encontrou o Node portátil, iniciou o servidor em 127.0.0.1:3000 e confirmou HTTP 200. Uma segunda execução reutilizou o servidor existente sem iniciar outro. O encerramento com Ctrl+C foi exercitado. Depois, o próprio atalho foi acionado pelo Windows e a resposta HTTP 200 foi novamente confirmada; essa janela ficou aberta para uso local.

`node --check scripts/abrir-portal.mjs`, `npm.cmd run lint`, `npm.cmd run typecheck` e `npm.cmd run build` foram executados e aprovados. As telas e regras do portal não foram alteradas nesta tarefa; os testes de domínio e navegador não foram repetidos. Não foi simulado um reinício do Windows nem a ausência de Node/dependências. O atalho usa o navegador padrão do sistema; não houve inspeção visual da aba pelo navegador integrado, indisponível neste ambiente.

## Revisão incremental — 02/12/2026

O código da etapa 1 já estava presente e foi preservado. As verificações abaixo foram executadas nesta revisão, sobre a validação administrativa compartilhada pelo editor e pelo reducer, com as dependências já instaladas. Não houve instalação ou atualização de dependências.

| Verificação | Comando / método | Resultado observado |
|---|---|---|
| Lint | `npm.cmd run lint` | Aprovado, zero erros e avisos |
| Tipos | `npm.cmd run typecheck` | Aprovado, zero erros |
| Regras de domínio | `npm.cmd test` | 8 testes aprovados |
| Navegador | `npm.cmd run test:e2e` | 12 testes aprovados, 56,3 segundos |
| Acessibilidade automatizada | axe, WCAG 2 A/AA e WCAG 2.1 A/AA | Zero violações nas 7 telas examinadas, em desktop e celular |
| Layout | capturas Playwright e inspeção visual local | Início, detalhe, inscrição, participante e administração inspecionados, sem cortes ou sobreposições observados |
| Largura responsiva | scrollWidth/innerWidth nas 7 telas | Sem rolagem horizontal da página em desktop de 1280 px e celular de 390 px; tabelas administrativas mantêm rolagem própria |
| Build | `npm.cmd run build` | Aprovado; compilação, TypeScript e geração de páginas concluídos |
| Execução local | `npm.cmd run start` e requisições HTTP | Servidor iniciado em 127.0.0.1:3000; sete rotas principais responderam HTTP 200 |
| Rotas indisponíveis | requisições HTTP | `/pagina-inexistente` e `/referencias/BACKDROP_JORNADA_3X3%20(1).ai` responderam HTTP 404 |
| Referências privadas | revisão de diretórios e código | Sem public/, chamadas externas ou persistência pessoal adicionadas |

Rotas verificadas em produção: `/`, `/formacoes`, `/eventos`, `/eventos/dialogos-para-a-paz`, `/eventos/dialogos-para-a-paz/inscricao`, `/participante` e `/admin`. O servidor foi usado somente para validação local e encerrado ao concluir. Para abrir novamente, siga o README.

Os novos testes de domínio verificam rejeição de remoção e redução de capacidade de oficina com inscritos ativos, preservação das inscrições durante edições rejeitadas e permissão de remoção após cancelamento. Também verificam título composto apenas por espaços, datas inexistentes, horários inválidos, vínculo incompatível, oficinas duplicadas e capacidades zero, negativas, fracionárias, não finitas ou acima do limite. O novo cenário de navegador simula a inscrição em oficina, tenta removê-la na administração, verifica o erro e confirma que a oficina permanece com 29 vagas disponíveis após descartar a edição.

Os oito testes de domínio e os doze testes de navegador passaram na primeira execução após a alteração. Os avisos de NO_COLOR/FORCE_COLOR reapareceram sem impedir os testes. A tentativa de prévia no navegador integrado retornou “The browser access host is unavailable”; os testes Chromium locais e a inspeção de suas capturas foram concluídos. Não houve teste com dispositivo físico, Safari ou leitor de tela. Permanecem as pendências institucionais e os limites da demonstração descritos abaixo.

## Registro anterior — 01/12/2026

### Ambiente verificado

Windows, PowerShell, Node.js 24.23.0 portátil e npm 11.21.3. Next.js 16.4.6, React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.5, Playwright 1.65.1 e axe 4.14.1, conforme instalação e lockfile. Nenhum serviço publicado ou banco conectado.

## Resultados finais

| Verificação | Comando / método | Resultado observado |
|---|---|---|
| Lint | `npm.cmd run lint` | Aprovado, zero erros e avisos |
| Tipos | `npm.cmd run typecheck` | Aprovado, zero erros |
| Regras de domínio | `npm.cmd test` | 6 testes aprovados |
| Navegador | `npm.cmd run test:e2e` | 10 testes aprovados, 32,1 segundos na execução final |
| Acessibilidade automatizada | axe, WCAG 2 A/AA e WCAG 2.1 A/AA | Zero violações detectadas nas 7 telas examinadas, em desktop e celular |
| Layout | capturas Playwright e inspeção visual local | Início, detalhe, inscrição, participante e administração inspecionados; sem cortes ou sobreposições observados |
| Largura responsiva | comparação de scrollWidth/innerWidth nas 7 telas | Sem rolagem horizontal da página em desktop (1280 px) e celular (390 px); tabelas administrativas rolam em seu próprio contêiner |
| Build | `npm.cmd run build` | Aprovado; compilação, TypeScript, geração das páginas e otimização concluídas |
| Execução local de produção | `npm.cmd run start` | Servidor iniciou em 127.0.0.1:3000; somente loopback |
| Respostas HTTP | Invoke-WebRequest nas 7 rotas abaixo | Todas retornaram HTTP 200 |
| Referências privadas | revisão de arquivos e diretórios | Nenhum arquivo copiado para public/; diretório public/ não foi criado |

Rotas verificadas em produção: `/`, `/formacoes`, `/eventos`, `/eventos/dialogos-para-a-paz`, `/eventos/dialogos-para-a-paz/inscricao`, `/participante` e `/admin`. O servidor foi executado para a validação e encerrado ao concluir; os comandos para iniciar novamente estão no README.

## Cenários exercitados

- Navegação pública e menu móvel; busca, filtros, limpeza de dependentes e resultado vazio; página inexistente.
- Inscrição com oficina, confirmação de e-mail divergente, sucesso, manutenção do estado na navegação, bloqueio de inscrição duplicada, redução de vagas, cancelamento e limpeza após recarregar.
- Inscrição direta sem atividades internas; bloqueio de evento lotado e encerrado.
- Administração: criação e edição de evento, inclusão de oficina, download CSV e restauração da demonstração.
- Regras isoladas: capacidade de oficinas, atividade inválida/duplicada, vínculo inconsistente, período de inscrição, snapshot, restauração e proteção do CSV contra fórmulas.

As primeiras execuções identificaram uma exportação de ícone indisponível, um aviso de lint, um seletor de teste ambíguo com o anunciador do Next.js e problemas semânticos no link inicial e na lista de informações do evento. Foram corrigidos e as verificações foram repetidas sobre a versão final. Uma rodada foi invalidada por recarregamento do servidor durante a formatação do código; o resultado final acima corresponde à nova execução integral sem alterações concorrentes.

## Limites e pendências

Os testes móveis usam emulação de viewport/toque em Chromium, não um iPhone físico ou Safari. A análise axe não substitui testes manuais com leitor de tela, teclado, zoom ampliado e pessoas usuárias. Não constitui certificação de acessibilidade. A tentativa de abrir uma prévia visível no navegador integrado do assistente retornou “browser access host is unavailable”; a inspeção visual foi realizada nas capturas dos testes locais, e a execução de produção foi confirmada por HTTP.

Não foram testadas segurança de autenticação, concorrência real de vagas, serviços, banco, credenciamento, presença, avaliações ou certificados, pois não estão implementados nesta etapa. A administração é aberta e o estado da aplicação fica somente na memória da aba.

O instalador informou descontinuação da linha ESLint 9; essa versão foi mantida por compatibilidade com a configuração instalada e o lint passou. O ambiente também emitiu avisos de NO_COLOR/FORCE_COLOR e, em uma rodada, de desempenho do sistema de arquivos; não impediram as verificações finais. Dependências futuras devem ser revistas antes de uma versão de produção.

Permanecem as pendências institucionais descritas em DECISOES.md: identidade web final, listas oficiais, alternativas de formulário, regra de reserva, privacidade, infraestrutura e autenticação. Nenhuma validação institucional foi presumida.
