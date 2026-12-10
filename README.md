# Portal das Jornadas de Educação — SEE-PB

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
- Cabeçalho autenticado: após a troca obrigatória, participante recebe avatar e nome da conta, com Meus dados, Minhas inscrições, Meus certificados e Sair. Administrador reutiliza o componente com identificação administrativa e Gestão de Participantes, Colaboradores, Importar Base, Alterar senha e Sair; supervisor tem identificação própria, Gestão de Participantes, Alterar senha e Sair. A sessão do servidor mantém o perfil nas páginas públicas. Logout do cabeçalho retorna à home. Visitantes e contas pendentes conservam o acesso genérico. Sem fotos, upload ou dados de contato no cabeçalho; em celulares estreitos o acionador é compacto, mantendo nome acessível e completo no menu.
- Administração: login abre `/admin/participantes`; `/admin` redireciona para esse destino. Menu administrativo com gestão de participantes, colaboradores, importação, senha e saída. Busca por nome/CPF/matrícula, filtros GRE/escola/situação (incluindo valores importados), cadastro manual, edição, redefinição de senha, bloqueio/desbloqueio e último acesso preservados; supervisor acessa somente consulta. Lista paginada em 50 itens. Logs não são exibidos na interface; auditoria permanece no banco. Gestão de eventos/oficinas/inscrições/CSV preservada internamente em `/admin/eventos`, protegida e sem entrada no menu, com permissões específicas por perfil.
- Importação: modelo Excel com Participantes/Instruções e 15 colunas; CPF/INEP/matrícula como texto. CSV UTF-8/XLSX até 5 MB, 10.000 linhas na prévia, 1.000 novas contas por confirmação e 50 vínculos por pessoa. Categorias exclusivas, relatório Excel, confirmação explícita, conflitos sem sobrescrita, múltiplos vínculos e conta única por CPF. Prévia temporária por administrador, expira em 15 minutos ou reinício. Detalhes em [AUTENTICACAO.md](docs/AUTENTICACAO.md).
- Servidor: hashes de senha, sessão em cookie HttpOnly, etapas obrigatórias, verificação de perfil/titularidade, limite de tentativas, revogação de sessões e auditoria. Nenhuma autorização depende de localStorage ou de esconder botões.

Na V1.3, o menu administrativo passa a **Gestão de Participantes, Colaboradores, Importar Base, Alterar senha e Sair**. Supervisor vê apenas **Gestão de Participantes** (consulta), **Alterar senha e Sair**, sem botões de cadastro/edição/reset/bloqueio e sem importação ou colaboradores. As mesmas restrições são aplicadas nas APIs. A gestão interna `/admin/eventos` permite ao supervisor consultar/editar eventos existentes e gerenciar cancelamentos, sem criar/restaurar eventos; continua fora dos menus. Nenhuma aba de Eventos e Inscrições foi reintroduzida.

Colaboradores oferece contagens reais, pesquisa por nome/CPF/e-mail, filtros por perfil/situação, consulta, edição, mudança de perfil, redefinição de senha de terceiros e ativação/desativação, sem logs na interface. O último administrador ativo não pode ser desativado ou rebaixado, inclusive em operações concorrentes. A importação continua criando somente participantes e não habilita automaticamente CPF que só possua acesso de colaborador.

A home não exibe mais o bloco “Agenda formativa · Exemplos” com os cartões de próximos eventos. As jornadas são seguidas diretamente por Sobre o portal; as demais seções permanecem. A agenda completa continua em `/eventos`, acessível pelo menu e por “Explorar eventos”. Essa remoção não muda o gerenciamento dos eventos.

As inscrições usam a pessoa autenticada e um vínculo dela, validado no servidor. A matrícula e o snapshot profissional são preservados na inscrição. Contas e inscrições **persistem ao recarregar e reiniciar**. A opção administrativa “Restaurar demonstração” restaura somente eventos e inscrições de exemplo.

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

A tipografia é centralizada em `src/app/globals.css`: Anton 400 nativa nos títulos principais, banners e números; Montserrat 700 em subtítulos, botões, menus e destaques; Montserrat 400 nos textos, formulários e tabelas. Fontes locais existentes, sem negrito artificial ou famílias adicionais. Estrutura do banco e regras de inscrição preservadas. A confirmação cadastral histórica não condiciona mais o acesso; a troca obrigatória de senha continua aplicada no servidor.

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

Datas dos eventos usam referência fixa em **01/12/2026** para manter os exemplos reproduzíveis. Listas institucionais são fictícias. A ciência do aviso não substitui a definição institucional da política de privacidade e da base legal.

O backend local valida autenticação e permissões de fato, mas esta entrega **não é uma liberação de segurança para produção**. Permanecem pendentes HTTPS, gestão de credenciais e segredos, homologação, infraestrutura, backups, retenção, política institucional, revisão independente e proteção contra abuso em rede. O cookie Secure pode ser habilitado com HTTPS; no HTTP de loopback o padrão é desabilitado. Não publique as contas de teste.

Não implementados credenciamento, QR Code, controle de presença, avaliações, geração/validação de autenticidade de certificados, importação histórica administrativa ou e-mails. Meus Certificados é somente visual; o download anteriormente preparado foi desativado nesta revisão. O histórico não inventa participação efetiva ou resultados institucionais.

Documentação detalhada de rotas, arquivos, segurança, importação e testes dos perfis: [AUTENTICACAO.md](docs/AUTENTICACAO.md).

Inventário da entrega: [arquivos criados e modificados](docs/ARQUIVOS_V1_1.md).
