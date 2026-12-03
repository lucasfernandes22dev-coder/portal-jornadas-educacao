# Registro de decisões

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
