# Direção visual — paleta inicial aprovada em 01/12/2026

## Página própria das formações — 30/12/2026

A abertura segue a capa da cartilha: faixas da jornada ao fundo e cartão na cor principal, com selo e arte oficial. As seções alternam os fundos das Jornadas Formativas nas cores da formação. O diagrama dos pilares usa as cores das faixas (`--ribbon-*`), com texto escuro. Títulos com entrelinha 1,22, para acentos e cedilha não se tocarem.

## Identidade visual dinâmica — 17/12/2026

Com uma jornada ativa, a cor principal oficial vira fundo de botões e faixas, com texto escuro. Títulos, links e ícones usam a cor secundária escurecida até 4,5:1 sobre branco e sobre os fundos claros do tema: verde na Escola Sustentável, coral na Antirracista e magenta no Enfrentamento à Violência. As ondas usam as cores da paleta sem alteração. Contrastes conferidos em teste.

O cabeçalho do portal é fixo. Elementos fixos e âncoras descontam `--header-height`, definida em `globals.css`.

Fotos e cartões das páginas públicas usam a mesma sombra discreta, `--shadow`. Botões, faixas e textos ficam sem sombra.

Nos componentes, usar `--portal-primary` com `--portal-on-primary` para fundos e `--purple` (equivale a `--portal-primary-text`) para textos e contornos. A logo da Jornada Formativa usa `--purple`; cor fixa só em indicadores de situação.

## Página inicial com a Jornada Formativa — 17/12/2026

A abertura padrão da home é a da Jornada Formativa Educação sem Barreiras, com logo e quatro selos; substitui "Aprender juntos" e o quadro roxo. O fundo reproduz em SVG as ondas da Arte 1, em largura total: `#F68B64`, `#C186B9`, `#66C3A9` e `#7174B8` (conversão para tela das cores CMYK do arquivo). Essas cores são só de fundo; os textos ficam no cartão branco, em `#533A91`. O cabeçalho usa a logo da Jornada com símbolo de 36 px. As faixas institucionais mantêm cores, espaçamentos e animações. Na aba Jornadas Formativas, a primeira seção não repete o espaço superior já dado pelas abas.

## Formações sem identidade definida — 16/12/2026

Nova Jornada, Formação de Lideranças e Talk & Learn usam provisoriamente #2B2245, #5F5679, #A995C7 e fundo #F5F5F8, com capa lisa e o nome da formação, sem selo, símbolo ou faixas. Para aplicar a identidade oficial: retirar `provisional` e definir a paleta em `src/data/formations.ts`, classe `theme-<id>` em `globals.css`, símbolo em `theme-symbol.tsx` e arte em `journey-artwork.tsx`. A abertura da home usa a capa e as cores do evento exibido.

As páginas institucionais usam a paleta, o selo e a arte da formação. O cabeçalho temático fixo tem 68 px no desktop e duas linhas no celular; âncoras e foco do teclado reservam esse espaço (`institutional.css`).

## Pacote visual 1 — 14/12/2026 (autorizado pelo usuário)

Referência de linguagem: site institucional da equipe (Antes que Aconteça nas Escolas), que usa as mesmas fontes. Adotados somente forma e tratamento, sem artes ou cores daquela marca.

- Botões: pílula (`border-radius: 999px`), primário `#533A91` com hover `#3F2B70`; secundário com contorno e texto `#533A91`, hover `#F0EDF6`.
- Títulos H1/H2: Anton em caixa alta, entrelinha 1,04.
- Texto: principal `#2B2245` (substitui `#252535`) e secundário `#5F5679` (substitui `#626272`). Contraste com branco ≈ 15:1 e ≈ 6,8:1; branco sobre o roxo ≈ 8,8:1.
- Inalterados: paleta e artes das quatro jornadas, selos, home, cabeçalho/rodapé (estrutura), faixa de protótipo.
- Próximos pacotes sugeridos, dependentes de aprovação: seções de cor inteira por jornada, cartões de números grandes, linha do tempo e animação de entrada respeitando `prefers-reduced-motion`.

## Capas, abas e palestrantes — 14/12/2026

Gestão em cartões preservada. A capa da gestão torna-se a referência única em todos os cartões, inclusive o JPG original quando não há substituição; área 16:9 com encaixe integral. Banner interno permanece independente. Artes/modelos originais, paleta global, Anton/Montserrat, home e cabeçalho/rodapé não mudam.

Editar evento usa quatro abas internas com conteúdo montado individualmente e rodapé fixo: Informações gerais, Identidade Visual, Programação, Palestrantes e Equipe. Identificação de seleção, teclado, foco/erro e barra horizontal móvel. Prévia de palestrante utiliza cartão real e enquadramento horizontal/vertical da fotografia.

Detalhe público mantém banner/textos/dados/programação, reposiciona CTA junto ao título e informações em resumo compacto. Palestrantes destacados abaixo desse conjunto, em cartões 4:5 com até quatro colunas, fundo da edição, bordas suaves, ícone neutro sem foto e nome/cargo legíveis em base branca. Instituição/minibiografia só aparecem preenchidas. Sem preenchimentos fictícios ou seção vazia. As três imagens citadas no pedido não estavam anexadas; usadas a composição descrita e as marcas existentes, sem fotografias de terceiros.

## Refinamento V1.4 — 14/12/2026

Gestão de Jornadas substitui a tabela por cartões com capa integral 16:9, título, temática, ano, publicação, inscrições e barra de ocupação real. Grade por largura disponível: 1/2/3/4 colunas; contêiner amplo limitado a 1680 px apenas nesta tela. Busca e filtros permanecem compactos. Ações com ícones decorativos e rótulos curtos; operações secundárias no menu Mais opções, acessível por setas, Home/End e Esc.

Janelas nativas dialog, ampla até 1120 px e criação até 580 px, com título/foco, fundo modal, rolagem interna, rodapé com ações e proteção de alterações não salvas. Editar evento reúne informações, programação e identidade; Editar inscrição reúne configuração e prévia sem salvar. Componentes reutilizam Anton 400 e Montserrat 700/400 globais, cores, artes oficiais e estados existentes. Home, cabeçalho e layout público de detalhes não foram reconstruídos. As quatro imagens citadas no novo pedido não vieram anexadas; a organização segue a descrição e a identidade existente, sem copiar marcas/estilo do Transforma.

## V1.4 — identidade por edição — 10/12/2026

Home, marcas institucionais, fontes e paleta geral preservadas. Gestão de Jornadas usa os componentes e tipografia globais: Anton 400, Montserrat 700/400. Editor responsivo com quatro etapas, modelos visuais das quatro temáticas, estados de erro/vazio e confirmação de ações. Navegação administrativa compartilhada desktop/mobile/cabeçalho.

Cores e seis artes são exclusivas da edição, restauráveis individualmente, sem mudar outras edições/modelos. Componentes temáticos compartilhados aplicam variáveis locais nos cartões, detalhe, inscrição, vínculo, atividades, confirmação e Minhas Inscrições. Textos/botões calculam contraste; fundos decorativos não ficam atrás de texto sem base opaca. Não há CSS tipográfico local.

JPGs oficiais analisados: 1920 × 1080. SVGs responsivos anteriores preservados. Recomendações finais: banner 1920 × 720 (8:3), capa 1200 × 675 (16:9), selo 800 × 800 (1:1), divulgação 1080 × 1350 (4:5), fundo 1920 × 1080 (16:9), símbolo 400 × 400 (1:1). Uploads de proporções diferentes são encaixados integralmente, sem corte/distorção. Limites e mínimos por campo em [IMPLEMENTACAO_V1_4.md](IMPLEMENTACAO_V1_4.md). Prévias desktop/mobile usam viewport real de 1100/390 px.

## V1.3 — Colaboradores e supervisor — 10/12/2026

Nova página Colaboradores reutiliza AccountFrame, contagens de account-summary, filtros, tabela, formulário, cartões de consulta, confirmação e estados de erro/vazio da identidade existente. Listagem apresenta nome, CPF, e-mail, perfil, situação e consulta das ações; sem logs/históricos. Tabela móvel é uma região com foco para rolagem por teclado. Formulário não apresenta campos escolares.

Gestão de Participantes reutiliza o mesmo componente em modo somente consulta para supervisor, sem botões/formulários de escrita. Menus lateral/cabeçalho usam uma definição de permissões compartilhada; perfil indica Administrador/Supervisor com avatar existente e nome da sessão. Preservados os modos participante/visitante, teclado, foco, fontes Anton/Montserrat, CSS global, paleta, home e eventos públicos. Não reintroduzida aba de eventos ou reconstruída qualquer página aprovada.

## Administração V1.2 — 09/12/2026

Perfil do cabeçalho reutilizado para administrador, com nome da sessão e identificação discreta; menu participantes/importação/senha/sair. Gestão conserva estrutura de formulário/tabela/cartões; sem lista de auditoria. INEP/função/componente apresentados no vínculo e no perfil somente leitura, sem reconstruir o layout. Importação reutiliza resumos, tabelas e botões globais, com confirmação explícita. Modelo Excel tem obrigatórios roxos e opcionais neutros. Home, cartões/detalhes de eventos, paleta, Anton 400 e Montserrat 400/700 preservados. Detalhes em IMPLEMENTACAO_V1_2.md.

## Perfil autenticado no cabeçalho — 09/12/2026

Participante liberado substitui o acesso genérico por avatar circular de usuário, primeiro/último nome e seta, à direita dos três links públicos. Dropdown branco com borda/sombra institucional, nome completo, identificação e quatro ações existentes. CSS Modules restringe estilos ao perfil e ao ajuste do cabeçalho autenticado. Famílias/pesos continuam na política global; não há novas fontes ou alterações de paleta/ativos.

Em desktop e tablet o nome compacto é truncado se necessário. Em até 580 px, avatar/seta permanecem visíveis ao lado do menu móvel; nome do acionador continua disponível à acessibilidade e o nome completo aparece ao abrir. Painel limitado à largura da tela e nome completo com quebra de palavras. Menu público e perfil não ficam expandidos simultaneamente. Estados de foco, botão expandido, saída em andamento e erro são identificáveis. Sem upload, fotografia, edição ou mudança no conteúdo das páginas.

## Páginas separadas e agenda direta — 04/12/2026

Menu do participante com três entradas, mantendo perfil primeiro e as ações de conta abaixo. Meus Certificados usa ícone de certificado (Award), título e estado vazio; sem grade, abas, filtros, indicadores ou ações adicionais. Minhas Inscrições reutiliza o layout/anos/cartões existentes, retirando a certificação e os cartões cancelados integralmente. O vazio indica que não há inscrições/participações para o ano/situação selecionados. Nenhuma mudança nos cartões de dados de Meu Perfil.

Na agenda pública, removido o contêiner inteiro dos filtros e seu espaço; título/contagem seguem diretamente para a grade existente de todos os eventos. Cartões, botão Conhecer o evento e detalhes intactos. CSS global, fontes, paleta e home não mudam nesta revisão; acrescentada somente classe de alinhamento do ícone do menu da conta. Comportamento responsivo já existente preservado.

## Central anual e menu simplificado — 04/12/2026

Meu Perfil abre a área e mantém seus cartões institucionais de consulta, inclusive todos os vínculos. A navegação do participante fica com duas abas, mantendo senha/saída abaixo; a navegação administrativa não muda. Inscrições/histórico/certificados ficam na mesma página com abas de ano acessíveis por clique e teclado (setas, Home, End).

Cartões privados reutilizam selos, padrões, cores e classes dos eventos, com dados da edição, realização e três situações separadas: inscrição, participação e certificado. Documentos disponíveis recebem botão de download; ausência de registro não simula presença nem documento. Estados vazios são por ano/situação. Grid em duas colunas no computador e uma no celular; abas podem quebrar linha. Regras novas em `account.css` são restritas a esses componentes. Fontes/pesos globais, home, eventos públicos e seus detalhes permanecem intocados nesta revisão.

## Consulta institucional do participante — 03/12/2026

Meu perfil passa a apresentar dados pessoais e profissionais em cartões com listas de definição (`dt`/`dd`), sem simular consulta por inputs desabilitados. Vínculos múltiplos usam cartões informativos, com matrícula textual preservada e “Não informado” para ausência de valor. Aviso discreto da gestão pela Secretaria e privacidade informativa, sem formulário de confirmação. Reutilizados `form-card`, `link-editor`, `account-definition` e `notice`; CSS global, fontes/pesos, paleta e layout dos ambientes preservados. Nenhuma mudança na home ou nas páginas públicas nesta revisão. O menu e o layout administrativo permanecem; status de acesso não exige mais conferência cadastral.

## Ajuste pontual da home — 03/12/2026

Retirado exclusivamente o bloco da página inicial intitulado “Agenda formativa · Exemplos”: chamada, três cartões de próximos eventos, botão “Ver todos os eventos” e aviso demonstrativo. No código, os dois nomes solicitados identificavam esse mesmo bloco. Removido também seu contêiner com fundo/divisores e a regra CSS exclusiva `.events-section`.

Jornadas e Sobre o portal passam a ser seções adjacentes, sem contêiner ou espaçador intermediário. Preservados os paddings próprios dessas seções e todos os textos, imagens, selos, cores, fontes, animações e componentes restantes, inclusive indicadores, materiais, memórias, suporte e rodapé. O acesso geral a Eventos continua no menu e na abertura. A página de Eventos, seus detalhes e os ambientes de participante/administração permanecem como estavam antes deste ajuste.

Esta orientação substitui somente as descrições históricas de agenda/próximos eventos dentro da home. A navegação e tipografia abaixo continuam vigentes.

## Navegação e tipografia vigentes — 03/12/2026

Menu principal em desktop e celular: Início, Eventos, Sobre o portal e Área do participante. Retirado o acesso ao catálogo de Formações também do rodapé. Na abertura original, a ação secundária agora é “Conhecer as jornadas” e leva a `#jornadas`, a seção existente com as quatro identidades. A abertura “Aprender juntos”, seus quatro selos, composição e paleta permanecem; não houve reconstrução da home. Rota, componentes, dados e ativos do catálogo continuam preservados para reutilização, sem atalhos na navegação pública.

Agenda pública com uma grade compacta de busca, temática, modalidade e período, seguida da ação Limpar filtros e dos cartões. Removidos somente controles, estados e condições de GRE/município/escola dessa página, sem espaços vazios correspondentes. Mantidas identidades dos cartões, “Conhecer o evento” e estados sem resultados. A página individual conserva estrutura, programação, oficinas, vagas e inscrições; recebe apenas a padronização de fonte global. Filtros administrativos e dos cadastros/vínculos continuam.

| Papel tipográfico | Família local | Peso |
|---|---|---|
| Títulos principais e de seção (`h1`, `h2`), destaques temáticos dos banners/cartões e números dos painéis | Anton | 400, nativo |
| Subtítulos (`h3`–`h6`), botões, menus, legendas de grupos e informações em destaque | Montserrat Bold | 700 |
| Textos, descrições, rótulos/campos dos formulários, células de dados das tabelas e informações complementares | Montserrat Regular | 400 |

Cabeçalhos de tabelas e links de ação usam 700 por seu papel de destaque. A marca e os textos circulares dos selos mantêm Montserrat 400/700 e seus desenhos aprovados. Política centralizada em `src/app/globals.css`, com tokens de família/peso e seletores por função. Retiradas declarações de família/peso dos componentes SVG e dos arquivos de layout `account.css`/`home-intro.css`; tamanhos e regras responsivas permanecem próximos aos componentes. `code` e elementos semelhantes também herdam a fonte local, sem família monoespaçada adicional. `font-synthesis: none` impede negrito artificial; não se usam pesos intermediários nem Anton Bold.

Arquivos TTF, licenças e carregamento por `next/font/local` reutilizados, sem novas fontes ou requisições externas. Os registros abaixo preservam a evolução anterior; esta seção prevalece sobre descrições antigas de menus, filtros públicos e aplicação dos pesos.

## Estado vigente — restauração solicitada, 03/12/2026

Restaurada a abertura original com texto “Aprender juntos. Transformar a escola.” e quadro roxo com os quatro selos vetoriais, faixa institucional/GEFDP, seções inferiores e rodapé. Catálogo com a composição PNG anterior e cartões vetoriais. A home não usa mais a imagem JPG ampliada. Os registros visuais abaixo são históricos e foram substituídos por esta escolha explícita do usuário.

V1.1 acrescenta layouts próprios de participante e administrador, com navegação lateral no computador e acima do conteúdo no celular. Reutilizados títulos, campos, cartões, foco visível, cores e fontes locais Anton Regular/Montserrat Regular e Bold. Primeiro acesso, pendência, erro, vazio e confirmação recebem mensagens textuais. Não são apresentados resultados de presença, avaliações ou certificados. Cabeçalho compacto aprovado permanece.

Base neutra: #252535 (texto/destaque), #626272 (texto secundário), #EAE9EF (bordas), #F5F5F8 (fundo), #FFFFFF (superfícies).

| Temática | Principal | Complementares | Símbolo de referência |
|---|---|---|---|
| Cultura de Paz nas Escolas | #533A91 | #7974B5, #A995C7 | Bandeira |
| Minha Escola é Antirracista | #EE8662 | #D97255, #E7B95F, #FBE3B1 | Punho |
| Escola Sustentável | #49D6C4 | #48B95D, #B4EC38, #F4DC3B | Folhas |
| Prevenção e Enfrentamento à Violência Contra a Mulher | #EE8AE5 | #E31A98, #A45BE6 | Símbolo feminino |

Cores aproximadas das artes, aprovadas como ponto de partida do portal, não como especificação oficial de marca. Usar texto escuro sobre fundos claros/laranja/verde/rosa; validar contraste. Não depender exclusivamente da cor para comunicar status. Tipografia moderna com títulos fortes, cartões arredondados, espaçamento generoso, layout responsivo. Tipografia oficial ainda não definida.

Home sugerida: menu institucional, hero com apresentação e chamada para eventos, faixa institucional, quatro cartões temáticos, indicadores, próximos eventos, espaços para galeria/materiais, suporte e rodapé. Inspirar-se na captura do site Antes que Aconteça (seções modulares, títulos fortes, cards, gráficos e linha do tempo), sem copiar a identidade magenta global. As referências privadas não são ativos web aprovados; os dois PNGs adicionais autorizados para o protótipo estão documentados abaixo. Não usar logotipos improvisados como oficiais.

## Logos adicionais — 02/12/2026

Atualização posterior de 03/12/2026: home temporariamente restrita à arte principal ampliada, com limite de 1600 px, e assinatura GEFDP abaixo; cabeçalho e aviso de protótipo permanecem. Demais seções e rodapé não são renderizados na inicial. Cinco novas artes JPG de 1920 × 1080 foram analisadas e incorporadas ao catálogo: marca geral com capelo/F, paz com bandeira, antirracista com punho, sustentável com folhas e mulher com símbolo feminino. Arquivos inteiros, sem recorte ou alteração de cores. Textos HTML dos cartões mantêm nomes legíveis e acessíveis. A composição principal da home não foi substituída pelo novo JPG geral.

Último ajuste de 03/12/2026: retirados os dois botões da abertura a pedido do usuário. A arte inteira ocupa a largura disponível, até 1200 px, centralizada, mantendo cantos arredondados e sombra. GEFDP abaixo e cabeçalho menor preservados. Não há painel adicional. Esta disposição substitui as ações laterais registradas abaixo.

Refinamento mais recente de 03/12/2026: o usuário confirmou manter a arte inteira com cantos arredondados e sombra, sem recorte circular. Aplicada a nova versão de `Logo das formações.png`, de 1640 × 811, sem alteração de pixels. Retirado o fundo roxo acrescentado pela interface; permanece apenas o roxo existente na própria imagem. Abertura sobre fundo branco, sombra suave em duas camadas e botões em coluna à direita no computador. Até 800 px, ações abaixo da imagem; em celulares, empilhadas. GEFDP abaixo preservada. Marca do cabeçalho reduzida: “Formativa” de 22,4 para 18 px, monograma de 48 × 52 para 36 × 40 px. Rodapé preservado. Esta orientação substitui as disposições anteriores registradas abaixo.

Orientação de 03/12/2026: substituída a composição em duas colunas por um banner central com a arte original das formações inteira, ocupando toda a largura disponível (até 1200 px). As duas ações ficam sobre a área livre inferior da imagem, sem cobrir marcas ou selos. Até 768 px, uma extensão roxa dentro do mesmo banner acomoda os botões empilhados. A GEFDP permanece centralizada abaixo. A arte original conserva proporção e cores; não houve edição dos PNGs. Título semântico da página mantido para leitores de tela, sem bloco de texto visível lateral. Esta orientação substitui o layout descrito no registro anterior abaixo.

Atualização após o print enviado pelo usuário: a abertura segue a composição do site Antes que Aconteça, mantendo a identidade das jornadas. Painel lavanda claro (`#F0EDF6`, já utilizado na temática paz), cantos amplos, arte original à esquerda e texto com chamadas à direita; botões arredondados com roxo aprovado. A assinatura da GEFDP fica centralizada logo abaixo do painel, como a faixa de assinaturas da referência. No celular, arte e texto ficam em uma coluna. Retirada a composição repetida na seção das quatro formações da home; catálogo e cartões continuam disponíveis. Não foram copiadas a ilustração, marca, cor magenta global ou assinaturas governamentais do site de referência. Esta orientação substitui a disposição anterior descrita a seguir.

Aplicadas as imagens fornecidas pelo usuário `Logo da GFDP.png` e `Logo das formações.png`, sem redesenho ou recoloração. A assinatura da GEFDP aparece na faixa institucional e em painel branco no rodapé. As margens transparentes são ocultadas por CSS, preservando proporção e conteúdo. A arte das formações é uma composição completa com a Frente Estratégica Formação, Jornada Formativa e quatro selos; aparece inteira na apresentação das formações da home e no catálogo, com texto alternativo e legenda.

Os componentes reutilizáveis estão em `brand-assets.tsx`; os PNGs autorizados e sua procedência em `src/assets/branding/`. O PDF da caneca foi usado somente para análise local. Paleta, tipografia, marca do cabeçalho e selos vetoriais existentes permanecem. O uso local das imagens não presume aprovação institucional para publicação.

## Identidade das jornadas — atualização solicitada em 02/12/2026

A nova pasta `Artes das Jornadas/Capa - Artes das Jornadas/` reúne quatro PDFs, cada um com capa e verso. Conforme orientação do usuário, esses materiais passam a orientar especificamente as marcas e os elementos das jornadas. A referência própria para o estilo geral do site será fornecida depois; a base neutra e a estrutura atual do portal permanecem.

- Selos circulares com dois anéis, nome da temática ao redor e símbolo branco preenchido: bandeira inclinada, punho erguido, duas folhas e símbolo feminino inclinado.
- Marca “Jornada Formativa — Educação Sem Barreiras” acompanhada do monograma F com capelo presente nos versos. Usada em cabeçalho, rodapé e apresentação, com versão monocromática adequada ao fundo.
- Cartões e capas dos eventos com faixas curvas nas cores complementares; sustentabilidade recebe traços botânicos. Títulos combinam uma abertura leve com o trecho principal em negrito e caixa alta.
- Paleta aprovada preservada, com texto escuro nas temáticas claras. O branco dos símbolos faz parte dos selos; nomes e ações continuam legíveis fora das marcas, sem depender da cor ou da leitura do texto circular.

As versões web são adaptações SVG em componentes reutilizáveis. Os traçados do monograma, da bandeira e do punho foram normalizados após análise dos vetores disponíveis nos novos PDFs; folhas, símbolo feminino e fundos foram redesenhados em SVG. A tipografia usa as famílias Anton e Montserrat selecionadas para o protótipo, conforme a seção abaixo. Essa aplicação local não presume homologação de um manual de marca web. Brasões e assinaturas governamentais não foram recriados.

Os PDFs e referências anteriores continuam fora de `public/` e não são oferecidos para download. A pasta nova também foi incluída no `.gitignore`.

## Tipografia selecionada — 02/12/2026

O usuário indicou Anton Regular/Bold e Montserrat Regular/Bold como opções. Aplicada Anton Regular nos títulos principais, títulos de seção e trechos de destaque dos cartões temáticos. Montserrat Regular (400) atende textos, navegação e campos; Montserrat Bold (700), ações, rótulos, marca e títulos menores. Os textos circulares dos selos usam Montserrat.

A família oficial Anton tem apenas o peso Regular; o destaque dessa fonte usa seu desenho original, sem negrito artificial. Arquivos e licenças OFL foram obtidos do repositório oficial Google Fonts e incluídos em `src/app/fonts/`, com origem e hashes documentados no README dessa pasta. O portal usa `next/font/local`, com carregamento local e sem chamadas ao Google durante a navegação ou o build. Não houve instalação das fontes no Windows.

Preservadas paleta, símbolos e estrutura do portal. Espaçamentos e distribuição dos cartões foram ajustados à largura da nova tipografia. A homologação institucional da identidade e a referência geral do site continuam pendentes.

## Página das Jornadas Formativas — 16/12/2026

Faixas de largura total com fundos alternados: branco, `#F5F5F8`, roxo `#533A91` e lilás `#E9E3F3`. Títulos em Anton; textos e botões em Montserrat. As cores das quatro jornadas entram como complemento: filete da abertura, detalhes dos pilares e cartões das temáticas. Pilares em 4, 2 ou 1 coluna (até 1000 px e até 580 px); fluxo vertical até 800 px. Barras de resultado em uma só cor, sempre com o valor escrito.
