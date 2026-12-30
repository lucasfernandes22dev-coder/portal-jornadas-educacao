# Portal das Jornadas de Educação — SEE-PB

## Portal de Formações — 16/12/2026

O portal passa a reunir três categorias: Jornadas Formativas, Formação de Lideranças e Talk & Learn. Cada evento pertence a uma formação do catálogo `src/data/formations.ts`. A home abre com os eventos de inscrições abertas ou, sem nenhum, com a abertura da Jornada Formativa Educação sem Barreiras, seguida das seções institucionais das Jornadas. **Como Funciona** reúne as três categorias e, na aba Jornadas Formativas, as Temáticas Transversais; cada formação tem página própria em `/formacoes/<id>`, a agenda é organizada por categoria e o login devolve o participante ao evento escolhido. Os conteúdos institucionais entram em `src/data/institutional/index.ts`. A antiga Gestão de Jornadas chama-se **Gestão de Formações**, no mesmo endereço; use **Criar novo evento**. Onde os textos abaixo divergirem, vale esta seção. [Especificação](docs/ESPECIFICACAO_REESTRUTURACAO_FORMACOES.md) e [andamento](docs/ROADMAP.md). Os textos, números, fotos e materiais das Jornadas Formativas, exibidos na home e em Como Funciona, ficam em `src/data/institutional/jornadas.ts`; lista vazia mantém a seção oculta.

As cores do portal acompanham a jornada: as do evento aberto exibido na home ou, sem inscrições abertas, as do selo escolhido na abertura. Variáveis em `src/app/portal-theme.css` e regras em `src/lib/portal-theme.ts`.

O **Mapa de Alcance** da home usa a planilha de `Dados das Formações/` (fora do Git). Depois de alterá-la, rode `node scripts/gerar-mapa-escolas.mjs` com internet, pois o contorno dos municípios vem do IBGE.

A **Escola Sustentável** tem página própria completa em `/formacoes/sustentavel`, modelo para as demais jornadas. Edite textos, edições, resultados, fotos e materiais em `src/data/institutional/formations/sustentavel.ts`; ano ou bloco sem informação fica oculto. A **Minha Escola é Antirracista** segue o mesmo modelo em `/formacoes/antirracista`, com o conteúdo em `antirracista.ts`, na mesma pasta, e a **Prevenção e Enfrentamento à Violência Contra a Mulher**, em `/formacoes/mulher`, com `mulher.ts`. Arquivos para baixar ficam em `public/materiais/`.

## Segurança, desempenho e pacote visual 1 — 14/12/2026

Na branch `melhorias/seguranca-desempenho-visual` (sem commit, aguardando aprovação): limites de login que não bloqueiam o portal inteiro, CSP/Permissions-Policy, proteções condicionadas a `PORTAL_ORIGIN` para uma futura implantação, ocupação pública agregada sem dados pessoais, cache das artes publicadas e botões em pílula/títulos em caixa alta/texto arroxeado. O uso local e as contas de teste abaixo não mudam. Variáveis novas e opcionais: `PORTAL_CLIENT_IP_HEADER` (cabeçalho do proxy confiável com o IP do cliente). Detalhes em [CHANGELOG](docs/CHANGELOG.md) e [DESIGN](docs/DESIGN.md).

## Capas, abas e palestrantes — V1.4

A capa principal agora é compartilhada entre Eventos, Gestão de Jornadas e Minhas Inscrições, com a arte original aprovada da temática quando não há personalização. Basta substituir/
restaurar **Capa do evento** uma vez em Identidade Visual; o banner interno continua independente.

Editar evento abre em **Informações gerais**, com quatro abas: Informações gerais, Identidade Visual, Programação e Palestrantes e Equipe. Os dados não salvos permanecem ao alternar; salvar valida também as abas fechadas e indica pendências. Editar inscrição continua separado.

Palestrantes têm nome e função/cargo obrigatórios, instituição/minibiografia/foto opcionais, ordenação e prévia. Fotos privadas PNG/JPG/WebP usam o mesmo processamento seguro das artes; recomendação 800 × 1000 px, com ajuste visual de enquadramento sem distorção. No detalhe público, cartões temáticos aparecem quando há palestrantes; o botão de inscrição fica junto do título e os dados do evento permanecem em um resumo compacto. Não há fotos de demonstração adicionadas à base principal. [Operação e limites](docs/IMPLEMENTACAO_V1_4.md), [comparação de desempenho desta revisão](docs/DESEMPENHO_CAPAS_PALESTRANTES_V1_4.md) e [validação](docs/VALIDACAO.md). Git aguarda aprovação.

## Refinamento V1.4 — 14/12/2026

Cartões com capa, temática, ano, publicação, situação das inscrições e ocupação calculada dos registros existentes. Filtros administrativos compactos; ações Editar evento, Editar inscrição, Visualizar, Inscritos e Mais opções. A gestão de inscritos existente é reutilizada. O carregamento inicial contém somente resumos; editores/dados são carregados ao abrir, e salvar atualiza o cartão correspondente. Artes enviadas nas novas janelas só são aplicadas à edição ao salvar.

Administrador e supervisor configuram exibição/obrigatoriedade dos dados institucionais somente para leitura, seis tipos de pergunta complementar, orientações e confirmação por jornada. Respostas pertencem à inscrição e preservam a pergunta/alternativas originais. Cadastro institucional, vagas, cancelamento, reinscrição, permissões e auditoria permanecem protegidos no servidor. [Operação e limites](docs/IMPLEMENTACAO_V1_4.md), [medições reais de desempenho](docs/DESEMPENHO_V1_4.md) e [validação](docs/VALIDACAO.md). Commit/push pendentes de aprovação.

## V1.4 — Gestão de Jornadas

Abra **Gestão de Jornadas** no menu administrativo. Administrador e supervisor podem criar edições a partir das quatro temáticas, salvar rascunhos, configurar dados/programação/vagas, personalizar artes e cores, pré-visualizar, publicar, encerrar, arquivar e duplicar. Exclusão definitiva é exclusiva do administrador e bloqueada com qualquer registro associado. As demais restrições do supervisor permanecem.

Gestão em cartões responsivos, com criação compacta (modelo, título e ano) e duas janelas independentes: **Editar evento** (informações públicas, programação e identidade) e **Editar inscrição** (vagas, elegibilidade, campos institucionais e perguntas). Rascunhos incompletos ficam fora da agenda. A prévia da inscrição mostra as alterações ainda não salvas, sem criar inscrições; a prévia completa da edição usa a versão salva. Duplicações começam em rascunho sem inscrições/histórico/certificados. Vínculos profissionais opcionais não impedem inscrição sem restrição específica; dados institucionais continuam somente para leitura pelo participante. Home e quatro jornadas legadas preservadas.

Uploads JPG/PNG/WebP até 5 MiB, validados no servidor e normalizados em WebP, em `.local/jornadas-artes` (ou `PORTAL_UPLOADS_PATH` privado). Não enviar uploads, banco ou backups ao Git. Para backup/restauração, incluir banco e arquivos juntos. [Guia de operação, dimensões e decisões da V1.4](docs/IMPLEMENTACAO_V1_4.md). [Permissões atuais](docs/PERMISSOES.md).

Execução e credenciais locais continuam abaixo. Após atualizar dependências, execute `npm.cmd ci` com o ambiente Node 24. A migração local é automática, aditiva e idempotente. Use **Criar nova jornada → completar Editar evento/Editar inscrição → pré-visualizar → publicar**, sempre com dados sintéticos. Para testar, execute lint, tipos, testes unitários, E2E e build conforme os comandos deste README. Testes usam bases/arquivos isolados. O envio da V1.4 ao GitHub aguarda aprovação.

Versionamento privado no GitHub autorizado em 03/12/2026, com confirmação do manifesto e do primeiro commit/push. Repositório: [portal-jornadas-educacao](https://github.com/lucasfernandes22dev-coder/portal-jornadas-educacao), branch `main`. Isso não publica o site. Consulte o [procedimento e exclusões](docs/PUBLICACAO_GITHUB.md) e os [arquivos aprovados](docs/ARQUIVOS_PARA_GITHUB.md). Senhas pessoais, tokens, arquivos de ambiente, bases locais e referências privadas ficam fora; permanecem somente os exemplos fictícios explicitamente aprovados.

Aplicação local em Next.js, React, TypeScript e Tailwind. Em 03/12/2026, a pedido do usuário, foi restaurada a abertura original com “Aprender juntos” e os quatro selos, seções e rodapé. As alterações de imagem grande foram revertidas. Paleta aprovada e fontes locais Anton/Montserrat preservadas.

A V1.1 acrescenta autenticação e gestão de participantes, conforme [especificação recebida](docs/ESPECIFICACAO_V1_1.md). Contas, vínculos, sessões e inscrições agora são guardados no servidor em SQLite local. **Use somente dados fictícios. Não há publicação institucional, banco externo ou envio de e-mails.**

A [V1.2](docs/ESPECIFICACAO_V1_2.md) organiza a administração e amplia o cadastro/importação institucional: somente nome, CPF, e-mail e INEP são obrigatórios. INEP, função e componente curricular pertencem ao vínculo profissional. O modelo Excel vazio pode ser baixado em Importar Base; a prévia classifica os registros sem gravar, e a confirmação importa apenas os válidos. Consulte as [regras e limites atuais](docs/AUTENTICACAO.md).

A [V1.3](docs/ESPECIFICACAO_V1_3.md) acrescenta Supervisor e Gestão de Colaboradores, reutilizando a autenticação. A [matriz de permissões](docs/PERMISSOES.md) centraliza os acessos e explica a separação entre credencial, vínculo participante e vínculo de colaborador. Não há novos módulos de credenciamento, avaliações, relatórios ou certificados.

## Abrir pelo ícone da Área de Trabalho

Dê dois cliques em **Portal das Jornadas**. O atalho executa `scripts/abrir-portal.cmd`, encontra o Node instalado/portátil, inicia o código em desenvolvimento em **http://127.0.0.1:3000** e abre o navegador. Uma execução já existente é reutilizada.

Mantenha a janela do servidor aberta; pode minimizá-la. Para encerrar, pressione `Ctrl+C` ou feche essa janela. Fechar somente o navegador não encerra o servidor. O atalho continua válido enquanto a pasta e o Node permanecerem nos mesmos locais. Se a página já estiver aberta, use `Ctrl+F5` para atualizar.

## Executar pelo terminal

Requer Node.js 24. Neste computador há uma instalação portátil em `%LOCALAPPDATA%/PortalJornadas/node/node-v24.23.0-win-x64`, sem alteração do PATH global.

```powershell
. ./scripts/ambiente.ps1
npm.cmd ci
npm.cmd run dev
```

`npm.cmd ci` é necessário na primeira instalação ou após mudanças no lockfile. O servidor escuta somente em loopback. Se a política do PowerShell impedir o script, neste computador:

```powershell
$env:PATH = "$env:LOCALAPPDATA/PortalJornadas/node/node-v24.23.0-win-x64;$env:PATH"
$env:NEXT_TELEMETRY_DISABLED = '1'
npm.cmd run dev
```

Para produção **local**, encerre o desenvolvimento e use `npm.cmd run build` e `npm.cmd run start`. Não execute build e desenvolvimento simultaneamente sobre `.next`.

## Testar os acessos

| Ambiente | Endereço | CPF fictício | Senha inicial |
|---|---|---|---|
| Participante | `/entrar` | `00000000000` | `Participante@2026!` |
| Outro participante | `/entrar` | `00000000001` | `Participante@2026!` |
| Administração | `/admin/entrar` | `99999999999` | `AdminLocal@2026!` |

Credenciais públicas exclusivas da base de exemplo; CPFs inválidos deliberadamente. Não use uma senha pessoal real. No primeiro acesso do participante, crie uma senha diferente com pelo menos 15 caracteres; após salvar, o sistema abre diretamente **Meu perfil** (`/participante/perfil`). Não há confirmação/complementação cadastral obrigatória. O aviso local de privacidade continua disponível no perfil, sem bloquear o acesso.

Após trocar a senha inicial, use a nova senha. Se esquecê-la, entre na administração, abra Gestão de participantes e gere uma nova temporária. Senhas pessoais anteriores não podem ser consultadas. Para testar os dois perfis ao mesmo tempo, use navegadores/perfis separados.

Administradores e supervisores utilizam **`/admin/entrar`**: o servidor identifica o papel cadastrado e abre Gestão de Participantes após a troca obrigatória. Para cadastrar a equipe, entre como administrador e use **Colaboradores → Novo colaborador**. Obrigatórios: nome, CPF, e-mail e perfil; telefone, setor e função na equipe são opcionais. Não é exigido vínculo escolar. Novas contas recebem senha temporária individual; a base principal não recebe um supervisor fixo automaticamente. Os testes criam somente colaboradores sintéticos em bancos isolados.

Se o CPF já for de participante, a credencial é reutilizada sem alterar o cadastro institucional: o colaborador usa sua senha vigente e precisa trocá-la. O mesmo vale ao habilitar manualmente cadastro participante para um colaborador existente. Senha é compartilhada entre esses acessos, enquanto dados profissionais/contatos operacionais e permissões são separados. Alteração de perfil ou situação revoga sessões; desativar o acesso de colaborador não desativa automaticamente seu vínculo participante. Detalhes em [PERMISSOES.md](docs/PERMISSOES.md).

## Funcionalidades

- Público: início “Aprender juntos”, quatro jornadas e agenda diretamente em cartões e sem filtros; detalhes e estados aberto, lotado, encerrado e vazio. A edição histórica fictícia adicional de paz permanece nos dados e nas inscrições, oculta da listagem pública por ID; a base inicial apresenta um cartão de cada uma das quatro temáticas oficiais, inclusive após reinício/restauração. Menu na ordem Início, Sobre o portal e Eventos, com acesso do participante ao final. Parâmetros antigos de filtro na URL não restringem a agenda. Formações saiu dos menus e atalhos públicos; catálogo, dados e identidades continuam preservados internamente. A chamada “Conhecer as jornadas” leva à seção existente da home. Filtros GRE/município/escola e demais filtros administrativos permanecem nos cadastros e na administração, conforme a função de cada tela.

- Participante: três páginas principais, **Meu perfil** (entrada padrão, dados institucionais e múltiplos vínculos somente para consulta), **Minhas Inscrições** e **Meus Certificados**. Alterar senha e Sair ficam abaixo do menu. Inscrições e participações não canceladas mantêm a organização por ano: 2025/2026/2027 e outros anos encontrados nos registros, com ano atual selecionado quando disponível. Meus Certificados mantém o estado vazio e seus espaçamentos, sem ícone no conteúdo, filtros, indicadores ou downloads; a entrada no menu continua. Cadastro e vínculos são alterados exclusivamente pela administração; ações diretas de edição pelo participante são recusadas no servidor.
- Cabeçalho autenticado: após a troca obrigatória, participante recebe avatar e nome da conta, com Meus dados, Minhas inscrições, Meus certificados e Sair. Administrador reutiliza o componente com identificação administrativa e Gestão de Jornadas, Gestão de Participantes, Colaboradores, Importar Base, Alterar senha e Sair; supervisor tem identificação própria, Gestão de Jornadas, Gestão de Participantes, Alterar senha e Sair. A sessão do servidor mantém o perfil nas páginas públicas. Logout do cabeçalho retorna à home. Visitantes e contas pendentes conservam o acesso genérico. Sem fotos, upload ou dados de contato no cabeçalho; em celulares estreitos o acionador é compacto, mantendo nome acessível e completo no menu.
- Administração: login abre `/admin/participantes`; `/admin` redireciona para esse destino. Menu administrativo com gestão de jornadas, participantes, colaboradores, importação, senha e saída. Busca por nome/CPF/matrícula, filtros GRE/escola/situação (incluindo valores importados), cadastro manual, edição, redefinição de senha, bloqueio/desbloqueio e último acesso preservados; supervisor acessa somente consulta. Lista paginada em 50 itens. Logs não são exibidos na interface; auditoria permanece no banco. Gestão de eventos/oficinas/inscrições/CSV preservada internamente em `/admin/eventos`, protegida e sem entrada no menu, com permissões específicas por perfil.
- Importação: modelo Excel com Participantes/Instruções e 15 colunas; CPF/INEP/matrícula como texto. CSV UTF-8/XLSX até 5 MB, 10.000 linhas na prévia, 1.000 novas contas por confirmação e 50 vínculos por pessoa. Categorias exclusivas, relatório Excel, confirmação explícita, conflitos sem sobrescrita, múltiplos vínculos e conta única por CPF. Prévia temporária por administrador, expira em 15 minutos ou reinício. Detalhes em [AUTENTICACAO.md](docs/AUTENTICACAO.md).
- Servidor: hashes de senha, sessão em cookie HttpOnly, etapas obrigatórias, verificação de perfil/titularidade, limite de tentativas, revogação de sessões e auditoria. Nenhuma autorização depende de localStorage ou de esconder botões.

Na V1.4, Gestão de Jornadas é adicionada aos menus de administrador e supervisor. As restrições de consulta do supervisor em participantes e de bloqueio de importação/colaboradores permanecem. A gestão antiga /admin/eventos continua interna, sem menu; criação agora resulta em rascunho e a edição personalizada usa a nova gestão. A restauração permanece exclusiva do administrador.

Colaboradores oferece contagens reais, pesquisa por nome/CPF/e-mail, filtros por perfil/situação, consulta, edição, mudança de perfil, redefinição de senha de terceiros e ativação/desativação, sem logs na interface. O último administrador ativo não pode ser desativado ou rebaixado, inclusive em operações concorrentes. A importação continua criando somente participantes e não habilita automaticamente CPF que só possua acesso de colaborador.

A home não exibe mais o bloco “Agenda formativa · Exemplos” com os cartões de próximos eventos. As jornadas são seguidas diretamente por Sobre o portal; as demais seções permanecem. A agenda completa continua em `/eventos`, acessível pelo menu e por “Explorar eventos”. Essa remoção não muda o gerenciamento dos eventos.

As inscrições usam a pessoa autenticada e um vínculo dela, validado no servidor. A matrícula e o snapshot profissional são preservados na inscrição. Contas e inscrições **persistem ao recarregar e reiniciar**. A opção administrativa “Restaurar demonstração” restaura somente exemplos sem vínculos, preservando edições personalizadas, todas as inscrições e eventos com histórico associado.

Minhas Inscrições admite registros históricos sem inscrição no portal, vinculados à pessoa ou ao CPF normalizado, sem substituir as informações originais pelo cadastro atual. Não se deduz participação a partir de inscrição ou data. Após cancelamento confirmado no servidor, o cartão desaparece imediatamente e continua oculto ao recarregar; o registro e a auditoria permanecem no banco e acessíveis à administração. A vaga e a oficina são liberadas. Uma nova inscrição gera outro registro e reapresenta o cartão se as regras de vagas, vínculo e período permitirem; somente uma inscrição ativa por pessoa/evento é aceita em transação.

**Meus Certificados** (`/participante/certificados`) apresenta **“Nenhum certificado disponível”**. Certificação não aparece em Minhas Inscrições. Downloads, importação e emissão não estão disponíveis nesta etapa; o endpoint de download anterior está inativo, preservando a autenticação e retornando 404, sem ler arquivos. Modelos/metadados antigos permanecem preservados. Esta revisão substitui a central unificada descrita na [especificação anterior](docs/ESPECIFICACAO_CENTRAL_PARTICIPANTE.md).

## Base e estrutura

`.local/portal.sqlite` é criada automaticamente e ignorada pelo Git. Contém somente exemplos. Tokens de sessão e senhas não são armazenados em texto puro. Dados de cadastro e vínculos não recebem criptografia de banco; produção não foi autorizada nem homologada.

Históricos e metadados de certificados usam as duas tabelas existentes; contas, inscrições, vínculos e auditoria são preservados. Arquivos privados continuam fora de `public/` e do Git. Não existe interface de importação histórica, envio ou emissão, e nenhum documento é disponibilizado nesta etapa.

```text
src/app/           páginas públicas, acessos, áreas protegidas e APIs
src/components/    componentes reutilizáveis e interfaces dos módulos
src/server/        SQLite, autenticação, sessões, auditoria e importação
src/lib/           schemas, tipos, cliente de API e regras de domínio
src/data/          exemplos institucionais, eventos e perfis fictícios
src/assets/        ativos especificamente autorizados pelo usuário
src/app/fonts/     fontes locais, licenças e procedência
scripts/           lançador, ambiente e restauração da base isolada de testes
tests/             regras, segurança, navegação e acessibilidade automatizada
docs/              requisitos, decisões, implementação e resultados
referencias/       referências privadas, somente análise
Artes das Jornadas/ originais fornecidos; preservados e ignorados pelo Git
```

As artes JPG novas permanecem preservadas para consulta, sem substituir a abertura original restaurada. PDFs/AI e referências privadas não foram publicados nem enviados a serviços externos. O primeiro envio do código ao GitHub privado foi concluído. Em 04/12/2026, o usuário autorizou novo commit e push de todas as revisões locais de navegação/tipografia, home, cadastro institucional, páginas do participante e quatro jornadas. Isso mantém o repositório privado e as exclusões de dados/segredos, sem publicar o site. Consulte o estado exato com os comandos de PUBLICACAO_GITHUB.md.

A tipografia é centralizada em `src/app/globals.css`: Anton 400 nativa nos títulos principais, banners e números; Montserrat 700 em subtítulos, botões, menus e destaques; Montserrat 400 nos textos, formulários e tabelas. Fontes locais existentes, sem negrito artificial ou famílias adicionais. Dados anteriores preservados por migrações aditivas. Regras de vagas, cancelamento e duplicidade preservadas; elegibilidade opcional conforme a V1.4. A confirmação cadastral histórica não condiciona mais o acesso; a troca obrigatória de senha continua aplicada no servidor.

## Verificar

```powershell
npm.cmd run lint
npm.cmd test
npx.cmd playwright install chromium
npm.cmd run test:e2e
npm.cmd run build
npm.cmd run typecheck
```

Encerre o servidor de desenvolvimento antes de E2E/build. O teste de navegador inicia seu servidor em `127.0.0.1:3100` e usa **`.local/e2e.sqlite` isolada**, restaurada antes de cada cenário. Não modifica contas ou senhas da base de uso local. O Chromium só precisa ser instalado inicialmente ou após atualização do Playwright. Capturas em `tmp/` e rastros em `test-results/`, ignorados pelo Git.

Testes de domínio e conta cobrem vagas, duplicidade, oficinas, snapshots, CSV, hashes, expiração/revogação de sessão, permissões e transações. Testes de navegador cobrem menu de três páginas, anos dinâmicos, isolamento, cancelamento sem cartão, vaga/oficina liberadas, reinscrição, concorrência sem duplicidade, histórico administrativo, certificados vazios e endpoint inativo, inclusive com metadados antigos na base E2E. Também percorrem agenda sem filtros, cartões/detalhes, gestão administrativa, importação, bloqueios e limites de login. Resultados reais e limites em [VALIDACAO.md](docs/VALIDACAO.md).

## Limites

Datas dos exemplos legados usam referência fixa em **01/12/2026** para manter a reprodução até edição explícita do calendário. Novas edições usam data e horário reais de Brasília/Fortaleza. Listas institucionais são fictícias. A ciência do aviso não substitui a definição institucional da política de privacidade e da base legal.

O backend local valida autenticação e permissões de fato, mas esta entrega **não é uma liberação de segurança para produção**. Permanecem pendentes HTTPS, gestão de credenciais e segredos, homologação, infraestrutura, backups, retenção, política institucional, revisão independente e proteção contra abuso em rede. O cookie Secure pode ser habilitado com HTTPS; no HTTP de loopback o padrão é desabilitado. Não publique as contas de teste.

Não implementados credenciamento, QR Code, controle de presença, avaliações, geração/validação de autenticidade de certificados, importação histórica administrativa ou e-mails. Meus Certificados é somente visual; o download anteriormente preparado foi desativado nesta revisão. O histórico não inventa participação efetiva ou resultados institucionais.

Documentação detalhada de rotas, arquivos, segurança, importação e testes dos perfis: [AUTENTICACAO.md](docs/AUTENTICACAO.md).

Inventário da entrega: [arquivos criados e modificados](docs/ARQUIVOS_V1_1.md).
