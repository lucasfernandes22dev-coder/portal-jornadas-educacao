# Gestão de Jornadas — V1.4

## Capas unificadas, abas e palestrantes — 14/12/2026

Esta revisão segue ESPECIFICACAO_CAPAS_PALESTRANTES_V1_4.md e substitui a organização anterior do editor em uma única sequência de seções. Os cartões, filtros, ações e indicadores da gestão são preservados.

### Capa compartilhada

JourneyCover é usado nos três ambientes e na prévia da capa. A única referência personalizada permanece journey.identity.arts.cover, projetada como coverId no resumo administrativo. Sem referência, usa JourneyArtwork com o JPG autorizado e intacto da temática, tal como na gestão aprovada. Banner, selo e demais slots permanecem independentes. Cartões públicos/inscrições usam proporção 16:9 e encaixe integral; capas personalizadas usam a mesma miniatura de 640 px. A substituição/restauração se aplica ao salvar; não há upload duplicado. Nas páginas já abertas, o refresh de foco existente atualiza a capa com os dados atuais, sem sobrescrever o snapshot histórico de título/vínculo/participação. Não há websocket ou assinatura em tempo real.

### Abas e validação

Informações gerais mantém campos públicos; Identidade Visual conserva seis artes, cores, recomendações e restaurações; Programação conserva atividades e responsáveis; Palestrantes e Equipe concentra o texto de equipe e a lista estruturada existente. Só a aba selecionada monta seu formulário, com o editor de palestrantes também carregado sob demanda. Estado compartilhado preserva alterações ao alternar. Abas oferecem setas, Home/End, seleção identificada, painel associado e rolagem horizontal no celular. Rodapé permanece visível com Cancelar/Salvar; fechar uma janela alterada exige descarte explícito.

Salvar valida dados de todas as abas, mesmo desmontadas, indica a aba com pendência e a abre quando detectada no cliente. Servidor repete validações, permissões/revisão e integridade. Datas/horários informados devem ser válidos; rascunhos ainda podem ter campos gerais não preenchidos. Nome e função/cargo são exigidos em cada palestrante adicionado; pendências impedem salvar. Entradas antigas não são alteradas automaticamente e não recebem cargos inventados: ao editar/salvar uma lista incompleta, completar a função ou remover a entrada. Configurar a inscrição não exige completar cargos do legado nem regrava a apresentação. Editar inscrição continua independente e preserva apresentações/fotos.

### Palestrantes e fotografias

Mesma lista journey.presenters, até 50 entradas. Campos opcionais aditivos: role (função/cargo), institution, photoId e photoPosition {x,y}, com coordenadas de 0 a 100. IDs e biography existentes são preservados. A ordem é a ordem do array. Remover/renomear um palestrante não apaga o texto de responsável das atividades nem inscrições/históricos. Não há cadastro paralelo ou inclusão na base de participantes/colaboradores.

Recomendação: retrato profissional 800 × 1000 px, 4:5; mínimo 160 × 200 px. PNG (inclusive transparência), JPG e WebP até 5 MiB, máximo 6000 px/eixo e 24 megapixels. Mesmo decoder Sharp: extensão/MIME/assinatura, decodificação completa, rejeição de animações, normalização WebP e remoção de metadados. Foto é encaixada sem distorção em uma área 4:5; controles horizontal/vertical ajustam o recorte de apresentação, sem modificar os pixels armazenados. A prévia mostra imediatamente o enquadramento.

POST /api/admin/jornadas/[id]/palestrantes/[presenterId]/foto prepara o arquivo com events:identity, origem, sessão/revisão e autorização revalidada depois do processamento. Compartilha o leitor multipart limitado e o armazenamento de artes. Não requer salvar um novo palestrante antes de preparar sua foto; só Salvar aplica a referência. A tabela journey_assets existente usa slot presenter:<id>; o servidor exige correspondência exata de edição e palestrante ao salvar. Não há migração SQL nova. Reutilizar foto de outra pessoa/edição por ID é recusado.

Fotos e miniaturas permanecem em .local/jornadas-artes ou PORTAL_UPLOADS_PATH, fora de public/Git. Mesmos limites de retenção: 120 arquivos por edição e 1 GiB em metadados; versões e uploads cancelados não são expurgados automaticamente. A equipe autorizada pode consultar arquivos preparados; público/participante só acessam referências vigentes conforme as regras de publicação/histórico. Remover/substituir uma foto retira seu acesso público anterior; os bytes são preservados. Duplicar cria novos IDs de palestrantes/arquivos e slots correspondentes, compartilhando somente bytes imutáveis, sem copiar inscrições ou criar pessoas. Backup continua incluindo banco e arquivos.

### Página pública

CTA de inscrição junto do título no banner, respeitando situação e prévia desativada. Datas, horários, local/município, vagas, período e situação ficam em um resumo compacto. Palestrantes aparece em cartões verticais com foto ou ícone neutro, nome, função, instituição quando presente e minibiografia quando informada. Grade até quatro por linha, reduzida a três/duas/uma. Usa as cores da edição; nenhum nome/foto é inventado para completar cartões. Sem palestrantes, a seção não é renderizada. Textos vazios de programação/equipe não criam seções vazias; demais informações existentes permanecem.

Home, cabeçalho/rodapé, fontes locais, autenticação, cadastro institucional, elegibilidade, formulário configurável, vagas e cancelamento/reinscrição permanecem. Medições em DESEMPENHO_CAPAS_PALESTRANTES_V1_4.md; resultados reais e limites em VALIDACAO.md. As três referências visuais citadas não vieram no anexo; aplicada a organização descrita com identidade institucional existente. Sem commit/push antes da aprovação.

## Configuração da inscrição e carregamento — 14/12/2026

Editar evento não sobrescreve a configuração da inscrição; Editar inscrição preserva os dados públicos/identidade. As duas operações exigem revisão atual. Regras obrigatórias são verificadas ao publicar e ao editar uma edição publicada. Retirar de publicação só é permitido sem qualquer inscrição/histórico associado; caso contrário, utilizar Arquivar. Mais opções atualiza as permissões e os indicadores do cartão antes de apresentar as ações, e o servidor repete a verificação na transação.

Os dados institucionais podem ser exibidos/exigidos por edição: nome, CPF, e-mail, INEP, escola, GRE, município, matrícula, função, componente curricular, telefone, formação acadêmica, representação, nacionalidade e gênero. Nacionalidade/gênero ficam ocultos por padrão. Nome e CPF continuam identificando a conta mesmo quando ocultos. Isso não muda os quatro obrigatórios do cadastro/importação: nome, CPF, e-mail e INEP. A configuração padrão não obriga retroativamente INEP vazio de vínculo legado. Todos os valores vêm da conta/vínculo no servidor; não são aceitas alterações cadastrais pelo formulário. Seleção entre vínculos existentes permanece. Um campo exigido e ausente bloqueia a inscrição com orientação para regularização administrativa; não surge um formulário cadastral.

Perguntas: texto curto (até 200 caracteres), longo (até 4.000), número finito (módulo até 10¹²), múltipla escolha única, caixas de seleção e Sim/Não. Até 30 perguntas e 30 alternativas por pergunta; título até 200, instrução até 1.000. Permitem ordem, ativação, obrigatoriedade e opções. Regras/orientações/confirmação até 4.000 caracteres cada. Perguntas ativas precisam de título e escolhas de ao menos duas alternativas preenchidas para publicação. Nenhuma pergunta sensível é criada por padrão.

A API valida perguntas/alternativas, tipos e obrigatoriedade; zero e Não são respostas válidas. Configuração alterada incrementa a versão; formulário desatualizado retorna 409. Cada inscrição guarda respostas com título, tipo, instrução, alternativas e obrigatoriedade originais, além de versão/configuração institucional e mensagens, sem atualizar o perfil. Alterar/desativar/remover pergunta não reescreve respostas anteriores. A duplicação gera novos IDs de perguntas e alternativas, sem copiar respostas. A consulta administrativa existente apresenta respostas e sua exportação autorizada inclui os valores com os rótulos originais. A projeção pública das inscrições não expõe respostas nem configuração capturada.

Pré-visualizar inscrição na janela usa o rascunho em memória, as artes/cores da edição e uma conta sintética. Não salva nem envia inscrições. A prévia completa em rota própria continua usando a última versão salva.

Somente resumos são enviados inicialmente a /admin/jornadas. O marcador interno do proxy solicita essa projeção ao layout; não concede autorização. Sessão/permissões continuam verificadas no servidor. Dados de uma edição e código dos editores são buscados em paralelo somente ao abrir; a prévia também é carregada sob demanda. Não há busca inicial duplicada de /api/portal. Salvar substitui somente o resumo correspondente, sem router.refresh ou navegação completa. Diagnóstico e limites de medição em [DESEMPENHO_V1_4.md](DESEMPENHO_V1_4.md).

Entrega local iniciada em 10/12/2026 conforme [especificação](ESPECIFICACAO_V1_4.md), refinada em 14/12/2026 conforme [novo escopo](ESPECIFICACAO_REFINAMENTO_V1_4.md). As edições reutilizam os eventos e inscrições do documento `portal`; as quatro temáticas são modelos fixos, separados das personalizações por edição. Não há tabela paralela de eventos, migração para serviço externo ou novos módulos de presença/certificação.

## Utilização

Entre em `/admin/entrar` como administrador ou supervisor e abra **Gestão de Jornadas** (`/admin/jornadas`). A página oferece busca por título, filtros temáticos/anuais/publicação, inscritos ativos e vagas totais. Criar nova jornada abre uma janela compacta com os quatro modelos oficiais, título e ano; a confirmação cria um rascunho persistente e acrescenta seu cartão sem navegação obrigatória. Os eventos antigos permanecem; o ID histórico `encontro-de-saberes` continua excluído da agenda pública.

A gestão apresenta cartões em até quatro colunas, reduzindo para três, duas e uma conforme a largura. Cada cartão oferece Editar evento, Editar inscrição, Visualizar, Inscritos e Mais opções. Editar evento abre uma janela ampla com quatro abas internas: Informações gerais, Identidade Visual, Programação e Palestrantes e Equipe. Abre inicialmente em Informações gerais; somente a aba selecionada monta os campos, preservando o rascunho no estado da janela. Editar inscrição abre outra janela com vagas, período, elegibilidade, campos, perguntas e orientações. Ambas têm Salvar alterações, Cancelar, estado de carregamento/erro e confirmação para descartar alterações. Esc, teclado e retorno de foco são preservados. O editor por etapas continua apenas na rota interna anterior, por compatibilidade. Rascunhos podem ser incompletos; os campos indispensáveis são marcados e validados ao publicar. Campos opcionais: descrição completa, carga horária, público-alvo descritivo, endereço, complementos, equipe e programação. Edições presenciais/híbridas precisam de município e local. Abertura e encerramento têm data e horário; vagas entre 1 e 10.000 ao publicar. Horários usam Brasília/Fortaleza. Os exemplos antigos mantêm a referência fixa de 01/12/2026 até que suas datas/horários sejam explicitamente alterados; novas edições usam o relógio real.

As restrições institucionais ficam vazias por padrão. GRE, município, escola, funções e formações acadêmicas só condicionam a inscrição quando configurados. Funções/formações aceitam um valor exato por linha, com alternativas dentro do mesmo campo e combinação entre campos. O texto público-alvo é descritivo. A validação usa o vínculo e a formação acadêmica da conta no servidor, e não dados forjados no POST. Um vínculo apenas com INEP é suficiente quando não existe restrição que dependa de outro campo. Não há edição cadastral pelo participante.

Atividades podem ser palestra, oficina, mesa-redonda, intervalo, abertura, encerramento ou outra; guardam descrição, data, horários, sala, responsável e vagas. São opcionais e podem ser reordenadas. Só atividades com inscrição específica aparecem como seleção no formulário. Capacidade total/da atividade não pode ficar abaixo da ocupação ativa; atividades com qualquer inscrição registrada não podem ser excluídas. Cancelamentos são preservados e liberam vagas, permitindo reinscrição sem duplicar inscrições ativas. Equipe estruturada com nome/apresentação é opcional e reutiliza o texto de equipe anterior.

## Artes e cores

A análise encontrou JPGs autorizados de 1920 × 1080 e composições SVG responsivas nos cartões/banners. Os SVGs e arquivos originais continuam no projeto. Para uploads, as recomendações abaixo indicam a área de composição; proporções diferentes são aceitas com encaixe integral (`contain`) e espaços laterais quando necessário. Não há corte ou distorção.

| Arte | Recomendação final | Proporção | Mínimo aceito |
|---|---|---|---|
| Banner | 1920 × 720 px | 8:3 | 640 × 240 px |
| Capa | 1200 × 675 px | 16:9 | 320 × 180 px |
| Selo/logotipo | 800 × 800 px | 1:1 | 128 × 128 px |
| Divulgação | 1080 × 1350 px | 4:5 | 270 × 338 px |
| Fundo | 1920 × 1080 px | 16:9 | 640 × 360 px |
| Símbolo central do selo | 400 × 400 px | 1:1 | 64 × 64 px |

JPG, PNG e WebP de até 5 MiB, máximo de 6000 px por dimensão e 24 megapixels. PNG transparente recomendado para selo. O servidor confere extensão, MIME, assinatura e decodificação completa com Sharp; rejeita animação/múltiplas páginas, conteúdo inválido e dimensões excessivas. Regrava como WebP removendo metadados e usando nome opaco. Cada campo apresenta finalidade, limites e prévia; remover personalização e restaurar original retiram somente a referência e precisam ser salvos. Nas novas janelas, o envio prepara a arte privada sem aplicar alterações ao evento. Salvar aplica a referência junto dos dados; Cancelar conserva a edição anterior. Arquivos preparados e depois descartados permanecem privados, sujeitos aos limites de retenção existentes. Alterar texto não exige reenviar as artes. A rota interna anterior mantém seu contrato de upload imediato.

Paletas originais preservadas em `src/lib/journeys/model.ts`, incluindo todas as cores aprovadas. Seletores e HEX configuram principal, secundária, destaque, complementar opcional e fundo, com prévia imediata e restauração independente. As cores de texto dos fundos/botões temáticos são calculadas entre preto e branco para contraste mínimo de 4,5:1. Textos sobre fundos decorativos têm base opaca. Cabeçalho institucional, marcas, fontes e home não recebem personalização por edição.

Componentes `EditionImage`, `EditionSeal`, `EditionBackground` e `editionStyle` aplicam a identidade no cartão, detalhe, inscrição/vínculo/atividades/confirmação e cartão de Minhas Inscrições. Banner, capa, selo, fundo e símbolo substituem os elementos correspondentes; divulgação personalizada aparece no detalhe. Restaurar usa as artes oficiais existentes. Quando não existe metadado de edição, a apresentação aprovada anterior permanece.

## Armazenamento e permissões

Arquivos em `.local/jornadas-artes`, fora de `public/` e do Git; caminho privado configurável por `PORTAL_UPLOADS_PATH`. Dentro do projeto somente `.local/` é permitido, com conferência do caminho real. Base/arquivos/backups devem ser guardados juntos para restauração. O adaptador local está isolado em `server/journey-assets.ts`, permitindo substituir o armazenamento quando houver implantação autorizada. Não foi conectado serviço externo.

Limites locais: 120 arquivos enviados por edição e 1 GiB de metadados de armazenamento. Substituições/restaurações não apagam arquivos físicos automaticamente. Duplicações criam novas referências de arte e compartilham arquivos imutáveis; a exclusão da edição não apaga arquivos usados por outra cópia. Não há rotina de expurgo nesta etapa; retenção/limpeza e infraestrutura institucional precisam de definição operacional posterior.

`GET /api/jornadas/artes/[id]?edicao=...` entrega referências atuais ao público/participante conforme a publicação. Publicadas: público. Rascunhos: equipe autorizada. Arquivadas: equipe e titular com inscrição ativa ou histórico explicitamente vinculado. A equipe autorizada também consulta artes preparadas/anteriores pertencentes à edição; para os demais, imagens sem referência atual retornam 404. Miniaturas privadas persistentes aceitam somente w=320, 640 ou 960, com a mesma autorização antes da leitura do cache, encaixe integral e sem ampliação. Os cartões usam w=640 para capas personalizadas e imagens fora da área visível são carregadas progressivamente. Respostas sem cache, `nosniff` e CSP restrita; imagens locais não passam pelo otimizador público do Next. Alteração de artes exige sessão válida, origem conferida, permissão e revisão atual. Autorizações são rechecadas após processamento assíncrono do arquivo.

Administrador/supervisor podem criar, editar, personalizar, organizar programação, publicar, encerrar, arquivar e duplicar. Exclusão definitiva somente administrador, sem nenhuma inscrição (inclusive cancelada) ou histórico/certificado associado. Cadastro institucional, colaboradores, importação e redefinição de senha de terceiros continuam exclusivos do administrador. A restauração antiga tem permissão própria e preserva edições personalizadas, inscrições e eventos com registros associados.

## Publicação, prévia e integridade

Rascunho/publicada/arquivada são independentes de em breve/abertas/lotadas/encerradas. Arquivar retira da agenda e impede novas inscrições; o histórico próprio permanece disponível. Não se deduz presença. Publicar valida campos essenciais, datas, horários e capacidade. Alterar uma edição publicada mantém as validações indispensáveis. O editor não pode trocar publicação via payload de salvamento. Revisões incrementais impedem sobrescrita silenciosa entre sessões (409; recarregar antes de continuar).

Prévia protegida em `/admin/jornadas/[id]/previsualizar`, da última versão salva, com cartão, detalhe/programação e formulário de inscrição. Frames de 1100/390 px exercitam os breakpoints reais, com rolagem interna quando necessário. Dados da prévia são sintéticos e sua confirmação está desativada, com bloqueio adicional no handler cliente; a API continua verificando contexto participante e publicação. O link não torna o rascunho público.

Duplicação copia somente configuração reutilizável, artes, cores e programação, gera IDs novos de edição/atividades/palestrantes/artes, começa rascunho e não copia inscrições, históricos ou certificados. Revise datas/vagas antes de publicar. A exclusão é confirmada na interface e protegida em transação no servidor. Auditoria guarda ações/IDs sem credenciais ou conteúdo dos arquivos.

Migração V4 aditiva/idempotente: `journey_assets` e `participant_history.eventId` opcional; eventos legados não são regravados automaticamente. Consultar [BANCO_DE_DADOS.md](BANCO_DE_DADOS.md), [PERMISSOES.md](PERMISSOES.md) e os resultados reais em [VALIDACAO.md](VALIDACAO.md). Commit e push desta V1.4 aguardam aprovação específica.

Históricos antigos sem eventId conservam o snapshot original. Ao editar uma edição com correspondência única por temática, título e data, somente o novo vínculo técnico é preenchido para preservar a associação após renomear ou alterar datas. Identificações ambíguas impedem alterar esses três campos até revisão dos vínculos; não são associadas automaticamente.

A prévia embutida permite enquadramento somente na mesma origem e apenas na rota administrativa com embed=1; a sessão continua obrigatória. As demais páginas preservam X-Frame-Options DENY. A situação visual da prévia é projetada como publicada sem gravar essa alteração. Nenhuma ação de inscrição real é habilitada.
