# Desempenho — capas, abas e palestrantes V1.4

Medições reais de 14/12/2026 nesta máquina, comparando a versão imediatamente anterior (já com cartões/janelas e otimizações da primeira revisão) à versão deste pedido. Este relatório complementa [DESEMPENHO_V1_4.md](DESEMPENHO_V1_4.md), sem substituir suas medições anteriores.

## Método

Chromium headless, 1440/390 px de largura e altura 900 px. Por combinação de página/largura: primeira navegação com cache do navegador frio, separada, mais quatro navegações com cache aquecido; tabelas usam a mediana correta dessas quatro. Espera pelo primeiro cartão/título e depois networkidle para coletar recursos. Tempos até item incluem navegação/espera do Playwright, não são LCP nem tempo exclusivo de renderização React.

Gestão: desenvolvimento no servidor local 3000, mesma base de uso local com cinco eventos, sem editar seus registros; e compilado em 3200, mesma fixture SQLite sintética isolada com cinco eventos e duas inscrições. Página pública: somente compilado em 3200, nessa mesma fixture, visitante sem sessão. Cada compilado corresponde ao código daquele momento; a medição pública anterior foi feita usando o build anterior preservado, antes de recompilar o novo código. Baselines brutas não foram sobrescritas. Não foram usados dados reais.

## Gestão de Jornadas — cache aquecido

| Ambiente / largura | Até cartão antes → depois (ms) | TTFB antes → depois (ms) | Requisições antes → depois | JSON API antes → depois (bytes) | HTML antes → depois (bytes) |
|---|---|---|---|---|---|
| Desenvolvimento / 1440 | 161,9 → 167,9 | 45,5 → 47,9 | 30 → 30 | 0 → 0 | 51.419 → 51.704 |
| Desenvolvimento / 390 | 145,2 → 147,4 | 43,0 → 41,1 | 29 → 29 | 0 → 0 | 51.419 → 51.704 |
| Compilado / 1440 | 72,4 → 72,2 | 10,5 → 10,8 | 32 → 32 | 0 → 0 | 43.596 → 43.886 |
| Compilado / 390 | 66,5 → 64,3 | 9,2 → 8,3 | 29 → 29 | 0 → 0 | 43.596 → 43.886 |

## Abertura inicial e editor

| Ambiente | Primeiro cartão, cache frio, 1440 px antes → depois (ms) | Abrir Editar evento antes → depois (ms), uma observação |
|---|---|---|
| Desenvolvimento | 411,8 → 455,9 | 402,0 → 880,3 |
| Compilado | 216,2 → 220,6 | 385,9 → 375,2 |

A abertura do editor é uma observação por versão/ambiente, com seu código ainda não visitado, sem pretensão de mediana ou significância estatística. No desenvolvimento, compilação sob demanda, cache e HMR influenciam fortemente os valores. Só a primeira aba monta os campos; Palestrantes e Equipe é carregado sob demanda. Não se mediu contagem de commits React ou tempo de edição de listas grandes.

## Páginas públicas compiladas — cache aquecido

| Página / largura | Até conteúdo antes → depois (ms) | Requisições antes → depois | Corpos de imagens antes → depois (bytes) | HTML antes → depois (bytes) |
|---|---|---|---|
| Eventos / 1440 | 69,3 → 58,3 | 27 → 31 | 14.776 → 24.866 | 34.626 → 32.110 |
| Eventos / 390 | 57,9 → 54,1 | 21 → 25 | 14.776 → 24.866 | 34.626 → 32.110 |
| Detalhe de paz / 1440 | 52,5 → 53,5 | 25 → 25 | 14.776 → 14.776 | 26.161 → 26.229 |
| Detalhe de paz / 390 | 49,3 → 51,0 | 19 → 21 | 14.776 → 14.776 | 26.161 → 26.229 |

Os tamanhos são corpos descompactados obtidos por response.body(), inclusive recursos do cache; não equivalem ao tráfego efetivo de rede. SVGs anteriores estavam embutidos no HTML e não aparecem como requisições de imagem. A unificação troca essas composições pelos JPGs oficiais já utilizados na gestão, com otimização local do Next; isso acrescenta requisições de imagem na agenda. A fixture não possui fotografias de palestrantes; não se inventa ganho de bytes ou tempo de carregamento de retratos. A transferência real do documento foi capturada separadamente nos artefatos brutos.

## Preservação das otimizações e limites

- Gestão mantém a mesma projeção resumida, sem dados de palestrantes nem busca inicial redundante de /api/portal. A API da edição continua consultada apenas ao abrir um editor.
- Save aplica uma única referência de capa e atualiza o resumo do cartão correspondente; não recarrega o documento completo. O participante usa a edição atual para capa/cores sem reescrever seus snapshots. A atualização de foco existente reflete substituição/restauração em páginas já abertas, testada sem recarregar a página.
- Painéis desmontados não montam os formulários, mas seus dados permanecem em memória para validar/salvar. Upload textual não é necessário quando só o nome/descrição muda; fotos são arquivos privados preparados e independentes.
- Capas personalizadas e fotografias usam miniaturas privadas limitadas, carregamento progressivo e autorização anterior ao cache. A lista administrativa não solicita fotos. Processamento/autorizações e substituição/remoção são verificados por unidades/E2E e execução compilada; não houve benchmark de carga de uploads.
- Não foi alterada a estrutura de eventos/inscrições nem introduzida otimização SQL nesta revisão. Schema continua 4. Nenhuma verificação de segurança foi removida para reduzir tempos.
- Diferenças pequenas, inclusive regressões, são relatadas como observações locais. Não há teste de carga, rede remota, dispositivo físico, estatística inferencial ou promessa de melhoria uniforme.

Artefatos brutos locais ignorados: tmp/refino-perf-capas-{antes,depois}-{dev,build}.json, tmp/refino-perf-capas-publico-{antes,depois}-build.json e tmp/capas-desempenho-resumo.json. Roteiros em tmp/refino-performance.cjs e tmp/capas-performance-publico.cjs, com wrappers de execução isolada. Não fazem parte do pacote publicado nem do Git.

A verificação adicional limitou a rolagem às abas. No compilado final, a abertura foi observada em 375,2 ms contra 385,9 ms antes (a rodada intermediária registrara 860,0 ms). Em desenvolvimento, permaneceu mais cara: 880,3 ms contra 402,0 ms. Sem isolamento causal, não se atribui a diferença de tempo do compilado ao ajuste de rolagem. Não foi isolada sua causa por profiler; não se atribui esse aumento ao upload, SQLite ou rolagem sem evidência. Valores intermediários anteriores ao ajuste também foram preservados localmente.
