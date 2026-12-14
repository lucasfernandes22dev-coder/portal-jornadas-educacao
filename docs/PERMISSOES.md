# Perfis e permissões — V1.4

## Fotografias e palestrantes — 14/12/2026

Administrador e supervisor mantêm events:update para dados/equipe/programação e events:identity para capa/artes/fotografias, inclusive na API nova de foto. Sessão, origem, revisão e autorização atual são conferidas no servidor; acesso de participante não envia nem aplica fotos. Referências precisam pertencer à edição e ao palestrante. Consulta pública somente de fotos vigentes em edição publicada; arquivo segue as regras de titularidade/histórico existentes. Equipe autorizada pode consultar arquivos preparados. Não há novas permissões cadastrais, de importação ou colaboradores para o supervisor.

## Complemento de 14/12/2026

Administrador e supervisor configuram campos de inscrição, perguntas, mensagens e atividades com events:update, inclusive pelo servidor. Retirar publicação exige events:publish e ausência de inscrições/históricos associados; com registros, utilizar Arquivar. Exclusão continua exclusiva do administrador e bloqueada com qualquer registro, inclusive cancelado. A equipe autorizada consulta artes preparadas pertencentes à edição; público e participante só acessam referências vigentes conforme publicação/titularidade. Mais opções consulta o resumo atualizado, sem substituir a verificação transacional. Nenhuma nova permissão de cadastro/importação/colaboradores foi concedida ao supervisor.

Regras vigentes em 10/12/2026, conforme [V1.3](ESPECIFICACAO_V1_3.md) e [V1.4](ESPECIFICACAO_V1_4.md). A matriz executável está em `src/lib/permissions.ts`; páginas e APIs validam a conta da sessão no servidor. Menus apenas refletem essas permissões, sem autorizar operações por conta própria.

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
| Criar rascunho/editar/duplicar edição | Sim | Sim | Não |
| Personalizar artes e cores/programação/inscrições | Sim | Sim | Não |
| Pré-visualizar/publicar/encerrar/arquivar jornada | Sim | Sim | Não |
| Excluir definitivamente, sem qualquer registro associado | Sim | Não | Não |
| Restaurar exemplos sem apagar edições ou registros associados | Sim | Não | Não |
| Cancelar inscrições conforme regras existentes | Sim | Sim | Somente próprias |
| Inscrever-se em evento | No contexto participante, se houver cadastro | No contexto participante, se houver cadastro | Sim, com vínculo e elegibilidade |
| Exportação CSV administrativa existente | Sim | Sem atalho de exportação | Não |
| Alterar própria senha / sair | Sim | Sim | Sim |
| Foto de perfil / emissão de certificados | Não implementados | Não implementados | Não implementados |

`future:checkin`, `future:evaluations:read` e `future:reports:read` estão reservadas para administrador/supervisor. Não existe nova tela, rota ou serviço desses módulos. `events:delete` exige administrador e ausência de inscrições (inclusive canceladas), participações/históricos ou certificados associados. `events:restore` continua exclusiva do administrador, independentemente de `events:create`. A exportação CSV anterior usa somente inscrições existentes, sem implementar relatórios futuros.

## Menus e acesso

Administrador: Gestão de Jornadas, Gestão de Participantes, Colaboradores, Importar Base, Alterar senha e Sair. Supervisor: Gestão de Jornadas, Gestão de Participantes (consulta), Alterar senha e Sair. A definição compartilhada `staffNavigation` é usada no menu da área e no perfil do cabeçalho, desktop/mobile. A aba antiga Eventos e Inscrições não foi reintroduzida.

Ambos entram em `/admin/entrar` pelo mecanismo existente. O parâmetro de contexto `admin` dessa entrada resolve o papel efetivamente cadastrado (admin ou supervisor), nunca concede um papel. O login `supervisor` explícito também exige esse vínculo. Login e `/admin` abrem `/admin/participantes`; senha obrigatória leva antes a `/admin/alterar-senha`. O cabeçalho usa nome e papel da sessão. Participante e visitante mantêm seus fluxos e identidade.

`/admin/colaboradores` e `/api/admin/colaboradores` são exclusivos de administrador. `/admin/importar`, modelo, relatório e mutações de participantes também. Supervisor pode consultar a gestão de participantes e sua API GET, sem receber auditoria no DTO. POSTs exclusivos de administrador retornam 403, mesmo quando se enviam `role=admin`, IDs ou campos extras. O corpo de uma requisição não substitui o perfil da sessão.

A rota anterior `/admin/eventos` continua interna, sem menu. Criação pelo contrato legado resulta em rascunho; edições personalizadas devem usar a nova Gestão de Jornadas, impedindo sobrescrita de metadados/publicação pela API antiga. Supervisor agora pode criar jornadas, mas não restaura a demonstração nem se inscreve no contexto de colaborador. A consulta/cancelamento preserva vagas e histórico. Participante continua sujeito à titularidade e ao vínculo profissional. Uploads rechecados após processamento, ações transacionadas e revisões protegem operações concorrentes. Ver [implementação e acesso às artes](IMPLEMENTACAO_V1_4.md).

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
