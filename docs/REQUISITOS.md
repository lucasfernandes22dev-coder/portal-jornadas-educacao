# Requisitos iniciais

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
