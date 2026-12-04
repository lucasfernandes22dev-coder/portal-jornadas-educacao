# Autenticação e gestão de participantes — V1.1 local

Implementação solicitada em 03/12/2026. A especificação original está em ESPECIFICACAO_V1_1.md. Esta entrega implementa autenticação no servidor e persistência local; não é somente uma interface de login nem usa localStorage como segurança. Continua sendo um ambiente de desenvolvimento exclusivo para dados fictícios, sem publicação autorizada.

**Revisão vigente — páginas separadas (04/12/2026):** Meu perfil é a entrada padrão e reúne dados/vínculos somente para leitura. O menu principal tem Meu perfil, Minhas Inscrições e Meus Certificados. A confirmação/complementação cadastral continua removida; a troca obrigatória de senha permanece. Minhas Inscrições mostra somente registros não cancelados. Meus Certificados é apenas visual, sem downloads. As especificações originais ficam como registro histórico; este guia descreve o fluxo atualizado solicitado pelo usuário.

## Executar

Requer Node.js 24 e dependências do lockfile. O atalho da Área de Trabalho continua funcionando. No PowerShell do projeto:

```powershell
. ./scripts/ambiente.ps1
npm.cmd ci
npm.cmd run dev
```

Abra http://127.0.0.1:3000. A base SQLite `.local/portal.sqlite` é criada automaticamente no primeiro acesso ao servidor de contas. Não há banco externo, serviço de e-mail ou instalação global nova. A pasta `.local/` é ignorada pelo Git e não é servida pelo site.

## Contas iniciais de teste

| Ambiente | CPF fictício e inválido | Senha inicial |
|---|---|---|
| Participante | `00000000000` | `Participante@2026!` |
| Outro participante, para testar isolamento | `00000000001` | `Participante@2026!` |
| Administrador local | `99999999999` | `AdminLocal@2026!` |

Essas credenciais públicas pertencem somente à base de exemplo. As senhas iniciais deixam de funcionar quando alteradas ou redefinidas. Não existe recuperação da senha pessoal; a administração gera uma nova temporária. Não reutilize uma senha pessoal real durante o teste. Para testar simultaneamente participante e administrador, use navegadores ou perfis separados, pois cada navegador mantém uma conta por sessão.

Participante: `/entrar`. Administrador: `/admin/entrar`. O administrador inicial já está liberado para gerenciar a base fictícia. Novas contas de participante são criadas pela administração ou importação, com senha temporária aleatória individual exibida uma única vez. Não há cadastro público.

## Primeiro acesso e sessão

1. Autenticar com CPF e senha temporária.
2. Criar e confirmar uma senha diferente da atual, com 15 a 128 caracteres. Espaços são permitidos.
3. A senha temporária é substituída por um novo hash, e sessões anteriores são revogadas.
4. Seguir diretamente para Meu perfil (`/participante/perfil`), sem formulário de conferência ou complementação cadastral. O endereço `/participante` também redireciona para essa página.
5. Consultar o aviso de privacidade disponível em Meu perfil. Ele é informativo: não exige edição, checkbox ou gravação de consentimento para liberar a conta. A política e a base legal institucionais continuam pendentes de validação.

O único bloqueio de primeiro acesso é a troca obrigatória de senha. Isso também vale depois de uma redefinição administrativa. Contas antigas com `confirmed=false` e `mustChange=false` acessam normalmente. A coluna histórica `confirmed` e seus valores foram preservados, sem migração, atualização em massa ou uso como autorização. Não se marca uma ciência de privacidade que o usuário não declarou.

As páginas e APIs verificam sessão, perfil e etapas obrigatórias no servidor. Conhecer uma URL ou alterar estado do navegador não libera acesso. O logout remove a sessão do servidor e o cookie. Trocas de senha e redefinições revogam todas as sessões; a troca pessoal cria uma nova sessão para o navegador atual. Bloqueio/desbloqueio também encerra sessões anteriores. A interface verifica validade novamente ao receber foco e periodicamente; as operações do servidor recusam sessões revogadas imediatamente.

## Rotas

| Rota | Acesso e finalidade |
|---|---|
| `/` | Abertura original restaurada: texto “Aprender juntos”, quatro selos, seções e rodapé |
| `/entrar` | Login do participante |
| `/participante` | Redireciona para Meu perfil |
| `/participante/alterar-senha` | Troca obrigatória ou voluntária da senha |
| `/participante/conferir-cadastro` | Endereço legado: redireciona para Meu perfil, respeitando login/troca obrigatória |
| `/participante/perfil` | Consulta dos dados pessoais e profissionais institucionais, sem formulário |
| `/participante/vinculos` | Legado: redireciona para Meu perfil, que apresenta todos os vínculos |
| `/participante/eventos` | Legado autenticado: redireciona para a agenda pública `/eventos` |
| `/participante/inscricoes` | Inscrições e participações próprias não canceladas, por ano, com gerenciamento/cancelamento confirmado |
| `/participante/certificados` | Estrutura visual: ícone, título Meus Certificados e mensagem Nenhum certificado disponível |
| `/participante/historico` | Legado: redireciona para Minhas Inscrições |
| `/participante/suporte` | Legado: redireciona para Meu perfil, com orientação institucional de suporte |
| `/admin/entrar` | Login administrativo separado |
| `/admin` | Gestão de eventos, oficinas e inscrições existente, agora autenticada |
| `/admin/participantes` | Busca por nome/CPF/matrícula, filtros, cadastro, edição, bloqueio, redefinição e auditoria |
| `/admin/importar` | Prévia e confirmação de importação CSV/XLSX |
| `/admin/alterar-senha` | Troca da senha administrativa |
| `/eventos/[id]/inscricao` | Inscrição com conta participante liberada e vínculo próprio |

As rotas públicas de catálogo, agenda e detalhes permanecem. `GET /api/portal` fornece agenda e ocupação sem identidade/vínculo de outros participantes. Registros completos só são retornados ao titular e à administração autorizada.

APIs: `GET/POST /api/acesso`, `GET/POST /api/portal`, `GET/POST /api/admin/participantes`. Operações mutáveis usam POST e verificam origem. A API de participantes também aceita multipart para a prévia do arquivo. Todas as operações administrativas verificam o perfil no servidor.

`GET /api/participante/registros` exige participante com sessão válida e troca obrigatória concluída; retorna apenas inscrições/participações próprias não canceladas e sem disponibilidade de certificados. Não aceita titular escolhido pelo cliente. Usa `no-store`; senhas, caminho físico e chave de armazenamento não aparecem no DTO. `GET /api/participante/certificados/[id]` é um endereço legado **inativo**, sem leitura de arquivos: após as mesmas proteções retorna sempre 404. Sem sessão retorna 401; perfil incorreto ou senha pendente recebe 403. Não existe botão de download nesta revisão.

### Inscrições, histórico e cancelamento

Minhas Inscrições oferece 2025, 2026 e 2027, acrescenta anos válidos encontrados nos registros e seleciona o ano atual de America/Fortaleza quando disponível. Data ausente/inválida fica em “Sem data”. Mantidos filtro de situação (sem opção Canceladas), consulta de atividades e cancelamento com confirmação das inscrições próprias. Certificação não é exibida nessa página.

Após o servidor confirmar o cancelamento, o cartão inteiro é retirado imediatamente do estado local, sem um segundo GET. Falhas preservam o cartão e mostram erro. A projeção do servidor também omite canceladas e históricos associados; recarregar não reapresenta cartões cancelados. O documento integral em `portal` e a auditoria `portal_cancel` continuam conservados para administração. Somente status inscrito ocupa vaga/oficina ou bloqueia duplicidade. Nova inscrição gera outro registro, validando período, vagas e vínculo próprio, e reapresenta o cartão. Verificação/gravação transacionais existentes impedem duas ativas para a mesma pessoa/evento, inclusive com requisições concorrentes. Sem exclusão de registros ou mudanças nas regras de elegibilidade.

`participant_history` admite registro sem inscrição, com metadados originais de jornada/edição/data/local, participação explícita e snapshot profissional preservado. A consulta usa `personId` próprio ou, na ausência dele, CPF normalizado igual ao da sessão. Uma associação explícita a outra pessoa não é substituída pelo CPF. Um histórico associado a inscrição própria é projetado uma só vez, mantendo snapshot/atividades da inscrição. O esquema de eventos atual não informa edição: nesses registros a interface mostra “Não informado”.

`participant_certificates` e seus metadados associados ao histórico continuam preservados, assim como os arquivos privados fora de `public/` e do Git. O auxiliar interno anterior de resolução de arquivo ainda valida chave opaca PDF, caminho real contido no diretório e limite de 20 MiB, mas **não é usado para disponibilizar documentos** nesta etapa. A API não abre arquivos nem gera auditoria de download; logs anteriores não são removidos.

Meus Certificados apresenta somente ícone e mensagem “Nenhum certificado disponível”, inclusive se já houver metadados antigos. Sem anos, filtros, formulários, indicadores ou documentos fictícios. Importação, upload, geração, emissão, organização anual e download dependem de nova solicitação. A disponibilidade funcional anterior foi desativada para cumprir o escopo atual. Inscrição e data passada continuam sem confirmar presença automaticamente.

### Permissões cadastrais

- Participante autenticado: consulta a própria conta/vínculos por `GET /api/acesso`; altera somente a própria senha por `POST /api/acesso` com `action=password`, além de login/logout.
- As ações legadas `profile`, `links` e `confirm` em `POST /api/acesso` retornam HTTP 403 para uma sessão autenticada, antes de qualquer gravação. Não aceitam criação, edição ou exclusão de vínculo, nem alterações pessoais, mesmo com IDs próprios, `role=admin` no corpo ou campos adicionais. Sem sessão, o retorno é HTTP 401.
- A edição institucional continua exclusivamente em `POST /api/admin/participantes`, com sessão administrativa autorizada e validações existentes. Um participante recebe HTTP 403 nessa API.
- Alterações de nome, CPF, e-mail, telefone, matrícula, instituição, formação ou outros campos importados não são oferecidas ao participante. A administração mantém as operações já disponíveis; a restrição de CPF imutável na edição existente permanece.
- Inscrições continuam permitindo escolher um vínculo próprio já cadastrado. O servidor valida titularidade e copia matrícula/GRE/município/escola/representação para o snapshot. Isso não altera o cadastro institucional.

Meu perfil usa cartões e listas de definição para separar dados pessoais e profissionais; vínculos múltiplos recebem cartões de consulta. Ausência de conteúdo resulta em “Não informado”, sem substituir por informações fictícias. A mensagem de gestão pela Secretaria e orientação para suporte é exibida de forma discreta. Não há sistema de solicitações cadastrais.

Código INEP, função e componente curricular ainda não têm colunas na base local V1.1; aparecem como “Não informado”. Não são inferidos da representação escolar nem de outra informação. Não foram adicionadas colunas, dados ou um novo fluxo de importação para esses campos nesta revisão.

## Dados e vínculos

Tabelas separadas de pessoas (CPF normalizado único), contas, vínculos, sessões, tentativas de login e auditoria. Eventos/inscrições existentes são mantidos em um documento de estado transacionado na mesma base local. Inscrições novas guardam o identificador do vínculo e a matrícula, além do snapshot institucional. O servidor escolhe os dados do vínculo pertencente à pessoa, independentemente dos valores enviados pelo cliente. Mudanças cadastrais futuras não reescrevem snapshots anteriores.

Contas e inscrições persistem após recarregar, fechar a aba e reiniciar o servidor. A opção administrativa “Restaurar demonstração” restaura os exemplos de eventos/inscrições; não apaga contas, vínculos ou senhas. O perfil inicial antigo e demais valores da base são dados explicitamente fictícios.

Esta revisão não executa exclusão de registros, recriação de base ou limpeza de auditoria. Logs antigos de conferência/atualização continuam consultáveis pela administração. O status administrativo de acesso pendente agora se refere somente à troca de senha, sem falsa pendência de confirmação cadastral.

## Gestão administrativa e importação

Uma conta administrativa pode listar e consultar participantes, cadastrar manualmente, editar nome e contatos permitidos e gerenciar múltiplos vínculos. O CPF identifica a pessoa e não pode ser alterado pela edição. Não se oferecem ações administrativas sobre a conta administrativa inicial pela tela de participantes.

Redefinição de senha pede confirmação na interface, gera senha temporária aleatória, substitui o hash, revoga sessões e marca a troca obrigatória. A senha anterior nunca é retornada. A nova temporária aparece somente na resposta da operação e não em consultas futuras ou logs.

Importação inicial funcional: CSV UTF-8 com vírgula ou ponto e vírgula, ou Excel `.xlsx`, primeira planilha. Limites: 500 KB, 100 linhas, 20 colunas e 50 pessoas por lote. Arquivos XLSX recebem verificação inicial de expansão/tamanho; fórmulas são recusadas, não executadas. Não há suporte a `.xls`, macros, fórmulas, anexos ou planilhas institucionais reais nesta etapa.

Colunas obrigatórias: `nome;cpf;email;matricula;gre;cidade;escola`. Opcionais: `telefone;formacao;representacao;nacionalidade;genero`. CPF e matrícula devem estar como texto no Excel para preservar zeros. Telefones usam somente zeros; e-mail termina em `@example.com`; nomes contêm “Exemplo” ou “Fictício”; CPFs começam com `000`, com 11 dígitos e sem pretensão de validade fiscal.

Repetir CPF, nome e e-mail permite importar várias matrículas para uma pessoa. Divergências ou matrículas repetidas são rejeitadas. Contas existentes não são sobrescritas: usar edição individual. A prévia não grava; a confirmação revalida e grava o lote em transação, sem importação parcial. Senhas temporárias são geradas individualmente e exibidas uma vez.

## Proteções implementadas e limites

- Hash scrypt com sal aleatório de 16 bytes, N=131072, r=8, p=1; verificação com comparação de tamanho fixo. Senhas não são armazenadas em texto puro na base ou auditoria. A política longa foi escolhida para o ambiente local e pode ser refinada institucionalmente.
- Tokens aleatórios de 32 bytes; somente SHA-256 do token na base. Cookie host-only, HttpOnly, SameSite=Lax, caminho `/`. Sessão de até 8 horas e 30 minutos de inatividade, ambas verificadas no servidor.
- Cookie `Secure` configurável por `PORTAL_COOKIE_SECURE=true`. No HTTP de loopback, o padrão local é false. Produção exige HTTPS e configuração explícita, não autorizada nesta tarefa.
- Cinco falhas por CPF/perfil em 15 minutos, com limite global de 60 falhas. Mensagem igual para senha incorreta, CPF inexistente ou conta bloqueada. Limites persistem na base, não apenas na memória do processo.
- Perfil e titularidade verificados em cada operação; corpo validado no servidor; parâmetros SQLite vinculados; transações para alterações; respostas sensíveis com no-store. Origem das operações comparada ao Host de loopback ou `PORTAL_ORIGIN` explícito, sem confiar em forwarded headers.
- Logs registram ator, operação, alvo e data; não contêm senhas ou tokens. A interface mostra criação, atualização, último acesso, redefinições e alterações da conta.

As escolhas de armazenamento de senha e sessão seguem os critérios das referências [OWASP Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), [OWASP Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) e [Node.js Crypto](https://nodejs.org/docs/latest-v24.x/api/crypto.html). Isso não constitui certificação de segurança.

Pendências antes de dados reais ou publicação: autenticação institucional homologada, remoção das credenciais públicas iniciais e das restrições fictícias de forma controlada, HTTPS, gestão de segredos, perfis administrativos mais granulares, revisão independente de segurança, proteção contra abuso distribuído, política de expiração de senhas temporárias, privacidade/base legal, retenção, backups, recuperação administrativa, monitoramento e infraestrutura. SQLite local não foi apresentado como arquitetura institucional de produção.

Não implementados credenciamento, QR Code, controle de presença, avaliações, geração de certificados, importação histórica administrativa ou envio de e-mails. Certificados são somente uma página visual; download desativado. O histórico mostra inscrições e estados explícitos da base fictícia, sem resultados de participação inventados.

## Arquivos e validação

Inventário dos arquivos criados, modificados e removidos: [ARQUIVOS_V1_1.md](ARQUIVOS_V1_1.md).

Servidor em `src/server/`; schemas e tipos em `src/lib/account-*` e `portal-schema.ts`; rotas de API em `src/app/api/`. Componentes de acesso, perfil, vínculos, inscrições e gestão administrativa em `src/components/`. `PortalProvider` sincroniza a interface com a base do servidor; não autoriza operações por estado local.

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd run test:e2e
npm.cmd run build
npm.cmd run typecheck
```

Encerre o desenvolvimento antes do teste de navegador/build. O E2E usa a base isolada `.local/e2e.sqlite`, com restauração por `scripts/reset-test-db.ts`; o script recusa caminhos diferentes e exige modo de teste. Testes unitários de conta usam arquivos `.local/unit-*.sqlite`. Não apagam nem alteram a base de uso local. Resultados e limites observados estão em VALIDACAO.md.
