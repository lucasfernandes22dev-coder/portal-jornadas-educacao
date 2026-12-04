# Dados — implementação local e modelo futuro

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
