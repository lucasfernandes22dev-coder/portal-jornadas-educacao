# Implementação do módulo de autenticação e gestão de participantes — V1.1

Antes de iniciar, leia o AGENTS.md e a documentação existente. Analise a estrutura atual do projeto e preserve todas as páginas, funcionalidades, componentes e identidade visual já desenvolvidos.

## Objetivo

Implementar dois ambientes separados: Área do Participante e Painel Administrativo, utilizando a mesma estrutura centralizada de dados.

## 1. Autenticação do participante

- Login utilizando CPF e senha.
- Suportar profissionais previamente cadastrados na base institucional.
- Utilizar senhas temporárias para o primeiro acesso.
- Identificar automaticamente a necessidade de alteração de senha.
- Exigir a criação de uma senha pessoal no primeiro acesso e após uma redefinição administrativa.
- Impedir o acesso às páginas restritas enquanto a alteração obrigatória não for concluída.
- Implementar encerramento de sessão e proteção de rotas.
- Não implementar envio de e-mails neste momento.

## 2. Primeiro acesso

Após a autenticação com a senha temporária:

1. Redirecionar para a página de alteração obrigatória de senha.
2. Solicitar nova senha e confirmação.
3. Validar os requisitos de segurança.
4. Invalidar a senha temporária.
5. Redirecionar para a conferência cadastral.
6. Permitir confirmar e complementar os dados existentes.
7. Apresentar o aviso de privacidade.
8. Liberar a área do participante após a conclusão.

## 3. Área do participante

Criar um layout próprio, responsivo e integrado à identidade visual existente.

Incluir:

- Visão geral.
- Meu perfil.
- Meus vínculos profissionais.
- Eventos disponíveis.
- Minhas inscrições.
- Histórico de participações.
- Alteração de senha.
- Suporte.
- Sair.

Os módulos ainda não implementados deverão ser identificados como futuros, sem apresentar informações fictícias como resultados reais.

## 4. Painel administrativo

Criar login e layout administrativo separados.

Implementar a interface de gestão de participantes com:

- Listagem de profissionais.
- Pesquisa por nome, CPF e matrícula.
- Filtros por GRE, escola e situação da conta.
- Visualização individual do cadastro.
- Cadastro manual de participantes.
- Edição dos dados permitidos.
- Redefinição de senha.
- Bloqueio e desbloqueio de acesso.
- Data do último acesso.
- Histórico de alterações.
- Interface inicial de importação de bases Excel ou CSV.

## 5. Redefinição administrativa de senha

Permitir que administradores autorizados gerem senhas temporárias individuais.

Ao redefinir uma senha:

- Invalidar a senha anterior.
- Encerrar as sessões existentes do participante.
- Marcar a alteração de senha como obrigatória.
- Registrar a operação no log de auditoria.
- Nunca permitir a visualização da senha pessoal anterior.
- Não armazenar senhas em texto puro.

## 6. Estrutura de dados

Separar conceitualmente:

- Pessoa.
- Conta de acesso.
- Vínculos profissionais.
- Perfis e permissões.
- Sessões.
- Inscrições.
- Logs de auditoria.

Utilizar o CPF normalizado como identificador único da pessoa, preservando a possibilidade de múltiplas matrículas e vínculos profissionais.

Prever campos ou mecanismos equivalentes para:

- Identificador da conta.
- Perfil de acesso.
- Situação da conta.
- Alteração obrigatória de senha.
- Confirmação cadastral.
- Último acesso.
- Data de criação.
- Data de atualização.
- Data da última redefinição de senha.

## 7. Segurança

- Utilizar mecanismos seguros de autenticação.
- Armazenar senhas por meio de hash seguro, nunca em texto puro.
- Proteger rotas no servidor.
- Validar permissões em todas as operações administrativas.
- Implementar limitação de tentativas de login.
- Utilizar mensagens de erro que não exponham a existência de CPFs cadastrados.
- Garantir que um participante não possa consultar ou alterar dados de outro.
- Não registrar senhas em logs.
- Utilizar dados fictícios durante o desenvolvimento.
- Não simular segurança de produção utilizando apenas localStorage.

Caso ainda não exista um backend configurado, separar claramente a demonstração visual da autenticação real e documentar as dependências necessárias para concluir a implementação.

## 8. Identidade visual

Preservar a identidade visual aprovada:

- Base escura: #252535.
- Texto secundário: #626272.
- Fundo claro: #F5F5F8.
- Superfícies: #FFFFFF e #EAE9EF.
- Cultura de Paz: #533A91.
- Antirracista: #EE8662.
- Escola Sustentável: #49D6C4.
- Enfrentamento à Violência Contra a Mulher: #EE8AE5.

Criar interfaces modernas, acessíveis, limpas e responsivas, utilizando os componentes existentes sempre que possível.

## 9. Entrega

Desenvolver de maneira incremental, sem reconstruir a página inicial.

Ao concluir:

- Informar os arquivos criados e modificados.
- Documentar as rotas implementadas.
- Apresentar as funcionalidades disponíveis.
- Informar como testar os perfis de participante e administrador.
- Executar os testes disponíveis.
- Documentar as limitações e pendências.
- Atualizar os documentos de requisitos, decisões e CHANGELOG.

Não implementar credenciamento, avaliações ou geração de certificados nesta etapa.