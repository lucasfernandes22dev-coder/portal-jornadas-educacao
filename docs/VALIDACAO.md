# Validação local

## Página da Violência contra a Mulher — 30/12/2026

| Verificação | Resultado real |
|---|---|
| Unidade `formations`, `jornadas-institutional` | 16/16 aprovados |
| E2E `formations` | 18/18 aprovados, computador e celular |
| E2E `portal-theme` e acessibilidade das telas principais (`portal`) | 12/12 aprovados, computador e celular |
| Lint (`src` e `tests`), tipos e build | Aprovados; build e E2E em cópia isolada |
| Acessibilidade automatizada e rolagem horizontal | Sem falhas em 320, 390, 768, 1010 e 1440 px |

SHA-256 da cartilha, igual ao original: `34ce629c7e950e387e1565504a1c259d6de017679b3396d2464ee78889f3fb5e`. O PDF guarda, invisível sob a página atual, o texto do expediente e da equipe técnica anteriores; aparece em buscas e leitores de tela. Suíte completa não executada; sem aparelho físico nem leitor de tela humano.

## Página da Minha Escola é Antirracista — 30/12/2026

| Verificação | Resultado real |
|---|---|
| Unidade `formations`, `jornadas-institutional` | 15/15 aprovados |
| E2E `formations` | 16/16 aprovados, computador e celular |
| Lint (`src` e `tests`), tipos e build | Aprovados; build e E2E em cópia isolada |
| Acessibilidade automatizada e rolagem horizontal | Sem falhas em 320, 390, 768, 1010 e 1440 px |
| Cartilha otimizada | 46 páginas; texto extraído idêntico ao original em todas; diferença de cor desprezível em MuPDF e PDFium (motor do Chrome) |

Cartilha: saíram os dados internos de edição do Illustrator, os metadados XMP e as miniaturas; as 8 imagens grandes passaram de 300 para 200 pontos por polegada. O original não tem links clicáveis, só endereços escritos no texto. No renderizador de PDF do Windows, as páginas com imagens CMYK, como a capa, ficam em tom um pouco mais claro que o original. SHA-256 do original: `df9c7fc6c5b67925981529612b4b997980c888902867abf8035941baded74a94`; da cópia: `fa2e7fdb05b7b94f27fe922444385550c345d74fd4c4e04b28b7993365be1ff6`.

Suíte completa não executada; sem aparelho físico nem leitor de tela humano.

## Ajustes na página da Escola Sustentável — 30/12/2026

| Verificação | Resultado real |
|---|---|
| Unidade `formations`, `jornadas-institutional`, `portal-theme` | 18/18 aprovados |
| E2E `formations`, `jornadas-institutional`, `portal-theme` | 36 aprovados; 2 ignorados de propósito no celular |
| Lint, tipos e build | Aprovados; build e E2E em cópia isolada |
| Galeria | Abre e recarrega em 2026; troca de ano por clique e teclado volta à primeira foto; nenhuma foto de 2024 pedida antes da escolha |
| Acessibilidade automatizada e rolagem horizontal | Sem falhas em 320, 390, 768, 1010 e 1440 px; com 2024 escolhido, conferido em uma largura de computador e uma de celular |
| Barra da formação | Atalhos sem rolagem a partir de 1300 px, com "Inscrições em breve" |

Suíte completa não executada; sem aparelho físico nem leitor de tela humano.

## Página da Escola Sustentável — 30/12/2026

| Verificação | Resultado real |
|---|---|
| Unidade `formations`, `jornadas-institutional`, `portal-theme` | 17/17 aprovados |
| E2E `formations`, `jornadas-institutional`, `portal-theme` | 36 aprovados; 2 ignorados de propósito no celular |
| Lint, tipos e build | Aprovados |
| Acessibilidade automatizada e rolagem horizontal | Sem falhas em 320, 390, 768, 1010 e 1440 px |
| Troca de ano, números, avaliações e galeria | Conferidos com dados sintéticos em rota temporária, fora do projeto |
| Cartilha | Download no Chromium; abertura no leitor de PDF do Edge |
| Galeria de 2026 (12 fotos), acrescentada depois | E2E `formations` 14/14 e `jornadas-institutional` 12 aprovados e 2 pulados, unidade 13/13, lint, tipos e build repetidos; acessibilidade e rolagem horizontal sem falhas nas mesmas larguras |

Build e E2E rodaram em cópia isolada do mesmo código, sobre a versão compilada, para não interromper o servidor de desenvolvimento. Depois dessa rodada, dois ajustes de CSS; repetidos build, cenário da Escola Sustentável e conferência das edições. Suíte completa não executada; sem aparelho físico nem leitor de tela humano. SHA-256 da cartilha: `32ea319db75979ade8198665339600c9a36730d3106b2b690a1cc7cdcb524724`.

## Identidade visual dinâmica — 17/12/2026

| Verificação | Resultado real |
|---|---|
| E2E novo `portal-theme` | 8 aprovados, desktop e celular |
| E2E `formations`, `jornadas-institutional`, `header-profile`, `portal` e `journey-presentation` | 51 aprovados; 1 ignorado de propósito no celular |
| Unidade `portal-theme`, `formations`, `jornadas-institutional` e `journeys` | 23/23 aprovados |
| Build, tipos e lint | Aprovados |
| Contraste e acessibilidade automatizada | Cinco identidades na home; Como Funciona, Eventos, Entrar, formações e área do participante por amostra |
| Capturas conferidas | Cinco identidades em 1440 px e abertura em 390 px; capturas em 768 px geradas |

Depois da logo no tema e do cabeçalho fixo: E2E header-profile, ormations, portal-theme, jornadas-institutional, portal e participant-center com 59 aprovados e 1 ignorado de propósito; tipos, lint e build aprovados.

Na versão compilada, a troca manteve 60 quadros por segundo. Com a CPU 4 vezes mais lenta, houve quadros de 50 ms só durante a transição. Deslocamento de layout zero. Resposta do servidor: 9,5 ms no padrão e 8,9 ms com tema. Suíte completa não executada; sem aparelho físico nem leitor de tela humano.

## Jornada Formativa na página inicial — 17/12/2026

| Verificação | Resultado real |
|---|---|
| E2E `formations` | 12 aprovados, desktop e celular |
| E2E `jornadas-institutional`, três repetições | 21 aprovados; 3 ignorados de propósito no celular, pois o cenário define as próprias larguras |
| E2E de `portal.spec.ts` ligados às rotas (navegação pública; acessibilidade das telas principais) | 4 aprovados |
| Testes de unidade afetados (`formations`, `jornadas-institutional`) | 9/9 aprovados |
| Build, tipos e lint | Aprovados |
| Capturas conferidas | Home com e sem inscrições abertas e Como Funciona, em 1280 e 390 px |

Depois dessa rodada, a abertura recebeu as cores da Arte 1 e o cabeçalho, a logo da Jornada. Nova rodada na versão final: `formations`, `header-profile`, `jornadas-institutional` e os dois cenários de `portal.spec.ts`, com 33 aprovados e 1 ignorado de propósito. Corrigido no caminho: em 320 px, com a pessoa conectada, a logo empurrava o menu do perfil para fora da tela; os dois cenários de `portal.spec.ts` rodaram antes dessa correção, que só reduz o espaço da logo no celular. Capturas da abertura conferidas em 1745, 1010, 768 e 390 px. As medições abaixo são anteriores a esse ajuste visual.

Fotos da Visão geral: E2E `jornadas-institutional` e `portal` completos com 21 aprovados e 1 ignorado de propósito; unidade `jornadas-institutional` 3/3; tipos, lint e build aprovados. Altura das fotos igual à do texto em 1440, 1121, 1120 e 1010 px; capturas conferidas também em 768 e 390 px. Desempenho não medido de novo com as fotos.

Desempenho na versão compilada, base de teste, mediana de 9 acessos locais; JS transferido:

| Página | Servidor antes → depois | HTML | JS |
|---|---|---|---|
| Home com inscrições abertas | 8,5 → 9,5 ms | 11 → 14 KB | 165 → 167 KB |
| Home sem inscrições abertas | 6,2 → 8,0 ms | 11 → 14 KB | 165 → 167 KB |
| Como Funciona | 9,4 → 7,8 ms | 18 → 11 KB | 162 → 159 KB |

Sem deslocamento de layout nas três. O código da galeria não é baixado pela home sem fotografias. Com duas fotografias sintéticas, em página temporária já removida, carrossel, galeria completa e ampliação funcionaram.

Corrigido nos testes: em desenvolvimento, o Next mantém por cerca de 0,2 s uma cópia oculta do painel durante a carga em partes. Não ocorreu na versão compilada; o cenário passou a localizar o painel pela função acessível. Suíte completa não executada, conforme a orientação de rodar só os testes afetados. Sem aparelho físico nem leitor de tela humano.

## Página institucional das Jornadas Formativas — 16/12/2026

| Verificação | Resultado real |
|---|---|
| E2E afetados (`jornadas-institutional`, `formations`) | 15 aprovados e 1 ignorado de propósito no celular, pois o cenário define as próprias larguras |
| E2E de `portal.spec.ts` ligados à rota (navegação pública; acessibilidade das telas principais) | 4 aprovados, desktop e celular |
| `npm.cmd test` | 64/64 aprovados |
| Build, tipos e lint | Aprovados |
| Versão compilada, base de teste, mediana de 9 acessos locais a `/como-funciona` | 14 ms (antes, 7 ms); JS 616 KB sem compactação, na faixa anterior de 609–628 KB |
| Capturas conferidas | Página completa em 1280, 768 e 390 px |

As quatro seções ocultas e um ano com fotos foram conferidos em uma página temporária com dados sintéticos, já removida: carrossel por teclado, ampliação, filtro por temática, acessibilidade automatizada e rolagem horizontal, em desktop e celular. Depois dela, dois ajustes de CSS (largura de indicador isolado e espaço entre galeria e encerramento) não tiveram nova captura.

Suíte E2E completa não executada, conforme a orientação de rodar só os testes afetados. Sem aparelho físico nem leitor de tela humano.

## Página inicial, Como Funciona e páginas institucionais — 16/12/2026

| Verificação | Resultado real |
|---|---|
| E2E completo | 94 aprovados, 7,9 min, desktop e celular Chromium, antes dos ajustes finais abaixo |
| E2E dos arquivos afetados (`formations`, `header-profile`), após os ajustes | 22 aprovados, 1,5 min |
| `npm.cmd test` | 61/61 aprovados |
| Build e lint | Aprovados na versão final |
| Tipos | Aprovados no build final e em `npm.cmd run typecheck` |
| Versão compilada, base de teste, mediana de 7 acessos locais | `/` 9 ms, `/eventos` 10 ms, `/como-funciona` 7 ms, `/formacoes/paz` 6 ms, `/formacoes/diretores` 6 ms |
| Capturas conferidas | Home, Como Funciona (duas abas), páginas Cultura de Paz e Diretores, escolha de edição e criação de evento; celular na página da formação |

Falha encontrada e corrigida: perto de 1001 px, um item do menu de quatro opções quebrava em duas linhas. Ajustes finais posteriores à suíte completa: essa correção, espaçamento dos cartões sem descrição, alinhamento dos atalhos no celular e prioridade de carregamento de duas imagens. O último, na imagem de Como Funciona, foi verificado só por build e lint; os ajustes visuais finais não tiveram nova conferência em captura.

A pedido do usuário, a partir desta data rodam por padrão somente os testes afetados pela mudança. Uma segunda rodada completa foi interrompida por isso. Limites: sem comparação de desempenho com a versão anterior, sem aparelho físico nem leitor de tela humano. Os blocos institucionais preenchidos foram testados somente por unidade, com texto sintético.

## Reestruturação para Portal de Formações, etapas 1 a 3 — 16/12/2026

| Verificação | Resultado real |
|---|---|
| `npm.cmd run test:e2e` | 90 aprovados, 7,2 min, desktop e celular Chromium (82 anteriores + 8 em `formations.spec.ts`) |
| `npm.cmd run build` | Aprovado (Next.js 16.4.6/Turbopack) |
| `npm.cmd run typecheck` e `npm.cmd run lint`, após o build | Aprovados, sem avisos |
| `npm.cmd test` | 59/59 aprovados |
| Capturas conferidas visualmente | Desktop: home, destaque do mês, agenda por categoria, gestão e criação de evento. Celular: destaque do mês e gestão |
| Segredos | Busca por padrões nos arquivos alterados: somente senhas sintéticas de teste já existentes. Gitleaks não executado nesta rodada |

Falha inicial: o cenário "agenda separa as três categorias" falhou em desktop e celular por um seletor do próprio teste; corrigido e aprovado na rodada completa. As capturas intermediárias mostraram evento online sem texto de local e filtros da gestão desalinhados; ambos corrigidos e conferidos em novas capturas.

Testes anteriores foram ajustados aos novos nomes e quantidades. Limites: celular emulado, sem aparelho físico, leitor de tela humano ou medição de desempenho antes/depois. Base principal não aberta nem alterada pelos testes, que usam `.local/e2e.sqlite`.

## Segurança, desempenho e pacote visual 1 — 14/12/2026

| Verificação | Resultado real |
|---|---|
| `npm.cmd run lint` | Aprovado, sem avisos |
| `npm.cmd run typecheck` | Aprovado |
| `npm.cmd test` | 55/55 aprovados (51 anteriores + 4 em `hardening.test.ts`) |
| Servidor de desenvolvimento existente (127.0.0.1:3000), Chromium | `/`, `/eventos`, detalhe, `/entrar`, `/admin/entrar`: 200, CSP e Permissions-Policy presentes, 0 erros de console/página |
| Capturas 1440 px e 390 px | Home, eventos, detalhe e entrar conferidos visualmente; sem sobreposição observada |
| `npm.cmd run build` | Aprovado (Next.js 16.4.6/Turbopack), após encerrar o servidor de desenvolvimento com autorização do usuário |
| `npm.cmd run test:e2e` | 82 aprovados, 6,7 min, desktop e celular Chromium |
| Áreas autenticadas (admin/participante) com o novo visual | Não capturadas manualmente para não gravar sessões na base local; cobertas pelo E2E completo |

## Capas, abas e palestrantes — V1.4 — 14/12/2026

| Verificação | Resultado real |
|---|---|
| Lint final | npm.cmd run lint aprovado, sem erros/avisos |
| Unidades finais | npm.cmd test: 51 aprovados, 7,02 s |
| E2E completo | npm.cmd run test:e2e: 82 aprovados, 6,7 min, desktop e celular Chromium |
| Complemento final de abas | Oito cenários desktop/mobile aprovados, 58,9 s, após limitar a rolagem automática à barra horizontal das abas |
| Build final | Next.js 16.4.6/Turbopack aprovado; compilação 2,0 s, sem alertas |
| Tipos após build | npm.cmd run typecheck aprovado |
| Execução compilada | Upload privado de foto, decodificação/persistência, aplicação ao palestrante, acesso público somente após publicação e recusa após arquivo; aba de palestrantes sob demanda, ambos os editores e prévia protegida. Larguras 320/390/768/1440 px sem rolagem horizontal da página; zero erros JavaScript observados |
| Capas | Original de cada temática idêntico em Eventos/Gestão; substituição e restauração refletidas nos três ambientes, inclusive por atualização de foco sem recarregar a página ou alterar a aba anual selecionada |
| Abas/rascunho | Quatro abas, início em Informações gerais, apenas um painel de campos montado, dados preservados entre abas, erro em aba não aberta indicado e selecionado, rodapé com ações, cancelamento sem aplicar alterações e proteção contra descarte |
| Palestrantes/fotos | Quatro cartões, nome/função/instituição, ordem, biografia opcional, foto preparada sem salvar, enquadramento, substituição/remoção, cancelamento da remoção, lista vazia sem seção pública e texto de responsável de atividade preservado |
| Permissões e segurança | Administrador/supervisor gerenciam; participante/visitante não enviam foto; origem externa, revisão antiga, arquivo inválido, referência de outra edição/palestrante e campos obrigatórios ausentes recusados pelo servidor |
| Acessibilidade | Axe WCAG 2/2.1 A/AA, abas por teclado, foco, menu, cores das quatro temáticas e ausência de rolagem horizontal nos cenários testados. Ícone neutro sem foto; contraste calculado para fundo personalizado |
| Banco | Schema 4 sem migração nova; integrity_check=ok e foreign_key_check sem ocorrências. People, links, account_roles, collaborators, portal, participant_history, participant_certificates e journey_assets idênticos ao backup. Contas preservadas exceto timestamps normais de login; 49 auditorias anteriores intactas e 2 registros adicionais de autenticação |
| Código/arquivos | 139 arquivos anteriores conferidos, nenhum removido; home, abertura, cabeçalho, fontes, ativos e CSS global preservados. Mudanças públicas de capa/detalhe e integração em Minhas Inscrições são as solicitadas |
| Rastreamento | 43 manifests conferidos, zero arquivos privados de .local/, tmp/, temp/, referencias/, Artes das Jornadas/, .git/ ou ambientes |
| Desempenho | Antes/depois real em DESEMPENHO_CAPAS_PALESTRANTES_V1_4.md. Listagem estável; abertura do editor praticamente estável no compilado final e mais cara no desenvolvimento. Sem alegação de ganho uniforme ou causa não confirmada |
| Segredos/Git | 207 arquivos elegíveis revisados com Gitleaks, nenhum segredo detectado. Bancos, backups, fotografias, capturas e referências privadas continuam ignorados; sem commit/push |
| Documentação | 26 documentos conferidos, sem links locais quebrados |
| Execução local final | Atalho Portal das Jornadas preservado; servidor reiniciado em 127.0.0.1:3000, home 200 com Aprender juntos, gestão sem sessão redireciona 307 e API retorna 401 |

Unidades novas verificam fotos preparadas sem alterar evento, transparência, dimensões de miniatura, decodificação/mínimos, autorização e titularidade técnica, duplicação com remapeamento de IDs sem criar pessoas/inscrições, preservação de responsáveis da programação, campos obrigatórios e validação de abas não montadas. Configurar inscrição permanece possível para legado sem cargo, sem regravar sua lista; editar/publicar palestrantes exige nome/função. As 47 unidades anteriores permanecem na suíte.

E2E completo inclui os 74 cenários anteriores de autenticação/primeira senha/reset, perfil institucional somente consulta, vínculos, inscrição/cancelamento/reinscrição/concorrência, certificados vazios, agenda/detalhes, administração, importação, colaboradores/supervisor e primeira revisão de jornadas. Os oito novos cobrem capa compartilhada, abas, palestrantes/fotos e as quatro identidades. Não foram usados participantes ou fotografias reais nos testes.

Falhas iniciais: um ID de temática incorreto no roteiro de comparação de capas; espera por registro de 2030 depois de reload que selecionava novamente o ano atual; seletor que incluía uma árvore oculta temporária do streaming React. Corrigidos ID/escopo visível e teste de atualização por foco, preservando o ano selecionado. Uma unidade inicial exigia ano coerente em rascunho incompleto; a validação voltou a manter essa exigência somente na edição publicada, preservando a regra aprovada. Lint encontrou duas variáveis que deveriam ser const, corrigidas. Resultados acima são das rodadas após as correções; falhas iniciais não contam como aprovações.

A rodada intermediária detectou primeira abertura mais lenta; foi verificada a rolagem e substituída a movimentação geral por atualização somente da barra das abas. No build final, a observação foi 375,2 ms, contra 385,9 ms antes; no desenvolvimento, 880,3 ms contra 402,0 ms. Não se atribui essa diferença do compilado ao ajuste sem isolamento causal. A causa do aumento não foi isolada por profiler, e não se afirma que a rolagem ou o carregamento de fotos o explique. Medições intermediárias ficaram preservadas em tmp/refino-perf-capas-depois-antes-ajuste-rolagem-{dev,build}.json; relatório usa a versão final.

Capturas locais ignoradas e inspecionadas: tmp/capas-{desktop,mobile}-{gestao,eventos,aba-identidade,aba-palestrantes,detalhe}.png. Os retratos de teste são imagens de cor sólida sintéticas; os demais cartões usam o ícone neutro. Não representam pessoas reais nem são adicionados à base principal. A referência de três imagens citada no pedido não estava no anexo; layout segue sua descrição e a identidade existente.

Artefatos ignorados: tmp/capas-{unit-final,lint-final,e2e-completo,e2e-rolagem-final,build-final,types-final,build-smoke}.log, tmp/capas-integridade-resultado.json, tmp/capas-build-resultado.json e medições do relatório. Bancos e imagens mutáveis de testes são isolados; base principal recebeu apenas leitura e login demonstrativo nas medições. Backup consistente anterior em .local/backups/.

Limites: Chromium/celular emulado, sem aparelho físico/leitor de tela humano, teste de carga ou homologação de produção. Fotografias/miniaturas seguem a retenção privada existente, sem expurgo novo. Primeira abertura do editor em desenvolvimento permanece mais lenta nessa medição local; no compilado final ficou praticamente estável. Não implementados módulos futuros, serviços externos, publicação ou commit/push. Entrega local para revisão; Git depende de aprovação.

## V1.4 e refinamento — 14/12/2026

| Verificação | Resultado real |
|---|---|
| Lint final | npm.cmd run lint: aprovado, sem erros/avisos |
| Unidades finais | npm.cmd test: 47 aprovados, 6,98 s |
| E2E direcionado | 14 cenários de jornadas aprovados, 1,1 min, desktop/celular |
| E2E completo | npm.cmd run test:e2e: 74 aprovados, 6,7 min, desktop/celular Chromium |
| Build final | Next.js 16.4.6/Turbopack: aprovado, compilação 6,0 s, sem alertas |
| Tipos após build | npm.cmd run typecheck: aprovado |
| Execução compilada | Cartões, ambas as janelas e prévia não salva, editor anterior compatível, arte privada normalizada/persistente, publicação/arquivo, prévia em frame protegido; larguras 320/390/768/1440 px sem rolagem horizontal; zero erros JavaScript observados |
| Responsividade da grade | E2E confere 4/3/2/1 colunas em 1920/1440/1024/390 px; capturas de cartões e janelas inspecionadas |
| Acessibilidade | Axe WCAG 2/2.1 A/AA nos cenários existentes e novas interfaces; teclado, foco, Esc, menu e proteção de alterações não salvas |
| Migração V1.4 original | V4 aditiva/idempotente: onze tabelas anteriores com valores/contagens preservados; sem regravação automática dos eventos; backup consistente |
| Banco após refinamento | schema 4, integrity_check=ok, foreign_key_check sem ocorrências. Dados de people, links, account_roles, collaborators, portal, participant_history, participant_certificates e journey_assets idênticos ao backup anterior. Hashes/estados da conta preservados; lastAccess/updatedAt, sessões e tentativas mudam somente pelo uso normal de login. Quarenta auditorias anteriores intactas, quatro novas de autenticação |
| Código anterior ao refinamento | 124 arquivos anteriores conferidos, nenhum removido; home, abertura, cabeçalho, cartões/detalhe público, Minhas Inscrições, ativos, fontes e CSS global idênticos. Alterações limitadas aos módulos/integrações descritos na implementação |
| Arquivos privados no build | 42 manifests conferidos; zero referências a .local/, tmp/, temp/, referencias/, Artes das Jornadas/, .git/ ou ambientes |
| Segredos/versionamento | Arquivos elegíveis revisados com Gitleaks, nenhum segredo detectado; bancos, uploads, backups e referências continuam ignorados. Commit/push não realizados |
| Desempenho | Comparativo completo, método e limites em DESEMPENHO_V1_4.md; sem alegação de ganho uniforme |
| Documentação | 24 documentos conferidos, sem links locais quebrados |
| Portal local ao concluir | Lançador reiniciado em 127.0.0.1:3000, home 200 com Aprender juntos, gestão sem sessão redireciona 307 e API retorna 401. Atalho Portal das Jornadas da Área de Trabalho preservado |

Regras novas cobertas: rascunho/publicação/arquivo/duplicação/exclusão conforme perfil e registros, revisão concorrente, campos opcionais/elegibilidade institucional, atividades e contagem de vagas/cancelamento/reinscrição, seis slots de identidade e restauração, assinatura/decodificação/formatos/limites de arquivos, upload preparado sem aplicar evento, miniaturas inclusive de arte vertical com dois eixos limitados e cache protegido. Perguntas dos seis tipos, validação de alternativas/obrigatórios/zero/Não, configuração de campos, versão desatualizada, snapshots originais preservados, privacidade da projeção pública, separação dos escopos de salvamento, prévia não salva sem inscrição real, falha de salvamento sem perda de rascunho e regularização administrativa de dado ausente, com API de edição recusada ao participante.

E2E completo preserva os cenários anteriores de login/senha obrigatória/reset, cabeçalho autenticado, perfil somente leitura, múltiplos vínculos, menus, inscrições por ano, cancelamento sem cartão e liberação de vaga, reinscrição/concorrência, certificados vazios, quatro jornadas públicas, navegação/detalhe, gestão administrativa, importação e colaboradores/supervisor. Testes mutáveis usam exclusivamente bancos e armazenamento de artes isolados. Base principal foi usada apenas para migração conservadora, leitura e login de demonstração nas medições/inspeção.

Falhas iniciais foram corrigidas antes dos resultados acima: seletores antigos incompatíveis com os cartões; espera pela lista móvel antes de coletar links; ações com permissões de exclusão desatualizadas após inscrição em outra sessão; fechamento de Mais opções por Esc quando o foco permanecia no acionador. A expectativa de acesso público a arte sem referência foi atualizada para 404, mantendo consulta da equipe autorizada. Após as correções, rodada direcionada passou 14 e completa passou 74. A primeira inspeção de rastreamento identificou dados privados incluídos por enumeração estática do diretório; build final foi refeito e seus 42 manifests passaram sem esses caminhos. Nenhuma falha inicial é contada como aprovação.

Artefatos locais ignorados: tmp/refino-{unidades-final,lint-final,types-final,build-final,e2e-completo,build-smoke}.log, tmp/refino-integridade-resultado.json, tmp/refino-build-resultado.json, tmp/refino-segredos.json, capturas refino-*.png e medições descritas no relatório. Backups anteriores permanecem em .local/backups/.

Limites: testes em Chromium e celular emulado, sem dispositivo físico/leitor de tela humano ou teste de carga. As quatro novas imagens citadas na especificação não estavam anexadas; a interface segue a descrição e a identidade do portal. SQLite/arquivos permanecem locais, sem serviço externo, publicação ou liberação para produção. Credenciamento, avaliações e emissão de certificados não foram implementados. Arquivos preparados e cancelados permanecem privados, sem rotina nova de expurgo. Versão disponível para revisão local; Git depende de aprovação.

## V1.3 — Supervisor e Colaboradores — 10/12/2026

| Verificação | Resultado real |
|---|---|
| Lint final | npm.cmd run lint aprovado, sem erros/avisos |
| Unidades finais | npm.cmd test: 36 aprovados, 5,45 s; inclui os 25 anteriores e 11 novos de permissões, colaboradores e migração |
| E2E completo | npm.cmd run test:e2e: 60 aprovados, 4,5 min, desktop/celular emulado; 12 novos incluídos |
| Complemento final | Quatro cenários desktop/mobile aprovados, 19,2 s: cadastro/consulta, espaçamento consistente dos filtros e alteração do próprio perfil com encerramento da sessão |
| Build | Next.js 16.4.6/Turbopack aprovado, compilação 3,0 s, sem alertas |
| Tipos após build | npm.cmd run typecheck aprovado |
| Execução compilada | Administrador/supervisor, login e troca obrigatória por formulário, contexto correto, separação de bases, APIs 403, desativação/reativação sem recuperar token, promoção/revogação, último administrador 409 e logout aprovados. Cabeçalho em 320/390/768/1024/1440 px; zero erros JavaScript observados |
| Migração local | user_version=3, integrity_check=ok, foreign_key_check sem ocorrências; backup consistente preservado |
| Dados anteriores | Contagens e SHA-256 das colunas anteriores das nove tabelas idênticos: 3 pessoas, 3 contas, 3 vínculos, 30 auditorias, 1 sessão, 2 contadores de tentativa, documento portal e históricos/metadados vazios. Hashes, inscrições e campos antigos da sessão preservados |
| Novas associações locais | Um vínculo admin e dois participante, exatamente correspondentes às contas anteriores; um perfil operacional do administrador existente. Nenhum supervisor ou vínculo participante adicional criado automaticamente |
| Código preservado | 97 arquivos anteriores conferidos: nenhum removido e somente 19 alterados dentro do escopo; home, cartões/detalhes públicos, páginas do participante, ativos, fontes e CSS global idênticos |
| Rastreamento do build | 34 manifests; zero arquivos .local/, tmp/, referencias/, Artes das Jornadas/ ou ambientes; modelo vazio inclui-se na rota de download |
| Portal local ao concluir | Lançador existente reiniciado em 127.0.0.1:3000: home 200 com abertura original, colaboradores sem sessão redireciona para login e API retorna 401. Atalho da Área de Trabalho continua reutilizando o portal |

Unidades novas cobrem matriz/menus, ausência de permissões de escrita para supervisor, conta de colaborador sem vínculo escolar ou inclusão na lista de participantes, hash/senha temporária, login administrativo que resolve o papel real, obrigatoriedade de senha, contexto de sessão, edição de evento existente/cancelamento e recusa de criação/restauração/inscrição no contexto de colaborador. Também verificam mudança de perfil, situação/reativação, revogação, reset e senha anterior não exposta em auditoria; credencial única com contatos/estados separados, CPF exclusivamente de colaborador recusado pela importação, migração idempotente que preserva sessão/credenciais, e duas despromoções concorrentes deixando exatamente um administrador ativo.

Navegador: cadastro com os quatro obrigatórios e opcionais, busca/filtros/vazio, consulta sem logs, menus/cabeçalho dos três perfis e visitante, primeira senha, consulta institucional sem botões, APIs de mutação/importação/modelo/relatório/colaboradores negadas ao supervisor mesmo com role=admin, proteção de páginas e ausência da aba de eventos. Inclui promoção, desativação/reativação/reset com tokens revogados; proteção do último admin na interface/API; associação do mesmo CPF nos dois sentidos sem duplicar credencial, contatos independentes e importação sem conceder papel elevado. A alteração do próprio admin é bloqueada quando último e permitida quando há outro ativo, com sessão encerrada e login seguinte como supervisor.

A suíte completa preserva regressões de senha inicial/reset, perfil institucional somente leitura, importação V1.2, anos/cancelamento/reinscrição/concorrência, quatro jornadas, cartões/detalhes, certificados vazios e gestão interna de eventos. Axe WCAG 2/2.1 A/AA examinado nas rotas anteriores e telas novas, com acesso por teclado e ausência de rolagem horizontal da página. Capturas de colaboradores/consulta do supervisor desktop/mobile inspecionadas, além de execução compilada.

Primeira rodada unitária da versão falhou somente no cenário sintético de 10.000 contas criado por SQL direto sem as novas associações: fixture passou a gravar seu vínculo participante explícito, preservando a medição. Segunda rodada passou 36; rodada final repetida após ajustes passou 36. A primeira rodada nova de navegador passou 10/12: dois testes confundiam a mensagem da aplicação com o anunciador de rotas do Next, ambos com role=alert. O seletor foi limitado ao conteúdo da conta; a proteção do último administrador já respondia corretamente. Suíte completa de 60 e complemento final de quatro passaram após a correção. Essas falhas iniciais não são apresentadas como aprovações.

Artefatos ignorados: tmp/v13-{antes-banco,antes-codigo,integridade,codigo-integridade,build-resultado,tracing}.json, v13-{unit,lint,build,types}-final.log, v13-e2e-completo.log, v13-e2e-complementar.log e capturas v13-*.png. Testes mutáveis exclusivamente em bancos isolados; base principal recebeu somente migração aditiva. Nenhum login/reset/cadastro de colaborador de teste foi realizado contra a base principal. Sem commit/push ou publicação.

Limites: Chromium e emulação móvel, sem leitor de tela humano ou aparelho físico. A arquitetura de dados continua SQLite local, sem liberação para produção. Sessão possui um contexto por navegador/perfil; usar perfis separados para trabalhar simultaneamente como participante e colaborador. Alteração/reset de senha afeta a credencial única; desativação de um acesso não desativa o outro. Importação não habilita colaborador automaticamente como participante. Capacidades futuras permanecem somente na matriz, sem telas/serviços novos. Não há conta fixa de supervisor na base principal.

## V1.2 administrativa — 09 e 10/12/2026

| Verificação | Resultado real |
|---|---|
| Lint | `npm.cmd run lint`: aprovado, sem erros/avisos |
| Unidades finais | `npm.cmd test`: 25 aprovados, 4,22 s |
| E2E completo | `npm.cmd run test:e2e`: 48 aprovados, 3,8 min, desktop/celular emulado |
| Rodada direcionada após correções | 12 aprovados, 1,6 min, incluindo administração, importação, perfil e acessibilidade |
| Cadastro completo complementar | Dois cenários desktop/mobile aprovados, 34,9 s, incluindo criação com todos os campos, persistência e primeiro acesso da conta completa |
| Build | Next.js 16.4.6/Turbopack aprovado; compilação final 1,15 s, sem alertas após ajuste de rastreamento |
| Tipos após build | `npm.cmd run typecheck`: aprovado |
| Build em execução | Login/destino administrativo, download/abertura do modelo, prévia/relatório e confirmação de válidos aprovados; cabeçalho em 320/390/768/1024/1440 px; logout retorna à home e API administrativa recusa sessão revogada; zero erros JavaScript observados |
| Rastreamento do build | 32 manifests conferidos; zero referências a .local/, tmp/, referencias/, Artes das Jornadas/ ou ambientes; modelo vazio incluído na rota |
| Migração local | user_version=2, integrity_check=ok e foreign_key_check sem ocorrências; backup consistente preservado |
| Dados anteriores | Contagens e SHA-256 das colunas anteriores de sete tabelas idênticos: 3 pessoas, 3 contas, 3 vínculos, 29 auditorias, documento portal e históricos/metadados vazios. Nenhum INEP/função/componente inventado nos vínculos legados |
| Preservação do código | 89 arquivos anteriores conferidos por SHA-256: todos preservados, alterações limitadas ao escopo; home, cartões/detalhes, CSS global, fontes, dados das jornadas e regras de inscrição inalterados |
| Execução local final | Lançador existente reiniciado em 127.0.0.1:3000; home 200 com “Aprender juntos”, /admin anônimo redireciona ao login e modelo sem sessão retorna 401; atalho continua reutilizando o portal |
| Desempenho sintético | Prévia de 10.000 novas linhas: 164 ms; em base isolada com 10.000 contas: listagem 108 ms e prévia de existentes 191 ms. Snapshots confirmam ausência de gravação nas prévias |

Cobertura nova: obrigatórios individuais, CPF/dígitos e exceção restrita ao banco isolado, e-mail/INEP inválidos, opcionais vazios, acentos, zeros, CSV citado/multilinha e fórmulas XLSX recusadas por linha. Modelo salvo reaberto, 15 cabeçalhos/duas abas/cores/formatos até a linha 10.001 e exemplos textuais conferidos com ExcelJS; abas renderizadas e inspecionadas. Categorias exclusivas somam linhas; duplicado, vínculo adicional e conflito pessoal são diferenciados. Confirmação preserva senha/dados/vínculos existentes, não duplica conta, recusa token reutilizado/de outro ator, sessão trocada e base alterada desde a prévia. Migração isolada preserva valores/IDs, é idempotente e aceita vários INEPs sem matrícula. CPF legado inválido recebe vínculo sem revalidar conta antiga ou preencher INEP retroativamente.

E2E mantém as regressões de login/senha obrigatória/reset/bloqueio, cadastro somente leitura, anos/inscrições/cancelamento/reinscrição/concorrência, certificados vazios, quatro jornadas e gestão interna de eventos. Administração testada por formulário, menus lateral/cabeçalho, atalhos, ausência de eventos/logs visíveis, download real de modelo/relatório, cadastro com quatro obrigatórios, edição de todos os campos e visualização dos valores no perfil. Acessibilidade Axe WCAG 2/2.1 A/AA examinada nas rotas existentes e na prévia; sem rolagem horizontal da página nas larguras testadas. Capturas de gestão/prévia desktop/mobile inspecionadas.

A primeira rodada completa passou 39 e falhou 9: nome acessível do novo acionador administrativo, tabelas móveis sem foco e seletores/expectativas antigas dos testes. Corrigidos no produto o nome acessível com separação dos textos e foco nas regiões de tabela; testes passaram a selecionar o combobox pelo papel/nome acessível e esperar INEP armazenado quando informado. Rodada direcionada de 12 e completa de 48 passaram após as correções. O primeiro build avisou sobre rastreamento amplo de caminho usado somente para verificar ambiente de testes; anotadas as comparações com turbopackIgnore e verificado build final sem alerta/dados privados. No smoke inicial, uma confirmação feita depois de revogar a mesma sessão retornou 401 corretamente; o roteiro foi reordenado para confirmar antes do logout e passou. Falhas iniciais não são contadas como aprovações.

Relatórios ignorados: tmp/v12-{unit,lint,build,types}-final.log, v12-e2e-final.log, v12-e2e-direcionado.log, v12-build-resultado.json, v12-tracing.json e v12-integridade.json. Testes mutáveis exclusivamente em bancos isolados; base de uso local recebeu somente migração conservadora. Sem publicação ou commit/push.

Limitações: Chromium e emulação móvel, sem dispositivo físico/leitor de tela humano. Limites por arquivo/lote/vínculos e prévia temporária em memória descritos em AUTENTICACAO.md/IMPLEMENTACAO_V1_2.md. O teste de 10.000 contas mede leitura/classificação, não geração de 10.000 senhas: criação usa scrypt sequencial e lotes de até 1.000, podendo demorar. Não há fila, processamento em segundo plano ou homologação para dados reais/produção. Identificadores devem permanecer texto no arquivo; zeros já removidos pelo editor de planilhas não são inventados pelo importador.

## Cabeçalho personalizado — 09/12/2026

| Verificação | Resultado real |
|---|---|
| Lint final | `npm.cmd run lint`: aprovado, zero erros/avisos |
| Tipos finais | `npm.cmd run typecheck`: aprovado após o build |
| Build final | `npm.cmd run build`: aprovado com Next.js 16.4.6/Turbopack, sem alertas |
| Unidades | `npm.cmd test`: 15 aprovados, 2,01 s |
| E2E completo final | `npm.cmd run test:e2e`: 40 aprovados em 3,3 min, desktop e celular emulado |
| Cabeçalho | Oito cenários novos incluídos na suíte completa; antes da proteção de respostas antigas, rodada direcionada de oito aprovada em 32,6 s |
| Acessibilidade | Axe no menu aberto e 18 rotas principais, tipografia global e ausência de rolagem horizontal aprovados nos critérios WCAG 2/2.1 A/AA examinados |
| Nomes extensos | Acionador/painel dentro da tela em 320/390/580/768/1000/1024/1440 px, nome completo visível ao abrir e sem CPF/e-mail no cabeçalho |
| Build em execução | `next start` em loopback 3200 com base E2E: login habitual por formulário, nome da conta, cinco larguras, logout → home, retorno do botão público, sessão nula e API protegida 401 aprovados; sem erros JavaScript observados |
| Integridade | Contagens e SHA-256 de people/accounts/links/audit/portal/participant_history/participant_certificates idênticos ao estado inicial da base de uso local; somente Shell/PortalProvider existentes alterados e componente/CSS novos no código de aplicação |

Cenários do cabeçalho: visitante conserva ordem/CTA desktop/mobile; senha temporária leva à troca obrigatória, sem nome/menu personalizado e com API privada 403. Ao salvar a senha, o perfil usa o nome consultado da conta (primeiro/último no acionador e completo no menu). Atalhos abrem as três páginas atuais e fecham o menu; navegação pública e recarga mantêm o perfil. Enter/Tab, setas, Home/End, Escape com foco devolvido e clique realmente fora do painel testados. CPF/e-mail não aparecem no cabeçalho. Não há formulário de foto, cadastro ou certificação.

Logout com erro HTTP simulado conserva sessão e apresenta mensagem; nova tentativa revoga sessão, retorna a `/`, restaura o acesso genérico e impede consulta privada/acesso direto ao perfil. Um GET iniciado antes da saída é retido e devolvido depois dela com a conta antiga: a resposta não restaura o nome. A conta administrativa continua com o acesso genérico no cabeçalho e seus quatro links administrativos. Os testes completos existentes também validaram primeiro acesso, senha pessoal/reset, cadastro institucional somente para consulta, importação, bloqueios, cancelamento, reinscrição, concorrência e quatro jornadas.

Na primeira rodada, três cenários passaram e cinco falharam. Corrigidos no produto: espaçamento autenticado em 320 px (especificidade dos estilos frente ao CSS global) e foco do botão de saída pendente que ocultava a mensagem de erro ao ficar disabled. O lint inicial apontou navegação literal por window.location.assign: adotados router.replace/refresh e atualização do contexto após confirmação da API, sem desativar regras. No teste móvel, o ponto escolhido para clicar fora estava coberto pelo painel; corrigido o alvo para uma área efetivamente externa. Rodada direcionada posterior passou oito cenários; acrescentado descarte de resposta antiga e executada a suíte completa final com os 40 aprovados. Nenhuma falha inicial é apresentada como aprovação.

Testes mutáveis e nomes fictícios extensos apenas em bancos isolados. Não houve login, alteração de senha/nome ou edição de vínculos contra a base de uso local durante os testes. Relatórios `tmp/cabecalho-antes-{codigo,banco}.json`, `tmp/cabecalho-integridade.json` e `tmp/cabecalho-build-resultado.json`; logs `tmp/cabecalho-{lint,unit,build,types}-final.log` e `tmp/cabecalho-e2e-completo.log`. Capturas de menu desktop/mobile e nome extenso em `tmp/cabecalho-*.png`, inspecionadas. Artefatos ignorados pelo Git.

Limites: Chromium e emulação móvel; sem aparelho físico ou leitor de tela humano. Em telas de até 580 px, nome compacto fica oculto visualmente para preservar a marca e os controles, mas permanece no nome acessível do acionador e completo no painel. As autorizações continuam no servidor; nenhum teste automático certifica produção. Nenhuma alteração em banco/esquema, páginas internas, autenticação/inscrições do servidor ou administração. Commit/push desta revisão aguardam aprovação.

## Ícone, ordem do cabeçalho e quatro jornadas — 04/12/2026

| Verificação | Resultado real |
|---|---|
| Lint, tipos e build | `npm.cmd run lint`, `npm.cmd run build` e `npm.cmd run typecheck`: aprovados, sem erros/avisos de código |
| Unidades | `npm.cmd test`: 15 aprovados em 1,58 s |
| E2E pertinente | `npm.cmd run test:e2e -- --grep 'home, navegação pública\|perfil é a entrada'`: quatro aprovados em 20,2 s, desktop/celular |
| Menu | Ordem DOM/visível Início, Sobre o portal, Eventos, Área do participante; desktop e menu móvel abertos conferidos; botão da conta preservado ao final |
| Meus Certificados | Conteúdo sem SVG, textos intactos, entrada/ícone do menu mantidos; comparação compilada em 390/1280 px com mesmas coordenadas e dimensões do conteúdo, bloco e mensagem |
| Agenda | Quatro cartões e quatro links Conhecer o evento; uma ocorrência de cada tema paz/antirracista/sustentavel/mulher; cartão `encontro-de-saberes` ausente mesmo com parâmetros legados e recarga |
| Preservação histórica | API autenticada de teste ainda contém evento e inscrição históricos; SHA-256 das sete tabelas relevantes da base de uso local idêntico ao início da solicitação |
| Reinício local | Atalho reaberto; em 127.0.0.1:3000/eventos, quatro cartões e menu na nova ordem confirmados em navegador |
| Escopo | Somente certificados/page.tsx, shell.tsx, events-list.tsx e data/demo.ts alterados nesta etapa; sem mudança em CSS, home, EventCard, detalhes, autenticação, inscrições, esquema ou APIs |

Origem do adicional: o título literal informado não consta no seed nem no banco. Existe um quinto evento, a edição histórica fictícia “Encontro de saberes e convivência”, ID `encontro-de-saberes`, com temática paz e uma inscrição. O selo do cartão contém a identidade da jornada, distinta do título do evento. O atual `dialogos-para-a-paz` é a formação de paz preservada. A regra de visibilidade usa somente o ID histórico, sem excluir dados, impedir acesso a detalhes ou mexer em inscrições. O mesmo ID permanece no seed e é sempre omitido da agenda, inclusive ao restaurar a base.

No conteúdo de certificados, um elemento vazio neutro conserva os 44 × 44 px anteriormente ocupados pelo desenho. Sem conteúdo acessível adicional. Mensagem, tamanho do contêiner e posição do texto coincidem exatamente no antes/depois do código compilado, em ambas as larguras. O menu ainda possui seu ícone e as três páginas. Inspecionadas capturas do conteúdo sem desenho e da listagem final.

Testes mutáveis somente em `.local/e2e.sqlite`. A primeira tentativa do roteiro temporário de medição em desenvolvimento foi interrompida por recarregamentos do contexto; a comparação foi executada com sucesso em `next start`, antes e depois, sem modificar o produto para contornar isso. Não se repete a suíte inteira porque as regras e demais módulos não mudaram. Avisos NO_COLOR/FORCE_COLOR são do ambiente. Limites: Chromium e celular emulado, sem dispositivo físico ou leitor de tela humano.

Relatórios/capturas ignorados pelo Git: `tmp/interface-antes-{codigo,banco}.json`, `tmp/interface-integridade.json`, `tmp/interface-espacos-{antes,depois}.json`, `tmp/certificado-icone-{before,after}-{390,1280}.png`, `tmp/interface-reinicio.{json,png}` e logs `tmp/interface-{e2e,unit,lint,build,types}.log`. Alterações anteriores preservadas. Commit/push somente após aprovação.

## Ajustes pontuais do participante e Eventos — 04/12/2026

| Verificação | Resultado real |
|---|---|
| Lint final | `npm.cmd run lint`: aprovado, zero erros/avisos |
| Tipos finais | `npm.cmd run typecheck`: aprovado após o build |
| Build final | `npm.cmd run build`: aprovado com Next.js 16.4.6, sem alertas |
| Unidades | `npm.cmd test`: 15 aprovados, 2,09 s |
| E2E completo | `npm.cmd run test:e2e`: 30 aprovados em 3,0 min, desktop/celular |
| E2E após ajuste da última aba anual | `npm.cmd run test:e2e -- tests/e2e/participant-center.spec.ts`: seis aprovados em 28,1 s, incluindo os dois cenários novos de ano adicional |
| Acessibilidade/tipografia | axe nos critérios WCAG 2/2.1 A/AA examinados, fontes/pesos e largura nas 18 rotas principais aprovados em desktop/celular; axe adicional no estado vazio após cancelar o último registro |
| Integridade dos dados de uso local | Contagens/SHA-256 de people, accounts, links, audit, portal, participant_history e participant_certificates idênticos ao estado anterior |
| Integridade de escopo | Sete arquivos de aplicação existentes alterados e uma rota visual criada; hashes de home, perfil, fontes, ativos, EventCard, detalhes públicos, autenticação, regras de domínio, esquema e administração preservados |

Ao todo, **32 cenários distintos de navegador foram validados**: 30 na rodada completa e seis na execução direcionada final, dos quais quatro repetem cenários anteriores e dois são novos. Na revisão final, identificado que derivar abas do estado após cancelar o último registro de um ano adicional poderia deixar `aria-labelledby` sem aba correspondente. Corrigido para preservar as abas derivadas dos registros iniciais durante a visita. Os dois testes novos confirmam cartão removido, aba 2028 selecionada e estado vazio acessível; após recarregar, a aba adicional sem registros deixa de ser oferecida. A suíte completa não é apresentada como uma execução de 32 cenários.

Fluxo de inscrição/cancelamento/reinscrição: formulário com oficina e confirmação de e-mail, inscrição ativa única, redução de 80 para 79 vagas; cancelamento confirmado remove cartão inteiro imediatamente, API de registros o omite e recarga não o reapresenta. Vagas do evento retornam a 80 e da oficina a 30. Reinscrição cria outro identificador e reapresenta um cartão, com 79 vagas. Registro cancelado anterior continua na consulta administrativa. Teste unitário confirma também a auditoria `portal_cancel` e o registro original preservados. Duas tentativas simultâneas para uma pessoa/evento sem inscrição ativa geram uma resposta 200 e outra 400; há somente uma ativa. Tentativas duplicadas posteriores também são recusadas. Regras anteriores de lotação, período, vínculo, oficinas e acesso passam nos demais testes.

Navegação: perfil permanece como entrada, menu tem as três páginas e ícone de certificado, senha/saída disponíveis. Perfil segue sem formulário e rotas antigas continuam redirecionando. Inscrições conservam anos 2025/26/27 e expansão dinâmica, isolamento de titulares e históricos independentes; não exibem informações de certificado ou opção Canceladas. Histórico associado a inscrição cancelada é omitido sem apagar seu snapshot. Meus Certificados mostra exclusivamente o estado vazio mesmo com metadados técnicos antigos na base E2E, sem filtro, formulário, abas, documento ou contador. API legada de download responde 404 ao titular/outro participante, 401 sem sessão; não abre arquivo.

Eventos: cinco cartões da base inicial exibidos diretamente, inclusive o anterior, sem input/select/painel ou botões de filtro. Parâmetros legados de temática/período na URL não restringem a listagem. Conferidos os cinco links Conhecer o evento, HTTP 200 dos detalhes e navegação de ida/volta, inclusive menu mobile. Cartões e detalhes não sofreram mudanças de código. Capturas de Eventos, Minhas Inscrições e Meus Certificados inspecionadas; sem rolagem horizontal ou erros JavaScript nos fluxos examinados.

Todos os testes mutáveis usaram bases isoladas. Nenhum fluxo de inscrição, cancelamento, senha ou administração foi executado contra a base de uso local. Relatórios em `tmp/ajustes-antes-{codigo,banco}.json` e `tmp/ajustes-integridade.json`; logs `tmp/ajustes-e2e.log`, `tmp/ajustes-e2e-central-final.log`, `tmp/ajustes-{lint,build,types}.log`; capturas `tmp/inscricoes-separadas-{desktop,mobile}.png`, `tmp/certificados-vazios-{desktop,mobile}.png` e `tmp/eventos-{desktop,mobile}.png`. Artefatos ignorados pelo Git.

Limites: Chromium desktop e emulação de celular, sem aparelho físico/leitor de tela humano. Certificados permanecem somente visuais; a infraestrutura anterior é conservada, com download desativado, sem importação, geração ou emissão. Listas/datas continuam demonstrativas. Avisos NO_COLOR/FORCE_COLOR do ambiente não impediram os testes. Nenhuma alteração em esquema/base externa, publicação, commit ou push; aprovação do usuário pendente.

## Central do participante — 04/12/2026

| Verificação | Resultado real |
|---|---|
| Lint | `npm.cmd run lint`: aprovado, zero erros/avisos |
| Tipos | `npm.cmd run typecheck`: aprovado após o build |
| Unidades | `npm.cmd test`: 14 aprovados, rodada final 1,62 s |
| E2E completo | `npm.cmd run test:e2e`: 28 aprovados em 3,0 min, desktop e celular emulado |
| Reexecução final da central | `npm.cmd run test:e2e -- tests/e2e/participant-center.spec.ts`: quatro aprovados em 21,4 s após preservar atividades/snapshot na projeção de inscrição associada ao histórico |
| Build | `npm.cmd run build`: aprovado com Next.js 16.4.6/Turbopack, sem alertas |
| Código compilado | `next start` em 127.0.0.1:3200, base E2E isolada: troca → perfil, menu de duas opções, perfil sem formulário, abas móveis, API própria e download privado aprovados, sem erros JavaScript observados |
| Acessibilidade e apresentação | axe sem violações nos critérios WCAG 2/2.1 A/AA examinados na central; abas por teclado, estados vazios, download e ausência de rolagem horizontal em desktop/celular; capturas inspecionadas |
| Dados de uso local | Contagens e SHA-256 das linhas ordenadas de people/accounts/links/audit/portal idênticos ao estado anterior; testes não alteraram senhas, cadastros ou inscrições locais |
| Escopo preservado | Comparação SHA-256 do código anterior: nenhuma mudança nesta etapa em home, agenda/detalhes públicos, fontes, ativos, dados de exemplo, APIs de cadastro/autenticação/inscrição ou código administrativo |

Cobertura nova: login e senha obrigatória levam ao perfil; duas abas principais, senha/saída fora da navegação principal; perfil institucional e múltiplos vínculos em consulta; rotas antigas compatíveis. Central seleciona ano atual, oferece 2025/2026/2027, inclui dinamicamente 2028 e tem estado vazio. Unitários cobrem também virada de ano em America/Fortaleza, data inválida/ausente e ano adicional 2029. Histórico independente de inscrição é consultado por CPF; titular explicitamente alheio prevalece e não é exposto. Metadados/snapshot originais permanecem e inscrições associadas não duplicam nem perdem atividades/contexto profissional.

Download coberto com arquivo técnico identificado como **“SEM VALIDADE INSTITUCIONAL. NAO E UM CERTIFICADO”**, apenas em `.local/certificados-e2e` e `.local/e2e.sqlite`. O teste verifica arquivo baixado/nome, resposta sem cache, ausência de chaves/caminhos no DTO, isolamento entre dois titulares, 401 anônimo/após logout e 404 alheio/ausente/revogado/chave com tentativa de travessia. A verificação compilada também confirmou 403 antes de trocar a senha. Nenhum certificado fictício válido foi gerado ou inserido na base de uso local.

Todas as alterações mutáveis dos testes usaram bancos isolados. O seed técnico é restrito ao modo de teste e caminho E2E exato; a restauração apaga apenas essa base. Ao final, o atalho existente reabriu o desenvolvimento em 127.0.0.1:3000; a API respondeu 200 e criou as duas tabelas novas vazias. Reconfirmados os mesmos hashes de todos os registros anteriores após essa abertura. Comparação anterior/final em `tmp/central-antes-{banco,codigo}.json` e `tmp/central-integridade-final.json`; logs finais em `tmp/central-{unit,lint,build,types,e2e}-final.log`. Capturas `tmp/central-participante-{desktop,mobile}.png`. Esses artefatos não são enviados ao Git.

Durante a implementação, a primeira checagem de tipos encontrou uma cópia temporária TSX com imports relativos em tmp; a cópia foi renomeada para extensão de referência, mantendo tsconfig e produto intactos. Checagens finais passaram. No roteiro temporário de inspeção do build foi retirada uma expectativa de HTTP 404 para URL pública inexistente: a página existente usa renderização transmitida e respondeu 200 nesse acesso. Essa verificação não integra o escopo nem foi usada para alterar a página pública; o roteiro foi corrigido e reexecutado. Avisos NO_COLOR/FORCE_COLOR são do ambiente de testes e não impediram os cenários.

Limites: Chromium desktop e emulação móvel, sem aparelho físico ou leitor de tela humano; testes automáticos não certificam produção. A base corrente não recebe históricos/documentos de demonstração, e o modelo de eventos atual não tem edição (exibida como “Não informado”). Novas tabelas são criadas vazias no primeiro acesso ao servidor atualizado. Não há importação histórica administrativa, upload, geração, assinatura ou validação pública de autenticidade de certificados. Participação só aparece como confirmada quando explicitamente registrada. Mudanças anteriores preservadas; commit/push aguardam aprovação.

## Cadastro institucional somente para leitura — 03/12/2026

| Verificação | Resultado real |
|---|---|
| Lint | `npm.cmd run lint`: aprovado, zero erros/avisos |
| Tipos | `npm.cmd run typecheck`: aprovado antes dos testes e após o build |
| Unidades | `npm.cmd test`: 12 aprovados, 1,68 s |
| E2E completo | 22 aprovados em 2,1 min; dois cenários de cadastro pararam em uma identificação incorreta de inscrição no teste |
| Reexecução direcionada | `npm.cmd run test:e2e -- --grep 'cadastro institucional é só leitura'`: dois aprovados em 16,8 s, desktop e celular |
| Build | `npm.cmd run build`: aprovado, sem alertas |
| Acessibilidade/tipografia | Verificação existente nas 17 telas principais, desktop/celular: axe aprovado, fontes/pesos aprovados, sem rolagem horizontal; senha obrigatória/painel também verificados por axe no fluxo de acesso |
| Código compilado | `next start` em loopback 3200 com `.local/e2e.sqlite`: primeiro acesso direto, legado sem confirmação, leitura móvel, edição API 403, reset/revogação e preservação de auditoria aprovados |
| Integridade de dados locais | Pessoas, vínculos e auditoria em `.local/portal.sqlite`: contagens e SHA-256 do conteúdo ordenado idênticos ao estado anterior, verificados sem expor dados |
| Integridade do escopo | Comparação com o estado local anterior: nenhuma alteração nesta etapa em home, páginas públicas de eventos, cartão/detalhe/inscrição, CSS, fontes, ativos ou dados de exemplo |

Os 24 cenários distintos foram validados: 22 na rodada completa e dois na reexecução após corrigir o teste. A busca inicial selecionava a primeira inscrição da pessoa, que era um registro histórico anterior e não possuía snapshot de matrícula. Ajustada para selecionar também o evento inscrito; não houve correção de produto para esse caso. O próprio teste confirma que a inscrição histórica continua preservada. A suíte completa inicial não é apresentada como integralmente aprovada.

Cobertura atualizada: CPF/senha inicial, proteção antes da troca, troca → painel sem confirmação, aviso informativo, rota legada redirecionada, `confirmed=false` sem bloquear perfil/inscrições, logout e senha temporária invalidada; dados pessoais/profissionais sem controles editáveis; múltiplos vínculos e zeros da matrícula; campos ausentes com “Não informado”; administração editando dados e vínculos; negativas HTTP 403 para edição do próprio perfil, confirmação antiga, inclusão/edição/exclusão de vínculos e acesso à API administrativa, inclusive com `role=admin` no corpo; dados e auditoria idênticos depois das negativas; escolha do segundo vínculo na inscrição e snapshot correto; alteração voluntária de senha, invalidação da anterior e reset administrativo exigindo nova troca.

Os testes unitários de autorização incluem conta legada com `mustChange=false`/`confirmed=false`, destino direto ao painel, visibilidade das próprias inscrições e preservação do campo histórico; a senha obrigatória e o isolamento de dados alheios continuam aplicados. Os demais cenários de importação, limites de login, bloqueios, eventos, oficinas e cancelamento passaram na rodada completa. Não foram apagados logs ou registros para viabilizar a nova política.

Todos os fluxos mutáveis de teste usaram bancos isolados; a checagem adicional do build restaurou somente `.local/e2e.sqlite` com o script de teste restrito já existente. Nenhum fluxo de teste alterou uma senha ou cadastro da base de uso local. Relatórios de integridade em `tmp/leitura-institucional-{antes-banco,antes-codigo,integridade}.json`, capturas em `tmp/perfil-institucional-{desktop,mobile}.png` e `tmp/painel-sem-conferencia-{desktop,mobile}.png`, fora do Git. Inspecionada a apresentação de consulta em desktop e celular.

Limites: Chromium desktop e móvel emulado; sem aparelho físico ou teste humano com leitor de tela. Axe e testes não certificam acessibilidade/segurança de produção. INEP, função e componente curricular não existem no modelo atual e são informados como ausentes; não houve inferência de valores ou expansão do esquema. Avisos NO_COLOR/FORCE_COLOR não impediram as verificações aprovadas. Alterações anteriores preservadas; commit/push aguardam aprovação.

## Remoção pontual da agenda na home — 03/12/2026

O alvo no código era um bloco único, identificado por “AGENDA FORMATIVA · EXEMPLOS”. Retirados sua chamada, cartões, ação, aviso, wrapper e regra CSS exclusiva. Mantidas as demais seções, inclusive indicadores, materiais, memórias, suporte e rodapé. O acesso à agenda completa permanece.

| Verificação | Resultado real |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros/avisos |
| `npm.cmd run test:e2e -- --grep 'home, navegação pública'` | Dois cenários existentes aprovados em 13,0 s, desktop e celular |
| `npm.cmd run build` | Aprovado, sem alertas |
| `npm.cmd run typecheck` após build | Aprovado |
| Comparação antes/depois em cinco larguras | Nove áreas restantes com mesmo conteúdo, classes, links, imagens, estilos computados, largura e altura |
| Continuidade | `#jornadas` seguido imediatamente por `#sobre`, sem nó intermediário nem intervalo entre seus contêineres; paddings internos preservados |
| Acessibilidade automática da home | axe sem violações nos critérios WCAG 2 A/AA e 2.1 A/AA examinados em 390/1440 px |
| Escopo desta solicitação | Hashes anteriores do código rastreado comparados ao resultado: somente `src/components/home-sections.tsx` e `src/app/globals.css` alterados; testes e demais páginas/código preservados |

As larguras comparadas foram 320, 390, 768, 1024 e 1440 px. As nove áreas: aviso local, cabeçalho, abertura, faixa institucional, jornadas, Sobre o portal, materiais/memórias, suporte e rodapé. Verificados ausência do bloco/ação removidos, quatro selos na abertura, quatro cartões de jornadas, responsividade sem rolagem horizontal e ausência de erros JavaScript. Inspeção das capturas `tmp/home-sem-agenda-{390,1440}.png`. Referência anterior, hashes e relatório em `tmp/home-remocao-antes.json`, `tmp/home-remocao-hashes.json` e `tmp/home-remocao-resultado.json`; todos ignorados pelo Git.

O roteiro local de inspeção precisou de um contexto explícito de navegador para executar axe; ajustado somente o roteiro temporário e repetida a comparação com sucesso. Nenhum teste permanente foi criado ou modificado. A seleção E2E existente percorre ainda links públicos, agenda, cinco detalhes, botão Conhecer o evento e menu mobile, usando a base isolada de testes. Demais cenários e testes de domínio não foram repetidos por ausência de mudanças nessas regras. Avisos NO_COLOR/FORCE_COLOR não impediram os testes.

Limites: Chromium e emulação móvel, sem aparelho físico ou leitor de tela; axe não substitui revisão humana de acessibilidade. Alterações anteriores pendentes preservadas. Atalho local reaberto para revisão após o build; commit/push desta revisão aguardam aprovação do usuário.

## Navegação e padronização tipográfica — 03/12/2026

| Verificação | Resultado observado |
|---|---|
| Lint final | `npm.cmd run lint`: aprovado, zero erros/avisos |
| Build final | `npm.cmd run build`: aprovado, sem alertas |
| Tipos após o build | `npm.cmd run typecheck`: aprovado |
| Suíte E2E completa | 22 cenários aprovados; dois cenários de navegação falharam por seletor do próprio teste, em 4,4 min |
| Navegação após corrigir o seletor | `npm.cmd run test:e2e -- --grep 'home, navegação pública'`: dois aprovados em 15,4 s; desktop e celular |
| Tipografia e axe | Nas 17 telas da verificação existente em desktop/celular: famílias consistentes, somente 400/700, Anton 400 e `font-synthesis: none`; sem violações nos critérios automatizados examinados e sem rolagem horizontal |
| Build em navegador | 35 combinações de sete páginas e cinco larguras: HTTP 200, Montserrat/Anton locais carregadas, títulos Anton 400 sem síntese, sem rolagem horizontal ou erro JavaScript observado |
| Integridade do escopo | Diff sem mudanças em servidor, tipos/regras/dados, ativos, arquivos de fontes, cartão ou componente individual do evento; nenhuma dependência alterada |

Os 24 cenários distintos foram exercitados: 22 passaram na rodada completa e os dois de navegação passaram após a correção e reexecução direcionada. Não se apresenta a rodada completa inicial como integralmente aprovada. `getByLabel` com correspondência exata não encontrou o select cuja associação inclui o conteúdo das opções; usado `getByRole('combobox', { name: 'Formação', exact: true })`. Nenhuma mudança do produto foi necessária para esse ajuste. Os outros cenários não foram repetidos porque o código de aplicação permaneceu igual.

O cenário de navegação verifica ausência de links para `/formacoes` no menu e rodapé, quatro selos preservados na home e no catálogo acessível diretamente, âncora `#jornadas`, menu mobile e fechamento ao navegar. Verifica também ausência dos controles institucionais públicos, temática/modalidade/período, limpeza, vazio, HTTP 200 dos links públicos e dos cinco detalhes, clique em “Conhecer o evento”, programação e retorno à agenda. Primeiro acesso, autenticação, vínculos, importação, administração, inscrições/cancelamentos e oficinas foram exercitados pelos demais cenários existentes.

A verificação tipográfica consulta estilos computados dos textos, títulos, números, formulários, botões, menus, código e tabelas. Abrange público, autenticação, participante e administração. A inspeção adicional usa `next start` em loopback 3200 com a base isolada `.local/e2e.sqlite`, sem credenciais de participantes na navegação pública. Confirma por `document.fonts` que Montserrat e Anton estão carregadas, e que os fallbacks permanecem sem uso. O roteiro adicional foi ajustado para contar três selects e uma busca e aguardar a conclusão da navegação antes de comparar a URL.

Larguras adicionais: 320, 390, 768, 1024 e 1440 px. Em cada uma, home, agenda e os cinco detalhes. Menu móvel aberto por teclado nas larguras recolhidas, navegação para Eventos e fechamento conferidos. Capturas inspecionadas da home, agenda desktop/celular e gestão administrativa; os detalhes mantêm seus componentes e regras de layout, com a fonte global aplicada. Arquivos `tmp/navegacao-{home,eventos,detalhe}-{390,1440}.png`, `tmp/eventos-{desktop,mobile}.png` e relatório `tmp/validacao-navegacao-build.json`, todos ignorados.

E2E usa somente o banco de testes configurado na porta 3100. Não houve migração ou alteração da estrutura do banco de uso local. Testes unitários não foram repetidos nesta revisão de navegação/CSS, pois as regras cobertas não mudaram. O servidor temporário de build é encerrado e o atalho local é reaberto para revisão. Nenhum commit/push desta revisão antes da aprovação solicitada pelo usuário.

Limites: Chromium desktop e celular emulado; sem dispositivo físico, Safari ou teste humano com leitor de tela. Axe e inspeção automatizada não equivalem à homologação de acessibilidade. Avisos NO_COLOR/FORCE_COLOR apareceram durante o E2E sem impedir os cenários aprovados. Resultados anteriores abaixo são históricos.

## Preparação para GitHub privado — 03/12/2026

Nenhuma lógica, componente ou identidade visual foi alterada nesta tarefa. Revisados Git/ignores e documentação; código preexistente preparado no índice sem commits. O histórico inicial é vazio. Remoto privado criado na conta autenticada, branch padrão `main`, sem conteúdo; acesso HTTPS de leitura confirmado.

Gitleaks 8.30.1 no índice (`git --pre-commit --staged`, redação de segredos ativada): aprovado, sem segredos detectados. Revisão adicional do conteúdo do índice: nenhum arquivo proibido, credencial em URL, chave privada ou sequência com dígitos verificadores de CPF válidos encontrada. Somente credenciais fictícias explicitamente aprovadas pelo usuário permanecem no conteúdo. Conferidos também os nove arquivos binários de ativos/fontes contra o índice, sem alteração. A verificação não é uma garantia matemática de ausência de dados sensíveis; relatórios completos ficam em `tmp/`, excluída.

`git check-ignore` confirmou exclusão de ambientes, credenciais/chaves, bancos/journals, planilhas/importações, referências e configurações do editor. `src/data/` permanece incluída, contendo somente os exemplos do código. `next-env.d.ts` é ignorado por ser gerado pelo Next.js, preservando o arquivo local.

Reexecutados `npm.cmd run lint`, `npm.cmd run build` e `npm.cmd run typecheck`: todos aprovados, lint sem avisos e build sem alertas. A suíte funcional não foi repetida, pois a tarefa não altera o funcionamento; a rodada V1.1 abaixo registra os 12 testes unitários e 24 E2E aprovados anteriormente. O servidor local foi encerrado durante o build e reaberto pelo atalho, com HTTP 200 e abertura “Aprender juntos” confirmados.

Na etapa de preparação descrita acima não houve envio de código. Depois da apresentação do manifesto ARQUIVOS_PARA_GITHUB.md, o usuário autorizou o primeiro commit/push. O histórico do primeiro commit será novamente examinado antes do envio. A conclusão do envio exige SHA local/remoto idêntico e árvore limpa; nenhuma implantação do site está autorizada.


## V1.1 — autenticação, gestão e restauração da abertura — 03/12/2026

Esta rodada descreve a versão vigente. As rodadas visuais abaixo registram revisões anteriores substituídas pela abertura original escolhida pelo usuário.

| Verificação | Resultado real |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros/avisos |
| `npm.cmd test` | 12 testes aprovados: oito de domínio e quatro de contas; última rodada 1,64 s |
| `npm.cmd run test:e2e` | 24 testes aprovados em 2,4 min; Chromium desktop e celular |
| axe | Sem violações nos critérios WCAG 2 A/AA e 2.1 A/AA examinados em 17 telas principais e nas duas etapas de primeiro acesso, nos dois projetos |
| Responsividade E2E | Sem rolagem horizontal nas telas verificadas; inspeção das capturas da abertura, conferência móvel e gestão administrativa |
| `npm.cmd run build` | Aprovado; rodada final sem avisos do Turbopack |
| `npm.cmd run typecheck` após build | Aprovado, zero erros |
| `npm.cmd audit --json` | Zero vulnerabilidades conhecidas, incluindo desenvolvimento; resultado em `tmp/npm-audit-v11-final.json` |
| Build com `next start`, loopback 3200 | Páginas públicas HTTP 200; proteção/redirecionamentos, senha temporária → senha nova → conferência → liberação, cookie HttpOnly/SameSite, no-store, isolamento administrativo, logout e recusa de origem externa aprovados; visão geral sem erro de JavaScript observado |

Os 24 cenários percorrem cadastro/login, primeiro acesso e privacidade obrigatórios; sessão e logout; vínculo de outra pessoa recusado; snapshots profissionais obtidos do vínculo próprio mesmo diante de valores adulterados; ocupação pública sem identificador de vínculo/matrícula; edição de perfil e múltiplas matrículas com zeros; criação, edição, reset, bloqueio/desbloqueio e auditoria administrativa; importação XLSX/CSV e rejeição sem escrita parcial; limite por CPF e tentativas concorrentes. Preservam também navegação pública, filtros, vagas, oficinas, inscrições, cancelamentos, exportação e edição de evento ocupado.

Os quatro testes de conta verificam hash com sal, senha incorreta, sessão armazenada como verificador, inatividade/revogação, consulta periódica sem renovar atividade, autorização/primeiro acesso/redação pública, rollback e restrições de dados fictícios. Os testes de domínio preservam as regras anteriores. Todos os testes de conta/E2E usam bancos isolados; o teste do build também usou `.local/e2e.sqlite`. Nenhuma senha da base de uso local foi alterada para validar o fluxo.

Problemas encontrados e corrigidos durante a implementação: comparação de Origin com hostname interno do Next (passou a validar Host de loopback/origem explícita); linhas SQLite com protótipo nulo incompatíveis com props de componentes cliente (convertidas em DTOs comuns); tipos de callbacks assíncronos e sincronização inicial do contexto; retirada de campos de vínculo de respostas públicas; reserva transacional das tentativas antes do cálculo de hash. O primeiro build alertou sobre rastreamento amplo pelo caminho dinâmico da base; a chamada foi marcada `turbopackIgnore`, pois a base nasce em execução e não deve entrar no pacote. Lint, unidades, build e tipos passaram novamente após essa marcação, que não altera o comportamento dos fluxos já testados.

Auditoria inicial identificou alerta moderado transitivo de UUID via ExcelJS. Aplicado override de uuid 11.1.1 compatível com o uso de v4 da biblioteca; importação XLSX passou e auditoria final zerou. Na checagem adicional de produção, o primeiro script procurou um título incorreto; ajustado para o título real e a verificação passou. O servidor temporário e o navegador desse script foram encerrados.

Capturas locais: `tmp/home-{desktop,mobile}.png`, `tmp/v11-senha-{desktop,mobile}.png`, `tmp/v11-conferencia-{desktop,mobile}.png` e `tmp/tela-*-{desktop,mobile}.png`. Saída de testes/rastros em `test-results/`. Reaberto o lançador da Área de Trabalho após as verificações. Nenhuma publicação, envio de e-mail, conexão externa de banco ou push.

Limites: Chromium emulado não substitui dispositivo físico, leitor de tela ou revisão humana completa de acessibilidade. Testes automatizados e auditoria de dependências não são certificação de segurança. Não houve teste de carga ou revisão independente. Node 24 `node:sqlite` pode emitir aviso experimental; o override do ExcelJS precisa ser revisto nas futuras atualizações. Homologação institucional e infraestrutura/privacidade/segurança para produção permanecem pendentes, detalhadas em AUTENTICACAO.md.


## Inicial simplificada e novas artes — 03/12/2026

Após reabrir pelo atalho, HTTP 200 confirmado. Medição final: imagem de 1376 px em viewport de 1440 px e 1600 px em viewport de 1920 px, sem rolagem horizontal e sem rodapé na inicial. Conferidos os cinco JPGs copiados: todos com SHA-256 idêntico a um dos cinco originais fornecidos.

Inicial restrita à composição principal ampliada e assinatura GEFDP, sem seções inferiores ou rodapé. Conteúdo anterior preservado em `home-sections.tsx`, sem importação pela rota atual. Novas artes locais JPG aplicadas ao catálogo e cartões, inteiras e com nomes HTML preservados.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run test:e2e` | 12 testes aprovados, 34,7 segundos |
| axe nas sete telas, desktop e celular | Zero violações nos critérios automatizados examinados |
| `npm.cmd run build` | Aprovado |
| `npm.cmd run typecheck` após o build | Aprovado, zero erros |
| Home e catálogo adicionais | 320, 390, 768, 1024, 1440, 1878 e 1920 px: sem rolagem horizontal e imagens carregadas |
| Conteúdo da inicial | Somente `HomeIntro` no conteúdo principal; sem grade temática, grade de eventos, suporte ou rodapé |

O cenário de navegação existente foi ajustado à solicitação: verifica a ausência das seções/rodapé na home e os quatro cartões com artes no catálogo antes de continuar pelos filtros. Demais cenários preservados. Na primeira inspeção, a largura máxima herdada de `.container` limitava o crescimento; explicitado `max-width: none` na abertura para permitir até 1600 px. Capturas em `tmp/logos/home-simples-*.png`. Sem repetição dos testes de domínio, cujas regras não mudaram. Capturas Chromium e axe não substituem avaliação manual com leitor de tela, dispositivo físico ou homologação institucional.

## Abertura sem botões — 03/12/2026

`npm.cmd run build` e `npm.cmd run typecheck` executados após os testes, ambos aprovados.

Retiradas as duas ações laterais e ampliada a imagem para toda a largura do contêiner, até 1200 px, preservando a arte, a sombra, os cantos arredondados, o título acessível e a GEFDP abaixo. Inspeção em 320, 390, 768, 1280 e 1440 px confirmou centralização, largura integral, ausência de links/botões dentro da abertura e nenhuma rolagem horizontal. Capturas em `tmp/logos/imagem-central-sem-botoes-*.png`.

Lint aprovado, sem erros ou avisos. Executada a seleção dos testes existentes com `npm.cmd run test:e2e -- --grep 'home, navegação|acessibilidade automatizada'`: quatro testes aprovados em 18,8 segundos, incluindo navegação e axe nas sete telas em desktop e celular, sem violações nos critérios automatizados examinados. A suíte completa e os testes de domínio não foram repetidos nesta alteração visual. Nenhum teste novo ou dependência adicionada. Capturas Chromium locais não substituem teste com leitor de tela, aparelho físico ou homologação institucional.

## Arte com sombra, ações à direita e cabeçalho menor — 03/12/2026

Confirmado pelo usuário o formato com arte inteira, cantos arredondados e sombra. Utilizada a versão atualizada de `Logo das formações.png`, de 1640 × 811, sem edição de pixels. SHA-256 idêntico entre origem e ativo: `cd2e28391e4813eb366add8261c0df1c29a2afb22874499d3e93984f1576bc88`. O painel não tem fundo adicional; o roxo visível pertence à imagem.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run test:e2e` | 12 testes aprovados, 48,1 segundos |
| `npm.cmd run build` | Aprovado |
| `npm.cmd run typecheck` após o build | Aprovado, zero erros |
| axe nas sete telas em desktop e celular | Zero violações nos critérios automatizados examinados |
| Layout adicional | 320, 390, 580, 768, 800, 801, 900, 1024, 1280 e 1440 px: sem rolagem horizontal, imagem proporcional e sombra presente |
| Posição das ações | À direita da imagem acima de 800 px; abaixo em telas menores, sem sobreposição |
| Fundo da abertura | Transparente sobre a página branca, confirmado por estilo computado |
| Marca no cabeçalho | “Formativa” em 18 px; cabeçalho em 80 px no computador e 76 px com menu móvel, além da borda de 1 px |
| Links e navegação | Os dois acessos da abertura aprovados nas dez larguras; menu e navegação de tablet aprovados em 900 px |

Capturas examinadas em desktop e celular, em `tmp/logos/sombra-*.png` e `cabecalho-*.png`; script temporário `tmp/inspecionar-sombra.mjs`. Testes existentes preservados, sem novas dependências. Regras de domínio não alteradas, sem repetição dos testes isolados. Verificação visual por Chromium local; sem teste em dispositivo físico ou leitor de tela. A análise automatizada não constitui homologação institucional ou certificação de acessibilidade.

## Banner principal centralizado — 03/12/2026

Aplicada a imagem original das formações como destaque central da abertura, sem texto lateral, com duas ações dentro do banner e GEFDP abaixo. Imagem inteira e em proporção 16:9. Em até 768 px, uma extensão de fundo roxo acomoda as ações sem cobrir o conteúdo da arte.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` após o build | Aprovado, zero erros e avisos |
| `npm.cmd run typecheck` após o build | Aprovado, zero erros |
| `npm.cmd run test:e2e` | 12 testes aprovados, 52,7 segundos |
| axe nas sete telas em desktop e celular | Zero violações nos critérios automatizados examinados |
| `npm.cmd run build` | Aprovado, incluindo TypeScript e geração das páginas |
| Layout e links adicionais | Aprovados em 320, 390, 580, 700, 701, 768, 900, 1024, 1280 e 1440 px |
| Posicionamento | Banner centralizado, imagem sem deformação, botões dentro da área visual e abaixo das marcas/selos, GEFDP abaixo do banner |
| Navegação pelas ações | Ambos os links abriram os destinos corretos nas dez larguras |

A inspeção inicial em 701 px mostrou que os botões se aproximavam do conteúdo da arte; ampliado o limite do layout empilhado para 768 px e repetida a inspeção, aprovada. Capturas locais em `tmp/logos/banner-central-*.png` e script temporário `tmp/inspecionar-banner.mjs`. Os cenários de testes existentes foram preservados; testes de domínio não repetidos, pois as regras não mudaram.

Na primeira execução, o lint passou, mas a checagem de tipos encontrou inconsistências nos arquivos de rotas gerados em `.next/`, enquanto o servidor de desenvolvimento estava ativo. O build posterior regenerou os tipos e passou; a checagem independente foi repetida ao final, com o servidor parado. Nenhuma alteração nas regras de tipos da aplicação ou na configuração TypeScript para contornar o problema. A verificação visual usou capturas Chromium locais, sem teste em aparelho físico ou leitor de tela e sem homologação institucional.

## Abertura conforme o print — 02/12/2026

Nova composição da home validada após seguir o print fornecido: arte original das formações à esquerda, texto/ações à direita, assinatura GEFDP abaixo do painel. Layout empilhado em até 800 px. Removida a repetição do banner na seção das quatro formações, mantendo o catálogo e todos os fluxos.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run typecheck` | Aprovado, zero erros |
| `npm.cmd run test:e2e` | 12 testes aprovados, 38,9 segundos |
| axe nas sete telas, desktop e celular | Zero violações nos critérios automatizados examinados |
| `npm.cmd run build` | Aprovado |
| Inspeção adicional da abertura | 320, 390, 768, 800, 900, 1024, 1280 e 1440 px: HTTP 200, imagens carregadas, assinatura abaixo do painel e ausência de rolagem horizontal |
| Erros JavaScript na inspeção | Nenhum observado |

Inspecionadas visualmente capturas de desktop e celulares estreitos; arquivos em `tmp/logos/abertura-*.png`, script temporário em `tmp/inspecionar-abertura.mjs`. Portal reaberto pelo atalho da Área de Trabalho após o build, com HTTP 200 e nova abertura confirmados. Navegador integrado sem evidência de recuperação; usadas capturas locais em Chromium. Os testes existentes não foram alterados e as regras de domínio não mudaram; seus testes isolados não foram repetidos. Avisos NO_COLOR/FORCE_COLOR não impediram a suíte. Não houve teste em aparelho físico ou leitor de tela, homologação institucional ou publicação.

## Logos fornecidas — 02/12/2026

Analisados localmente os PNGs da GEFDP e das formações e o PDF da caneca. Somente os dois PNGs autorizados foram incorporados. SHA-256 das cópias conferido contra os originais; valores em `src/assets/branding/README.md`. A arte das formações é exibida inteira. A assinatura GEFDP conserva seu conteúdo e proporção; apenas as margens transparentes são ocultadas por CSS.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run typecheck` | Aprovado, zero erros |
| `npm.cmd run test:e2e` | 12 testes aprovados, 40,4 segundos |
| axe nas sete telas, desktop e celular | Zero violações nos critérios automatizados examinados |
| `npm.cmd run build` | Aprovado |
| Layout adicional | Home e catálogo em 320, 390, 768, 900, 1024 e 1440 px: sem rolagem horizontal; novas imagens carregadas e com texto alternativo |
| Fidelidade | Inspecionadas capturas da faixa institucional, arte completa e assinatura no rodapé em desktop e celular; sem deformação ou corte do conteúdo da logo observado |
| Rede na inspeção adicional | Nenhuma requisição externa ou falha de carregamento observada; imagens otimizadas pelo servidor local |

Capturas específicas em `tmp/logos/` e script de inspeção temporário `tmp/inspecionar-logos.mjs`. O navegador integrado continuava indisponível no ambiente; usadas capturas Chromium locais. Depois da suíte, ajustado somente o carregamento da arte no catálogo para `eager`, atendendo ao aviso de LCP do Next.js; lint, tipos e build repetidos após esse ajuste. Portal reaberto pelo atalho da Área de Trabalho, com HTTP 200 na home e no catálogo e imagens carregadas; confirmados `lazy` na home e `eager` no catálogo. As regras de domínio não mudaram e seus testes não foram repetidos nesta tarefa. A validação automatizada não substitui teste com leitor de tela, dispositivo físico ou homologação institucional. O PDF da caneca e demais referências não são servidos pela aplicação; nenhuma publicação realizada.

## Tipografia Anton/Montserrat — 02/12/2026

Aplicadas as famílias indicadas pelo usuário, com arquivos locais e licenças preservadas. As verificações foram feitas após carregar as fontes no navegador, incluindo `document.fonts.ready` na inspeção específica.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run typecheck` | Aprovado, zero erros |
| `npm.cmd run test:e2e` | 12 testes aprovados, 50,1 segundos |
| axe em sete telas, desktop e celular | Zero violações detectadas nos critérios WCAG 2 A/AA e WCAG 2.1 A/AA examinados |
| `npm.cmd run build` | Aprovado com as fontes locais, sem obter fontes durante o build |
| Fontes efetivamente carregadas | `document.fonts`: Montserrat, pesos 400–700, e Anton, peso 400, com status `loaded`; corpo em Montserrat e título em Anton |
| Requisições de fonte | Somente dois arquivos TTF em `127.0.0.1:3000/_next/static/media/`; nenhuma falha de carregamento ou solicitação de fonte externa observada |
| Layout adicional | Início, formações, eventos e detalhe da temática mulher em 320, 390, 768, 900, 1024 e 1440 px: sem rolagem horizontal da página ou estouro das legendas/títulos examinados após os ajustes |
| Menu de tablet | Abertura do menu e navegação para Eventos aprovadas em 900 px |

A primeira inspeção detectou legendas maiores que a área dos cartões em 320, 900 e 1024 px. Ajustadas a largura dos selos/legendas e a grade para duas colunas em tablets. Após os testes completos, ajustado também o cabeçalho para menu recolhível até 1000 px e marca sem quebra, e repetidos lint, tipos e build. Os cenários dos testes existentes não foram alterados. As regras de domínio não mudaram e seus testes não foram repetidos nesta tarefa.

O portal foi reaberto pelo atalho da Área de Trabalho, com HTTP 200 confirmado em 127.0.0.1:3000. As capturas específicas da tipografia estão em `tmp/fontes-*.png`. A janela local ficou aberta para conferência pelo usuário.

Arquivos originais obtidos do repositório Google Fonts, com licenças e SHA-256 registrados em `src/app/fonts/README.md`. Não foi usada uma variante “Anton Bold”, pois a família oficial oferece Regular. Não houve upload de referências, instalação global de fontes, dependência npm nova ou alteração de regras de cadastro. A inspeção visual utilizou capturas Chromium; não constitui teste com leitor de tela ou certificação de acessibilidade. A referência geral do site e a homologação institucional continuam pendentes.

## Identidade das jornadas — 02/12/2026

Analisadas capa e verso dos quatro novos PDFs, com Poppler e pdfplumber locais. Aplicadas as adaptações vetoriais nas marcas, selos, catálogo, apresentação e eventos. Os testes finais usaram os comandos padrão do projeto, sem alterar seus cenários ou expectativas.

| Verificação | Resultado observado |
|---|---|
| `npm.cmd run lint` | Aprovado, zero erros e avisos |
| `npm.cmd run typecheck` | Aprovado, zero erros |
| `npm.cmd test` | 8 testes aprovados |
| `npm.cmd run test:e2e` | 12 testes aprovados, 38,3 segundos |
| axe em sete telas, desktop e celular | Zero violações WCAG 2 A/AA e WCAG 2.1 A/AA detectadas |
| `npm.cmd run build` | Aprovado, incluindo geração de `/icon.svg` |
| Inspeção adicional de layout | Início, formações, eventos e detalhe da temática mulher em 320, 768, 1024 e 1440 px: sem rolagem horizontal da página, cortes nas legendas examinadas ou IDs SVG duplicados |
| Capturas e inspeção visual | Início, catálogo e detalhes examinados em desktop e celular; selos, títulos e marca preservados nas larguras conferidas |
| Privacidade dos materiais | PDFs e imagens originais não copiados para `public/`; nova pasta de artes ignorada pelo Git; nenhuma chamada externa ou fonte remota adicionada |

Nas primeiras rodadas, o axe apontou que o nome acessível dos links da marca não continha seu texto visível. A implementação foi corrigida para derivar o nome do próprio conteúdo, mantendo indicação de retorno ao início. A inspeção de 320 px também revelou corte da legenda “Sustentabilidade” em um cartão; foram ajustados largura do selo, distribuição e tamanho da legenda. Ambos os problemas foram corrigidos antes da rodada final acima.

Uma rodada intermediária reutilizou o servidor existente em 127.0.0.1:3000 por configuração temporária em `tmp/`. Para a rodada final, a execução local foi encerrada temporariamente, e `npm.cmd run test:e2e` iniciou/encerrou seu servidor em 127.0.0.1:3100. O build foi executado em seguida. O atalho da Área de Trabalho pode abrir normalmente a versão atual em modo de desenvolvimento.

O navegador integrado retornou “The browser access host is unavailable”; a verificação visual foi feita nas capturas dos testes Chromium locais. Sem testes em dispositivo físico, Safari ou leitor de tela. Os selos são adaptações vetoriais, com tipografia do sistema, e não equivalem à homologação de uma marca web. O estilo geral do site aguarda a próxima referência do usuário. Nenhum módulo futuro, integração ou autenticação real foi introduzido.

## Atalho da Área de Trabalho — 02/12/2026

Criado e lido novamente pelo Windows o arquivo `Portal das Jornadas.lnk`, com destino em `scripts/abrir-portal.cmd` e diretório de trabalho do projeto. O lançador foi executado a partir do CMD: encontrou o Node portátil, iniciou o servidor em 127.0.0.1:3000 e confirmou HTTP 200. Uma segunda execução reutilizou o servidor existente sem iniciar outro. O encerramento com Ctrl+C foi exercitado. Depois, o próprio atalho foi acionado pelo Windows e a resposta HTTP 200 foi novamente confirmada; essa janela ficou aberta para uso local.

`node --check scripts/abrir-portal.mjs`, `npm.cmd run lint`, `npm.cmd run typecheck` e `npm.cmd run build` foram executados e aprovados. As telas e regras do portal não foram alteradas nesta tarefa; os testes de domínio e navegador não foram repetidos. Não foi simulado um reinício do Windows nem a ausência de Node/dependências. O atalho usa o navegador padrão do sistema; não houve inspeção visual da aba pelo navegador integrado, indisponível neste ambiente.

## Revisão incremental — 02/12/2026

O código da etapa 1 já estava presente e foi preservado. As verificações abaixo foram executadas nesta revisão, sobre a validação administrativa compartilhada pelo editor e pelo reducer, com as dependências já instaladas. Não houve instalação ou atualização de dependências.

| Verificação | Comando / método | Resultado observado |
|---|---|---|
| Lint | `npm.cmd run lint` | Aprovado, zero erros e avisos |
| Tipos | `npm.cmd run typecheck` | Aprovado, zero erros |
| Regras de domínio | `npm.cmd test` | 8 testes aprovados |
| Navegador | `npm.cmd run test:e2e` | 12 testes aprovados, 56,3 segundos |
| Acessibilidade automatizada | axe, WCAG 2 A/AA e WCAG 2.1 A/AA | Zero violações nas 7 telas examinadas, em desktop e celular |
| Layout | capturas Playwright e inspeção visual local | Início, detalhe, inscrição, participante e administração inspecionados, sem cortes ou sobreposições observados |
| Largura responsiva | scrollWidth/innerWidth nas 7 telas | Sem rolagem horizontal da página em desktop de 1280 px e celular de 390 px; tabelas administrativas mantêm rolagem própria |
| Build | `npm.cmd run build` | Aprovado; compilação, TypeScript e geração de páginas concluídos |
| Execução local | `npm.cmd run start` e requisições HTTP | Servidor iniciado em 127.0.0.1:3000; sete rotas principais responderam HTTP 200 |
| Rotas indisponíveis | requisições HTTP | `/pagina-inexistente` e `/referencias/BACKDROP_JORNADA_3X3%20(1).ai` responderam HTTP 404 |
| Referências privadas | revisão de diretórios e código | Sem public/, chamadas externas ou persistência pessoal adicionadas |

Rotas verificadas em produção: `/`, `/formacoes`, `/eventos`, `/eventos/dialogos-para-a-paz`, `/eventos/dialogos-para-a-paz/inscricao`, `/participante` e `/admin`. O servidor foi usado somente para validação local e encerrado ao concluir. Para abrir novamente, siga o README.

Os novos testes de domínio verificam rejeição de remoção e redução de capacidade de oficina com inscritos ativos, preservação das inscrições durante edições rejeitadas e permissão de remoção após cancelamento. Também verificam título composto apenas por espaços, datas inexistentes, horários inválidos, vínculo incompatível, oficinas duplicadas e capacidades zero, negativas, fracionárias, não finitas ou acima do limite. O novo cenário de navegador simula a inscrição em oficina, tenta removê-la na administração, verifica o erro e confirma que a oficina permanece com 29 vagas disponíveis após descartar a edição.

Os oito testes de domínio e os doze testes de navegador passaram na primeira execução após a alteração. Os avisos de NO_COLOR/FORCE_COLOR reapareceram sem impedir os testes. A tentativa de prévia no navegador integrado retornou “The browser access host is unavailable”; os testes Chromium locais e a inspeção de suas capturas foram concluídos. Não houve teste com dispositivo físico, Safari ou leitor de tela. Permanecem as pendências institucionais e os limites da demonstração descritos abaixo.

## Registro anterior — 01/12/2026

### Ambiente verificado

Windows, PowerShell, Node.js 24.23.0 portátil e npm 11.21.3. Next.js 16.4.6, React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.5, Playwright 1.65.1 e axe 4.14.1, conforme instalação e lockfile. Nenhum serviço publicado ou banco conectado.

## Resultados finais

| Verificação | Comando / método | Resultado observado |
|---|---|---|
| Lint | `npm.cmd run lint` | Aprovado, zero erros e avisos |
| Tipos | `npm.cmd run typecheck` | Aprovado, zero erros |
| Regras de domínio | `npm.cmd test` | 6 testes aprovados |
| Navegador | `npm.cmd run test:e2e` | 10 testes aprovados, 32,1 segundos na execução final |
| Acessibilidade automatizada | axe, WCAG 2 A/AA e WCAG 2.1 A/AA | Zero violações detectadas nas 7 telas examinadas, em desktop e celular |
| Layout | capturas Playwright e inspeção visual local | Início, detalhe, inscrição, participante e administração inspecionados; sem cortes ou sobreposições observados |
| Largura responsiva | comparação de scrollWidth/innerWidth nas 7 telas | Sem rolagem horizontal da página em desktop (1280 px) e celular (390 px); tabelas administrativas rolam em seu próprio contêiner |
| Build | `npm.cmd run build` | Aprovado; compilação, TypeScript, geração das páginas e otimização concluídas |
| Execução local de produção | `npm.cmd run start` | Servidor iniciou em 127.0.0.1:3000; somente loopback |
| Respostas HTTP | Invoke-WebRequest nas 7 rotas abaixo | Todas retornaram HTTP 200 |
| Referências privadas | revisão de arquivos e diretórios | Nenhum arquivo copiado para public/; diretório public/ não foi criado |

Rotas verificadas em produção: `/`, `/formacoes`, `/eventos`, `/eventos/dialogos-para-a-paz`, `/eventos/dialogos-para-a-paz/inscricao`, `/participante` e `/admin`. O servidor foi executado para a validação e encerrado ao concluir; os comandos para iniciar novamente estão no README.

## Cenários exercitados

- Navegação pública e menu móvel; busca, filtros, limpeza de dependentes e resultado vazio; página inexistente.
- Inscrição com oficina, confirmação de e-mail divergente, sucesso, manutenção do estado na navegação, bloqueio de inscrição duplicada, redução de vagas, cancelamento e limpeza após recarregar.
- Inscrição direta sem atividades internas; bloqueio de evento lotado e encerrado.
- Administração: criação e edição de evento, inclusão de oficina, download CSV e restauração da demonstração.
- Regras isoladas: capacidade de oficinas, atividade inválida/duplicada, vínculo inconsistente, período de inscrição, snapshot, restauração e proteção do CSV contra fórmulas.

As primeiras execuções identificaram uma exportação de ícone indisponível, um aviso de lint, um seletor de teste ambíguo com o anunciador do Next.js e problemas semânticos no link inicial e na lista de informações do evento. Foram corrigidos e as verificações foram repetidas sobre a versão final. Uma rodada foi invalidada por recarregamento do servidor durante a formatação do código; o resultado final acima corresponde à nova execução integral sem alterações concorrentes.

## Limites e pendências

Os testes móveis usam emulação de viewport/toque em Chromium, não um iPhone físico ou Safari. A análise axe não substitui testes manuais com leitor de tela, teclado, zoom ampliado e pessoas usuárias. Não constitui certificação de acessibilidade. A tentativa de abrir uma prévia visível no navegador integrado do assistente retornou “browser access host is unavailable”; a inspeção visual foi realizada nas capturas dos testes locais, e a execução de produção foi confirmada por HTTP.

Não foram testadas segurança de autenticação, concorrência real de vagas, serviços, banco, credenciamento, presença, avaliações ou certificados, pois não estão implementados nesta etapa. A administração é aberta e o estado da aplicação fica somente na memória da aba.

O instalador informou descontinuação da linha ESLint 9; essa versão foi mantida por compatibilidade com a configuração instalada e o lint passou. O ambiente também emitiu avisos de NO_COLOR/FORCE_COLOR e, em uma rodada, de desempenho do sistema de arquivos; não impediram as verificações finais. Dependências futuras devem ser revistas antes de uma versão de produção.

Permanecem as pendências institucionais descritas em DECISOES.md: identidade web final, listas oficiais, alternativas de formulário, regra de reserva, privacidade, infraestrutura e autenticação. Nenhuma validação institucional foi presumida.
