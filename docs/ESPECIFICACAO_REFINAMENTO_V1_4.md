# V1.4 — Refinamento visual e otimização da Gestão de Jornadas

Leia o AGENTS.md, a documentação e a implementação atual do Portal das Jornadas de Educação.

Esta solicitação modifica a organização visual e funcional do módulo de Gestão de Jornadas recentemente desenvolvido.

Utilize as quatro imagens enviadas pelo usuário como referências:

- Imagem 1: interface atual de Gestão de Jornadas, que deverá ser reorganizada.
- Imagem 2: sistema Transforma Educação, referência para a apresentação em cartões.
- Imagem 3: página pública atual de detalhes do evento, cujo layout deve ser preservado.
- Imagem 4: janela modal do sistema Transforma, referência para a edição das informações.

Não copiar a identidade visual do Transforma. Utilizar somente sua organização de interface como inspiração.

## 1. Diagnóstico de desempenho

Antes de modificar o módulo, investigar a lentidão percebida pelo usuário.

Verificar:

- Tempo de carregamento da página.
- Quantidade de requisições ao servidor.
- Tamanho dos dados carregados.
- Renderizações desnecessárias.
- Consultas SQLite.
- Processamento e carregamento de imagens.
- Componentes e dependências carregados antecipadamente.
- Recarregamentos completos após operações de edição.
- Diferenças entre o ambiente de desenvolvimento e a versão compilada.

Registrar medições antes e depois das otimizações.

Não inventar causas ou resultados de desempenho.

Não remover funcionalidades ou verificações de segurança para obter melhor desempenho.

## 2. Novo layout de Gestão de Jornadas

Substituir a tabela extensa de jornadas por uma grade de cartões visuais, inspirada na segunda imagem de referência.

Cada cartão deverá apresentar:

- Arte ou capa da jornada.
- Identidade visual correspondente.
- Título da edição.
- Nome da temática.
- Ano.
- Situação de publicação.
- Situação das inscrições.
- Quantidade de inscritos.
- Total de vagas.
- Indicador visual de ocupação das vagas.

Utilizar a capa personalizada da edição, quando disponível, ou a arte original da temática.

Organizar os cartões de maneira responsiva:

- Até quatro cartões por linha em telas amplas.
- Três ou dois cartões conforme a largura disponível.
- Um cartão por linha em celulares.

Manter filtros administrativos compactos por título, temática, ano e situação.

Manter o botão Criar nova jornada.

Utilizar dados reais do ambiente atual nos indicadores, sem inserir quantitativos fictícios na interface.

## 3. Ações dos cartões

Apresentar ações principais de maneira compacta:

- Editar evento.
- Editar inscrição.
- Visualizar.
- Inscritos.
- Mais opções.

Reutilizar o gerenciamento de inscritos existente, sem implementar um novo dashboard nesta etapa.

Agrupar no menu Mais opções:

- Duplicar edição.
- Publicar ou retirar de publicação, quando permitido.
- Encerrar inscrições.
- Arquivar.
- Excluir definitivamente, somente quando permitido ao administrador.

Preservar as regras de negócio existentes.

Utilizar ícones com identificação acessível, textos explicativos e tooltips quando necessário.

Não apresentar o título completo da jornada dentro do texto de cada botão de edição.

## 4. Janela modal Editar evento

Substituir o fluxo extenso de edição das informações públicas por uma janela modal ampla, inspirada na quarta imagem de referência.

Ao clicar em Editar evento, carregar somente os dados da jornada selecionada.

A janela deverá ter rolagem interna e ações Salvar alterações e Cancelar.

Organizar todos os campos em seções na mesma janela, sem exigir navegação por várias páginas ou etapas obrigatórias.

Permitir editar todos os elementos apresentados na página pública de detalhes do evento:

- Título.
- Temática.
- Edição e ano.
- Descrição resumida.
- Sobre este encontro.
- Modalidade.
- Data inicial e final.
- Horários.
- Local.
- Município.
- Endereço.
- Carga horária.
- Programação.
- Palestrantes.
- Equipe formadora.
- Oficinas e atividades.
- Informações complementares.

Preservar os demais campos existentes que façam parte da apresentação pública.

Permitir adicionar, editar, remover e reorganizar itens da programação.

Preservar atividades que já possuam inscrições vinculadas, aplicando as regras de integridade existentes.

## 5. Identidade visual dentro da edição do evento

Incorporar uma seção Identidade Visual à janela Editar evento.

Preservar todas as funcionalidades de personalização desenvolvidas anteriormente.

Permitir alterar individualmente:

- Banner principal.
- Capa do cartão.
- Selo.
- Arte de divulgação.
- Plano de fundo.
- Outros elementos gráficos temáticos existentes.

Exibir as dimensões recomendadas, proporções, formatos aceitos e limites de arquivo definidos na implementação atual.

Apresentar prévia das artes e das cores.

Manter os recursos de restauração da identidade original.

A personalização deve continuar sendo independente por edição.

Preservar as marcas institucionais e a identidade geral do portal.

Não exigir novo upload de todas as artes quando somente uma informação textual for alterada.

## 6. Janela modal Editar inscrição

Criar uma janela independente para a configuração das inscrições.

Não misturar a configuração do formulário de inscrição com a edição da página pública do evento.

Permitir configurar:

- Total de vagas.
- Data e horário de abertura.
- Data e horário de encerramento.
- Público elegível.
- Restrições institucionais.
- Seleção de atividades.
- Regras de inscrição.
- Mensagens e orientações ao participante.
- Texto de confirmação da inscrição.

Preservar as regras existentes de vagas, titularidade, cancelamento e reinscrição.

## 7. Configuração dos campos da inscrição

Permitir que o administrador e o supervisor definam quais informações cadastrais deverão aparecer no formulário de inscrição de cada jornada.

Para cada informação, permitir configurar:

- Exibir no formulário.
- Exigir preenchimento, quando necessário.

Disponibilizar os campos já existentes no cadastro institucional:

- Nome completo.
- CPF.
- E-mail.
- Código INEP.
- Escola.
- GRE.
- Município.
- Matrícula funcional.
- Função.
- Componente curricular.
- Telefone.
- Formação acadêmica.
- Demais campos institucionais existentes.

Nome e CPF permanecem como identificadores da pessoa autenticada, independentemente das configurações visuais.

Os dados institucionais deverão ser carregados automaticamente do banco de dados e permanecer exclusivamente para leitura.

Não permitir que o participante altere seu cadastro institucional durante a inscrição.

Se uma informação institucional opcional estiver ausente e for exigida pela jornada, apresentar uma orientação clara para regularização administrativa.

Preservar a possibilidade de escolher entre vínculos profissionais existentes.

Não modificar os quatro campos obrigatórios do cadastro institucional: nome, CPF, e-mail e INEP.

## 8. Perguntas complementares da inscrição

Permitir adicionar perguntas personalizadas por jornada.

Tipos de campo:

- Texto curto.
- Texto longo.
- Número.
- Múltipla escolha.
- Caixas de seleção.
- Sim ou Não.

Cada pergunta deverá permitir:

- Título.
- Descrição ou instrução.
- Configuração de obrigatoriedade.
- Definição das alternativas, quando aplicável.
- Ordem de apresentação.
- Ativação ou desativação.

As respostas deverão pertencer à inscrição daquela jornada e não ao cadastro institucional do participante.

Preservar as respostas de inscrições anteriores quando uma pergunta for alterada ou desativada.

Versionar ou preservar o conteúdo original necessário à interpretação das respostas.

Não coletar informações sensíveis por padrão.

Aplicar validação no servidor de acordo com a configuração da jornada.

## 9. Pré-visualização da inscrição

Permitir que o administrador e o supervisor visualizem como ficará o formulário antes de salvar ou publicar.

Utilizar a identidade visual personalizada da jornada:

- Cores.
- Artes.
- Selos.
- Elementos decorativos.
- Botões temáticos.

A pré-visualização não deverá criar inscrições reais.

## 10. Simplificação da criação de jornada

Substituir a criação inicial extensa por uma janela modal compacta.

Solicitar inicialmente:

- Um dos quatro modelos institucionais.
- Título da edição.
- Ano.

Criar a jornada como rascunho.

Após a criação, apresentar seu cartão na Gestão de Jornadas.

Permitir completar as informações por meio das janelas Editar evento e Editar inscrição.

Somente exigir todas as informações indispensáveis quando a jornada for publicada ou as inscrições forem abertas.

Preservar as quatro temáticas oficiais existentes.

## 11. Otimização da implementação

Carregar inicialmente somente as informações resumidas necessárias à listagem de cartões.

Não carregar antecipadamente todos os formulários completos de todas as jornadas.

Carregar as janelas de edição e seus dados sob demanda.

Otimizar miniaturas e imagens, evitando carregar arquivos originais de alta resolução quando não forem necessários.

Utilizar carregamento progressivo de imagens fora da área visível.

Evitar requisições duplicadas e renderizações desnecessárias.

Após salvar uma alteração, atualizar somente os dados necessários da jornada correspondente, quando tecnicamente adequado.

Apresentar indicadores de carregamento, sucesso e erro.

Evitar perda de alterações não salvas.

Não criar estruturas paralelas de eventos ou inscrições.

Reutilizar componentes, modelos e serviços existentes.

## 12. Permissões

Administrador e supervisor poderão:

- Criar jornadas.
- Editar informações públicas.
- Alterar artes e cores.
- Configurar formulários de inscrição.
- Configurar programação e atividades.
- Publicar e arquivar jornadas, conforme as permissões aprovadas.

Preservar as restrições administrativas do supervisor relativas a participantes, importação de bases, colaboradores e redefinição de senhas de terceiros.

Aplicar todas as permissões também no servidor.

## 13. Identidade visual

Preservar:

- Anton nos títulos principais.
- Montserrat Bold nos subtítulos, botões e destaques.
- Montserrat Regular nos textos.
- Paleta institucional.
- Cabeçalho e menu administrativo atuais.
- Identidades específicas das quatro jornadas.

Utilizar cartões compactos, bordas suaves, espaçamento consistente e organização visual semelhante à segunda imagem.

As janelas modais devem ser responsivas, acessíveis por teclado e possuir fechamento adequado.

## 14. Restrições

- Não modificar a página inicial pública.
- Não reconstruir a página pública de detalhes do evento.
- Não modificar a área do participante, exceto o necessário para apresentar os formulários configuráveis.
- Não modificar os cadastros institucionais.
- Não excluir registros existentes.
- Não implementar credenciamento, avaliações ou emissão de certificados nesta etapa.
- Não utilizar dados reais nos testes.

## 15. Validação

Testar:

- Desempenho antes e depois.
- Listagem responsiva dos cartões.
- Carregamento das artes.
- Criação simplificada de jornadas.
- Persistência de rascunhos.
- Abertura independente das duas janelas de edição.
- Alteração das informações públicas.
- Alteração de imagens e cores.
- Configuração de campos da inscrição.
- Perguntas personalizadas.
- Validação de campos obrigatórios.
- Preservação dos dados institucionais.
- Preservação de inscrições e respostas anteriores.
- Publicação e visualização.
- Permissões de administrador e supervisor.
- Responsividade e acessibilidade.

Executar lint, testes unitários, E2E, build e verificação de tipos.

Atualizar a documentação e o CHANGELOG.

Apresentar um resumo das alterações e um comparativo de desempenho baseado em medições reais.

Não realizar commit ou push antes da aprovação do usuário.