# V1.2 — administração e base institucional

Implementação de 09 e 10/12/2026, conforme [solicitação](ESPECIFICACAO_V1_2.md). Regras desta revisão substituem as restrições históricas de cadastro/importação e cabeçalho administrativo em documentos anteriores. Somente dados sintéticos nesta etapa.

## Administração e apresentação

Perfil do cabeçalho reutiliza nome/sessão reais da conta administrativa, avatar padrão e identificação Administrador, com participantes/importação/senha/sair. Mesma paleta, fontes, foco e navegação por teclado. Em celulares estreitos, avatar/seta mantêm nome acessível e o menu apresenta nome completo/papel. Visitante e participante preservados.

Login e `/admin` abrem `/admin/participantes`. Eventos e Inscrições saiu dos menus desktop/mobile; a gestão anterior permanece protegida em `/admin/eventos`, preservando componentes, dados, oficinas, inscrições e CSV. Logs saíram somente da apresentação: banco e API administrativa conservam auditoria.

Gestão mantém busca, filtros, cadastro, edição, consulta, reset e bloqueio. Filtros incluem valores institucionais importados, além dos exemplos; lista renderiza até 50 linhas por página. Campos pessoais/profissionais opcionais permanecem vazios, sem defaults fictícios, e consultas usam “Não informado”. Nome, CPF, e-mail e INEP são os únicos obrigatórios para novos cadastros/vínculos. Meu Perfil conserva layout e leitura exclusiva, exibindo INEP/função/componente efetivamente armazenados. Home, cartões/detalhes de eventos, regras de inscrição, fontes locais e paleta não mudam.

## Estrutura e migração

`server/account-migrations.ts` executa migração transacional e idempotente, com user_version=2. Links é copiada integralmente e substituída dentro da mesma transação para remover a antiga unicidade de matrícula vazia. IDs, FK e sete campos anteriores são mantidos; novas colunas começam vazias no legado. Falha provoca rollback/fechamento da conexão. People/accounts/portal/auditoria/históricos não são reescritos, sem seed adicional em base existente.

| Campo de links | Regra |
|---|---|
| id / personId | PK existente / FK de people |
| enrollment | Texto opcional, até 20 dígitos, zeros preservados |
| inep | Texto com oito dígitos em novos vínculos; legado vazio permitido |
| function / curricular | Texto opcional, até 160 caracteres |
| gre / city / school / representative | Texto opcional; ausência como string vazia |

Índice por personId. Unicidade parcial por pessoa/matrícula preenchida; sem matrícula, por pessoa/INEP/função/componente. Novos vínculos podem conter somente INEP, até 50 por pessoa. Legados sem INEP continuam consultáveis/editáveis, sem códigos inventados. Omissão de vínculo na edição não o exclui; `saveLinks` insere/atualiza por ID e a interface não remove os persistidos. Novos dados não substituem snapshots de inscrições.

CPF continua único. Novos cadastros exigem dígitos verificadores válidos; a exceção inválida 000 exige PORTAL_TEST_MODE=1 e banco isolado, nunca o caminho padrão. CPFs existentes identificam legados sem correção automática. Campos opcionais de people mantêm esquema, com strings vazias aceitas nos schemas.

Preparada cópia consistente via API SQLite backup em `.local/backups/` antes de migrar a base de uso local. Integridade verifica contagens e SHA-256 das colunas anteriores de people/accounts/links/audit/portal/participant_history/participant_certificates. Resultados reais em VALIDACAO.md. Testes mutáveis só em bases isoladas.

## Importação

Modelo vazio criado com artifact-tool, conferido com ExcelJS e compatibilidade OOXML ajustada para leitura pelo importador. Duas abas Participantes/Instruções, 15 cabeçalhos, obrigatórios roxos e CPF/INEP/matrícula como texto até linha 10.001. Modelo/relatório são servidos somente por APIs administrativas com no-store, fora de public/. Exceção Git restrita a `src/assets/templates/MODELO_CADASTRO_PARTICIPANTES.xlsx`, sem registros pessoais; demais planilhas/bases/backups privados continuam ignorados.

CSV UTF-8 com BOM opcional, vírgula/ponto e vírgula, aspas e quebras citadas; XLSX prefere Participantes ou primeira aba. Cabeçalhos normalizados por acento/espaço; aliases anteriores preservados. Colunas reconhecidas duplicadas são rejeitadas; colunas obrigatórias ausentes são informadas. Fórmulas/erros marcam a linha inconsistente, sem execução. Há limites de expansão ZIP.

Cinco categorias exclusivas somam o total: novo cadastro (primeiro CPF novo), existente, possível novo vínculo (outra linha válida de pessoa já conhecida), duplicado (pessoa/vínculo repetido) e inconsistente. Divergências pessoais/profissionais e contas administrativas exigem revisão individual. CPF repetido com vínculo distinto não cria nova conta. Existentes/duplicados/inconsistentes não são gravados. Confirmação importa todo o subconjunto válido em uma transação, preservando dados/senhas/vínculos existentes.

Prévia faz somente leitura, inclusive da sessão, sem gravar auditoria ou atualizar atividade. Token opaco em memória, vinculado ao administrador, uso único, 15 minutos; nova prévia da conta substitui a anterior, reinício invalida todas. Confirmação exige confirmed=true e token; ignora lote arbitrário fornecido pelo cliente, reautoriza administrador e revalida a base dentro da transação. Mudanças relevantes desde a prévia causam 409 e exigem nova leitura, sem gravação parcial. Bloqueio por token evita confirmação concorrente. Auditoria de gravação usa participante_importado/vinculos_importados.

Limites: 5 MB, 10.000 linhas, 30 colunas, 1.000 novas contas por confirmação, 50 vínculos por pessoa e oito prévias simultâneas. Hash scrypt existente executado sequencialmente para limitar memória; criação de muitas contas pode demorar e deve ser dividida em lotes menores. Sem fila/background ou banco externo. Classificação/listagem usam consultas em lote; tabelas exibem 50 linhas. Relatório Excel contém todas as ocorrências com linha física/motivo, sem copiar dados cadastrais.

## Arquivos principais e validação

Schemas e contrato em lib/account-schema.ts e lib/import-contract.ts; migração, escrita e importação em server/account-migrations.ts, participant-write.ts e participant-import.ts. APIs administrativas em app/api/admin/participantes e importacao/modelo/relatorio. Componentes de perfil/cabeçalho, editor e importação reutilizam a estrutura existente. Sem novas dependências.

Testes adicionais em tests/admin-v12.test.ts e tests/e2e/admin-v12.spec.ts; testes anteriores adaptados para a nova navegação/contrato e INEP persistido. Executar lint, test, test:e2e, build e typecheck conforme README. Resultados, migração local e limites efetivamente verificados registrados em VALIDACAO.md. Sem publicação, commit ou push até aprovação.
