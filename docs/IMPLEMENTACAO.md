# Implementação da etapa 1 — 01/12/2026

## V1.4 refinada — 14/12/2026

Estado atual, rotas, limites, configuração de campos/perguntas, artes privadas e operação em [IMPLEMENTACAO_V1_4.md](IMPLEMENTACAO_V1_4.md). Nova gestão reutiliza eventos/inscrições existentes; cartões resumidos, criação compacta e janelas independentes carregadas sob demanda. Não recria autenticação ou cadastros. [Validação real](VALIDACAO.md) e [medições antes/depois](DESEMPENHO_V1_4.md). As seções abaixo registram versões históricas.

## V1.3 — 10/12/2026

Permissões e navegação centralizadas em lib/permissions.ts; regras/rotas em [PERMISSOES.md](PERMISSOES.md), modelo/migração em BANCO_DE_DADOS.md. server/collaborators.ts concentra cadastro, edição, situação, perfil, reset, auditoria e proteção transacional do último administrador; API/página protegidas em admin/colaboradores. CollaboratorManager reutiliza o layout existente; ParticipantManager tem modo de consulta. Autenticação/sessões preservadas com contexto de acesso explícito, sem sistema paralelo.

Store, importação e API de participantes passam a selecionar o vínculo correto, sem incluir colaboradores automaticamente ou permitir elevação pelo arquivo. APIs administrativas usam a matriz; formações/inscrições preservadas internamente, com distinção entre edição/criação. Testes novos em supervisor.test.ts e e2e/supervisor.spec.ts, além de regressões existentes adaptadas ao menu com Colaboradores. Nenhum módulo futuro ou dependência de execução adicional. Resultados reais em VALIDACAO.md.

## V1.2 — 09/12/2026

Estado vigente, arquivos, regras de negócio, importação, estrutura/migração e limites documentados em [IMPLEMENTACAO_V1_2.md](IMPLEMENTACAO_V1_2.md). Essa revisão substitui as descrições históricas abaixo sobre obrigatoriedade de campos, importação limitada e administração sem perfil. Preservados os módulos anteriores e as alterações locais aprovadas.

## Revisão: perfil no cabeçalho — 09/12/2026

Shell consome `usePortal().account` e mantém o acesso anterior para visitantes, senha pendente e administradores. Para participante liberado, monta `ParticipantHeaderProfile` após a navegação pública, com nome apenas e chave pathname/conta para reiniciar menus ao navegar. O novo componente implementa avatar, abreviação, disclosure acessível, atalhos, fechamento, erro e logout. CSS em participant-header-profile.module.css, sem tocar CSS global ou páginas internas.

RootLayout, login/senha, APIs, servidor e esquema existentes não mudam: o menu reutiliza a sessão validada no servidor. PortalProvider acrescenta clearAccount somente para atualizar a apresentação após logout confirmado; Shell também solicita a revalidação existente, e o componente retorna à home por router.replace/refresh. Consultas de atualização usam versão, invalidada no logout, para não restaurar conta/dados por uma resposta antiga que termine depois da saída. Não há nova autorização no cliente. Testes próprios em e2e/header-profile.spec.ts cobrem os estados e interações; a navegação pública existente passa a reconhecer o cabeçalho autenticado porque sua fixture já realiza login. Resultados reais em VALIDACAO.md.

## Revisão: inscrições e certificados separados — 04/12/2026

`account-frame.tsx` tem três links principais do participante, incluindo ícone para certificados; menu administrativo inalterado. Nova rota protegida `participante/certificados/page.tsx` com título/ícone/estado vazio, sem consultar documentos. Perfil e destino de autenticação permanecem. `participante/inscricoes/page.tsx` passa a usar o título Minhas Inscrições.

`participant-registrations.tsx` retira certificação, opção Canceladas e cartões cancelados, e remove o registro local logo após sucesso do cancelamento, sem depender de GET adicional. `server/participant-records.ts` também exclui da projeção inscrições canceladas e históricos associados, mantendo os dados armazenados; não consulta metadados para disponibilizar certificados. API antiga de download conserva verificação de sessão/perfil/senha e devolve 404, sem leitura de arquivo; auxiliares/modelos internos anteriores preservados.

`events-list.tsx` elimina controles, estados e filtro de URL, mantendo ordenação por data, grade, EventCard e vazio sem referência a filtros. Não modificados reducer, transação, validação de inscrição ou consulta administrativa. Testes verificam também ciclo completo e duas requisições concorrentes para uma única inscrição ativa. Requisitos/decisões e validação descrevem o escopo vigente, substituindo a central unificada abaixo.

## Revisão: central do participante — 04/12/2026

`account-frame.tsx` reduz a navegação principal a perfil/central; senha e sair ficam abaixo. `destination()` aponta o participante liberado para `/participante/perfil`; raiz e rotas antigas redirecionam mantendo as proteções. Dados e múltiplos vínculos permanecem no componente de consulta do perfil.

`lib/participant-records.ts` centraliza DTO e regras de anos (2025/26/27 mais anos dos registros, data não informada separada). `server/participant-records.ts` projeta inscrições próprias e históricos, elimina duplicação por inscrição associada e verifica documento/titularidade/caminho privado. Duas tabelas aditivas em `store.ts` preservam as existentes; sem sementes de histórico/certificado na base de uso local.

`participant-registrations.tsx` reúne abas acessíveis por teclado, cartões temáticos, situação da inscrição/participação/documento, consulta do snapshot/atividades e cancelamento existente. CSS novo restrito à área da conta. As duas chamadas “Ver minhas inscrições” no formulário existente apontam para a central, já que a raiz agora abre o perfil. Regras e demais interfaces públicas/administrativas permanecem.

APIs GET protegidas para registros e download em `app/api/participante/`; PDFs não públicos, verificação de sessão/perfil/titularidade, resposta sem cache e auditoria do download. Não implementados importador histórico administrativo, upload ou emissão de certificados. Testes em `participant-records.test.ts` e `e2e/participant-center.spec.ts`; o script de preparação de registros/download técnico só executa em `.local/e2e.sqlite` com modo de teste explícito. Resultados em VALIDACAO.md.

## Revisão: cadastro institucional somente para leitura — 03/12/2026

`participant-profile.tsx` reúne cartões/listas de consulta e avisos informativos. As páginas de perfil/vínculos usam esse componente; retiradas as interfaces de edição do participante de `auth-forms.tsx` e `professional-links.tsx`, preservando `LinksFields`/`blankLink` para a administração. O painel apresenta privacidade sem novo bloqueio. A rota antiga de conferência redireciona.

`server/store.ts`, `server/auth.ts` e `account-frame.tsx` passam a depender somente da troca obrigatória de senha para liberar a conta; `confirmed` fica documentado como legado no tipo, sem alteração de coluna/valores. `/api/acesso` recusa mutações cadastrais antigas; a API administrativa permanece responsável por elas. `participant-manager.tsx` deixa de indicar uma pendência cadastral inexistente, preservando a exibição de logs antigos. Não foram modificados formulários/regras de inscrição, estilos ou interfaces públicas nesta etapa.

Atualizados `tests/account.test.ts`, `tests/e2e/fixtures.ts` e `tests/e2e/auth.spec.ts`, com negativas de API, legado, dados/auditoria preservados e vínculo próprio selecionado. Detalhes operacionais e limites em AUTENTICACAO.md; resultados reais em VALIDACAO.md. Esta revisão substitui as referências históricas a edição pelo participante e confirmação obrigatória a seguir.

## Estado atual — V1.1 local, 03/12/2026

Implementada a especificação ESPECIFICACAO_V1_1.md sem reconstruir os módulos de eventos. A abertura original foi restaurada por solicitação explícita anterior. Autenticação e dados agora ficam no servidor SQLite local, com múltiplos vínculos e sessões; as descrições de estado somente em memória a seguir são históricas e não descrevem a versão atual.

Guia de operação, rotas, credenciais, importação e limites em AUTENTICACAO.md; inventário dos arquivos criados/modificados em ARQUIVOS_V1_1.md; resultados reais em VALIDACAO.md. Node 24 nativo, ExcelJS para leitura local de XLSX, Zod para validação e server-only para delimitar autenticação. Override de uuid 11.1.1 na árvore ExcelJS elimina o alerta de dependência identificado; leitura/importação cobertas pelo E2E.


## Base e organização

Home simplificada em 03/12/2026: `src/app/page.tsx` renderiza apenas `HomeIntro`, com limite de largura aumentado de 1200 para 1600 px. Seções anteriores extraídas sem alteração de conteúdo para `HomeSections`, não importado pela rota atual. `Shell` omite o rodapé somente em `/` e deixa de oferecer o link para a seção “Sobre” temporariamente ausente. `JourneyArtwork` centraliza as cinco novas importações JPG, usadas no catálogo e em `ThemeCards`, com dimensões intrínsecas e `sizes`. Cartões preservam títulos HTML e dados separados. Não há persistência ou módulo novo.

Refinamento posterior de 03/12/2026: atualizada a cópia de `Logo das formações.png` para o arquivo revisado pelo usuário (1640 × 811; SHA-256 em `src/assets/branding/README.md`). `HomeIntro` usa grade com imagem e ações à direita, sem fundo adicional e sem sobreposição; abaixo de 801 px, ações passam para a linha seguinte. Cantos e sombra aplicados somente por CSS. Mantidas dimensões intrínsecas via importação estática e `sizes` adequado à nova grade. Estilos da marca no cabeçalho foram reduzidos e limitados a `.site-header`; o menu móvel acompanha a nova altura. Marca do rodapé preservada. Esta revisão substitui o banner descrito a seguir.

Revisão de 03/12/2026: `HomeIntro` passou a exibir somente a composição das formações como banner central, ações posicionadas em sua base e GEFDP abaixo. Removido o bloco lateral de apresentação e seus estilos. Em até 768 px, o banner recebe uma base de 148 px para acomodar ações empilhadas sem cobrir o conteúdo da arte. `FormationIdentity` aceita `sizes` para que a abertura carregue imagem adequada a até 1200 px, preservando o catálogo existente. PNGs sem alteração, título principal acessível em `sr-only`, links reais e foco visível sobre o fundo roxo.

Nova abertura de 02/12/2026: `HomeIntro` reúne arte original, apresentação, botões e assinatura GEFDP abaixo do painel. Composição em duas colunas acima de 800 px e uma coluna nas larguras menores. `FormationIdentity` aceita legenda opcional e carregamento imediato; na abertura, a imagem usa `eager` e texto alternativo sem legenda repetida. Removidos a antiga composição de quatro selos da abertura, a faixa textual institucional e seus estilos exclusivos, além da repetição do banner na seção de formações da home. Catálogo, rodapé e regras permanecem. Aplicado o estilo do print fornecido pelo usuário, usando as cores aprovadas.

Atualização de 02/12/2026: os dois novos PNGs explicitamente fornecidos para uso foram incorporados a `src/assets/branding/`, com SHA-256 idêntico aos originais. `brand-assets.tsx` oferece `GefdpLogo` (faixa institucional/rodapé) e `FormationIdentity` (home/catálogo). Importações estáticas via `next/image` reservam dimensões e permitem otimização local responsiva. Uma janela CSS oculta somente as grandes margens transparentes da logo GEFDP; a composição das formações é exibida inteira. O PDF da caneca é referência local, sem inclusão na aplicação. Esta atualização substitui a identificação exclusivamente textual descrita no registro inicial abaixo. Mantidas as regras, fontes locais e paleta aprovadas.

Pasta original inspecionada antes das alterações: sem código de aplicação. Lidos AGENTS.md, README.md, PROMPT_INICIAL.md e todos os documentos iniciais de docs/. Analisadas visualmente as quatro capturas PNG, a captura longa em PDF e a visualização PDF compatível do arquivo Illustrator. O PDF não contém texto extraível; a leitura foi visual. PyMuPDF foi usado localmente para renderizar o PDF e o AI em `tmp/pdfs/`, sem conversão para ativos públicos.

Preservada a paleta de DESIGN.md, com base branca/neutra e cores próprias por temática. Símbolos vetoriais genéricos e composição própria substituem qualquer necessidade de publicar artes privadas. Nenhum brasão ou logotipo foi apresentado como oficial; a identificação institucional é textual. Tipografia do sistema, sem baixar fontes em execução.

Escolhida a stack proposta, compatível com o ambiente após preparar Node.js portátil: Next.js App Router, React, TypeScript e Tailwind CSS. Dados ficam em `src/data/demo.ts`, tipos em `src/lib/types.ts`, regras em `src/lib/domain.ts`. Contexto/reducer no layout mantém estado entre navegações internas. Componentes reutilizados para cartões, símbolos, títulos e vínculos institucionais. Não há servidor de dados ou persistência de inscrições.

## Etapas implementadas

1. Base técnica e visual, navegação, início, catálogo e eventos fictícios.
2. Detalhes e inscrições, eventos independentes/com oficinas, validações, estados e perfil demonstrativo.
3. Administração com criação/edição, atividades opcionais, gestão e exportação de inscrições fictícias.
4. Testes de regras e navegador, verificação visual/responsiva, documentação operacional e registro dos resultados.

## Decisões de prototipação

- Datas de referência fixadas em 01/12/2026. Isso preserva os exemplos aberto, lotado e encerrado sem depender do relógio do computador.
- Campos pessoais fixos impedem cadastro de pessoas reais; CPF explicitamente inválido. Confirmação do e-mail exercita validação e não é persistida no estado de inscrições.
- Nacionalidade opcional, conforme ausência de obrigatoriedade explícita na fonte documentada. Gênero opcional; demais campos exigidos representados no fluxo demonstrativo. Perfil fixo dispensa digitação dos campos pessoais obrigatórios.
- Formação acadêmica e representante escolar são listas provisórias de exemplo. A instituição é escolhida em cascata, e mudanças no nível superior limpam os dependentes.
- Vínculo profissional é copiado na inscrição. Não é recuperado automaticamente a partir de CPF.
- Oficinas são opcionais. A inscrição não exige oficina em eventos independentes. Capacidade, duplicidade e disponibilidade são verificadas localmente; não há reserva temporária inventada.
- Edição não reduz capacidade abaixo das inscrições ativas; oficinas com inscritos ativos não podem ser removidas ou ter capacidade reduzida abaixo de sua ocupação.
- CSV é gerado no navegador, com dados fictícios e proteção contra fórmulas. Não há envio ou integração.
- Sem banco, autenticação, coleta de presença ou qualquer módulo das etapas 2 a 7. Materiais e galeria aparecem somente como espaços reservados.

Essas são escolhas técnicas para permitir a validação local, não aprovações de novas regras institucionais. As pendências e decisões previamente documentadas permanecem válidas.

## Revisão incremental — 02/12/2026

A pasta já continha a aplicação da etapa 1. A revisão preservou componentes, rotas, dados fictícios e decisões documentadas. As referências PDF e AI foram novamente renderizadas localmente com Poppler em `tmp/pdfs/`, e os quatro PNGs foram inspecionados, sem uso como ativos públicos.

Extraída a validação administrativa para `eventError` em `src/lib/domain.ts`, reutilizada pelo editor e pelo reducer. A regra de preservação das oficinas com inscritos ativos passa a ser aplicada também na alteração do estado; antes existia apenas no formulário. Datas inexistentes, horários inválidos, texto obrigatório composto apenas por espaços, capacidades fracionárias/não positivas, oficinas duplicadas e vínculo institucional inconsistente são rejeitados. Os limites de capacidade de 1 a 10000 já presentes no formulário foram mantidos.

Incluídos testes de regressão de domínio e navegador para preservar oficinas ocupadas e permitir a remoção após cancelamento. Essa validação é apenas local e demonstrativa; não fornece autenticação, controle de concorrência ou segurança de produção. Nenhum módulo futuro foi adicionado.

## Identidade das jornadas — 02/12/2026

Analisadas as oito páginas dos quatro novos PDFs em `Artes das Jornadas/Capa - Artes das Jornadas/`, renderizadas localmente com Poppler em `tmp/artes-jornadas/`. A leitura de vetores com pdfplumber permitiu normalizar o monograma F com capelo, a bandeira e o punho em `src/data/journey-art.ts`. Folhas, símbolo feminino e motivos de fundo receberam desenhos SVG próprios a partir da análise visual. Os arquivos originais não foram copiados para ativos públicos, nem enviados a serviços externos.

Criados `JourneyBrand`, `ThemeSeal` e `JourneyPattern`, com reaproveitamento de `ThemeSymbol`. O selo usa `useId` para identificar cada trajetória circular, evitando IDs duplicados em páginas com vários selos. As marcas decorativas ficam fora da árvore de acessibilidade, enquanto os nomes completos permanecem em títulos e links. O nome acessível da marca principal acompanha o texto visível.

Aplicada a identidade em cabeçalho, rodapé, composição inicial, catálogo, cartões e detalhes de eventos, além de `src/app/icon.svg` para a aba do navegador. Preservadas as cores aprovadas e a base neutra. Cartões em uma coluna nos celulares estreitos acomodam os títulos completos; selos e legendas dos eventos se adaptam à largura disponível. Não foram alteradas regras de inscrição, dados fictícios, módulos ou serviços. O estilo geral do site aguarda a referência específica indicada pelo usuário.

## Anton e Montserrat locais — 02/12/2026

Incluídos os arquivos originais `Anton-Regular.ttf` e `Montserrat-Variable.ttf`, obtidos de Google Fonts, acompanhados das licenças OFL e de README com procedência e SHA-256. Configurado `next/font/local` no layout com variáveis `--font-anton` e `--font-montserrat`, `display: swap`, Anton 400 e Montserrat nos pesos 400/700. Sem pacote novo, instalação global ou serviço de fontes em execução.

Títulos principais e de seções usam Anton Regular; os destaques dos cartões temáticos também. Texto, navegação, formulários, marca e selos usam Montserrat Regular/Bold. Removidos os pesos CSS intermediários anteriores e desabilitada síntese de fonte, evitando simular Anton Bold. A fonte Anton oficial oferece apenas Regular.

Ajustadas legendas e distribuição dos cartões de eventos para a largura da Montserrat em celulares e tablets. Os nomes completos dos eventos continuam em texto acessível. As regras de domínio, fluxos demonstrativos, cores e símbolos foram preservados.
