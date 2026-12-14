# V1.4 — Gestão, criação e personalização das Jornadas Formativas

Leia o AGENTS.md, o README.md, o CHANGELOG.md, o PERMISSOES.md e a implementação atual da V1.3 do Portal das Jornadas de Educação.

Reutilize a estrutura existente de eventos, inscrições, atividades, autenticação e identidades temáticas.

Preserve todas as funcionalidades anteriormente aprovadas.

## 1. Nova aba Gestão de Jornadas

Adicionar uma nova página administrativa denominada Gestão de Jornadas.

Sugestão de rota: /admin/jornadas.

Disponibilizar a página para administradores e supervisores.

Adicionar a opção ao menu lateral, menu mobile e menu suspenso do cabeçalho autenticado.

Apresentar:

- Listagem das jornadas cadastradas.
- Pesquisa por título.
- Filtro por temática, ano e situação.
- Botão Criar nova jornada.
- Opção de editar.
- Opção de visualizar.
- Opção de duplicar uma edição existente.
- Opções de publicação e arquivamento.
- Quantidade de inscritos e vagas.

Reutilizar os registros existentes. Não criar uma estrutura paralela incompatível com o sistema atual.

## 2. Atualização das permissões

Alterar a matriz centralizada de permissões.

Administrador e Supervisor poderão:

- Criar jornadas.
- Editar jornadas.
- Duplicar jornadas.
- Alterar artes e identidade visual.
- Configurar informações gerais.
- Configurar programação.
- Cadastrar palestrantes e oficinas.
- Configurar vagas e inscrições.
- Publicar jornadas.
- Encerrar inscrições.
- Arquivar jornadas.

A exclusão definitiva permanece exclusiva do administrador, desde que não existam registros associados que precisem ser preservados.

Não permitir exclusão definitiva de jornadas que possuam inscrições, participações ou certificados vinculados.

Preservar todas as restrições anteriores do supervisor relacionadas a importação de bases, colaboradores, edição cadastral e redefinição de senhas de terceiros.

Aplicar as permissões no servidor e nas APIs.

## 3. Modelos oficiais de jornadas

Trabalhar exclusivamente com as quatro temáticas existentes:

- Cultura de Paz nas Escolas.
- Minha Escola é Antirracista.
- Escola Sustentável.
- Prevenção e Enfrentamento à Violência Contra a Mulher.

Não criar novas temáticas nesta etapa.

Na criação de uma jornada, apresentar inicialmente uma seleção visual dos quatro modelos.

Reutilizar as artes, selos, padrões gráficos e paletas existentes no projeto.

Cada temática funcionará como um modelo reutilizável para múltiplas edições.

Uma temática poderá possuir diferentes eventos, datas, municípios e programações.

Não duplicar a temática institucional ao criar novas edições.

Preservar as quatro jornadas atualmente exibidas no portal e impedir o reaparecimento automático do evento histórico fictício anteriormente ocultado.

## 4. Informações gerais

Implementar um formulário organizado em etapas.

Permitir configurar:

- Temática oficial.
- Nome da jornada.
- Título específico da edição.
- Ano.
- Descrição resumida.
- Descrição completa.
- Carga horária.
- Modalidade presencial, online ou híbrida.
- Público-alvo.
- Data inicial e final.
- Horários.
- Município.
- Local de realização.
- Endereço.
- Informações complementares.

Distinguir campos obrigatórios e opcionais.

Permitir salvar rascunhos incompletos, exigindo os campos indispensáveis somente no momento da publicação.

## 5. Identidade visual personalizável

Criar uma etapa denominada Identidade Visual.

Ao selecionar uma temática, carregar automaticamente sua identidade visual original.

Permitir substituir individualmente todas as artes temáticas utilizadas na edição.

Incluir, conforme a estrutura existente:

- Banner principal.
- Capa ou imagem do cartão do evento.
- Selo ou logotipo da jornada.
- Arte de divulgação.
- Plano de fundo decorativo.
- Outros elementos gráficos temáticos atualmente utilizados.

Não permitir alteração das marcas institucionais globais do portal por meio dessa configuração.

Antes de definir as dimensões definitivas, analisar os componentes, proporções e artes existentes.

Utilizar como referências iniciais:

- Banner principal: 1920 × 720 px.
- Capa do evento: 1200 × 675 px.
- Selo: 800 × 800 px, preferencialmente PNG transparente.
- Arte de divulgação: 1080 × 1350 px.
- Fundo decorativo: 1920 × 1080 px.

Caso as proporções existentes sejam diferentes, adaptar as recomendações e documentar os tamanhos finais.

Para cada campo de imagem, apresentar:

- Nome e finalidade da arte.
- Dimensões recomendadas em pixels.
- Proporção.
- Formatos aceitos.
- Limite de tamanho do arquivo.
- Pré-visualização da imagem atual.
- Opção de substituir.
- Opção de remover a personalização.
- Opção de restaurar a arte original.

Aceitar JPG, PNG e WebP.

Validar formatos, dimensões, tamanho e conteúdo real dos arquivos no servidor.

Não distorcer as imagens.

Implementar armazenamento persistente adequado para os arquivos enviados, fora do controle de versão.

Servir publicamente apenas as artes autorizadas de jornadas publicadas.

Não excluir as artes originais existentes.

## 6. Personalização de cores

Carregar automaticamente a paleta aprovada da temática.

Cultura de Paz:
- #533A91
- #7974B5
- #A995C7

Minha Escola é Antirracista:
- #EE8662
- #D97255
- #E7B95F
- #FBE3B1

Escola Sustentável:
- #49D6C4
- #48B95D
- #B4EC38
- #F4DC3B

Prevenção e Enfrentamento à Violência Contra a Mulher:
- #EE8AE5
- #E31A98
- #A45BE6

Permitir configurar:

- Cor principal.
- Cor secundária.
- Cor de destaque.
- Cor complementar, quando aplicável.
- Cor de fundo temático.

Utilizar seletores visuais de cores e campos HEX.

Apresentar pré-visualização em tempo real.

Adicionar opção Restaurar cores originais.

Armazenar a personalização por edição.

Uma alteração em determinada jornada não deverá modificar o modelo original nem outras edições.

Garantir contraste adequado e legibilidade dos textos e botões.

## 7. Aplicação da identidade temática

A identidade personalizada deverá ser aplicada de maneira consistente nas seguintes interfaces:

- Cartão público do evento.
- Página individual da jornada.
- Formulário de inscrição.
- Seleção de vínculo profissional.
- Seleção de oficinas.
- Confirmação de inscrição.
- Cartão correspondente em Minhas Inscrições.

Personalizar, quando adequado:

- Banners.
- Cabeçalhos temáticos.
- Botões principais.
- Bordas.
- Indicadores de etapas.
- Ícones.
- Elementos decorativos.
- Selos.
- Destaques visuais.

Utilizar os padrões gráficos oficiais de cada temática.

Não limitar a personalização apenas à troca da cor de um botão.

Preservar o cabeçalho institucional, a navegação geral e o padrão tipográfico do portal.

Preparar a identidade visual para futura reutilização nas páginas de credenciamento, avaliação e certificação, sem implementar esses módulos agora.

## 8. Programação e atividades

Reutilizar a estrutura existente de eventos e oficinas.

Permitir jornadas simples, com uma inscrição geral, e jornadas com atividades internas.

Permitir cadastrar e organizar:

- Palestras.
- Oficinas.
- Mesas-redondas.
- Intervalos.
- Abertura.
- Encerramento.
- Outras atividades.

Cada atividade poderá conter:

- Título.
- Descrição.
- Tipo.
- Data.
- Horário inicial e final.
- Local ou sala.
- Palestrante ou responsável.
- Quantidade de vagas, quando aplicável.
- Necessidade de inscrição específica.

Preservar as regras existentes de vagas e inscrições.

## 9. Configuração das inscrições

Permitir configurar:

- Quantidade total de vagas.
- Data e horário de abertura.
- Data e horário de encerramento.
- Público elegível.
- Restrições institucionais, quando necessárias.
- Seleção de atividades internas.
- Encerramento manual.

Não exigir informações profissionais opcionais para inscrição, exceto quando uma regra específica da jornada realmente depender delas.

Preservar os mecanismos existentes de cancelamento, liberação de vagas e reinscrição.

Não permitir inscrições duplicadas ou acima da capacidade configurada.

## 10. Situação da jornada

Separar a situação de publicação da situação das inscrições.

Situações de publicação:

- Rascunho.
- Publicada.
- Arquivada.

Situações das inscrições:

- Ainda não abertas.
- Abertas.
- Lotadas.
- Encerradas.

Permitir salvar rascunhos e continuar posteriormente.

Rascunhos não deverão aparecer na página pública de Eventos.

Jornadas arquivadas não deverão aceitar novas inscrições, mas seus registros históricos deverão permanecer disponíveis conforme as regras existentes.

Não deduzir presença ou participação com base apenas na situação da inscrição.

## 11. Pré-visualização

Adicionar uma opção de pré-visualização antes da publicação.

Permitir visualizar:

- Cartão público do evento.
- Página individual.
- Identidade visual aplicada.
- Programação.
- Página de inscrição.

Disponibilizar prévia desktop e mobile.

Permitir visualizar rascunhos somente aos colaboradores autorizados.

A pré-visualização não deverá criar inscrições reais.

## 12. Duplicação de jornadas

Permitir duplicar uma jornada existente para criar uma nova edição.

Copiar:

- Temática.
- Descrições.
- Identidade visual.
- Artes.
- Paleta de cores.
- Estrutura de programação.
- Configurações reutilizáveis.

Não copiar:

- Inscrições.
- Registros de presença.
- Participações.
- Certificados.
- Identificadores exclusivos.
- Situação de publicação.

A nova edição deverá começar como rascunho, permitindo revisar datas, horários, programação e vagas antes da publicação.

## 13. Banco de dados e armazenamento

Analisar a estrutura existente antes de implementar alterações.

Realizar migrações não destrutivas.

Preservar contas, colaboradores, participantes, vínculos, jornadas, atividades, inscrições e auditoria existentes.

Separar modelos institucionais das edições personalizadas.

Preparar o armazenamento de imagens para futura implantação institucional.

Manter arquivos de upload, banco de dados e backups fora do GitHub.

## 14. Identidade institucional

Preservar:

- Anton nos títulos principais.
- Montserrat Bold nos subtítulos, menus e destaques.
- Montserrat Regular nos textos.
- Paleta geral aprovada.
- Marcas institucionais.
- Página inicial.
- Estrutura geral da navegação.

As personalizações devem afetar somente a edição correspondente e seus componentes temáticos.

## 15. Restrições

Não implementar nesta etapa:

- Credenciamento.
- QR Code de presença.
- Avaliações.
- Geração de certificados.
- Envio de e-mails.
- Integração com WhatsApp.
- Novas temáticas.
- Dashboard gerencial completo.

Não utilizar dados reais durante os testes.

## 16. Implementação e validação

Dividir o desenvolvimento em entregas internas:

V1.4.1 — Menu, permissões e criação de jornadas em rascunho.

V1.4.2 — Modelos oficiais, upload de artes e personalização de cores.

V1.4.3 — Informações gerais, programação, atividades e inscrições.

V1.4.4 — Pré-visualização, publicação e duplicação de edições.

Validar cada entrega antes de avançar.

Testar especialmente:

- Criação por administrador e supervisor.
- Restrições de acesso do participante.
- Seleção das quatro temáticas.
- Persistência dos rascunhos.
- Substituição e restauração de artes.
- Personalização independente de cores.
- Aplicação temática no fluxo de inscrição.
- Validação de arquivos.
- Publicação e arquivamento.
- Duplicação sem registros de participantes.
- Preservação das jornadas e inscrições existentes.
- Responsividade e acessibilidade.

Executar lint, testes unitários, testes E2E, build e verificação de tipos.

Atualizar PERMISSOES.md, BANCO_DE_DADOS.md, DESIGN.md, REQUISITOS.md, ROADMAP.md e CHANGELOG.md.

Apresentar um resumo das alterações, dimensões definitivas das artes, decisões técnicas, testes e limitações.

Após minha aprovação, realizar o commit e o push para o GitHub.