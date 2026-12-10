# Perfis e permissões — V1.3

Regras vigentes em 10/12/2026, conforme [especificação](ESPECIFICACAO_V1_3.md). A matriz executável está em `src/lib/permissions.ts`; páginas e APIs validam a conta da sessão no servidor. Menus apenas refletem essas permissões, sem autorizar operações por conta própria.

| Operação | Administrador | Supervisor | Participante |
|---|---|---|---|
| Consultar participantes e vínculos | Sim | Somente leitura | Somente próprios |
| Cadastrar/editar participantes | Sim | Não | Não |
| Importar base/modelo/relatório de importação | Sim | Não | Não |
| Redefinir senha de outros participantes | Sim | Não | Não |
| Bloquear/desbloquear acesso participante | Sim | Não | Não |
| Consultar/cadastrar/editar colaboradores | Sim | Não | Não |
| Alterar perfil ou situação de colaborador | Sim, protegendo último administrador | Não | Não |
| Redefinir senha de outro colaborador | Sim | Não | Não |
| Consultar formações/inscritos na gestão interna | Sim | Sim | Agenda pública e inscrições próprias |
| Editar formação/evento existente | Sim | Sim | Não |
| Criar formação/evento ou restaurar demonstração | Sim | Não | Não |
| Cancelar inscrições conforme regras existentes | Sim | Sim | Somente próprias |
| Inscrever-se em evento | No contexto participante, se houver cadastro | No contexto participante, se houver cadastro | Sim, com vínculo e elegibilidade |
| Exportação CSV administrativa existente | Sim | Sem atalho de exportação | Não |
| Alterar própria senha / sair | Sim | Sim | Sim |
| Upload de foto / emissão de certificados / configurações novas | Não implementados | Não implementados | Não implementados |

`future:checkin`, `future:evaluations:read` e `future:reports:read` estão reservadas para administrador/supervisor. Não existe nova tela, rota ou serviço desses módulos; essa preparação não disponibiliza credenciamento, avaliações ou relatórios. `events:delete` é exclusiva do administrador, mas não cria ação de exclusão nesta versão. A exportação CSV anterior usa somente inscrições existentes, sem implementar o módulo futuro de relatórios.

## Menus e acesso

Administrador: Gestão de Participantes, Colaboradores, Importar Base, Alterar senha e Sair. Supervisor: Gestão de Participantes (consulta), Alterar senha e Sair. A definição compartilhada `staffNavigation` é usada no menu da área e no perfil do cabeçalho, desktop/mobile. Nenhum deles reintroduz a aba Eventos e Inscrições.

Ambos entram em `/admin/entrar` pelo mecanismo existente. O parâmetro de contexto `admin` dessa entrada resolve o papel efetivamente cadastrado (admin ou supervisor), nunca concede um papel. O login `supervisor` explícito também exige esse vínculo. Login e `/admin` abrem `/admin/participantes`; senha obrigatória leva antes a `/admin/alterar-senha`. O cabeçalho usa nome e papel da sessão. Participante e visitante mantêm seus fluxos e identidade.

`/admin/colaboradores` e `/api/admin/colaboradores` são exclusivos de administrador. `/admin/importar`, modelo, relatório e mutações de participantes também. Supervisor pode consultar a gestão de participantes e sua API GET, sem receber auditoria no DTO. POSTs exclusivos de administrador retornam 403, mesmo quando se enviam `role=admin`, IDs ou campos extras. O corpo de uma requisição não substitui o perfil da sessão.

A rota anterior `/admin/eventos` continua interna, sem menu. Guardas distinguem evento existente (edição) de ID novo (criação); supervisor não cria por POST disfarçado de edição, não restaura a demonstração e não se inscreve no contexto de colaborador. A consulta e cancelamento de inscrições usam permissões específicas e preservam vagas/histórico. Participante continua sujeito à titularidade e ao vínculo profissional.

## Uma credencial e acessos independentes

Uma pessoa/CPF mantém uma conta/hash. `account_roles` registra vínculo participante e, opcionalmente, um único vínculo de colaborador (admin ou supervisor), cada um com situação independente. `collaborators` contém contatos/atribuições operacionais separados do cadastro institucional de `people`/`links`. O CPF e a credencial são compartilhados; a edição de contatos de colaborador não altera os dados importados do participante e vice-versa.

A sessão armazena `accessRole`, determinado pelo servidor no login e conferido no banco a cada requisição. Possuir dois vínculos não une permissões: uma sessão participante continua sem acesso administrativo. É necessário autenticar-se no contexto autorizado. O logout e o cookie permanecem únicos por navegador/perfil, como antes; para trabalhar simultaneamente em contextos diferentes, usar perfis/navegadores separados.

Criar colaborador para CPF participante reutiliza conta/hash e preserva cadastro/vínculos institucionais. No sentido inverso, administrador pode habilitar cadastro participante individualmente, com os quatro campos institucionais obrigatórios; contatos operacionais/hash do colaborador são preservados. A importação não faz essa associação automaticamente: informa conflito quando o CPF só possui vínculo de colaborador, exigindo cadastro individual. Não cria nem altera perfis elevados, inclusive se o arquivo trouxer uma coluna role.

Nova conta recebe senha temporária individual, exibida uma vez. Habilitar um segundo acesso preserva a senha vigente, exige nova troca e revoga sessões, sem gerar senha paralela. Senha e exigência de troca pertencem à credencial: alteração pessoal ou redefinição administrativa afeta ambos os contextos e revoga todas as sessões. Nunca são retornados hash ou senha pessoal anterior. Para a própria senha, usar Alterar senha; a ação de redefinir colaboradores destina-se a outras contas.

Desativar colaborador altera somente seu vínculo operacional; bloquear participante altera somente o vínculo institucional. Ambas revogam sessões da credencial para aplicar imediatamente a mudança. O outro acesso, se ativo, pode autenticar novamente. Reativação não recupera tokens antigos. Mudança admin/supervisor também revoga todas as sessões, sem promover uma sessão já emitida.

## Último administrador e auditoria

Alterações de papel/situação são revalidadas dentro de transação `BEGIN IMMEDIATE`. Se o alvo é o último vínculo admin ativo, desativação ou mudança para supervisor retorna 409 e nada é alterado. Duas operações concorrentes não podem remover o último administrador. Não há exclusão de colaboradores ou contas nesta etapa.

Auditoria existente é preservada; novas operações registram criação/edição, perfil, situação e redefinição, sem senhas/tokens. A interface não apresenta logs ou histórico de acesso. Supervisores não recebem esses logs na consulta de participantes. Dados operacionais privados e bancos continuam fora de public/ e do Git.

O esquema e a migração estão em [BANCO_DE_DADOS.md](BANCO_DE_DADOS.md). Resultados reais e limites da validação em [VALIDACAO.md](VALIDACAO.md). Desenvolvimento local com dados sintéticos; sem liberação para produção ou módulos futuros.
