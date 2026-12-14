# Desempenho da Gestão de Jornadas — 14/12/2026

Medições locais realizadas antes e depois da revisão, sem retirar verificações de segurança. Resultados descrevem esta máquina e fixtures pequenas; não constituem teste de carga ou promessa de tempo em outros ambientes.

## Método

Chromium headless/Playwright, telas de 1440 e 390 px, altura de 900 px. Cinco navegações por largura: primeira separada como cache frio e mediana das quatro seguintes com cache aquecido. Mesmo roteiro de navegação e espera por título/primeiro item, seguido de networkidle. Dados coletados: TTFB, DOMContentLoaded, tempo até primeiro item visível, requisições, corpos JSON das APIs e HTML. Abertura do editor é uma observação por ambiente, com código inicialmente não visitado; não é mediana.

Desenvolvimento: servidor local em 127.0.0.1:3000, mesma base existente com cinco eventos, apenas leituras e login administrativo de demonstração. Compilado: next start em 127.0.0.1:3200, mesma base sintética isolada com cinco eventos e duas inscrições; cada versão foi compilada antes da medição correspondente. Não comparar diretamente dev e compilado como se fossem a mesma base. Baselines anteriores não foram sobrescritas. Não foram usados cadastros reais.

## Medianas com cache aquecido

Tempo até item inclui navegação e espera do Playwright; não é LCP, nem mede somente renderização React. JSON indica soma dos corpos descompactados das respostas fetch /api/. HTML também é descompactado. Requisições incluem recursos servidos pelo cache.

| Ambiente / largura | Item antes → depois (ms) | TTFB antes → depois (ms) | Requisições antes → depois | JSON API antes → depois (bytes) | HTML antes → depois (bytes) |
|---|---|---|---|---|---|
| Desenvolvimento / 1440 px | 135,3 → 143,3 | 33,4 → 43,4 | 26 → 30 | 6.361 → 0 | 34.077 → 51.341 |
| Desenvolvimento / 390 px | 117,3 → 133,8 | 30,4 → 39,5 | 26 → 29 | 6.361 → 0 | 34.077 → 51.341 |
| Compilado / 1440 px | 77,3 → 71,6 | 10,5 → 11,7 | 41 → 32 | 5.390 → 0 | 27.422 → 43.596 |
| Compilado / 390 px | 61,7 → 70,8 | 8,2 → 9,4 | 27 → 29 | 5.390 → 0 | 27.422 → 43.596 |

## Primeira navegação e abertura do editor

| Ambiente | Item frio 1440 px antes → depois (ms) | Item frio 390 px antes → depois (ms) | Abrir editor antes → depois (ms), uma observação |
|---|---|---|---|
| Desenvolvimento | 899,6 → 498,0 | 370,9 → 362,7 | 283,9 (página) → 895,9 (janela) |
| Compilado | 374,5 → 215,1 | 193,3 → 183,7 | 132,6 (página) → 391,6 (janela) |

O primeiro acesso de desenvolvimento inclui compilação sob demanda e sofre variação de cache/HMR. Fontes e imagens adicionam custo à nova grade visual. O total dos corpos dos recursos está nos artefatos brutos, mas não representa tráfego de rede efetivo: recursos do cache também têm body(). Transferência real do documento foi registrada separadamente por PerformanceNavigationTiming.transferSize. Não há medição equivalente de transferência real para todos os recursos.

## Serviço e SQLite

Cem chamadas por versão, mesma base sintética isolada com cinco eventos, sem rede, após inicialização. Instrumentação conta get/all/run e duração SQL; tempo total inclui construção e serialização do resultado. Projeções diferentes são comparadas pelo papel na tela, não como operações SQL equivalentes.

| Projeção | Consultas por chamada | Mediana total (ms) | Mediana SQL (ms) | JSON (bytes) |
|---|---|---|---|
| Antes: visibleState administrativo | 1 | 0,0564 | 0,0159 | 4.967 |
| Depois: journeySummaries | 2 | 0,1361 | 0,0481 | 2.144 |

O resumo reduz os dados enviados, mas acrescenta a consulta agregada de históricos necessária às permissões das ações. Não há evidência de gargalo SQLite nesta fixture pequena, nem se afirma redução do número de consultas ou ganho no tempo de serviço. O documento portal ainda é lido/interpretado no servidor; esta revisão não introduz tabelas paralelas nem resolve escalabilidade de uma base grande.

## Diagnóstico e alterações verificáveis

- Antes, o layout enviava estado completo e o provider consultava novamente /api/portal e /api/acesso na entrada. A gestão construía configurações completas e contagens por edição. A revisão envia resumos, conta inscrições em uma passagem e elimina essa busca inicial redundante somente nesta gestão.
- Editores e prévia são carregados sob demanda. Abrir editor consulta somente o evento escolhido; salvar substitui o resumo desse cartão, sem documento novo ou recarregamento do estado completo. Essas condições também são verificadas por E2E.
- Cartões preservados usam memo e callbacks estáveis. Não foi instrumentada contagem de commits/renderizações React; a redução de trabalho é uma conclusão da inspeção do código, não um número medido.
- Capas personalizadas usam miniaturas privadas persistentes de tamanho enumerado, sem corte/ampliação e com autorização anterior ao cache. Imagens fora da área visível usam carregamento progressivo. A fixture de desempenho não tem capas personalizadas; validação de normalização/cache/autorização é feita nos testes de artes, sem inventar ganho de bytes de upload na medição da página.
- O rastreamento estático do diretório de execução incluía arquivos privados; durante a implementação também foram observadas recargas de desenvolvimento. A resolução passou a ocorrer em execução e o build exclui diretórios operacionais. A conferência dos manifests e a execução compilada validam a correção; não se atribui toda lentidão percebida a esse problema.

## Artefatos e limites

Arquivos brutos locais ignorados pelo Git: tmp/refino-perf-{antes,depois}-{dev,build}.json, tmp/refino-perf-servico-{antes,depois}.json e tmp/refino-desempenho-resumo.json. Os roteiros correspondentes permanecem em tmp/. Consultas e resultados não registram parâmetros pessoais. A execução isolada pode ser reproduzida com os mesmos roteiros/fixtures; reiniciar ou compilar pode mudar os tempos.

A nova grade acrescenta imagens e marcação em relação à antiga tabela. Avaliar separadamente tempo, bytes e usabilidade; valores maiores não são ocultados nem apresentados como melhora. Não houve profiler de CPU, teste de volume grande, leitor de tela humano ou dispositivo físico nesta medição.
