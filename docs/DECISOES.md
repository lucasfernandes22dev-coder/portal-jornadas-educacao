# Registro de decisões

## Página própria das formações — 30/12/2026

- Uma formação com conteúdo fornecido ganha uma ficha (`FormationProfile`) em `src/data/institutional/formations/<id>.ts`, registrada em `index.ts`. Sem ficha, vale a página anterior.
- A ficha separa conteúdo permanente e edições. Inscrições nunca entram nela: vêm dos eventos da base. Nenhuma mudança no banco.
- Indicadores e critérios têm nomes e ordem definidos no modelo. Informação ausente fica de fora; não usar zero.
- Com uma só edição pública, o ano aparece em destaque, sem abas. Os materiais de todas as edições ficam sempre visíveis; resultados e avaliações seguem o ano do histórico.
- A galeria tem escolha de ano própria e começa no ano mais recente com fotos, calculado a partir dos dados. Para incluir 2027, basta acrescentar a edição com `photos`.
- Cada foto pertence a um só ano.
- Arquivos para baixar ficam em `public/materiais/`; fotos das edições, em `public/formacoes/<id>/<ano>/`. Só entram arquivos oficiais, nunca os de `referencias/`.
- O ano das fotos segue as pastas `2024` e `2026` fornecidas pelo usuário. A foto repetida nas duas ficou em 2024, porque mostra o mesmo auditório e as mesmas mudas das demais daquele ano.

## Identidade visual dinâmica — 17/12/2026

- A preferência fica no cookie de sessão `portal-tema`, e não no armazenamento do navegador, para o servidor já entregar a página na cor certa. Guarda só o identificador da jornada, validado contra o catálogo.
- Nas páginas públicas gerais fora da home, vale a escolha manual; sem ela, as cores do evento exibido. Na home, o evento vem sempre primeiro.
- Páginas de evento seguem a formação do evento, por já terem identidade própria. A especificação não tratava desse caso.
- A administração segue só a escolha manual no cabeçalho e no rodapé, pois algumas de suas telas não recebem os eventos.
- A logo da Jornada Formativa acompanha o tema por pedido posterior do usuário, exceção ao item 8 da especificação. Usa o tom escuro dos títulos, porque as cores principais claras não teriam leitura sobre branco.
- A paleta oficial da Cultura de Paz é igual à institucional. Com esse selo, só as ondas da abertura mudam; nenhuma cor foi inventada para diferenciá-la.
- Para levar o tema às áreas internas: retirar `data-portal-theme` do `main` em `shell.tsx`.

## Jornada Formativa na página inicial — 17/12/2026

- Uma única fonte, `src/data/institutional/jornadas.ts`, atende às duas páginas: `themes` em Como Funciona; o restante na home.
- Sobre o Portal e as perguntas frequentes não constam da sequência pedida. Foram mantidos após a realização institucional, porque o menu preservado aponta para `/#sobre` e a ajuda não existe em outra página. A faixa institucional e os cartões reservados saíram por repetirem seções transferidas.
- A logo da Jornada Formativa no cabeçalho substitui, a pedido do usuário, a da GEFDP prevista na especificação do mesmo dia.
- A seta do botão da abertura passou de "para baixo" a "para a direita", pois o destino agora é outra página.
- Nesta versão do Next, importação dinâmica feita por componente de servidor não separa o código. Por isso a galeria passa por `journey-gallery-lazy.tsx`, um componente de cliente.

## Página inicial, Como Funciona e páginas institucionais — 16/12/2026

- Substitui a regra de "evento do mês". Entre vários eventos abertos, vem primeiro o que encerra as inscrições antes; empate por título. Alternância manual, sem rotação automática.
- Uma página por formação em `/formacoes/<id>`. O catálogo `/formacoes` virou redirecionamento temporário para Como Funciona, para não duplicar conteúdo.
- Um único formato de conteúdo serve à home, às categorias e às formações. Campo vazio oculta o bloco e o atalho. É serializável, para que a futura gestão o grave na base sem refazer as telas; nenhuma tabela ou tela administrativa criada agora.
- Nova Jornada Formativa não tem página pública (404) enquanto não tiver temática. Se uma edição dela abrir inscrições antes disso, Conhecer o evento leva à página do evento.
- O cabeçalho da formação é fixo somente nessas páginas; o cabeçalho principal continua rolando com o conteúdo.
- Os cartões da página Eventos continuam levando à página operacional, inclusive quando exibidos dentro da página da formação.

## Reestruturação para Portal de Formações — 16/12/2026

- Reaproveitar `themeId` como identificador da formação permanente, em vez de criar campo ou tabela. Preserva eventos, históricos e artes. O ID não muda quando a formação recebe nome definitivo.
- Catálogo em código nesta etapa; a edição de conteúdos pela administração pertence às etapas 5 e 6.
- Entre alternância e prioridade administrativa, a especificação admite uma ou outra: adotada alternância manual, sem rotação automática, por acessibilidade. Próximos eventos primeiro; encerrados no mês ao final.
- Retorno do login por lista restrita de caminhos (`src/lib/return-path.ts`), e não por bloqueio de endereços externos.
- Endereços `/admin/jornadas` e nomes internos conservados para não quebrar atalhos.

## Segurança, desempenho e pacote visual 1 — 14/12/2026

- Portal continua local; servidor dedicado será definido depois. Por isso as proteções de exposição são condicionadas a `PORTAL_ORIGIN`, sem alterar o fluxo local documentado das contas de exemplo.
- Limite global de login deixa de ser bloqueio de negação de serviço e vira disjuntor alto. Limites por cliente dependem de cabeçalho de proxy explicitamente configurado; cabeçalhos do navegador não são confiados.
- Projeção pública de inscrições passa a ser agregada (`count`), mantendo a forma `Registration` para não reconstruir as telas. Normalização de eventos/inscrições em tabelas continua recomendada, mas fica para etapa própria, após teste de volume.
- Dados detalhados de inscrições para equipe somente na tela que os usa (gestão legada) ou por pedido explícito à API; autorização continua no servidor.
- Linguagem visual alinhada ao site institucional de referência da equipe (pílulas, caixa alta, texto arroxeado), sem copiar artes, ilustrações ou a paleta rosa da referência, que no portal é identidade da jornada Violência Contra a Mulher.

## Capa única e palestrantes por edição — 14/12/2026

- Reutilizar cover e JourneyCover para eliminar divergência visual entre cartões; fallback é a arte JPG já aprovada na gestão. Banner não é derivado da capa e continua personalizável separadamente.
- Usar quatro abas internas com estado da edição acima dos painéis; montar somente o painel ativo e carregar o editor de palestrantes sob demanda. Validar também dados de painéis não montados; rascunhos gerais incompletos continuam possíveis.
- Ampliar presenters existente, sem cadastro de pessoas paralelo ou regravação de legado. Cargo ausente não é inventado. Responsáveis das atividades permanecem texto já armazenado, sem apagar referências na remoção do palestrante.
- Fotos reutilizam journey_assets com slot individual presenter:<id>; nenhuma migração SQL. Preparação privada até salvar, verificação de titularidade técnica no servidor, ID imutável, miniaturas autorizadas e retenção anterior. Duplicação remapeia IDs de palestrante/foto e mantém bytes compartilhados.
- Enquadramento é object-position na apresentação 4:5, com fonte normalizada preservada; sem editor de pixels ou serviço externo. Ícone neutro substitui foto ausente. Fotos reais de terceiros não são criadas nem usadas nos testes.
- CTA no banner e resumo compacto liberam espaço para os cartões de palestrantes. Preservar os dados e as regras existentes; não redesenhar home, cabeçalho, gestão ou módulos futuros.

## Refinamento V1.4 — 14/12/2026

- Preservar eventos/inscrições no documento portal existente; configuração opcional e snapshots das respostas, sem nova tabela ou migração SQL nesta revisão.
- Separar salvamento público e de inscrição no servidor. Não confiar em escopos da interface para preservar configuração/identidade; validar revisão e permissões em cada operação.
- Enviar somente resumos na primeira renderização administrativa, mantendo autenticação no servidor. Remover a consulta redundante ao estado completo e carregar editores/dados de uma edição sob demanda; sem relaxar autorização.
- Preparar uploads nas novas janelas e aplicar referências somente ao salvar; arquivos imutáveis retidos inclusive após cancelar, sem expurgo automático. Miniaturas com tamanhos enumerados e autorização antes de qualquer cache.
- Respostas são da inscrição, nunca do cadastro: capturar versão, enunciados e opções originais. Campos institucionais continuam somente para leitura e vêm do vínculo selecionado no servidor. Nacionalidade/gênero ocultos por padrão; nenhuma pergunta sensível pré-criada.
- Medir a fixture pequena sem atribuir a lentidão ao SQLite: relatório diferencia cache frio/aquecido, dev/compilado e tamanho descompactado/transferência. Sem inferir contagem de renderizações não instrumentada. Rastreamento do build exclui dados privados e resolve diretório de execução sem enumeração estática do workspace.

## V1.4 — 10/12/2026

- Reutilizar PortalEvent/portal JSON e inscrições existentes, com metadado opcional por edição. Sem tabela paralela ou regravação automática das jornadas legadas. Temáticas/paletas originais são modelos fixos; personalizações não alteram os modelos.
- Migração V4 adiciona metadados de artes e vínculo histórico opcional. Arquivos privados WebP normalizados, imutáveis e fora do Git/public; duplicação cria referências novas sobre os mesmos bytes. Retenção sem expurgo automático nesta etapa.
- Publicação independente das inscrições; rascunhos incompletos e validação ao publicar/editar publicada. Relógio real para novas edições; exemplos antigos conservam DEMO_TODAY até edição explícita de calendário.
- Capacidade e titularidade verificadas em transação. Dados de vínculo/formação vêm do servidor, sem listas fictícias obrigatórias na elegibilidade. Restrições opcionais só exigem dados dos quais dependem.
- Prévia autenticada da versão salva, reutilizando componentes reais e viewports desktop/mobile. Confirmação de inscrição desativada e bloqueada no handler; contexto colaborador não se inscreve pela API.
- Todas as ações verificam permissões/revisão. Exclusão bloqueada com qualquer inscrição ou histórico/certificado associado; restauro antigo preserva registros e edições personalizadas. As permissões anteriores de participantes/colaboradores/importação permanecem.
- Artes preservam proporção com contain. Dimensões recomendadas e mínimos documentados em IMPLEMENTACAO_V1_4.md, sem obrigar corte das artes originais 1920 × 1080.

Históricos antigos sem eventId conservam o snapshot original. Ao editar uma edição com correspondência única por temática, título e data, somente o novo vínculo técnico é preenchido para preservar a associação após renomear ou alterar datas. Identificações ambíguas impedem alterar esses três campos até revisão dos vínculos; não são associadas automaticamente.

## V1.3 — identidade, contexto e autorização — 10/12/2026

Escolhidas uma credencial por CPF/pessoa e associações de acesso, em vez de duplicar contas/senhas ou transformar participante automaticamente em colaborador. Account_roles separa vínculo participante e um papel de colaborador. Collaborators mantém contatos operacionais independentes dos dados institucionais. Accounts.role/status antigos são compatibilidade; fonte da autorização é o vínculo ativo e sessions.accessRole. Migração apenas adiciona estruturas e copia vínculos existentes, preservando todos os valores anteriores.

O login administrativo existente resolve admin/supervisor no banco; não cria fluxo paralelo nem seletor que possa conceder papel. Sessão fica em um contexto explícito. Usuário com dois acessos deve autenticar no contexto desejado; uma sessão participante nunca soma privilégios de colaborador. Senha continua única: nova associação exige troca e revoga sessões sem substituir hash; mudança/reset afeta ambos os acessos. Situação é independente por vínculo, com revogação global para aplicar a mudança. Os contatos de um contexto não sobrescrevem o outro.

Associação nos dois sentidos é individual e explícita: cadastro de colaborador pode reutilizar CPF participante; cadastro manual institucional pode habilitar participante em CPF de colaborador. Importação não faz essa habilitação automática nem cria perfis elevados, sinalizando a revisão necessária. Listas/exportações usam vínculo participante, não mera existência em people/accounts. CPF é imutável nas edições.

Matriz única em lib/permissions.ts e [PERMISSOES.md](PERMISSOES.md), usada por páginas, APIs, menu lateral e perfil. Supervisor recebe consulta institucional e permissões operacionais existentes de eventos/inscrições, sem reintroduzir aba. Capacidades futuras de credenciamento/avaliações/relatórios ficam reservadas sem interfaces ou serviços novos. Último administrador protegido na mesma transação de alteração, inclusive concorrente. Nenhuma exclusão de colaboradores e nenhum log exibido.

## V1.2 — cadastro e importação institucional — 09/12/2026

Adotadas as [decisões e regras da V1.2](IMPLEMENTACAO_V1_2.md): reutilizar perfil para administrador, preservar eventos internamente, retirar somente apresentação da auditoria, quatro campos obrigatórios e migração atômica compatível com legados. Prévia e confirmação usam token do administrador, categorias exclusivas, revalidação transacional e nenhuma sobrescrita automática. Limites locais e scrypt sequencial documentados; modelo Excel vazio é a única exceção de planilha versionável. Sem dados reais ou módulos futuros. Essa revisão substitui as decisões de restrição fictícia/importação/cabeçalho administrativo anteriores.

## Perfil no cabeçalho público — 09/12/2026

Reutilizado `PortalProvider`, que já recebe a conta de `currentAccount()` no layout do servidor e a revalida pela API de acesso ao navegar/receber foco. Shell apenas verifica papel participante e conclusão da senha obrigatória; não cria autenticação, API, coluna ou estado persistido paralelo. O componente de perfil recebe somente o nome da conta. Administradores e contas pendentes conservam o botão original.

Componente separado com CSS Modules, sem alterar estilos globais, páginas ou backend. Atalhos reutilizam as três rotas existentes. Logout usa POST /api/acesso com action=logout e só limpa a apresentação da conta/retorna à home após sucesso, por router.replace/refresh; erro conserva o menu com mensagem/nova tentativa. O botão pendente usa aria-disabled e bloqueio da ação, preservando o foco para não esconder erros ao receber a resposta. Redirecionamentos completos já existentes de login/senha atualizam a conta inicial do cabeçalho sem mudar esses formulários.

Revalidações no contexto descartam respostas ultrapassadas e o logout invalida consultas iniciadas antes da revogação. Isso evita restaurar o nome por uma resposta antiga fora de ordem; a autorização continua exclusivamente nas páginas/APIs do servidor.

Menu como navegação expansível com botão nativo, aria-expanded/controls, links nativos, Tab, setas e Home/End. Escape fecha com foco devolvido; saída do foco/clique externo e seleção também fecham. Renderização por pathname/conta reinicia o menu ao navegar. Nome completo quebra palavras longas; primeiro/último nome pode ser truncado no acionador. Em telas estreitas, o acionador compacto mantém nome acessível e o menu mostra nome completo; visitantes preservam as regras responsivas anteriores.

## Separação de páginas e cancelamento oculto — 04/12/2026

Solicitadas três páginas no menu, mantendo Meu Perfil como destino padrão. Minhas Inscrições conserva seus cartões/anos e mostra registros não cancelados; Meus Certificados fica somente como estrutura visual com estado vazio e ícone. Senha/saída permanecem abaixo do menu. O modelo anterior de histórico/certificados é preservado, mas a rota anterior de download fica inativa e a projeção não disponibiliza certificados. Não há exclusão de dados ou novo módulo de certificação.

O sucesso da API de cancelamento remove o cartão do estado local diretamente, sem esperar uma segunda requisição e sem mostrar resumo cancelado. O servidor também omite inscrições canceladas e históricos ligados a elas da listagem de registros. O estado integral/auditoria e a consulta administrativa continuam conservando o cancelamento. Dados históricos independentes permanecem visíveis. Não foram alteradas as regras transacionais de vaga/oficina, vínculo próprio, período, reinscrição por novo registro ou unicidade da inscrição ativa.

As abas anuais disponíveis no início da visita permanecem após cancelar o último registro de um ano adicional, para manter foco/associação acessível e mostrar vazio no ano selecionado. Após recarregar, anos adicionais são derivados novamente dos registros não cancelados. Isso não conserva cartões ou informações da jornada cancelada.

Agenda pública usa todos os eventos cadastrados ordenados por data, sem controles e sem filtrar pela query string antiga. EventCard e detalhe não mudam; estilos de filtros compartilhados permanecem para a administração. Home, tipografia, ativos e estrutura de Meu Perfil preservados. Publicação depende de aprovação posterior.

## Central do participante — 04/12/2026

Solicitada a simplificação para duas abas principais: Meu Perfil (entrada padrão) e Minhas Inscrições e Certificados. Senha e saída ficam separadas abaixo. Vínculos continuam no perfil, sem edição. Rotas antigas são mantidas como redirecionamentos, sem apagar dados.

Inscrições atuais são lidas da base existente e combinadas, no servidor, com históricos privados opcionais. Tabelas adicionais são criadas sem recriar ou limpar as anteriores. Histórico conserva jornada/evento/edição/data/local/participação/snapshot e pode existir sem inscrição, associado por pessoa ou CPF normalizado quando a pessoa ainda não foi vinculada explicitamente. Titular explícito prevalece sobre CPF divergente.

Certificado disponível significa metadado ativo ligado a um registro próprio e PDF privado existente, até 20 MiB. O endpoint verifica sessão, troca obrigatória, papel e titularidade; usa chaves opacas e caminho real contido no diretório privado. Não há upload, geração, emissão institucional, importação histórica administrativa ou ligação pública a arquivos. A base de uso não recebe históricos ou certificados fictícios automaticamente.

Ano atual calculado em America/Fortaleza; abas base 2025/2026/2027 ampliadas a partir dos registros. Situação de participação não é inferida. Edição ausente no modelo de evento atual é exibida como “Não informado”; históricos guardam a identificação original. Identidade e código públicos, contas, inscrições e cadastros permanecem. Commit/push dependem de nova aprovação.

## Cadastro institucional protegido — 03/12/2026

O usuário definiu cadastro e vínculos do participante como exclusivamente institucionais e de consulta. A própria senha continua sob gestão da pessoa. A administração mantém cadastro/edição/importação/reset/bloqueio; nenhuma consulta de senha pessoal é permitida.

Removida a etapa de confirmação cadastral do primeiro acesso: a troca obrigatória leva ao painel. A coluna `confirmed` e a auditoria histórica permanecem sem alteração; o valor legado não bloqueia mais páginas/APIs/inscrições, não marca consentimento e não gera pendência administrativa. O endereço antigo redireciona de forma compatível. Não há migração ou exclusão de registros.

O aviso de privacidade fica disponível no painel e no perfil sem obrigar atualização ou confirmação. Ações legadas `profile`, `links` e `confirm` são recusadas no servidor; edições autorizadas usam a API administrativa existente. A inscrição continua escolhendo vínculos próprios e mantendo snapshot.

Reutilizados cartões, listas, fontes e cores. INEP/função/componente ainda ausentes do modelo local aparecem “Não informado”, sem novos campos de armazenamento ou dados inventados. Nenhum novo módulo ou alteração pública. As decisões anteriores de conferência e edição pelo participante abaixo são históricas e foram substituídas por esta solicitação.

## GitHub privado — preparação autorizada em 03/12/2026

O usuário solicitou repositório privado `portal-jornadas-educacao` para revisão do código e exigiu confirmação dos arquivos antes do commit/push. A conta foi verificada, o remoto privado criado, e o manifesto de 115 arquivos foi aprovado com “Pode mandar tudo”. Nenhuma implantação do site autorizada. Confirmada a manutenção apenas das credenciais fictícias existentes. Bancos, ambientes, tokens, senhas pessoais, bases de participantes e referências privadas ficam excluídos, inclusive do primeiro histórico. Sem alteração funcional ou visual. Procedimento e estado em PUBLICACAO_GITHUB.md.

## Página das Jornadas Formativas — 16/12/2026

- As sete imagens citadas na especificação não chegaram com a mensagem. A composição seguiu a captura do mesmo site guardada em `referencias/`, sem copiar artes ou a paleta rosa.
- A pedido do usuário, a abertura mostra a logo da Jornada Formativa e os quatro selos, no lugar da arte geral `formacoes-identidade.png`, que deixa de ser exibida; o arquivo original continua guardado. Os PDFs recebidos em 16/12/2026 em `Artes das Jornadas/Arte da Jornada Formativa/` não foram incorporados; o uso depende de confirmação.
- As Jornadas Formativas têm modelo de conteúdo próprio, mais rico que o das demais categorias. Os dados continuam em arquivo do projeto, sem painel administrativo.
- Resultados de avaliação mantêm a escala original e nunca são convertidos em percentual. Material sem arquivo aparece como "Em atualização", sem botões.
- Pilares e fluxo são organização editorial, não classificação normativa nem atribuição de competências.

## Decisões vigentes — 03/12/2026, V1.1 local

- O usuário escolheu restaurar a abertura original com “Aprender juntos” e quadro de quatro selos e priorizar a área do participante. Esta escolha substitui a inicial com imagem ampliada registrada abaixo. Catálogo e cartões voltaram à composição anterior; JPGs recebidos permanecem preservados, sem uso nas telas atuais.
- A especificação ESPECIFICACAO_V1_1.md autoriza backend local para autenticação e gestão de participantes. Implementado em Next.js/TypeScript com SQLite nativo do Node 24; sem serviço ou banco externo.
- Pessoa, conta, vínculos, sessões e auditoria separados. Agenda e inscrições existentes preservadas em documento transacionado na mesma base, evitando uma reconstrução dos módulos já aprovados.
- Sessão por cookie HttpOnly com token aleatório e verificador no banco; controle de permissão e primeiro acesso no servidor. Scrypt com sal para senhas; redefinição e bloqueio revogam sessões. Não se trata de autenticação simulada em localStorage.
- Cadastro manual/importação exclusivos da administração. Apenas dados fictícios: CPFs inválidos, nomes identificados como exemplo, e-mails @example.com e telefones de zeros. Não existe autocadastro público ou envio de e-mail.
- CSV/XLSX com limites, prévia e confirmação em transação. Matrícula textual e múltiplos vínculos. CPF imutável na edição. Redefinição gera temporária individual exibida uma vez.
- Este “V1.1” é o nome da solicitação atual de autenticação; não autoriza o credenciamento antes chamado V1.1 no roadmap.
- Infraestrutura de produção, base legal, retenção, backups, identidade institucional e segurança para dados reais continuam pendentes de homologação e autorização.

As entradas seguintes preservam decisões anteriores; em caso de divergência, prevalece esta seção e a especificação atual.

## Confirmado pelo usuário
- Ajuste posterior de 03/12/2026: ampliar a imagem principal e deixar a inicial temporariamente apenas com essa imagem e a logo da gerência abaixo; analisar as novas artes. Seções inferiores preservadas em componente separado e fora da renderização da home; novas artes aplicadas ao catálogo, sem novos módulos.
- Último ajuste de 03/12/2026: abertura sem botões, com a arte grande e centralizada. Cantos arredondados, sombra, GEFDP abaixo e cabeçalho menor preservados.
- Refinamento de 03/12/2026: imagem inteira com cantos arredondados e sombra (confirmado após esclarecer o termo “circular”), sem painel roxo adicional; botões à direita e texto menor no cabeçalho. Usada a versão atualizada da arte encontrada na pasta autorizada.
- Em 03/12/2026, refinada a abertura: logo das formações como imagem principal centralizada, com os botões dentro da imagem. A composição em duas colunas de 02/12 foi substituída; GEFDP abaixo preservada.
- Abertura com logo das formações e assinatura da GEFDP abaixo, seguindo o estilo do print do site Antes que Aconteça enviado em 02/12/2026. Aplicada composição com painel arredondado e fundo suave, preservando as cores das jornadas. A referência de estilo antes pendente foi recebida para esta alteração da página inicial.
- Uso das novas logos da GEFDP e das formações fornecidas em `Artes das Jornadas/` no protótipo local (02/12/2026). Somente os dois PNGs correspondentes foram incorporados aos ativos; publicação e homologação institucional continuam pendentes.
- Portal permanente com jornadas independentes e jornadas com atividades internas.
- Identidade própria do portal, com detalhes visuais por formação.
- Paleta inicial em DESIGN.md aprovada em 01/12/2026.
- Desenvolvimento incremental; começar pelo portal e inscrições e fortalecer demais pontos depois.
- Uso do Codex no VS Code para iniciar desenvolvimento.
- As artes adicionadas em `Artes das Jornadas/` orientam a identidade das jornadas (02/12/2026). Uma referência específica para o estilo geral do site será apresentada posteriormente.
- Anton e Montserrat indicadas para a tipografia do protótipo (02/12/2026). Aplicadas Anton Regular para títulos e Montserrat Regular/Bold para leitura e interface; homologação institucional permanece pendente.

## Proposto, sujeito a validação
Cadastro único, três ambientes (público, participante, administração), hierarquia programa/formação/edição/evento, stack Next.js/React/TypeScript/Tailwind, PostgreSQL/Supabase, regras de vagas e campos condicionais.

## Pendente
Infraestrutura/hospedagem, autenticação, listas oficiais GRE/município/escola, alternativas de formação e representação escolar, tipografia oficial, logotipos web aprovados, dados reais dos indicadores, formulários de avaliação, modelos de credenciamento e certificados. Nenhuma publicação autorizada.
