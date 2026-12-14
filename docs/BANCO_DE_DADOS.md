# Dados — implementação local e modelo futuro

## Fotografias e campos de palestrantes — 14/12/2026

Schema SQL permanece 4, sem nova migração ou tabela. Campos opcionais de journey.presenters: role, institution, photoId, photoPosition {x,y}. Nome/biography/ID e ordem do array permanecem. journey_assets armazena fotografia com slot presenter:<id>, mesmo armazenamento privado e limites. Referência só é aplicada ao salvar; validar eventId/slot antes de aceitar photoId. Duplicação remapeia pessoa técnica da edição e metadado da foto, sem criar registro em people/accounts. Nenhum participante, inscrição ou histórico é excluído ou regravado automaticamente. Snapshots de inscrições não são alterados pela atualização de capa. Backup inclui fotos, artes, miniaturas e banco; todos ignorados pelo Git.

## Refinamento V1.4 — 14/12/2026

Nenhuma migração SQL adicional: permanece user_version=4. Metadados opcionais no JSON existente: event.journey.registration (versão, regras de campos, perguntas e mensagens), registration.answers (resposta e snapshot original da pergunta/opções), formVersion e formSnapshot (campos/mensagens vigentes). Registros anteriores não são regravados na inicialização. Alterações posteriores da pergunta não apagam nem reinterpretam respostas antigas. O pedido não altera cadastro/importação ou seus quatro obrigatórios.

Uploads preparados ficam na journey_assets existente e privados até aplicação da referência; cancelar não modifica evento, mas mantém o arquivo/metadado para retenção. Miniaturas derivadas ficam no armazenamento privado. Backup inclui banco e arquivos. A projeção pública retorna explicitamente somente os campos já públicos das inscrições, sem answers/formSnapshot. Autorização/revisão e transações preservam integridade, cancelamentos e histórico.

## V1.4 — 10/12/2026

Migração V4 aditiva e idempotente em transação: `journey_assets` (ID opaco, evento, slot, chave privada, MIME, dimensões, bytes, autor e criação) e coluna nullable `participant_history.eventId` com índice. As colunas antigas, seus valores e o JSON `portal` não são regravados pela migração. Eventos continuam no documento existente; `event.journey` é metadado opcional por edição, criado somente em ação explícita de gestão. Ausência de metadado mantém o comportamento legado.

Temáticas/modelos originais ficam em código. A edição guarda publicação, revisão, calendário, campos gerais, equipe, elegibilidade e identidade. Arquivos em `.local/jornadas-artes` ou `PORTAL_UPLOADS_PATH` privado; duplicações usam novas referências sobre bytes imutáveis, sem copiar inscrições/participações/certificados. Backup deve incluir banco e arquivos. Uploads, SQLite e backups continuam fora do Git.

Publicação/edição/cancelamento/vagas são verificadas em transação, com revisão para ações da equipe e titularidade para inscrições. Cancelamentos não são apagados. Arquivamento altera somente publicação. Exclusão definitiva exige administrador sem nenhuma inscrição ou histórico/certificado associado, incluindo correspondência conservadora de históricos antigos por temática/título/data. Restauração dos exemplos preserva edições personalizadas e registros associados. Ver [implementação](IMPLEMENTACAO_V1_4.md).

Históricos antigos sem eventId conservam o snapshot original. Ao editar uma edição com correspondência única por temática, título e data, somente o novo vínculo técnico é preenchido para preservar a associação após renomear ou alterar datas. Identificações ambíguas impedem alterar esses três campos até revisão dos vínculos; não são associadas automaticamente.

## V1.3 — identidade única e acessos separados — 10/12/2026

Migração aditiva e transacional `migrateAccessRoles`, após a migração V1.2, com `PRAGMA user_version=3`. Nenhuma tabela anterior é removida, recriada ou apagada. Cada conta anterior recebe explicitamente o vínculo correspondente ao seu perfil/situação; administradores existentes recebem perfil de colaborador com seus contatos preservados. Não é criado supervisor ou vínculo participante adicional automaticamente.

| Estrutura nova | Conteúdo e restrições |
|---|---|
| account_roles | accountId (FK), role (admin/supervisor/participante), status (ativo/bloqueado), PK(accountId,role). Índice único parcial garante no máximo um vínculo de colaborador por conta |
| collaborators | accountId (PK/FK), nome, e-mail, telefone opcional, setor opcional, função na equipe opcional, criação/atualização. Contatos operacionais independentes do cadastro institucional |
| sessions.accessRole | Contexto emitido pelo servidor no login; sessões antigas recebem seu papel anterior, sem alterar token, conta, expiração ou atividade |

People mantém CPF único e dados institucionais; accounts mantém pessoa única, um hash e a exigência de troca. Role/status originais de accounts permanecem como campos legados de compatibilidade; a autorização e as consultas usam account_roles, não esses campos. O papel legado pode acompanhar a mudança de perfil de uma conta exclusivamente de colaborador, sem determinar a permissão da sessão. Links/inscrições/snapshots/históricos/auditoria anteriores não mudam na migração.

`accountView(id, role)` constrói somente o contexto solicitado: participante lê people/links; colaborador lê contatos operacionais, sem vínculos escolares no DTO da sessão. Sessões são verificadas contra o vínculo ativo a cada consulta. Listagem/relatórios de participantes selecionam exclusivamente vínculos participante; listagem de colaboradores seleciona exclusivamente admin/supervisor. Ter uma credencial administrativa não cria inscrição ou cadastro participante.

Habilitar segundo acesso é uma operação administrativa explícita que preserva hash/CPF, exige nova troca e revoga sessões. Contatos do novo contexto não sobrescrevem os do outro. A importação sinaliza CPF exclusivamente de colaborador para habilitação individual, sem criar perfis elevados ou alterar credenciais. Bloqueio/desativação afeta o vínculo escolhido; senha/reset e revogação abrangem a credencial compartilhada. Matriz/regras completas em [PERMISSOES.md](PERMISSOES.md).

Último administrador ativo protegido dentro de BEGIN IMMEDIATE; contagem e alteração são serializadas. Mudança de papel/situação revoga sessões na mesma transação e preserva auditoria. Sem endpoint de exclusão de colaborador. Backup consistente em .local/backups e comparação SHA-256 das colunas anteriores das nove tabelas registram integridade; resultados reais em VALIDACAO.md. Reset isolado de testes limpa primeiro as duas tabelas novas para respeitar FKs, sem tocar a base principal.

## V1.2 — vínculos institucionais — 09/12/2026

Migração transacional de links com INEP/função/componente e opcionais vazios, mantendo IDs/dados antigos e aceitando vínculos sem matrícula. Esquema, índices, compatibilidade com legados, backup e regras de gravação descritos em [IMPLEMENTACAO_V1_2.md](IMPLEMENTACAO_V1_2.md). Esta revisão substitui o modelo de vínculos obrigatório abaixo; não exclui contas, senhas, inscrições ou auditoria. Resultados de integridade em VALIDACAO.md.

## Inscrições canceladas e certificação visual — 04/12/2026

Não há alteração de esquema ou exclusão de registros nesta revisão. O cancelamento permanece como `status=cancelado` no documento de inscrições, com auditoria `portal_cancel`; deixa somente a projeção de Minhas Inscrições (inclusive histórico associado), preservando a consulta administrativa. Reinscrição cria novo registro quando elegível e dentro do período/vagas. A contagem usa exclusivamente `status=inscrito`, e a transação existente impede duplicidade ativa por pessoa/evento.

As tabelas participant_history/participant_certificates e seus metadados originais continuam preservados. Meus Certificados não os consulta nesta etapa. A projeção de inscrições devolve certificado nulo, e a antiga API de download é inativa, sem abrir arquivos ou registrar downloads. Essas decisões substituem a disponibilidade funcional de certificados descrita na revisão anterior abaixo.

## Histórico privado e documentos associados — 04/12/2026

Adicionadas, com `CREATE TABLE IF NOT EXISTS`, as tabelas `participant_history` e `participant_certificates`. As tabelas anteriores e seus registros não são recriados ou apagados. Ambas começam vazias na base de uso local; não há novo seed institucional fictício.

- `participant_history`: identificador, pessoa opcional (FK), CPF normalizado, inscrição opcional, temática/nome da jornada, título original do evento, edição, data, local, situação explícita de participação, snapshot profissional JSON e criação. A inscrição é opcional e aponta logicamente para o documento de inscrições existente. Um histórico vinculado substitui a projeção da mesma inscrição na central, preservando gerenciamento, sem duplicá-la. Datas/metadados históricos não são substituídos pelo cadastro profissional atual.
- `participant_certificates`: identificador opaco, FK do histórico, chave opaca do PDF privado, nome de download, emissão e revogação opcional. O caminho físico não é retornado pela API. O arquivo não fica no banco nem em public/.

A leitura seleciona `personId` do titular autenticado ou, apenas quando `personId` é nulo, CPF normalizado igual ao seu. Uma associação explícita a outra pessoa não é substituída por coincidência de CPF. Isso prepara o futuro vínculo de acervos antigos sem exigir que uma inscrição tenha passado pelo portal. Não foi criada API de escrita/importação histórica ou emissão de documentos.

Inscrições sem histórico continuam no formato atual e não são migradas. A central projeta seus dados e snapshots existentes; preserva registros sem data em uma aba própria. Certificados são autorizados pelo histórico do titular, independentemente de uma inscrição existir. PDFs ausentes, revogados, com chave inválida ou caminho real fora do armazenamento privado não ficam disponíveis. Diretório padrão `.local/certificados`, configurável por `PORTAL_CERTIFICATES_PATH`; ambos são dados operacionais locais, fora do repositório.

## Implementado na V1.1 local — 03/12/2026

Revisão de cadastro institucional somente para leitura: a coluna `accounts.confirmed` permanece como legado, sem condicionar acesso ou edição. Seus valores não são atualizados em massa. Não há alteração de esquema, limpeza de registros ou auditoria. INEP/função/componente curricular ainda não são armazenados pelo modelo e são exibidos como “Não informado”.

Autorizado pela especificação de autenticação. Node.js 24 `node:sqlite`, arquivo `.local/portal.sqlite`, WAL, chaves estrangeiras e transações. `PORTAL_DB_PATH` permite escolher uma base em execução. Não há PostgreSQL, Supabase ou banco remoto conectado.

| Tabela | Conteúdo |
|---|---|
| `people` | Identificador interno, CPF normalizado único, nome e dados cadastrais fictícios |
| `accounts` | Pessoa única, perfil, situação, hash de senha, troca obrigatória, confirmação e datas de criação/atualização/acesso/redefinição |
| `links` | Pessoa, matrícula textual, GRE, cidade, escola, representação; matrícula única por pessoa |
| `sessions` | SHA-256 do token aleatório, conta, expiração absoluta e última atividade |
| `audit` | Ator, ação, alvo, detalhes limitados e data; sem senhas/tokens |
| `attempts` | Contadores de tentativas por CPF/perfil e global, com janela de tempo |
| `portal` | Documento JSON único com eventos, atividades e inscrições existentes |

Inscrições são entidades tipadas dentro do documento, não tabelas relacionais normalizadas nesta versão. Guardam pessoa, evento, status, atividades, datas e snapshot profissional. Novas inscrições incluem `professionalLinkId` e `enrollment`; o servidor obtém os valores do vínculo do titular e preserva o snapshot após edições cadastrais. A ocupação pública omite identificação e dados profissionais.

Alterações de conta e operações sobre a agenda são verificadas e transacionadas no servidor. A restauração da demonstração de eventos não apaga contas/senhas. Reset de testes só aceita `.local/e2e.sqlite` e modo de teste explícito. `.local/` fica fora do Git e dos ativos públicos. SQLite e o módulo nativo exigem Node 24; o aviso experimental do Node pode aparecer.

Homologação, migração institucional, política de retenção, backup e restauração operacional permanecem pendentes antes de dados reais. Ver AUTENTICACAO.md.

## Modelo conceitual futuro (histórico, não implementar os módulos adicionais)

Formação/temática 1:N eventos; evento 1:N polos e atividades opcionais; atividade N:M palestrantes; participante N:M eventos via inscrição; inscrição N:M atividades via seleção; inscrição 1:N registros de presença; evento 1:N questionários; questionário 1:N perguntas e respostas associadas; inscrição 1:N certificados/versionamentos quando necessário. GRE, município e escola formam referência institucional; inscrição guarda snapshot de vínculo profissional. Administradores possuem papéis/permissões; logs registram operações relevantes.

Usar identificadores internos, restrições de unicidade, integridade referencial e controle de acesso no servidor na fase real. PostgreSQL é sugestão, Supabase é opção não aprovada. Definir política de retenção, backup, autenticação e infraestrutura com a SEE-PB antes de coletar dados reais.
