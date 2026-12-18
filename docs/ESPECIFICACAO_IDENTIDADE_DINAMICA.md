# Atualização — Identidade visual dinâmica do Portal das Jornadas Formativas

Solicitação recebida em 17/12/2026. Decisões de implementação em DECISOES.md.

> Ajuste posterior, pedido pelo usuário no mesmo dia: a logo da Jornada Formativa também acompanha o tema.

Consultar o AGENTS.md, a documentação e a versão atual do projeto na branch main.

Implementar um sistema de identidade visual dinâmica, baseado nas cores das Jornadas Formativas, preservando a estrutura, os componentes e as funcionalidades existentes.

## 1. Selos interativos na abertura institucional

Quando não houver eventos com inscrições abertas, preservar a abertura institucional atual com a logomarca da Jornada Formativa e os quatro selos oficiais.

Transformar os quatro selos em botões interativos de seleção de tema visual.

Manter as artes originais, dimensões e posicionamentos aprovados.

Não substituir os selos por ícones genéricos.

Adicionar:

- Animação circular suave ao redor dos selos.
- Contorno pulsante discreto, indicando interatividade.
- Pequena ampliação ao passar o cursor.
- Cursor pointer.
- Estado visual de seleção.
- Transição suave entre estados.
- Tooltip com o nome da Jornada Formativa.
- Navegação por teclado.
- Indicação acessível do selo selecionado.

Adicionar, caso necessário, uma pequena orientação abaixo dos selos:

Selecione uma jornada e explore suas cores.

Não utilizar animações exageradas, piscantes ou que comprometam o desempenho.

Respeitar prefers-reduced-motion.

## 2. Comportamento ao clicar nos selos

Ao selecionar um selo, alterar a identidade visual geral do portal para a paleta correspondente àquela Jornada Formativa.

Não redirecionar o usuário para outra página ao clicar no selo.

Não recarregar a página.

Não modificar os conteúdos institucionais.

A alteração deverá acontecer imediatamente, com transições suaves de aproximadamente 300 a 450 ms.

Ao clicar novamente no selo selecionado, retornar à identidade institucional padrão.

Disponibilizar também uma opção discreta para restaurar as cores institucionais.

## 3. Paletas de cores

Reutilizar as paletas oficiais existentes em src/data/formations.ts.

### Identidade institucional

- Principal: #533A91
- Secundária: #7974B5
- Destaque: #A995C7

### Escola Sustentável

- Principal: #49D6C4
- Secundária: #48B95D
- Destaque: #B4EC38
- Complementar: #F4DC3B

### Minha Escola é Antirracista

- Principal: #EE8662
- Secundária: #D97255
- Destaque: #E7B95F
- Complementar: #FBE3B1

### Cultura de Paz nas Escolas

- Principal: #533A91
- Secundária: #7974B5
- Destaque: #A995C7

### Prevenção e Enfrentamento à Violência contra a Mulher

- Principal: #EE8AE5
- Secundária: #E31A98
- Destaque: #A45BE6

Não duplicar o catálogo de paletas.

Utilizar a estrutura existente como fonte principal das cores.

Criar, quando necessário, tonalidades derivadas para textos, fundos, estados de interação e contraste.

## 4. Sistema centralizado de temas

Analisar as variáveis CSS existentes em globals.css e os estilos dos componentes.

Implementar um sistema centralizado de variáveis semânticas para a identidade visual.

Exemplo de organização:

--portal-primary
--portal-secondary
--portal-accent
--portal-complementary
--portal-primary-text
--portal-on-primary
--portal-background
--portal-border
--portal-hover
--portal-focus

Adaptar esses nomes às variáveis já existentes no projeto.

Utilizar um atributo data-theme ou mecanismo equivalente para aplicar a identidade visual ativa.

Não realizar substituições indiscriminadas de todas as ocorrências de cores hexadecimais.

Identificar os elementos que realmente representam a identidade institucional roxa e vinculá-los às variáveis dinâmicas.

Preservar as cores semânticas e as identidades específicas das formações.

## 5. Elementos que deverão acompanhar a identidade visual

Aplicar as cores dinâmicas aos elementos da interface pública que atualmente utilizam o roxo institucional:

- Títulos.
- Subtítulos.
- Textos de destaque.
- Botões principais.
- Botões secundários.
- Links.
- Menus ativos.
- Ícones institucionais.
- Bordas.
- Contornos.
- Fundos coloridos.
- Ondas da abertura.
- Elementos gráficos decorativos.
- Seções institucionais.
- Linha do tempo.
- Indicadores temáticos.
- Rodapé.

Os cartões dos Quatro Pilares poderão acompanhar o tema selecionado nos elementos institucionais, preservando cores próprias que tenham finalidade de diferenciação.

Não modificar a estrutura ou os espaçamentos das seções.

## 6. Identidade automática quando houver inscrições abertas

Reutilizar a lógica existente de eventos disponíveis na abertura da página inicial.

Quando houver somente uma formação com inscrições abertas, aplicar automaticamente ao portal a identidade visual daquela formação.

Quando houver vários eventos da mesma formação, manter a mesma identidade visual.

Quando houver eventos de diferentes formações com inscrições abertas, utilizar as cores da formação correspondente ao evento atualmente exibido na abertura.

Ao utilizar os controles de evento anterior e próximo evento, atualizar também a identidade visual geral.

Preservar os botões:

- Inscrever-se.
- Conhecer o evento.

Preservar as regras de disponibilidade das inscrições e retorno após autenticação.

Não aplicar automaticamente a identidade de eventos encerrados, arquivados, lotados ou com inscrições futuras.

Para formações que ainda não possuam identidade visual oficial, manter o padrão institucional.

## 7. Prioridade de seleção dos temas

Aplicar as seguintes regras:

1. Páginas institucionais específicas de uma formação preservam sua própria identidade visual.
2. Quando houver um evento aberto sendo exibido na home, utilizar a paleta oficial correspondente.
3. Quando não houver inscrições abertas, permitir a seleção manual pelos quatro selos.
4. Quando não houver seleção manual, utilizar a identidade institucional padrão.

A identidade selecionada deverá acompanhar a navegação pelas páginas públicas gerais do portal.

Preservar o tema selecionado durante a sessão de navegação, inclusive ao recarregar a página, utilizando armazenamento apropriado apenas para essa preferência visual.

Ao retornar à home com eventos disponíveis, a identidade automática do evento terá prioridade.

Evitar inconsistências entre a renderização do servidor e do navegador e mudanças bruscas de cor durante o carregamento inicial.

## 8. Elementos que não deverão ser recoloridos

Preservar integralmente:

- Logomarcas oficiais.
- Selos das jornadas.
- Artes oficiais.
- Fotografias.
- Cartilhas.
- Capas dos eventos.
- Identidades individuais das demais formações.
- Cores de confirmação e sucesso.
- Cores de erro.
- Cores de alerta.
- Indicadores semânticos de situação.
- Gráficos com categorias de cores independentes.

Não aplicar filtros CSS sobre imagens institucionais para alterar suas cores.

## 9. Área autenticada e administrativa

Nesta primeira implementação, aplicar a identidade visual dinâmica nas páginas públicas e nos elementos compartilhados do cabeçalho e rodapé.

Preservar o padrão operacional das páginas internas da administração e da área do participante.

Não alterar permissões, estados de botões, formulários ou cores relacionadas a situações administrativas.

Preparar a arquitetura para eventual expansão do tema dinâmico às áreas internas, após aprovação específica.

## 10. Contraste e acessibilidade

Garantir contraste adequado em todas as quatro paletas.

Não utilizar branco sobre fundos claros quando a combinação comprometer a leitura.

Para Escola Sustentável, utilizar tonalidades verdes mais escuras nos textos quando necessário.

Para Minha Escola é Antirracista, utilizar tonalidades de coral mais escuras nos textos quando necessário.

Para Enfrentamento à Violência contra a Mulher, utilizar tonalidades de magenta mais escuras nos textos quando necessário.

As cores oficiais principais deverão continuar presentes nos fundos e elementos gráficos.

Garantir:

- Navegação por teclado.
- Foco visível.
- Identificação acessível do tema selecionado.
- Contraste WCAG AA.
- Respeito à preferência de movimento reduzido.

## 11. Desempenho

Implementar as animações utilizando CSS.

Priorizar transform, opacity e transições de variáveis de cores.

Evitar bibliotecas externas de animação.

Não adicionar vídeos, GIFs ou imagens animadas para representar o contorno dos selos.

Não provocar recarregamento das páginas ao trocar de tema.

Evitar renderizações desnecessárias de grandes componentes.

Preservar as otimizações existentes de carregamento de imagens e galeria.

## 12. Restrições

Não reconstruir a página inicial.

Não modificar os textos institucionais.

Não alterar a organização das seções.

Não modificar a estrutura das três categorias.

Não modificar o banco de dados.

Não implementar credenciamento, avaliações ou certificados nesta etapa.

Não alterar as regras de inscrição ou autenticação.

Não adicionar novas formações.

## 13. Validação

Testar:

- Identidade institucional sem inscrições abertas.
- Animações dos quatro selos.
- Seleção individual de cada jornada.
- Alteração das cores dos títulos, botões, fundos e elementos institucionais.
- Restauração da identidade padrão.
- Preservação das artes e logomarcas originais.
- Evento único com inscrição aberta.
- Vários eventos da mesma formação.
- Vários eventos de formações diferentes.
- Alternância entre eventos.
- Formação sem identidade visual oficial.
- Persistência da preferência visual.
- Navegação entre páginas públicas.
- Preservação das identidades individuais das formações.
- Contraste das quatro paletas.
- Responsividade em desktop, tablet e celular.
- Navegação por teclado e movimento reduzido.
- Ausência de problemas de desempenho.

Executar lint, verificação de tipos, build e testes diretamente relacionados às mudanças.

Apresentar capturas da página inicial com as cinco identidades visuais: institucional e as quatro jornadas.

Atualizar a documentação e o CHANGELOG.

Não realizar commit ou push antes da aprovação do usuário.
