# Repositório privado no GitHub

## Atualização autorizada — 10/12/2026

O usuário autorizou o commit e push com “Manda essa nova atualização pro git por favor”. O envio contempla a V1.3 (Supervisor e Colaboradores) e as revisões anteriores pendentes necessárias ao estado atual: perfil no cabeçalho e V1.2 de cadastro/importação, incluindo migrações, modelo Excel vazio, testes e documentação. A confirmação foi recebida; as seções anteriores que aguardavam aprovação registram o estado histórico da preparação.

Destino confirmado pela API autenticada: repositório privado portal-jornadas-educacao, branch principal main, com permissão de envio. Mantidas todas as exclusões de dados operacionais, bancos, backups, ambientes, tokens, arquivos de teste e referências privadas. O modelo vazio autorizado é a única exceção de XLSX. Nenhuma mudança funcional/visual, implantação do site ou conexão de banco externo neste envio. Validações da entrega permanecem em VALIDACAO.md; SHA e sincronização podem ser consultados pelos comandos Git deste guia.

## V1.3 — 10/12/2026, aguardando aprovação

Supervisor, Colaboradores, migração, matriz de permissões, testes e documentação preparados localmente, preservando as revisões anteriores ainda não enviadas. A solicitação exige nova aprovação antes de commit/push; nenhum envio realizado nesta implementação. Permanecem repositório privado/branch main e exclusões de bancos, backups, dados, ambientes, tokens e artefatos de teste. Não houve publicação do site ou serviço externo.

## Revisões de 09/12/2026 — aguardando aprovação

Perfil autenticado do cabeçalho e V1.2 administrativa preparados localmente. O usuário solicita aprovação antes de commit/push destas alterações; a autorização de envio anterior se refere às revisões de 04/12. Não realizado novo commit/push nesta implementação. Exceção específica ao gitignore somente para o modelo vazio `src/assets/templates/MODELO_CADASTRO_PARTICIPANTES.xlsx`, criado para esta versão, sem participantes. Bancos, backups, importações e demais planilhas continuam excluídos. Repositório privado e branch main preservados.

## Nova publicação autorizada — 04/12/2026

Após a revisão das entregas locais, o usuário autorizou o envio de todas as alterações pendentes com “chat manda tudo pro git”. Isso autoriza o commit e push das revisões de navegação/tipografia, remoção pontual na home, consulta institucional, páginas do participante, cancelamento, certificados visuais e menu/quatro jornadas, incluindo testes e documentação. Não é necessário solicitar novamente a confirmação já recebida.

Permanecem as exclusões descritas abaixo e a autorização somente para exemplos fictícios. O destino continua privado e a branch é main; não há implantação do site. Antes do commit são conferidos índice real, diferenças remotas e segredos; após o commit, histórico completo e exclusões; após o push, SHA local/remoto e árvore limpa. Não usar force push. Resultados de lint/tipos/build e testes das revisões estão registrados em VALIDACAO.md; o código validado não muda neste envio.

Solicitação de 03/12/2026: versionar o Portal das Jornadas de Educação para acompanhamento e revisão de código. A autorização refere-se ao código em repositório **privado**; não é implantação do site, publicação de dados ou autorização de serviços externos de produção. O usuário exige confirmação da lista de arquivos antes de commit e push.

## Preparação e autorização

- A pasta e seus diretórios ancestrais não continham `.git`; não existiam commits, branches remotas ou histórico anterior para migrar.
- Git ausente do PATH e dos locais usuais; o log do VS Code também registrava ausência do executável. Preparados Git for Windows e GitHub CLI portáteis fora do projeto, em `%LOCALAPPDATA%/PortalJornadas/tools/`, a partir de releases oficiais com SHA-256 conferido.
- Inicializado repositório local com branch principal `main`, inicialmente sem commits. `core.autocrlf=false` local preserva a representação existente dos arquivos. Configuração global do usuário não foi substituída.
- A autenticação do GitHub CLI é independente da sessão do VS Code. Não são lidos, extraídos ou copiados tokens internos do editor. O acesso usa o fluxo oficial de autorização no navegador.
- Conta confirmada pela API autenticada: `lucasfernandes22dev-coder`. Como o remoto não existia (HTTP 404), foi criado **privado e vazio**: https://github.com/lucasfernandes22dev-coder/portal-jornadas-educacao . API confirmou `private=true`, branch padrão `main` e tamanho zero. `origin` aponta para o HTTPS desse repositório.
- Identidade local de commit: nome da conta e endereço noreply do GitHub; e-mail pessoal não será usado. O helper local referencia o GitHub CLI, sem gravar tokens na configuração do repositório. Configuração global preservada.
- Apresentado o manifesto de 115 arquivos ao usuário, que confirmou o primeiro commit e push com “Pode mandar tudo”. Essa confirmação mantém as exclusões e a visibilidade privada aprovadas; não autoriza enviar bancos/segredos ou publicar o site.

O manifesto aprovado fica em [ARQUIVOS_PARA_GITHUB.md](ARQUIVOS_PARA_GITHUB.md). O primeiro envio usa um commit inicial com o estado atual aprovado, sem importar histórico externo. Antes de enviá-lo, são repetidas as verificações de conteúdo/histórico; a conclusão exige correspondência entre o SHA local e remoto e árvore de trabalho limpa.

Para consultar o estado real, use `git status --short --branch`, `git log -1 --format=%H` e `git ls-remote origin refs/heads/main`. A interface de código do GitHub também mostra os commits da branch principal. Nesta máquina, o executável portátil está em `%LOCALAPPDATA%/PortalJornadas/tools/git/cmd/git.exe`.

## Conteúdo e exclusões

Serão versionados fontes TypeScript/React/CSS, dados de exemplo definidos em código, testes, scripts de execução, configurações sem segredos, lockfile, documentação, fontes com licenças e ativos web previamente autorizados em `src/assets/`. Código, funcionamento, identidade visual e alterações preexistentes são preservados.

O usuário confirmou expressamente manter **apenas os exemplos fictícios** de credenciais que já existem no seed, testes e documentação. Não representam contas do GitHub, senhas pessoais, tokens de serviço ou dados de participantes reais. Não devem ser reutilizados em produção.

O `.gitignore` exclui:

- Todos os arquivos `.env*`, inclusive eventuais modelos; `.npmrc`, `.netrc`, arquivos de credenciais de ferramentas e chaves privadas.
- `.local/` e bancos SQLite/DB, seus arquivos WAL/SHM, dumps SQL e cópias de segurança, independentemente de estarem na raiz ou em outra pasta.
- Planilhas CSV/XLS/XLSX/XLSM, pastas locais de importação, exportação e backup, exceto o modelo vazio autorizado src/assets/templates/MODELO_CADASTRO_PARTICIPANTES.xlsx. Os testes criam seus exemplos em memória e não exigem planilhas de pessoas no repositório.
- Dependências, builds, cache, logs, relatórios, rastros, capturas, arquivos temporários e configurações pessoais do editor.
- `next-env.d.ts`, gerado automaticamente por `next dev`/`next build`, conforme orientação da documentação instalada do Next.js. O arquivo local é preservado e continua no `include` do TypeScript.
- Referências privadas e a pasta de artes originais. Ativos web autorizados continuam separados em `src/assets/`.

As exclusões de `/data/`, `/imports/` e similares são limitadas à raiz; os exemplos necessários em `src/data/` continuam incluídos. Arquivos excluídos não são apagados do computador.

## Revisão antes de enviar

1. Conferir o índice real, não somente o diretório de trabalho: lista, tipos, tamanho e conteúdo dos blobs preparados.
2. Testar as regras de exclusão com `git check-ignore`, incluindo ambiente, credenciais, banco, importação e referências.
3. Examinar o índice com Gitleaks, segredos ocultados nos relatórios; procurar também URLs com credenciais, chaves privadas e sequências com dígitos verificadores de CPF válidos. Relatórios detalhados locais ficam em `tmp/`, ignorada.
4. Conferir o histórico. Nesta preparação ele é vazio; nenhum histórico antigo será importado. Após criar o primeiro commit, repetir a inspeção do commit e do histórico completo antes do push.
5. Confirmar a visibilidade privada do destino via API autenticada. Apresentar o manifesto e aguardar a confirmação do usuário.
6. Após a confirmação, criar o commit, executar a verificação final e enviar `main`. Conferir se o SHA local corresponde ao SHA remoto e se há alterações pendentes. Nunca usar force push para substituir trabalho remoto.

Varredura automatizada reduz o risco, mas não certifica ausência universal de informações sensíveis. CPFs da aplicação são exemplos deliberadamente inválidos; dados institucionais reais e bancos não fazem parte do manifesto. Nenhum resultado de scanner deve expor valores secretos nos logs.

## Acompanhamento pelo ChatGPT

Hospedar o código em um repositório privado não o torna público e não concede automaticamente acesso a outra ferramenta. O acompanhamento exige uma integração do GitHub autorizada pelo titular especificamente para esse repositório. Não publicar o site ou mudar sua visibilidade para permitir a revisão.

O VS Code deste computador usa o Git portátil por uma configuração local em `.vscode/settings.json`, excluída do repositório. Essa configuração não contém tokens. Se a extensão ainda indicar ausência de Git, reabra a janela do projeto para detectar o executável.

## Fontes das ferramentas

- [Git for Windows oficial](https://git-scm.com/install/windows)
- [GitHub CLI: autenticação](https://cli.github.com/manual/gh_auth_login)
- [GitHub CLI: criação de repositório](https://cli.github.com/manual/gh_repo_create)
- [Gitleaks oficial](https://github.com/gitleaks/gitleaks)
