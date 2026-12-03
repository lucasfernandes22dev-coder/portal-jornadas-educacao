# Histórico

## 2026-12-03 — primeiro commit/push autorizados pelo usuário

- Aprovado o manifesto de 115 arquivos para o repositório privado `lucasfernandes22dev-coder/portal-jornadas-educacao`, branch `main`, mantendo as exclusões e somente exemplos fictícios de credenciais.
- Atualizada a documentação de autorização, sem modificar o conjunto aprovado, a lógica do site ou a identidade visual. Primeiro commit preparado para varredura de conteúdo e histórico antes do envio, seguida de comparação dos SHAs local/remoto e estado da árvore de trabalho.

## 2026-12-03 — preparação para GitHub privado, aguardando confirmação

- Verificada ausência de Git instalado e de histórico/repositório local. Ferramentas portáteis oficiais preparadas fora do projeto, com SHA-256 verificado. Git local inicializado em `main`, sem commit ou push.
- `.gitignore` ampliado para ambientes, credenciais/chaves, bancos/journals/dumps, planilhas, importações/exportações/backups, editor e artefatos. Mantidos `src/data/`, código, testes, documentação e ativos web autorizados. Arquivos locais preservados.
- Usuário confirmou manter apenas exemplos fictícios de credenciais existentes. Preparados varredura de segredos/CPFs e manifesto do índice para revisão antes do envio. Nenhuma lógica de aplicação ou identidade visual alterada.
- Documentado o procedimento em PUBLICACAO_GITHUB.md e o manifesto em ARQUIVOS_PARA_GITHUB.md. Conta autenticada e remoto privado/vazio criado em `lucasfernandes22dev-coder/portal-jornadas-educacao`, branch padrão `main`. Configurado `origin` e identidade de commit com noreply, sem modificar configuração global. Commit/push dependem da confirmação expressa do usuário.

## 2026-12-03 — V1.1 local de autenticação e gestão de participantes

- Restaurada por escolha explícita do usuário a abertura “Aprender juntos” com quadro dos quatro selos, faixa institucional, seções e rodapé; catálogo/cartões anteriores retomados. Fontes Anton/Montserrat, paleta e cabeçalho compacto preservados. Artes JPG recebidas permanecem guardadas, sem uso atual.
- Implementados login CPF/senha no servidor, sessão revogável por cookie HttpOnly, senha temporária, troca obrigatória, conferência cadastral/aviso de privacidade, logout e proteção de páginas/APIs. Senhas scrypt com sal; hash de tokens, expiração/inatividade, origem e limite transacional de tentativas.
- Criados ambientes próprios de participante e administração. Perfil, múltiplos vínculos/matrículas, eventos, inscrições próprias, cancelamento e histórico de inscrições; administração com busca/filtros, cadastro/edição, redefinição individual, bloqueio/desbloqueio, último acesso e auditoria sem senhas.
- Persistência SQLite local centraliza contas/vínculos/sessões e o documento de eventos/inscrições existente. Snapshot da inscrição obtido no servidor a partir de vínculo do titular; dados de outros participantes omitidos da consulta pública. Dados sobrevivem à recarga/reinício.
- Importação CSV/XLSX com limites, prévia sem escrita, validação fictícia, agrupamento de matrículas e confirmação em transação. Incluídos ExcelJS, Zod e server-only; corrigida dependência transitiva UUID. `.local/` ignorada.
- Executados lint, 12 testes unitários, 24 E2E desktop/celular, axe, build, tipos, auditoria de dependências e verificação do build local: aprovados. Zero vulnerabilidades conhecidas na auditoria final. Resultados e limites reais em VALIDACAO.md; inventário em ARQUIVOS_V1_1.md; credenciais e rotas em AUTENTICACAO.md.
- Especificação recebida preservada e documentação atualizada, distinguindo escopo vigente dos registros históricos. Atalho existente reaberto e preservado. Sem dados reais, produção, banco externo, e-mails, credenciamento, presença, QR, avaliações, certificados ou push.

## 2026-12-03 — inicial apenas com arte e GEFDP; novas artes no catálogo
- Ampliada a abertura de 1200 para até 1600 px, mantendo imagem inteira, cantos arredondados, sombra e assinatura GEFDP. Inicial sem botões, seções inferiores ou rodapé; menu e aviso de protótipo preservados.
- Conteúdo anterior guardado em `HomeSections`, fora da renderização atual. Rotas internas continuam disponíveis e conservam seus rodapés. Retirado do menu o link para a seção “Sobre” temporariamente ausente.
- Analisados os cinco novos JPGs em `Artes das Jornadas/` e incorporadas cópias sem edição em `src/assets/journeys/`, com procedência e SHA-256. Marca geral no catálogo e quatro artes temáticas nos cartões, preservando títulos e ações HTML.
- Criado `JourneyArtwork` reutilizável. PNG principal preservado na home; PDFs e referências anteriores permanecem fora dos ativos web. Sem módulos futuros, dependências, alterações de domínio, publicação ou push.
- Atualizado o cenário existente de navegação para verificar home simplificada e cartões no catálogo. Lint, tipos e build aprovados; 12 testes de navegador aprovados em 34,7 s, com axe sem violações nos critérios examinados.

## 2026-12-03 — abertura sem botões e imagem ampliada
- Lint, checagem de tipos e build aprovados.
- Retirados os dois botões da abertura conforme solicitado. A arte ocupa toda a largura disponível (até 1200 px), centralizada, com cantos arredondados e sombra preservados; GEFDP abaixo e cabeçalho menor mantidos.
- Removidos imports e estilos exclusivos das ações e da grade lateral. Atualizado `sizes` da imagem para a largura integral. PNG original e navegação do cabeçalho preservados.
- Inspeção em 320, 390, 768, 1280 e 1440 px: imagem centralizada, largura integral, ausência de botões e sem rolagem horizontal. Executados quatro testes existentes de navegação/acessibilidade em desktop e celular, aprovados em 18,8 s. Resultados finais em VALIDACAO.md.
- Sem alteração de regras, dados fictícios, dependências ou módulos; nenhuma publicação ou push.

## 2026-12-03 — arte arredondada com sombra, ações à direita e cabeçalho menor
- Confirmado com o usuário o uso da arte inteira com cantos arredondados e sombra, sem recorte circular. Retirado o painel roxo adicional e reposicionadas as ações à direita da imagem no computador; em telas de até 800 px, ações abaixo da arte.
- Incorporada a versão atualizada pelo usuário de `Logo das formações.png` (1640 × 811), com SHA-256 conferido e procedência atualizada. Imagem sem edição ou recorte; catálogo também recebe o arquivo atualizado.
- Sombra suave aplicada por CSS somente à imagem, com página branca ao redor. Preservada a assinatura GEFDP abaixo da abertura.
- Reduzida a marca no cabeçalho e sua altura; ajustada a posição do menu móvel. Estilos limitados ao cabeçalho, preservando a marca do rodapé e os rótulos de navegação.
- Inspeção em dez larguras, de 320 a 1440 px: imagem proporcional, sombra presente, fundo adicional transparente, ações nas posições esperadas e ausência de rolagem horizontal. Links e menu de tablet verificados. Resultados finais em VALIDACAO.md.
- Lint, tipos e build aprovados; 12 testes de navegador aprovados (48,1 s), incluindo axe nas sete telas em desktop e celular.
- Sem mudanças de domínio, módulos futuros, dependências, publicação ou push.

## 2026-12-03 — arte principal central com botões dentro do banner
- Atendido o refinamento solicitado: logo das formações inteira, ampliada e centralizada na abertura, com “Explorar eventos” e “Conhecer as formações” sobre a base livre da imagem. Retirado o texto lateral; GEFDP centralizada abaixo preservada.
- Em telas de até 768 px, a base roxa do mesmo banner acomoda botões empilhados para não cobrir marcas e selos. Mantidos links reais, texto alternativo, título semântico para leitores de tela e foco visível.
- `FormationIdentity` recebe `sizes` específico para a abertura de até 1200 px; catálogo e PNGs originais preservados. Removidos estilos da composição anterior.
- Testados os dois acessos e layout em dez larguras de 320 a 1440 px; arte em proporção 16:9, ações dentro do banner, assinatura abaixo e nenhuma rolagem horizontal nas verificações. Capturas em `tmp/logos/banner-central-*.png`.
- Lint, checagem independente de tipos e build aprovados. 12 testes de navegador aprovados (52,7 s), com axe sem violações nas sete telas em desktop/celular. Resultado e limite da rodada inicial de tipos registrados em VALIDACAO.md.
- Sem novas dependências, módulos futuros, alterações de domínio, publicação ou push.

## 2026-12-02 — abertura conforme o print enviado
- Recebida a referência de estilo do site Antes que Aconteça. Reorganizada somente a abertura da home em painel lavanda suave com cantos arredondados: arte original das formações à esquerda e apresentação/ações à direita, empilhadas no celular.
- Logo original da GEFDP centralizada abaixo do painel, conforme solicitado. Retirados o quadro anterior de quatro selos, a faixa textual institucional e a repetição da arte na seção de formações da home; catálogo e rodapé preservados.
- Criado componente `HomeIntro`, reutilizando os ativos existentes, sem alterações nos PNGs. Legenda opcional em `FormationIdentity`; imagem inicial carregada imediatamente. Removidos os estilos exclusivos da abertura antiga.
- Preservadas fontes Anton/Montserrat, paleta aprovada, navegação, quatro cartões, fluxos e dados fictícios. Sem módulos futuros, dependências, publicação ou push.
- Lint e tipos aprovados; 12 testes de navegador aprovados (38,9 s), incluindo acessibilidade automatizada nas sete telas em desktop/celular; build aprovado. Inspeção adicional em 320, 390, 768, 800, 900, 1024, 1280 e 1440 px: imagens carregadas, GEFDP abaixo do painel, sem rolagem horizontal ou erros de JavaScript observados.

## 2026-12-02 — logos fornecidas da GEFDP e das formações
- Analisados os dois novos PNGs e o PDF da caneca em `Artes das Jornadas/`. Incorporados somente os PNGs explicitamente fornecidos para uso no protótipo, com cópias idênticas aos originais e procedência/SHA-256 em `src/assets/branding/README.md`.
- Incluída a assinatura original da GEFDP na faixa institucional da home e no rodapé. Uma janela CSS oculta apenas margens transparentes; painel branco preserva as cores e o contraste da assinatura no rodapé.
- Aplicada a composição completa “Frente Estratégica Formação · Jornada Formativa” no início e no catálogo de formações, com legenda, texto alternativo e imagens responsivas via `next/image`. Carregamento imediato no catálogo e sob demanda na seção da home.
- Preservados paleta, Anton/Montserrat, cabeçalho, selos existentes, fluxos e dados fictícios. Sem módulos futuros, novas dependências, upload, publicação ou push. PDFs e referências privadas continuam fora dos ativos web.
- Lint, tipos e build aprovados; 12 testes de navegador aprovados (40,4 s), incluindo axe nas sete telas em desktop e celular. Inspeção adicional da home/catálogo em 320, 390, 768, 900, 1024 e 1440 px sem rolagem horizontal, imagens quebradas ou solicitações externas observadas.

## 2026-12-02 — fontes Anton e Montserrat
- Atendida a seleção de fontes do usuário: Anton Regular nos títulos principais, seções e destaques temáticos; Montserrat Regular/Bold nos textos, menus, formulários, marca e selos.
- Incluídos arquivos oficiais do repositório Google Fonts e licenças OFL em `src/app/fonts/`, com procedência e hashes. Carregamento por `next/font/local`, sem dependência do Google durante navegação ou build e sem instalar fontes no Windows.
- Anton usada no peso oficial Regular (400), sem simular uma variante Bold. Montserrat utiliza Regular (400) e Bold (700); removidos pesos intermediários anteriores e desabilitada síntese de fonte.
- Ajustados espaçamento dos títulos, dimensões das legendas e distribuição dos cartões para acomodar a largura da Montserrat. Menu recolhível passa a atender tablets até 1000 px, preservando a marca em uma linha.
- Lint, checagem de tipos e build aprovados; 12 testes de navegador aprovados (50,1 s), com axe sem violações nas sete telas examinadas em desktop e celular. Inspeção adicional das fontes e layout em 320, 390, 768, 900, 1024 e 1440 px.
- Confirmados carregamento efetivo de Anton/Montserrat e requisições de fontes apenas ao servidor local. Documentados execução e limites em README, DESIGN, DECISOES, IMPLEMENTACAO e VALIDACAO.
- Paleta, símbolos, dados fictícios e regras de inscrição preservados. Sem módulos futuros, novas dependências npm, serviços externos, publicação ou push. Homologação institucional permanece pendente.

## 2026-12-02 — identidade das jornadas a partir das novas artes
- Analisadas localmente as oito páginas dos quatro PDFs de `Artes das Jornadas/Capa - Artes das Jornadas/`. Registrada a orientação de usar essas artes para a identidade das jornadas e aguardar outra referência para o estilo geral do site.
- Substituídos os ícones genéricos por selos circulares com dois anéis, texto ao redor e símbolos preenchidos, com bandeira e símbolo feminino inclinados, punho erguido e folhas.
- Aplicada a marca “Jornada Formativa — Educação Sem Barreiras” e o monograma F com capelo no cabeçalho, rodapé e apresentação; incluído ícone SVG para a aba do navegador.
- Criados componentes reutilizáveis de marca, selo e faixas temáticas; atualizados catálogo, cartões e detalhes dos eventos com títulos e fundos inspirados nas capas. Paleta aprovada e base neutra preservadas.
- Mantidos os PDFs originais fora dos ativos públicos; incluída a nova pasta de artes no `.gitignore`. Sem cópia de brasões, fontes incorporadas ou assinaturas governamentais para o portal.
- Corrigido o nome acessível da marca após a primeira análise axe e o corte de legenda de evento observado na largura de 320 px. Revisadas também as larguras de 768, 1024 e 1440 px, sem rolagem horizontal da página ou IDs SVG duplicados nas telas examinadas.
- Verificação final com lint, tipos, 8 testes de domínio, 12 testes de navegador (38,3 s) e build aprovados; axe sem violações nas sete telas em desktop e celular. Navegador integrado segue indisponível; usadas capturas locais.
- Atualizados README, DESIGN, DECISOES, IMPLEMENTACAO e VALIDACAO. Tipografia permanece adaptação com fontes do sistema; homologação institucional e referência geral do site continuam pendentes. Sem alterações nas regras de inscrição, módulos futuros, dependências ou serviços externos.
- Recriado o atalho `Portal das Jornadas` após constatar sua ausência na Área de Trabalho, com o mesmo destino do lançador existente. Removidos individualmente os temporários da análise; quatro PDFs originais preservados.

## 2026-12-02 — atalho para abrir o portal
- Criado `Portal das Jornadas.lnk` na Área de Trabalho, apontando para `scripts/abrir-portal.cmd`.
- Adicionado lançador local que encontra o Node instalado/portátil, inicia o código atual em modo de desenvolvimento e aguarda a página responder antes de abrir o navegador padrão.
- Reutilizada a execução quando o portal já responde na porta 3000; outro aplicativo nessa porta gera mensagem de erro. Mantido acesso somente em 127.0.0.1 e telemetria do Next.js desativada.
- Documentados uso do ícone, encerramento do servidor e necessidade de atualizar o atalho caso a pasta seja movida. Nenhuma dependência instalada ou configuração global alterada.
- Sintaxe do lançador, inicialização, resposta HTTP 200 e reutilização do servidor verificadas. Lint, checagem de tipos e build executados novamente e aprovados.

## 2026-12-02 — revisão incremental e nova validação da etapa 1
- Relidos AGENTS.md, README.md, PROMPT_INICIAL.md e todos os documentos de docs/; analisados os quatro PNGs e as renderizações locais do PDF e AI de referencias/ com Poppler.
- Preservada a implementação encontrada, incluindo arquitetura modular, paleta aprovada, telas, perfis fictícios e estado somente em memória. Nenhuma referência privada copiada para public/.
- Centralizadas as validações de eventos em `eventError`, compartilhada pelo editor administrativo e pelo reducer. Reforçada a preservação de oficinas com inscrições ativas também nas alterações do estado.
- Rejeitados conteúdo obrigatório vazio, datas inexistentes, horários inválidos, vínculos inconsistentes, oficinas duplicadas e capacidades não inteiras ou fora dos limites já definidos no formulário.
- Adicionados testes de regressão para oficinas ocupadas e validação administrativa: 8 testes de domínio e 12 testes de navegador aprovados, em desktop e celular; axe sem violações nas sete telas examinadas.
- Executados novamente lint, checagem de tipos e build, todos aprovados. Executado servidor local de produção em 127.0.0.1:3000, com HTTP 200 nas sete rotas principais e HTTP 404 para página inexistente e tentativa de acesso a uma referência privada.
- Atualizados README.md, IMPLEMENTACAO.md e VALIDACAO.md com execução, cenários manuais, resultados desta revisão e limites. Navegador integrado indisponível; inspeção visual realizada nas capturas locais dos testes.
- Mantidas as dependências existentes e as pendências institucionais. Sem módulos futuros, banco, autenticação real, publicação, envio de arquivos a serviços externos ou push.

## 2026-12-01 — protótipo local da etapa 1
- Lidos os documentos iniciais e analisadas as referências PNG, PDF e AI localmente; nenhuma arte privada copiada para ativos públicos.
- Criada a aplicação com Next.js, React, TypeScript e Tailwind, dados fictícios separados da interface e componentes reutilizáveis.
- Implementados início, catálogo das quatro formações com a paleta aprovada, agenda filtrável, detalhes e link próprio dos eventos.
- Adicionados filtros dependentes de GRE/município/escola de exemplo, estados vazio, lotado, encerrado e tratamento de erro/404.
- Criada inscrição demonstrativa com perfil pessoal fixo, CPF inválido ilustrativo, validação de e-mail, vínculo profissional e oficinas opcionais. Sem persistência ou coleta de CPF real.
- Implementada área do participante com histórico, snapshot institucional e cancelamento; administração básica com criação/edição de eventos e oficinas, gestão de inscrições e CSV fictício.
- Estado mantido apenas em memória por aba, referência de datas fixa em 01/12/2026 e restauração dos exemplos. Nenhuma autenticação real, reserva temporária ou serviço externo conectado.
- Preparado Node.js portátil no perfil local, sem alterar PATH global; incluídos script de ambiente, lockfile, testes de domínio e de navegador em desktop/celular com análise axe.
- Corrigidas incompatibilidade inicial de ícone, aviso de lint e problemas semânticos identificados pelos testes de acessibilidade.
- Documentados execução, testes, arquitetura e limites em README.md, IMPLEMENTACAO.md e VALIDACAO.md. Resultados efetivamente verificados estão em VALIDACAO.md.
- Módulos futuros, banco, publicação e push não realizados. Validações institucionais e de produção permanecem pendentes.

## 2026-12-01 — documentação inicial
- Consolidado fluxo atual, campos do Even3 e escopo incremental.
- Registradas quatro temáticas, referência visual e paleta inicial aprovada.
- Preparadas instruções e prompt de início para Codex.
- Nenhum código de aplicação criado ou testado ainda.
