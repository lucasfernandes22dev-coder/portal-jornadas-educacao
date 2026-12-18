# Requisitos iniciais

## Identidade visual dinâmica — 17/12/2026

Escopo em [ESPECIFICACAO_IDENTIDADE_DINAMICA.md](ESPECIFICACAO_IDENTIDADE_DINAMICA.md). Prioridade: identidade da formação ou do evento da página; evento aberto exibido na home; escolha nos selos; padrão institucional.

## Página inicial com a Jornada Formativa — 17/12/2026

Escopo em [ESPECIFICACAO_HOME_JORNADAS.md](ESPECIFICACAO_HOME_JORNADAS.md).

- A home tem uma só abertura: a do evento com inscrições abertas ou a institucional.
- As seções institucionais das Jornadas aparecem somente na home; as Temáticas Transversais, somente em Como Funciona.
- A quinta jornada só entra quando tiver identificação oficial.

## Regras de negócio da página inicial e das formações — 16/12/2026

Escopo em [ESPECIFICACAO_INICIO_COMO_FUNCIONA.md](ESPECIFICACAO_INICIO_COMO_FUNCIONA.md).

- Aparece na abertura, e no Inscrever-se da formação, somente evento publicado, dentro do período de inscrição e com vaga. A data de realização não é critério.
- Categoria, formação permanente e evento são níveis distintos. A página da formação existe mesmo sem evento; a inscrição acontece sempre na página do evento.
- Sem edição aberta: "Em breve", sem link. Uma edição: link direto. Várias: escolha da edição.
- O retorno após o login aceita apenas páginas de evento do portal, validado no servidor.
- Conteúdo não fornecido fica vazio e oculto. Proibido preencher com textos, números, fotos, materiais ou depoimentos fictícios.

## Capas unificadas e apresentação de palestrantes — 14/12/2026

Escopo vigente: ESPECIFICACAO_CAPAS_PALESTRANTES_V1_4.md. Compartilhar cover por edição entre Eventos/Gestão/Minhas Inscrições, com original aprovado como fallback e banner independente. Preservar grade/filtros/ações administrativos. Editor em quatro abas, estado não salvo conservado, rodapé fixo e validação de abas fechadas; Editar inscrição independente.

Ampliar presenters existente: nome/função obrigatórios, foto/instituição/minibiografia opcionais, ordem, edição/remoção e prévia. Upload privado seguro, proporção 4:5 recomendada, sem distorção, enquadramento visual. Página pública destaca palestrantes quando existentes, CTA perto do título e resumo compacto sem perder dados ou inscrição. Preservar autenticação/permissões/registros e regras de vagas/elegibilidade/cancelamento/reinscrição; sem módulos futuros. Testes, capturas sintéticas, comparação real de desempenho e aprovação antes de Git.

## Refinamento V1.4 — 14/12/2026

Escopo atual em [ESPECIFICACAO_REFINAMENTO_V1_4.md](ESPECIFICACAO_REFINAMENTO_V1_4.md), substituindo o editor principal por etapas: cartões responsivos com indicadores reais, criação compacta e duas janelas independentes de evento/inscrição. Manter gestão de inscritos existente e ações protegidas de publicação/duplicação/encerramento/arquivo/exclusão. Personalização dos seis slots continua por edição e só é aplicada ao salvar nas novas janelas.

Configurar campos institucionais somente para leitura e seis tipos de pergunta; validação integral no servidor, regularização administrativa de campo ausente, respostas versionadas com interpretação original, prévia não salva sem inscrição real. Preservar obrigatórios institucionais, vínculos, vagas, cancelamentos, reinscrição, registros e permissões anteriores. Resumos iniciais, editores sob demanda, miniaturas privadas e atualização localizada após salvar. Medir antes/depois separando desenvolvimento/compilado. Regras e limites em IMPLEMENTACAO_V1_4.md; resultados em VALIDACAO.md e DESEMPENHO_V1_4.md. Nenhum módulo futuro nem commit/push sem aprovação.

## V1.4 — Gestão de Jornadas — 10/12/2026

Implementação da [especificação recebida](ESPECIFICACAO_V1_4.md): menu e gestão para administrador/supervisor; quatro modelos fixos e múltiplas edições; rascunhos incompletos; editor por etapas; artes/cores por edição; programação/palestrantes/atividades; vagas e janela com horários; elegibilidade opcional conferida no servidor; prévia sem inscrições; publicação, encerramento, arquivamento, duplicação e exclusão protegida.

Rascunhos ficam fora da agenda; arquivadas não recebem novas inscrições, preservando registros do titular. Duplicação não copia registros pessoais ou publicação. Exclusão só administrador sem nenhuma associação, incluindo cancelamentos. Revisões impedem sobrescrita concorrente. Participante não edita dados institucionais; informações profissionais opcionais não bloqueiam inscrição sem restrição configurada. Regras de vagas, cancelamento, reinscrição e auditoria preservadas.

Upload JPG/PNG/WebP validado pelo conteúdo e dimensões, persistente fora de public/Git. Nenhum módulo futuro, nova temática ou mudança na home. Critérios detalhados, recomendações de imagens e limites em [IMPLEMENTACAO_V1_4.md](IMPLEMENTACAO_V1_4.md); matriz em [PERMISSOES.md](PERMISSOES.md).

## V1.3 — Supervisor e Gestão de Colaboradores — 10/12/2026

Escopo vigente em [ESPECIFICACAO_V1_3.md](ESPECIFICACAO_V1_3.md) e matriz em [PERMISSOES.md](PERMISSOES.md). Reutilizar autenticação/senha obrigatória para três perfis. Administrador gerencia colaboradores/participantes; supervisor consulta participantes e opera eventos existentes/inscrições conforme regras, sem criação/restauração de eventos, importação, alterações cadastrais ou gestão de contas. Restrições no servidor e nos menus; sem aba Eventos e Inscrições ou módulos futuros.

Colaboradores exclusiva de administrador: totais, pesquisa nome/CPF/e-mail, filtros perfil/situação, listagem, consulta/cadastro/edição, mudança admin/supervisor, reset de terceiros, ativação/desativação; sem logs. Quatro obrigatórios (nome/CPF/e-mail/perfil), opcionais telefone/setor/função, sem vínculo escolar. Senha temporária individual em novas contas e troca obrigatória. Revogar sessões por alteração de papel/situação; proteger último administrador ativo em transação.

Separar vínculos e contatos operacionais do cadastro institucional, mantendo uma credencial por CPF e contexto de sessão explícito. Associações individuais não duplicam senha/conta; importação não cria colaboradores nem habilita automaticamente CPF só de colaborador. Preservar dados/senhas/vínculos/inscrições/auditoria, home, eventos públicos, área do participante, fontes e paleta. Testar permissões com chamadas diretas, concorrência, revogação e navegação desktop/mobile, somente com dados sintéticos. Commit/push após aprovação.

## V1.2 — administração e importação institucional — 09/12/2026

Requisitos vigentes em [ESPECIFICACAO_V1_2.md](ESPECIFICACAO_V1_2.md), implementados conforme [regras de cadastro/importação, limites e migração](IMPLEMENTACAO_V1_2.md). Esta revisão substitui as restrições históricas de campos obrigatórios, importação e cabeçalho administrativo abaixo. Quatro obrigatórios (nome/CPF/e-mail/INEP), opcionais vazios, vínculos com INEP/função/componente, conta única por CPF, prévia sem gravação e confirmação explícita sem sobrescrever existentes. Administração abre participantes, sem aba de eventos ou logs visíveis; rotas/dados/auditoria preservados. Perfil participante continua só leitura. Testes só com dados sintéticos e commit/push após aprovação.

## Cabeçalho personalizado para participante — 09/12/2026

- Visitante, participante com senha obrigatória pendente e administrador mantêm o cabeçalho atual: Início, Sobre o portal, Eventos e Área do participante. Perfil personalizado somente para conta participante com sessão validada no servidor e `mustChange=false`; confirmação cadastral legada não é reintroduzida.
- Substituir o botão de acesso por avatar circular padrão, primeiro/último nome da conta e seta. Nome completo e identificação Participante no menu, com Meus dados → /participante/perfil, Minhas inscrições → /participante/inscricoes, Meus certificados → /participante/certificados e Sair → revogar sessão pela API existente e retornar à home pública.
- Fechar ao selecionar atalho, clicar fora, sair por Tab ou pressionar Escape; devolver foco ao acionador com Escape e oferecer Enter/Espaço, setas, Home/End. Erro de logout deve ser visível e permitir nova tentativa, sem simular encerramento da sessão.
- Usar sessão/contexto existentes, sem localStorage, nomes de exemplo fixos no componente, CPF/contatos no cabeçalho, novos campos, fotos, upload ou edição institucional. Login e troca de senha seguem redirecionamentos existentes, reidratando a sessão do servidor; navegação pública mantém o perfil.
- Preservar estrutura/identidade/fontes, home, cartões/detalhes de eventos, páginas internas, banco e fluxo administrativo. Nome compacto com truncamento; em celulares estreitos, avatar/seta acionam o menu com nome acessível e nome completo ao abrir. Testar acesso anônimo, senha inicial, login habitual, atalhos, sessão, logout/falha, teclado, nomes extensos e responsividade. Commit/push somente após aprovação desta revisão.

## Ajustes pontuais: inscrições, certificados e agenda — 04/12/2026

- Menu desktop/mobile com Meu Perfil, Minhas Inscrições e Meus Certificados; senha e saída preservadas. Perfil continua como entrada após login/troca obrigatória, sem modificar seus cartões ou permitir edição institucional.
- Minhas Inscrições mantém layout, anos, consulta e gerenciamento, somente com inscrições/participações não canceladas. Retirar elementos de certificação e opção de filtrar canceladas. Ao confirmar cancelamento no servidor, remover imediatamente o cartão inteiro; falha não remove a inscrição. Ocultar também ao recarregar e na API de registros, inclusive histórico associado à inscrição cancelada.
- **Regras de negócio preservadas:** cancelamento muda o status, sem excluir inscrição, snapshot, histórico ou auditoria; somente `status=inscrito` ocupa vaga de evento/oficina e constitui inscrição ativa. A reinscrição usa novo identificador e as mesmas validações de período, disponibilidade e vínculo institucional próprio. A validação de duplicidade por pessoa/evento e a gravação permanecem na transação existente, impedindo duas ativas simultâneas. Registros cancelados continuam na consulta administrativa.
- Meus Certificados é uma página protegida independente com ícone e mensagem exata “Nenhum certificado disponível”. Sem documentos, contadores fictícios, anos, filtros ou formulários. Não disponibilizar importação, geração, emissão ou download. Endpoint anterior fica inativo (404 após as proteções de acesso); tabelas/metadados/arquivos existentes preservados, sem migração ou exclusão.
- Eventos público apresenta todos os cartões cadastrados diretamente, inclusive anteriores, sem busca, filtros, botões de aplicar/limpar ou espaço reservado. Parâmetros antigos de URL não filtram. Reutilizar EventCard intacto e seu botão Conhecer o evento; preservar detalhes, elegibilidade, vagas e filtros administrativos.
- Preservar home, identidade, fontes, perfil e dados existentes. Verificar ciclo inscrição/cancelamento/reinscrição, auditoria, concorrência, navegação, agenda, cartões/detalhes e responsividade. Atualizar documentação/testes e aguardar aprovação antes de commit/push.

Esta revisão substitui o menu de duas páginas e a certificação na central unificada descritos abaixo. A organização anual permanece somente em Minhas Inscrições; a organização futura de certificados depende de nova solicitação.

## Área do participante simplificada e central por ano — 04/12/2026

- Menu com somente Meu Perfil e Minhas Inscrições e Certificados; Alterar senha e Sair abaixo das abas principais, em desktop/mobile. Meu Perfil é o destino de login, troca obrigatória e entrada `/participante`, mantendo dados/vínculos exclusivamente para leitura.
- Consolidar inscrições e histórico na central, com abas iniciais 2025, 2026 e 2027; ano atual selecionado quando disponível e anos adicionais derivados dos registros. Registros sem data ficam acessíveis em Sem data, sem inventar ano.
- Exibir jornada/identidade, evento, edição, data, local disponível, situações de inscrição/participação e certificado. Manter consulta, filtro de situação e cancelamento confirmado de inscrições próprias. Participação só é confirmada por registro explícito, nunca por inscrição ou data passada.
- Permitir registros históricos independentes de inscrição no portal, com dados originais/snapshot e associação à pessoa ou futuro vínculo por CPF normalizado. Não criar importação histórica administrativa nem geração/emissão automática.
- Certificados em armazenamento privado; botão funcional apenas com metadado vinculado ao titular e arquivo existente. Autorização no servidor para listar e baixar; sem documentos pessoais em public/ ou links sem autenticação. Participação confirmada sem documento disponível mostra “Certificado aguardando disponibilização”.
- Preservar contas, inscrições, vínculos, auditoria, interfaces públicas e painel administrativo. Endereços antigos redirecionam para perfil/central/agenda; estruturas internas permanecem. Sem certificados institucionais fictícios. Testes usam somente artefatos técnicos isolados e sem validade.
- Atualizar testes/documentação e aguardar aprovação antes de commit/push. Especificação recebida preservada em ESPECIFICACAO_CENTRAL_PARTICIPANTE.md.

Esta seção substitui a antiga Visão Geral e o histórico em aba separada. A política de consulta institucional abaixo continua vigente.

## Cadastro institucional somente para leitura — 03/12/2026

- Primeiro acesso: CPF/senha inicial → troca obrigatória → painel do participante. Retirada a conferência/complementação obrigatória. Após redefinição administrativa, a troca permanece obrigatória.
- Meu perfil e vínculos são consultas em cartões/listas, sem formulários, campos desabilitados ou ações de adicionar/editar/excluir. Separar dados pessoais e profissionais; exibir “Não informado” para valores vazios. Aviso de gestão pela Secretaria e orientação para suporte, sem criar solicitação cadastral.
- Todos os campos institucionais são protegidos contra alterações do participante, inclusive pelas APIs. Ações antigas de edição/conferência recusadas; operações administrativas autorizadas preservadas. Alterar a própria senha continua disponível.
- Participante com múltiplos vínculos pode visualizá-los e escolher um existente na inscrição, com titularidade validada no servidor. Regras restantes de inscrição não mudam.
- Remover dependência de `confirmed` em páginas, APIs, visibilidade e status administrativo. Preservar coluna/valores históricos, registros e auditoria. Contas antigas sem confirmação acessam após concluir a troca obrigatória, sem atualização em massa.
- Aviso de privacidade informativo no painel/perfil, sem edição ou ciência fabricada. Campos não armazenados pela base atual, como INEP/função/componente, ficam “Não informado”; não inventar valores ou equiparar representação à função.
- Preservar interfaces públicas e ajustes anteriores, identidade, banco e dados existentes. Atualizar testes e documentação. Commit/push somente após aprovação desta revisão.

Esta solicitação substitui as exigências anteriores de conferência obrigatória e edição cadastral pelo participante. Os registros históricos seguintes não voltam a autorizar essas operações.

## Remoção pontual na home — 03/12/2026

Remover o bloco único “Agenda formativa · Exemplos” da inicial, incluindo seus cartões, chamada, ação e aviso, além de contêiner/divisores exclusivos. As demais seções devem manter integralmente textos, imagens, selos, estilos, dimensões e comportamento, com continuidade direta entre Jornadas e Sobre o portal. Não remover o acesso geral à página de Eventos nem modificar agenda, detalhe de evento, participante, administração ou gerenciamento interno. Preservar as alterações anteriores já existentes. Documentar e validar desktop/mobile; novo commit/push somente depois da aprovação do usuário.

## Ajuste vigente de navegação e apresentação — 03/12/2026

- Retirar Formações do menu principal desktop/mobile, rodapé e atalhos para o catálogo na navegação pública; preservar rota, componentes, dados, ativos e identidades das quatro jornadas. A chamada secundária da abertura leva às jornadas na própria home.
- Retirar exclusivamente os filtros institucionais de GRE, município e escola da agenda pública, com seus estados/condições e espaço correspondente. Manter busca, temática, modalidade, período, limpeza e vazio, apresentando os cartões existentes e seus acessos “Conhecer o evento”.
- Preservar design e funcionalidades do detalhe individual do evento, permitindo somente a padronização tipográfica global. Filtros administrativos, cadastros e vínculos profissionais permanecem.
- Anton nativa 400 para títulos principais, títulos de seção, banners e números em destaque. Montserrat 700 para subtítulos, menus, botões e destaques; Montserrat 400 para leitura, formulários, tabelas e complementos. Fontes locais e configuração central nos estilos globais, sem síntese de negrito.
- Preservar abertura “Aprender juntos”, quatro selos, paleta, responsividade e acessibilidade. Não alterar banco/esquema, autenticação, inscrições ou permissões.
- Verificar links públicos, âncora das jornadas, botão dos cartões, navegação desktop/mobile, tipografia e fluxos existentes. Documentar resultados reais. Novo commit/push somente após aprovação desta revisão pelo usuário.

Este ajuste substitui descrições históricas de navegação e filtros públicos abaixo. A V1.1 de contas permanece integralmente em vigor.

## Escopo vigente — V1.1 local, 03/12/2026

A solicitação ESPECIFICACAO_V1_1.md autoriza autenticação no servidor e gestão de participantes com persistência SQLite local. Substitui a restrição de autenticação exclusivamente demonstrativa da etapa inicial abaixo; não autoriza produção, dados reais ou banco externo.

- Dois ambientes com login, navegação e permissões separados: participante e administração.
- CPF normalizado único por pessoa; conta separada dos múltiplos vínculos/matrículas, preservando zeros. Nesta base somente identificadores fictícios e inválidos são aceitos.
- Senha temporária, troca obrigatória, conferência cadastral e ciência de privacidade antes de liberar o participante; encerramento de sessão e verificação de rotas e APIs no servidor.
- Perfil próprio, vínculos próprios, eventos, inscrições/cancelamento e histórico de inscrições da base. Presença e participação efetiva não são inferidas.
- Administração: pesquisar, filtrar, consultar, cadastrar, editar, redefinir senha, bloquear/desbloquear, consultar último acesso e auditoria, importar CSV/XLSX com prévia e confirmação transacional.
- Hash de senha com sal, sessões revogáveis, limitação de tentativas, validação de origem/corpos e isolamento de titularidade. Nenhuma senha pessoal retornada ou registrada em logs.
- Inscrições guardam snapshot do vínculo pertencente à pessoa; conta e agenda compartilham a base local. Persistência sobrevive à recarga e ao reinício.
- Restauração visual expressamente escolhida pelo usuário: abertura original “Aprender juntos” e quadro de quatro selos, com seções e rodapé. Fontes, paleta e cabeçalho compacto preservados.

Sem credenciamento, QR Code, presença, avaliações, certificados, envio de e-mails, publicação ou push. Fluxos, limites, rotas e testes em AUTENTICACAO.md e VALIDACAO.md. O texto seguinte registra o escopo histórico da V1.

## Protótipo V1
- Home: apresentação, quatro formações, próximos eventos, indicadores (sem números oficiais inventados), espaços para materiais e histórico.
- Eventos: título, descrição, data, horário, local, modalidade, vagas, programação, palestrantes, oficinas opcionais, período de inscrição, link próprio.
- Formulário: nome, CPF, e-mail e confirmação, telefone, nacionalidade, gênero opcional, formação acadêmica, representante escolar, matrícula, GRE, cidade, escola, ciência sobre tratamento de dados. No exemplo Even3, nacionalidade não tem obrigatoriedade explícita; demais campos exceto gênero são marcados obrigatórios. Há reserva temporária de vaga; duração/regra ainda não definida.
- Propostas adicionais: função, componente curricular condicional, acessibilidade opcional, listas configuráveis, filtros GRE → município → escola, cadastro único autenticado e preservação dos dados profissionais no momento da inscrição. Não confundir representante escolar com função sem validação. Listas oficiais e alternativas do Even3 ainda não recebidas.
- Área do participante: perfil e histórico demonstrativos; painel administrativo: visão geral, criação/edição demonstrativa de eventos, gestão e exportação de inscritos fictícios. Eventos com ou sem atividades internas.

## Regras propostas para a versão real
CPF normalizado e validado, sem duplicidade por evento; matrícula preserva zeros; vagas controladas atomicamente no servidor; não revelar perfil apenas com CPF; autenticação e permissões; dados pessoais não aparecem em gráficos públicos; registrar status separadamente (inscrito, cancelado, presente etc.). Dados de acessibilidade somente quando necessários e com acesso restrito. Aviso de privacidade e base legal a validar institucionalmente antes de produção. Não interpretar leitura do aviso como consentimento genérico.

## Fora do protótipo inicial
Credenciamento real, QR Code, avaliações, emissão de certificados, integrações, envio de e-mails, hospedagem, autenticação real e banco de produção. Indicadores públicos devem distinguir participantes únicos, participações e inscrições.
