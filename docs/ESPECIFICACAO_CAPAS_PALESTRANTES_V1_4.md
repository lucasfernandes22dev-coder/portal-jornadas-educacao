# Refinamento da V1.4 — Capas unificadas, abas internas e apresentação de palestrantes

Leia o AGENTS.md, a documentação e a implementação atual do Portal das Jornadas de Educação.

Utilize as três imagens enviadas pelo usuário como referências:

- Imagem 1: página pública de Eventos.
- Imagem 2: novo layout aprovado da Gestão de Jornadas.
- Imagem 3: referência visual para apresentação dos palestrantes na página pública.

Preserve as alterações anteriormente aprovadas.

## 1. Unificação da capa principal

Atualmente, os cartões da página pública de Eventos apresentam artes diferentes das utilizadas na Gestão de Jornadas.

Unificar a origem da imagem de capa.

Utilizar como referência visual as capas atualmente exibidas na Gestão de Jornadas, aprovadas pelo usuário.

A mesma capa deverá ser utilizada em:

- Cartões da página pública de Eventos.
- Cartões da Gestão de Jornadas.
- Cartões correspondentes em Minhas Inscrições, quando aplicável.

Criar ou reutilizar um único campo de capa principal por edição da jornada.

Quando o administrador ou supervisor substituir a capa na Identidade Visual, atualizar automaticamente sua apresentação em todos os ambientes que utilizam essa capa.

Não exigir uploads duplicados.

Quando não houver uma imagem personalizada, utilizar a capa original da temática.

Não modificar as artes originais dos quatro modelos institucionais.

Manter o banner interno da página de detalhes como um elemento personalizável independente.

Preservar as dimensões, proporções e validações de arquivos já implementadas, ajustando apenas o necessário para garantir consistência entre os cartões.

## 2. Gestão de Jornadas

Preservar o novo layout de cartões aprovado pelo usuário.

Manter:

- Imagens das jornadas.
- Títulos.
- Indicadores de publicação.
- Situação das inscrições.
- Quantidade de inscritos e vagas.
- Botão Editar evento.
- Botão Editar inscrição.
- Botão Visualizar.
- Botão Inscritos.
- Menu Mais opções.
- Filtros administrativos existentes.

Não reconstruir essa página.

## 3. Abas internas da janela Editar evento

Reorganizar a janela modal Editar evento em quatro abas internas:

1. Informações gerais.
2. Identidade Visual.
3. Programação.
4. Palestrantes e Equipe.

A janela deve abrir inicialmente em Informações gerais.

### Informações gerais

Manter os campos existentes referentes a:

- Título.
- Temática.
- Edição e ano.
- Descrições.
- Modalidade.
- Carga horária.
- Datas.
- Horários.
- Município.
- Local.
- Endereço.
- Informações complementares.

### Identidade Visual

Mover todos os campos existentes de personalização visual para esta aba.

Manter:

- Capa principal unificada.
- Banner interno.
- Selo.
- Arte de divulgação.
- Fundo decorativo.
- Demais artes temáticas existentes.
- Personalização da paleta de cores.
- Pré-visualização das imagens.
- Dimensões e formatos recomendados.
- Substituição e restauração das artes originais.

### Programação

Mover os campos de programação e atividades para esta aba.

Preservar o gerenciamento de horários, palestras, oficinas e demais atividades.

Manter a possibilidade de adicionar, editar, remover e reorganizar atividades, respeitando inscrições existentes.

### Palestrantes e Equipe

Centralizar o cadastro de palestrantes, formadores e integrantes da equipe nesta aba.

Não apresentar os conteúdos das quatro abas simultaneamente.

Preservar as alterações ainda não salvas quando o usuário alternar entre as abas.

Manter um rodapé fixo na janela com as ações Cancelar e Salvar alterações.

Alertar o usuário antes de fechar uma janela com alterações não salvas.

Validar todos os campos relevantes ao salvar e indicar em qual aba existe alguma pendência.

Preservar a janela Editar inscrição independente.

## 4. Cadastro de palestrantes

Permitir cadastrar vários palestrantes em uma mesma jornada.

Cada palestrante deverá possuir:

Campos obrigatórios:

- Nome completo.
- Função ou cargo.

Campos opcionais:

- Fotografia.
- Instituição.
- Minibiografia.

Permitir também:

- Definir ordem de apresentação.
- Editar informações.
- Substituir fotografia.
- Remover fotografia.
- Adicionar ou remover palestrantes, preservando referências existentes.
- Pré-visualizar o cartão do palestrante.

Utilizar a estrutura existente de palestrantes e equipe, ampliando-a quando necessário.

Não criar cadastros paralelos incompatíveis.

## 5. Fotografias dos palestrantes

Adicionar um campo individual de upload de fotografia.

Apresentar recomendações de imagem:

- Dimensões sugeridas: 800 × 1000 px.
- Proporção: 4:5.
- Formatos: PNG, JPG ou WebP.
- Preferencialmente retrato profissional.
- PNG com transparência permitido.

Validar conteúdo, formato, dimensões e tamanho no servidor.

Utilizar os mecanismos seguros de upload e armazenamento já implementados.

Não distorcer as fotografias.

Permitir ajustar o enquadramento da imagem quando tecnicamente viável.

Quando não houver fotografia, utilizar um elemento visual neutro.

Não gerar fotografias fictícias de palestrantes reais.

## 6. Apresentação pública dos palestrantes

Utilizar a terceira imagem fornecida como referência de composição visual.

Adicionar uma seção de destaque denominada Palestrantes na página pública de detalhes da jornada, preferencialmente logo abaixo do banner principal.

Apresentar os palestrantes em cartões verticais contendo:

- Nome completo.
- Função ou cargo.
- Fotografia em destaque.
- Instituição, quando preenchida.

Utilizar um design moderno, semelhante ao de conferências e eventos profissionais.

Os cartões poderão utilizar fundos temáticos, cantos arredondados e elementos gráficos sutis.

Aplicar automaticamente as cores e a identidade visual da jornada correspondente.

Preservar contraste e legibilidade.

Organizar os cartões de forma responsiva, com até quatro palestrantes por linha em telas amplas.

Não exibir a seção quando não existirem palestrantes cadastrados.

Não apresentar informações fictícias para preencher espaços vazios.

## 7. Botão de inscrição e organização da página pública

Posicionar o botão principal de inscrição no banner ou em uma área de destaque próxima ao título do evento.

Substituir o destaque visual atualmente ocupado pelo bloco de inscrição por uma apresentação mais valorizada dos palestrantes.

Preservar todas as informações importantes do evento:

- Datas.
- Horários.
- Local.
- Vagas.
- Período de inscrição.
- Situação das inscrições.

Reorganizar essas informações de maneira compacta.

Não remover a funcionalidade de inscrição.

Preservar as regras de autenticação, elegibilidade, vagas, cancelamento e reinscrição.

Manter o formulário de inscrição configurável desenvolvido anteriormente.

## 8. Identidade visual

Preservar:

- Anton nos títulos principais.
- Montserrat Bold nos subtítulos e destaques.
- Montserrat Regular nos textos.
- Identidade institucional do portal.
- As quatro temáticas oficiais.
- Personalizações independentes por edição.
- Cabeçalho e rodapé existentes.

Utilizar a terceira imagem somente como inspiração de layout, sem copiar marcas ou fotografias de terceiros.

## 9. Desempenho

Preservar as otimizações desenvolvidas na última revisão.

Carregar somente as miniaturas necessárias na listagem de jornadas.

Utilizar imagens otimizadas e carregamento sob demanda.

Evitar montar todos os formulários das abas simultaneamente quando isso gerar processamento desnecessário.

Carregar fotografias dos palestrantes em resoluções adequadas para a tela.

Evitar requisições duplicadas.

Após salvar uma alteração, atualizar somente os dados necessários.

Comparar o desempenho antes e depois, sem inventar resultados.

## 10. Permissões e dados

Administrador e supervisor poderão editar capas, artes, informações gerais, programação e palestrantes.

Preservar as demais restrições de acesso existentes.

Não excluir inscrições, participantes, colaboradores ou registros históricos.

Realizar migrações não destrutivas, caso sejam necessárias.

Manter fotografias enviadas, dados pessoais e arquivos locais fora do GitHub.

## 11. Validação

Testar:

- Mesma capa em Eventos e Gestão de Jornadas.
- Atualização da capa após substituição.
- Restauração da capa original.
- Navegação pelas quatro abas.
- Preservação das informações ao alternar entre abas.
- Salvamento e cancelamento.
- Cadastro de múltiplos palestrantes.
- Upload e substituição de fotografias.
- Exibição de nome e função.
- Aplicação das quatro identidades temáticas.
- Jornada sem palestrantes cadastrados.
- Funcionamento do botão de inscrição.
- Responsividade desktop e mobile.
- Permissões de administrador e supervisor.
- Desempenho antes e depois.

Executar lint, testes unitários, testes E2E, build e verificação de tipos.

Atualizar a documentação e o CHANGELOG.

Apresentar o resumo das alterações, capturas das interfaces e resultados das validações.

Não realizar commit ou push antes da aprovação do usuário.