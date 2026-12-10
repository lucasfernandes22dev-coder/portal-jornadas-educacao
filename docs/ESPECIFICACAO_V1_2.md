# V1.2 — Organização da Área Administrativa e importação da base institucional

Leia o AGENTS.md, a documentação e a implementação atual do Portal das Jornadas de Educação.

Preserve todas as funcionalidades e alterações anteriormente aprovadas.

## 1. Cabeçalho do administrador autenticado

Reutilizar o componente de perfil desenvolvido para o participante, adaptando-o ao perfil administrativo.

Quando um administrador estiver autenticado, apresentar no canto superior direito:

- Avatar circular com ícone padrão de usuário.
- Nome do administrador obtido da conta autenticada.
- Identificação do perfil administrativo.
- Seta de abertura do menu suspenso.

O menu deverá conter:

- Gestão de Participantes.
- Importar Base.
- Alterar senha.
- Sair.

Utilizar as rotas administrativas existentes.

Preservar o funcionamento do cabeçalho para visitantes e participantes.

Não implementar upload de fotografia ou novos campos de imagem de perfil.

## 2. Menu administrativo

Remover a opção "Eventos e Inscrições" do menu administrativo desktop e mobile.

Manter somente:

- Gestão de Participantes.
- Importar Base.
- Alterar senha.
- Sair.

Definir Gestão de Participantes como a página padrão após o login administrativo.

Revisar o redirecionamento da rota /admin.

Preservar internamente os componentes, dados, rotas e regras de gerenciamento de eventos e inscrições para desenvolvimento posterior.

Não excluir eventos ou inscrições existentes.

## 3. Gestão de Participantes

Preservar o layout atual da página.

Manter:

- Pesquisa de participantes.
- Filtros administrativos.
- Cadastro manual.
- Consulta cadastral.
- Edição de dados institucionais.
- Redefinição de senha.
- Bloqueio e desbloqueio de contas.

Remover a apresentação dos logs e históricos de alterações dos usuários na interface administrativa.

Preservar os registros internos de auditoria e segurança no banco de dados.

Não excluir registros de auditoria existentes.

## 4. Modelo de importação

Adicionar na página Importar Base um botão denominado "Baixar modelo de importação".

O botão deverá disponibilizar um arquivo Excel funcional denominado:

MODELO_CADASTRO_PARTICIPANTES.xlsx

Criar uma aba principal denominada Participantes com os seguintes cabeçalhos:

- Nome completo.
- CPF.
- E-mail.
- Código INEP.
- Matrícula funcional.
- GRE.
- Município.
- Escola.
- Função.
- Componente curricular.
- Telefone.
- Formação acadêmica.
- Nacionalidade.
- Gênero.
- Representação escolar.

Conferir os campos existentes na estrutura atual e preservar outros campos institucionais relevantes já implementados.

Destacar visualmente os campos obrigatórios.

Configurar CPF, INEP e matrícula como texto para preservar zeros à esquerda.

Criar uma segunda aba denominada Instruções contendo a descrição de cada campo, obrigatoriedade, exemplos de preenchimento e orientações sobre importação.

Não incluir dados pessoais reais no modelo.

## 5. Campos obrigatórios

Os únicos campos cadastrais obrigatórios serão:

- Nome completo.
- CPF.
- E-mail.
- Código INEP.

Todos os demais campos deverão ser opcionais.

Aplicar essa regra tanto ao cadastro manual quanto à importação de participantes.

Não exigir matrícula, GRE, município, nome da escola, função ou componente curricular para permitir a criação da conta.

Não inventar informações para preencher campos ausentes.

Apresentar "Não informado" na consulta de dados opcionais que estiverem vazios.

Preservar os mecanismos existentes de criação de conta, geração de senha inicial e alteração obrigatória de senha.

## 6. Banco de dados

Revisar a estrutura atual de participantes e vínculos profissionais.

Implementar o armazenamento efetivo dos campos Código INEP, Função e Componente curricular, que anteriormente não existiam no modelo de dados.

Revisar as restrições de obrigatoriedade dos demais campos para torná-los opcionais.

Associar o código INEP ao vínculo profissional correspondente.

Permitir a criação de vínculo contendo inicialmente apenas o código INEP, quando as demais informações profissionais não estiverem disponíveis.

Não exigir matrícula funcional para criar um vínculo.

Implementar migrações não destrutivas e compatíveis com a base existente.

Não excluir ou sobrescrever cadastros, contas, senhas, inscrições, vínculos ou registros de auditoria existentes.

Não atribuir códigos INEP fictícios a registros antigos para atender às novas restrições.

Caso existam registros antigos incompletos, preservá-los e permitir sua regularização administrativa posteriormente.

## 7. Validação da importação

Preservar o suporte aos formatos XLSX e CSV.

Antes de confirmar a importação:

- Validar a presença das quatro colunas obrigatórias.
- Validar o preenchimento dos quatro campos obrigatórios em cada registro.
- Normalizar CPFs, preservando zeros à esquerda.
- Validar o CPF e seus dígitos verificadores para novos cadastros reais, mantendo compatibilidade com os testes fictícios isolados.
- Validar o formato do e-mail.
- Validar o formato do código INEP como oito dígitos.
- Preservar acentos e caracteres dos nomes.
- Identificar CPFs já existentes.
- Identificar registros duplicados.
- Identificar possíveis múltiplos vínculos profissionais.
- Não exigir o preenchimento dos campos opcionais.

Não criar duas contas de acesso para o mesmo CPF.

Não considerar automaticamente todo CPF repetido como erro, pois o profissional poderá possuir mais de um vínculo.

Não sobrescrever informações de contas existentes automaticamente.

Apresentar possíveis conflitos para análise administrativa.

## 8. Prévia e confirmação

Antes de realizar qualquer gravação, apresentar:

- Total de linhas recebidas.
- Quantidade de novos cadastros válidos.
- Quantidade de registros existentes.
- Quantidade de possíveis novos vínculos.
- Quantidade de duplicidades.
- Quantidade de registros com inconsistências.

Definir as contagens de forma clara, evitando contabilizar a mesma linha indevidamente em categorias exclusivas.

Apresentar uma tabela de inconsistências com número da linha e motivo.

Adicionar a possibilidade de baixar um relatório Excel das inconsistências encontradas.

Permitir a importação dos registros válidos após confirmação explícita do administrador.

Nenhuma informação deverá ser gravada durante a etapa de prévia.

## 9. Área do participante

Atualizar a visualização de Meu Perfil para apresentar os campos efetivamente armazenados no banco de dados.

Exibir Código INEP, Função e Componente curricular quando estiverem preenchidos.

Manter os dados institucionais exclusivamente para consulta.

Não permitir que o participante edite ou complemente seu cadastro.

Não modificar o layout aprovado da área do participante.

## 10. Identidade visual

Preservar:

- Anton nos títulos principais.
- Montserrat Bold nos subtítulos e destaques.
- Montserrat Regular nos textos.
- Paleta de cores institucional.
- Responsividade e acessibilidade.

Não reconstruir as páginas já aprovadas.

## 11. Testes e validação

Testar:

- Login administrativo e identificação no cabeçalho.
- Menu suspenso do administrador.
- Redirecionamento para Gestão de Participantes.
- Ausência da aba Eventos e Inscrições.
- Ausência dos logs na interface.
- Preservação dos registros internos de auditoria.
- Download e abertura do modelo XLSX.
- Cadastro contendo somente os quatro campos obrigatórios.
- Cadastro contendo todos os campos.
- Importação com campos opcionais vazios.
- Ausência individual de cada campo obrigatório.
- CPF, e-mail e INEP com formato inválido.
- Preservação de zeros à esquerda.
- CPFs duplicados e múltiplos vínculos.
- Prévia sem gravação de registros.
- Importação após confirmação.
- Download do relatório de inconsistências.
- Preservação dos dados existentes.
- Exibição dos novos campos no perfil do participante.
- Desempenho com bases grandes utilizando exclusivamente dados sintéticos.

Executar lint, testes unitários, testes E2E, build e verificação de tipos.

Atualizar a documentação, as regras de negócio, a estrutura de dados e o CHANGELOG.

Apresentar um resumo das alterações, migrações, testes e limitações existentes.

Não utilizar dados reais nesta etapa.

Após minha aprovação, realizar o commit e o push para o GitHub.