# Dados — implementação local e modelo futuro

## Implementado na V1.1 local — 03/12/2026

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
