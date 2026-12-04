# Registro de decisões

## Separação de páginas e cancelamento oculto — 04/12/2026

Solicitadas três páginas no menu, mantendo Meu Perfil como destino padrão. Minhas Inscrições conserva seus cartões/anos e mostra registros não cancelados; Meus Certificados fica somente como estrutura visual com estado vazio e ícone. Senha/saída permanecem abaixo do menu. O modelo anterior de histórico/certificados é preservado, mas a rota anterior de download fica inativa e a projeção não disponibiliza certificados. Não há exclusão de dados ou novo módulo de certificação.

O sucesso da API de cancelamento remove o cartão do estado local diretamente, sem esperar uma segunda requisição e sem mostrar resumo cancelado. O servidor também omite inscrições canceladas e históricos ligados a elas da listagem de registros. O estado integral/auditoria e a consulta administrativa continuam conservando o cancelamento. Dados históricos independentes permanecem visíveis. Não foram alteradas as regras transacionais de vaga/oficina, vínculo próprio, período, reinscrição por novo registro ou unicidade da inscrição ativa.

As abas anuais disponíveis no início da visita permanecem após cancelar o último registro de um ano adicional, para manter foco/associação acessível e mostrar vazio no ano selecionado. Após recarregar, anos adicionais são derivados novamente dos registros não cancelados. Isso não conserva cartões ou informações da jornada cancelada.

Agenda pública usa todos os eventos cadastrados ordenados por data, sem controles e sem filtrar pela query string antiga. EventCard e detalhe não mudam; estilos de filtros compartilhados permanecem para a administração. Home, tipografia, ativos e estrutura de Meu Perfil preservados. Publicação depende de aprovação posterior.

## Central do participante — 04/12/2026

Solicitada a simplificação para duas abas principais: Meu Perfil (entrada padrão) e Minhas Inscrições e Certificados. Senha e saída ficam separadas abaixo. Vínculos continuam no perfil, sem edição. Rotas antigas são mantidas como redirecionamentos, sem apagar dados.

Inscrições atuais são lidas da base existente e combinadas, no servidor, com históricos privados opcionais. Tabelas adicionais são criadas sem recriar ou limpar as anteriores. Histórico conserva jornada/evento/edição/data/local/participação/snapshot e pode existir sem inscrição, associado por pessoa ou CPF normalizado quando a pessoa ainda não foi vinculada explicitamente. Titular explícito prevalece sobre CPF divergente.

Certificado disponível significa metadado ativo ligado a um registro próprio e PDF privado existente, até 20 MiB. O endpoint verifica sessão, troca obrigatória, papel e titularidade; usa chaves opacas e caminho real contido no diretório privado. Não há upload, geração, emissão institucional, importação histórica administrativa ou ligação pública a arquivos. A base de uso não recebe históricos ou certificados fictícios automaticamente.

Ano atual calculado em America/Fortaleza; abas base 2025/2026/2027 ampliadas a partir dos registros. Situação de participação não é inferida. Edição ausente no modelo de evento atual é exibida como “Não informado”; históricos guardam a identificação original. Identidade e código públicos, contas, inscrições e cadastros permanecem. Commit/push dependem de nova aprovação.

## Cadastro institucional protegido — 03/12/2026

O usuário definiu cadastro e vínculos do participante como exclusivamente institucionais e de consulta. A própria senha continua sob gestão da pessoa. A administração mantém cadastro/edição/importação/reset/bloqueio; nenhuma consulta de senha pessoal é permitida.

Removida a etapa de confirmação cadastral do primeiro acesso: a troca obrigatória leva ao painel. A coluna `confirmed` e a auditoria histórica permanecem sem alteração; o valor legado não bloqueia mais páginas/APIs/inscrições, não marca consentimento e não gera pendência administrativa. O endereço antigo redireciona de forma compatível. Não há migração ou exclusão de registros.

O aviso de privacidade fica disponível no painel e no perfil sem obrigar atualização ou confirmação. Ações legadas `profile`, `links` e `confirm` são recusadas no servidor; edições autorizadas usam a API administrativa existente. A inscrição continua escolhendo vínculos próprios e mantendo snapshot.

Reutilizados cartões, listas, fontes e cores. INEP/função/componente ainda ausentes do modelo local aparecem “Não informado”, sem novos campos de armazenamento ou dados inventados. Nenhum novo módulo ou alteração pública. As decisões anteriores de conferência e edição pelo participante abaixo são históricas e foram substituídas por esta solicitação.

## GitHub privado — preparação autorizada em 03/12/2026

O usuário solicitou repositório privado `portal-jornadas-educacao` para revisão do código e exigiu confirmação dos arquivos antes do commit/push. A conta foi verificada, o remoto privado criado, e o manifesto de 115 arquivos foi aprovado com “Pode mandar tudo”. Nenhuma implantação do site autorizada. Confirmada a manutenção apenas das credenciais fictícias existentes. Bancos, ambientes, tokens, senhas pessoais, bases de participantes e referências privadas ficam excluídos, inclusive do primeiro histórico. Sem alteração funcional ou visual. Procedimento e estado em PUBLICACAO_GITHUB.md.

## Decisões vigentes — 03/12/2026, V1.1 local

- O usuário escolheu restaurar a abertura original com “Aprender juntos” e quadro de quatro selos e priorizar a área do participante. Esta escolha substitui a inicial com imagem ampliada registrada abaixo. Catálogo e cartões voltaram à composição anterior; JPGs recebidos permanecem preservados, sem uso nas telas atuais.
- A especificação ESPECIFICACAO_V1_1.md autoriza backend local para autenticação e gestão de participantes. Implementado em Next.js/TypeScript com SQLite nativo do Node 24; sem serviço ou banco externo.
- Pessoa, conta, vínculos, sessões e auditoria separados. Agenda e inscrições existentes preservadas em documento transacionado na mesma base, evitando uma reconstrução dos módulos já aprovados.
- Sessão por cookie HttpOnly com token aleatório e verificador no banco; controle de permissão e primeiro acesso no servidor. Scrypt com sal para senhas; redefinição e bloqueio revogam sessões. Não se trata de autenticação simulada em localStorage.
- Cadastro manual/importação exclusivos da administração. Apenas dados fictícios: CPFs inválidos, nomes identificados como exemplo, e-mails @example.com e telefones de zeros. Não existe autocadastro público ou envio de e-mail.
- CSV/XLSX com limites, prévia e confirmação em transação. Matrícula textual e múltiplos vínculos. CPF imutável na edição. Redefinição gera temporária individual exibida uma vez.
- Este “V1.1” é o nome da solicitação atual de autenticação; não autoriza o credenciamento antes chamado V1.1 no roadmap.
- Infraestrutura de produção, base legal, retenção, backups, identidade institucional e segurança para dados reais continuam pendentes de homologação e autorização.

As entradas seguintes preservam decisões anteriores; em caso de divergência, prevalece esta seção e a especificação atual.

## Confirmado pelo usuário
- Ajuste posterior de 03/12/2026: ampliar a imagem principal e deixar a inicial temporariamente apenas com essa imagem e a logo da gerência abaixo; analisar as novas artes. Seções inferiores preservadas em componente separado e fora da renderização da home; novas artes aplicadas ao catálogo, sem novos módulos.
- Último ajuste de 03/12/2026: abertura sem botões, com a arte grande e centralizada. Cantos arredondados, sombra, GEFDP abaixo e cabeçalho menor preservados.
- Refinamento de 03/12/2026: imagem inteira com cantos arredondados e sombra (confirmado após esclarecer o termo “circular”), sem painel roxo adicional; botões à direita e texto menor no cabeçalho. Usada a versão atualizada da arte encontrada na pasta autorizada.
- Em 03/12/2026, refinada a abertura: logo das formações como imagem principal centralizada, com os botões dentro da imagem. A composição em duas colunas de 02/12 foi substituída; GEFDP abaixo preservada.
- Abertura com logo das formações e assinatura da GEFDP abaixo, seguindo o estilo do print do site Antes que Aconteça enviado em 02/12/2026. Aplicada composição com painel arredondado e fundo suave, preservando as cores das jornadas. A referência de estilo antes pendente foi recebida para esta alteração da página inicial.
- Uso das novas logos da GEFDP e das formações fornecidas em `Artes das Jornadas/` no protótipo local (02/12/2026). Somente os dois PNGs correspondentes foram incorporados aos ativos; publicação e homologação institucional continuam pendentes.
- Portal permanente com jornadas independentes e jornadas com atividades internas.
- Identidade própria do portal, com detalhes visuais por formação.
- Paleta inicial em DESIGN.md aprovada em 01/12/2026.
- Desenvolvimento incremental; começar pelo portal e inscrições e fortalecer demais pontos depois.
- Uso do Codex no VS Code para iniciar desenvolvimento.
- As artes adicionadas em `Artes das Jornadas/` orientam a identidade das jornadas (02/12/2026). Uma referência específica para o estilo geral do site será apresentada posteriormente.
- Anton e Montserrat indicadas para a tipografia do protótipo (02/12/2026). Aplicadas Anton Regular para títulos e Montserrat Regular/Bold para leitura e interface; homologação institucional permanece pendente.

## Proposto, sujeito a validação
Cadastro único, três ambientes (público, participante, administração), hierarquia programa/formação/edição/evento, stack Next.js/React/TypeScript/Tailwind, PostgreSQL/Supabase, regras de vagas e campos condicionais.

## Pendente
Infraestrutura/hospedagem, autenticação, listas oficiais GRE/município/escola, alternativas de formação e representação escolar, tipografia oficial, logotipos web aprovados, dados reais dos indicadores, formulários de avaliação, modelos de credenciamento e certificados. Nenhuma publicação autorizada.
