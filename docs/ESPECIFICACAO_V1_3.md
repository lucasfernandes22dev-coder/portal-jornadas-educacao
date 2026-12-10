# V1.3 — Perfil de Supervisor e Gestão de Colaboradores

Leia o AGENTS.md, a documentação e a implementação atual do Portal das Jornadas de Educação.

Preserve todas as funcionalidades e alterações anteriormente aprovadas.

## 1. Perfis de acesso

Ampliar o sistema de autenticação e autorização para suportar três perfis:

- Administrador (admin).
- Supervisor (supervisor).
- Participante (participante).

Reutilizar a infraestrutura existente de autenticação, sessões, alteração obrigatória de senha e controle de permissões.

Não criar sistemas de autenticação independentes desnecessariamente.

## 2. Perfil Administrador

Manter acesso completo às funcionalidades administrativas autorizadas, incluindo:

- Gestão de participantes.
- Cadastro e edição de participantes.
- Importação de bases.
- Redefinição de senhas.
- Bloqueio e desbloqueio de contas.
- Gestão de colaboradores.
- Gerenciamento das formações e inscrições, quando disponibilizados.

## 3. Perfil Supervisor

Criar um novo perfil de acesso operacional denominado Supervisor.

O supervisor poderá:

- Consultar participantes, exclusivamente para leitura.
- Consultar formações.
- Editar informações das formações.
- Consultar inscritos.
- Gerenciar inscrições conforme as regras de negócio.

Preparar as permissões futuras para credenciamento, consulta de avaliações e relatórios, sem implementar esses módulos nesta etapa.

O supervisor não poderá:

- Importar bases de participantes.
- Cadastrar participantes manualmente.
- Alterar informações cadastrais dos participantes.
- Redefinir senhas de outros usuários.
- Bloquear ou desbloquear contas.
- Criar ou excluir colaboradores.
- Alterar perfis de acesso.
- Criar ou excluir formações.
- Emitir certificados.
- Alterar configurações administrativas do sistema.

Permitir que o supervisor altere sua própria senha.

Aplicar todas as restrições também no servidor e nas APIs, independentemente da visibilidade dos botões ou menus.

## 4. Nova página Colaboradores

Criar uma nova página administrativa denominada Colaboradores.

Sugestão de rota: /admin/colaboradores.

Disponibilizar essa página exclusivamente para administradores autorizados.

A página deverá apresentar:

- Quantidade total de colaboradores.
- Quantidade de administradores.
- Quantidade de supervisores.
- Pesquisa por nome, CPF ou e-mail.
- Filtro por perfil de acesso.
- Filtro por situação da conta.
- Listagem dos colaboradores.
- Botão Novo colaborador.

Na listagem, apresentar:

- Nome completo.
- CPF.
- E-mail.
- Perfil de acesso.
- Situação da conta.
- Ações administrativas.

Preservar a identidade visual da Gestão de Participantes.

Não apresentar logs ou históricos de acesso na interface.

## 5. Cadastro de colaboradores

Permitir o cadastro individual de administradores e supervisores.

Campos obrigatórios:

- Nome completo.
- CPF.
- E-mail.
- Perfil de acesso.

Campos opcionais:

- Telefone.
- Setor.
- Função na equipe.

Não exigir INEP, GRE, matrícula, escola ou vínculo profissional.

Gerar senha temporária individual utilizando o mecanismo existente.

Exigir alteração obrigatória de senha no primeiro acesso e após redefinição administrativa.

Não permitir cadastro público de colaboradores.

## 6. Gerenciamento de colaboradores

Permitir ao administrador:

- Cadastrar colaboradores.
- Consultar informações.
- Editar informações.
- Alterar o perfil entre Administrador e Supervisor.
- Redefinir senhas.
- Ativar ou desativar contas.

Alterações de perfil e desativação deverão revogar as sessões existentes para que as novas permissões sejam aplicadas imediatamente.

Não permitir a desativação ou remoção da permissão administrativa do último administrador ativo.

Preservar internamente os registros de auditoria.

## 7. Separação entre colaboradores e participantes

A Gestão de Colaboradores deverá ser independente da Gestão de Participantes.

Os colaboradores não deverão:

- Ser incluídos automaticamente na base de participantes.
- Ser contabilizados como inscritos nas formações.
- Aparecer nos relatórios de participantes apenas por possuírem uma conta administrativa.
- Ser incluídos automaticamente nas exportações da base de participantes.

A importação de participantes não deverá criar administradores ou supervisores.

Caso um mesmo CPF esteja associado a uma pessoa que também seja participante, preservar a separação das responsabilidades e permissões.

Analisar o modelo de contas existente e adotar uma estrutura que evite duplicação desnecessária de credenciais e conflitos entre perfis.

Documentar essa decisão técnica.

Realizar migrações não destrutivas.

Não excluir contas, senhas, vínculos, inscrições ou dados existentes.

## 8. Navegação administrativa

Menu do Administrador:

- Gestão de Participantes.
- Colaboradores.
- Importar Base.
- Alterar senha.
- Sair.

Menu do Supervisor:

- Gestão de Participantes, em modo exclusivamente de consulta.
- Alterar senha.
- Sair.

Preservar a retirada anterior da aba Eventos e Inscrições.

O módulo de gerenciamento das formações será retomado posteriormente.

Preparar as permissões do supervisor para esse módulo sem reintroduzir sua aba agora.

## 9. Cabeçalho autenticado

Reutilizar o componente de perfil no canto superior direito.

Apresentar:

- Avatar circular padrão.
- Nome do colaborador.
- Identificação do perfil: Administrador ou Supervisor.
- Menu suspenso com os atalhos permitidos.
- Opção Sair.

O supervisor não deverá visualizar atalhos para Importar Base ou Colaboradores.

Preservar o cabeçalho dos participantes e visitantes.

Não implementar upload de foto.

## 10. Segurança e autorização

Centralizar as regras de autorização, evitando verificações inconsistentes entre páginas e APIs.

Garantir que:

- Supervisores não consigam executar operações exclusivas de administradores.
- Participantes não tenham acesso às funcionalidades administrativas.
- O perfil de acesso não possa ser alterado por parâmetros enviados pelo navegador.
- Contas inativas não possam autenticar.
- Alterações de permissões sejam refletidas nas sessões.
- Informações pessoais sejam acessadas somente conforme as permissões necessárias.

Manter a auditoria interna sem apresentar logs na interface.

## 11. Identidade visual

Preservar:

- Anton nos títulos.
- Montserrat Bold nos subtítulos e destaques.
- Montserrat Regular nos textos.
- Paleta de cores institucional.
- Layout existente.
- Responsividade e acessibilidade.

Não modificar a página inicial, a página pública de Eventos ou a área do participante.

## 12. Validação

Testar:

- Login de administrador.
- Login de supervisor.
- Login de participante.
- Cadastro de colaboradores.
- Alteração obrigatória de senha.
- Alteração de perfil de acesso.
- Desativação e reativação de colaboradores.
- Separação das bases.
- Restrições de importação para supervisores.
- Restrições de redefinição de senha.
- Consulta de participantes pelo supervisor.
- Proteção das páginas e APIs administrativas.
- Preservação do último administrador ativo.
- Revogação de sessões após mudança de permissões.
- Cabeçalho e menu específicos de cada perfil.
- Preservação das funcionalidades existentes.

Utilizar exclusivamente dados fictícios nos testes.

Executar lint, testes unitários, testes E2E, build e verificação de tipos.

Atualizar a documentação, o modelo de dados, a matriz de permissões, as regras de negócio e o CHANGELOG.

Criar um documento docs/PERMISSOES.md para centralizar as permissões de cada perfil.

Apresentar um resumo das alterações, decisões técnicas e testes realizados.

Após minha aprovação, realizar o commit e o push para o GitHub.