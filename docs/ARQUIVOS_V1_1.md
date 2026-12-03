# Arquivos da entrega V1.1 — 03/12/2026

Inventário da implementação de autenticação/gestão e da restauração visual escolhida pelo usuário. Caminhos relativos à raiz do projeto. Guia de funções, rotas e execução em [AUTENTICACAO.md](AUTENTICACAO.md); resultados em [VALIDACAO.md](VALIDACAO.md).

## Criados

| Arquivos | Finalidade |
|---|---|
| `src/server/password.ts` | Hash scrypt e geração de senhas temporárias |
| `src/server/store.ts` | SQLite local, seed fictício, contas, vínculos, sessões, tentativas, auditoria e estado central da agenda |
| `src/server/auth.ts` | Cookie, proteção de páginas, validação de origem e respostas de API |
| `src/server/portal-schema.ts` | Validação das operações existentes de eventos/inscrições |
| `src/server/participant-import.ts` | Leitura limitada de CSV/XLSX, agrupamento de vínculos e prévia |
| `src/lib/account-types.ts`, `src/lib/account-schema.ts`, `src/lib/api-client.ts` | DTOs sem hashes, validação e cliente de operações |
| `src/app/api/acesso/route.ts`, `src/app/api/portal/route.ts`, `src/app/api/admin/participantes/route.ts` | APIs de autenticação, agenda e gestão com autorização no servidor |
| `src/app/entrar/page.tsx`, `src/app/admin/entrar/page.tsx` | Logins separados |
| `src/app/admin/participantes/page.tsx`, `src/app/admin/importar/page.tsx`, `src/app/admin/alterar-senha/page.tsx` | Novas páginas administrativas protegidas |
| `src/app/participante/alterar-senha/page.tsx`, `src/app/participante/conferir-cadastro/page.tsx` | Etapas obrigatórias do acesso inicial |
| `src/app/participante/perfil/page.tsx`, `src/app/participante/vinculos/page.tsx`, `src/app/participante/eventos/page.tsx` | Cadastro próprio, múltiplas matrículas e eventos |
| `src/app/participante/inscricoes/page.tsx`, `src/app/participante/historico/page.tsx`, `src/app/participante/suporte/page.tsx` | Inscrições, histórico limitado à base e orientações |
| `src/components/account-frame.tsx`, `src/components/auth-forms.tsx` | Layouts próprios e formulários de acesso/cadastro |
| `src/components/professional-links.tsx`, `src/components/participant-registrations.tsx` | Vínculos próprios e inscrições do titular |
| `src/components/participant-manager.tsx`, `src/components/participant-import.tsx` | Gestão e importação administrativa |
| `src/components/legacy-admin.tsx` | Interface administrativa existente extraída da rota e adaptada à autenticação/persistência |
| `src/components/original-intro.tsx` | Restauração da abertura original aprovada |
| `src/app/account.css` | Estilos responsivos dos dois ambientes |
| `tests/account.test.ts`, `tests/e2e/auth.spec.ts`, `tests/e2e/fixtures.ts`, `scripts/reset-test-db.ts` | Testes de conta/segurança/fluxos com bases isoladas |
| `docs/ESPECIFICACAO_V1_1.md`, `docs/AUTENTICACAO.md`, `docs/ARQUIVOS_V1_1.md` | Solicitação original e documentação da entrega |

## Modificados

| Arquivos | Alteração |
|---|---|
| `src/app/layout.tsx` | Estado inicial e conta obtidos no servidor e fornecidos ao contexto |
| `src/components/portal-provider.tsx` | Operações assíncronas e sincronização com a base central |
| `src/app/participante/page.tsx`, `src/app/admin/page.tsx` | Proteção no servidor e novos layouts |
| `src/app/eventos/[id]/inscricao/page.tsx`, `src/components/registration-form.tsx` | Conta obrigatória, vínculo pertencente ao titular e snapshot validado |
| `src/components/event-editor.tsx`, `src/components/event-detail.tsx` | Gravação assíncrona, erros e mensagens coerentes com persistência |
| `src/lib/types.ts`, `src/lib/domain.ts` | Matrícula/identificador do vínculo no snapshot e mensagens atualizadas; regras existentes preservadas |
| `src/app/page.tsx`, `src/components/home-sections.tsx`, `src/components/shell.tsx` | Abertura original, seções, link Sobre e rodapé restaurados; aviso de contas locais |
| `src/app/formacoes/page.tsx`, `src/components/theme-cards.tsx`, `src/app/home-intro.css`, `src/app/globals.css` | Composição anterior do catálogo/selos e estilos da abertura |
| `next.config.ts` | ExcelJS no servidor e cabeçalhos de proteção |
| `package.json`, `package-lock.json` | ExcelJS, Zod, server-only, comando unitário ampliado e override uuid corrigido |
| `.gitignore` | Exclusão da base `.local/` |
| `playwright.config.ts`, `tests/e2e/portal.spec.ts` | Banco isolado, worker único e regressão adaptada à persistência/autenticação |
| `README.md`, `docs/REQUISITOS.md`, `docs/DECISOES.md`, `docs/BANCO_DE_DADOS.md`, `docs/ROADMAP.md`, `docs/IMPLEMENTACAO.md`, `docs/DESIGN.md`, `docs/CHANGELOG.md`, `docs/VALIDACAO.md` | Escopo vigente, operação, resultados e limites; histórico preservado |
| `src/assets/journeys/README.md` | JPGs preservados e sem uso após a restauração |

## Removido e preservado

`src/components/home-intro.tsx` foi removido por pertencer à abertura com imagem grande substituída por `OriginalIntro`. Os arquivos de arte, fontes, licenças e originais foram preservados; nenhuma referência privada foi copiada para `public/`. O atalho e os scripts de abertura existentes continuam válidos. Capturas, bancos isolados e script temporário de verificação do build ficam em caminhos ignorados, sem publicação.
