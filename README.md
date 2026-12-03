# Portal das Jornadas de Educação — SEE-PB

Versionamento privado no GitHub autorizado em 03/12/2026, com confirmação do manifesto e do primeiro commit/push. Repositório: [portal-jornadas-educacao](https://github.com/lucasfernandes22dev-coder/portal-jornadas-educacao), branch `main`. Isso não publica o site. Consulte o [procedimento e exclusões](docs/PUBLICACAO_GITHUB.md) e os [arquivos aprovados](docs/ARQUIVOS_PARA_GITHUB.md). Senhas pessoais, tokens, arquivos de ambiente, bases locais e referências privadas ficam fora; permanecem somente os exemplos fictícios explicitamente aprovados.

Aplicação local em Next.js, React, TypeScript e Tailwind. Em 03/12/2026, a pedido do usuário, foi restaurada a abertura original com “Aprender juntos” e os quatro selos, seções e rodapé. As alterações de imagem grande foram revertidas. Paleta aprovada e fontes locais Anton/Montserrat preservadas.

A V1.1 acrescenta autenticação e gestão de participantes, conforme [especificação recebida](docs/ESPECIFICACAO_V1_1.md). Contas, vínculos, sessões e inscrições agora são guardados no servidor em SQLite local. **Use somente dados fictícios. Não há publicação institucional, banco externo ou envio de e-mails.**

## Abrir pelo ícone da Área de Trabalho

Dê dois cliques em **Portal das Jornadas**. O atalho executa `scripts/abrir-portal.cmd`, encontra o Node instalado/portátil, inicia o código em desenvolvimento em **http://127.0.0.1:3000** e abre o navegador. Uma execução já existente é reutilizada.

Mantenha a janela do servidor aberta; pode minimizá-la. Para encerrar, pressione `Ctrl+C` ou feche essa janela. Fechar somente o navegador não encerra o servidor. O atalho continua válido enquanto a pasta e o Node permanecerem nos mesmos locais. Se a página já estiver aberta, use `Ctrl+F5` para atualizar.

## Executar pelo terminal

Requer Node.js 24. Neste computador há uma instalação portátil em `%LOCALAPPDATA%/PortalJornadas/node/node-v24.23.0-win-x64`, sem alteração do PATH global.

```powershell
. ./scripts/ambiente.ps1
npm.cmd ci
npm.cmd run dev
```

`npm.cmd ci` é necessário na primeira instalação ou após mudanças no lockfile. O servidor escuta somente em loopback. Se a política do PowerShell impedir o script, neste computador:

```powershell
$env:PATH = "$env:LOCALAPPDATA/PortalJornadas/node/node-v24.23.0-win-x64;$env:PATH"
$env:NEXT_TELEMETRY_DISABLED = '1'
npm.cmd run dev
```

Para produção **local**, encerre o desenvolvimento e use `npm.cmd run build` e `npm.cmd run start`. Não execute build e desenvolvimento simultaneamente sobre `.next`.

## Testar os acessos

| Ambiente | Endereço | CPF fictício | Senha inicial |
|---|---|---|---|
| Participante | `/entrar` | `00000000000` | `Participante@2026!` |
| Outro participante | `/entrar` | `00000000001` | `Participante@2026!` |
| Administração | `/admin/entrar` | `99999999999` | `AdminLocal@2026!` |

Credenciais públicas exclusivas da base de exemplo; CPFs inválidos deliberadamente. Não use uma senha pessoal real. No primeiro acesso do participante, crie uma senha diferente com pelo menos 15 caracteres, confira o cadastro e leia o aviso local de privacidade. As demais páginas ficam bloqueadas até concluir essas etapas.

Após trocar a senha inicial, use a nova senha. Se esquecê-la, entre na administração, abra Gestão de participantes e gere uma nova temporária. Senhas pessoais anteriores não podem ser consultadas. Para testar os dois perfis ao mesmo tempo, use navegadores/perfis separados.

## Funcionalidades

- Público: início, catálogo das quatro formações, agenda com filtros dependentes GRE → município → escola, detalhes e estados aberto, lotado, encerrado e vazio.
- Participante: login CPF/senha, troca obrigatória no primeiro acesso, conferência cadastral, visão geral, perfil, múltiplos vínculos, eventos disponíveis, inscrições próprias, cancelamento confirmado, histórico de inscrições em eventos anteriores, alteração de senha, orientações de suporte e sair.
- Administração: login/layout separados; gestão de eventos e oficinas preservada; inscrições e CSV; pesquisa de profissionais por nome/CPF/matrícula; filtros GRE/escola/situação; cadastro manual, edição, redefinição de senha, bloqueio/desbloqueio, último acesso e histórico de alterações.
- Importação: prévia de CSV UTF-8 ou Excel `.xlsx`, validação e confirmação de lote local. Não sobrescreve contas existentes; suporta múltiplas matrículas por CPF. Limites e colunas em [AUTENTICACAO.md](docs/AUTENTICACAO.md).
- Servidor: hashes de senha, sessão em cookie HttpOnly, etapas obrigatórias, verificação de perfil/titularidade, limite de tentativas, revogação de sessões e auditoria. Nenhuma autorização depende de localStorage ou de esconder botões.

As inscrições usam a pessoa autenticada e um vínculo dela, validado no servidor. A matrícula e o snapshot profissional são preservados na inscrição. Contas e inscrições **persistem ao recarregar e reiniciar**. A opção administrativa “Restaurar demonstração” restaura somente eventos e inscrições de exemplo.

## Base e estrutura

`.local/portal.sqlite` é criada automaticamente e ignorada pelo Git. Contém somente exemplos. Tokens de sessão e senhas não são armazenados em texto puro. Dados de cadastro e vínculos não recebem criptografia de banco; produção não foi autorizada nem homologada.

```text
src/app/           páginas públicas, acessos, áreas protegidas e APIs
src/components/    componentes reutilizáveis e interfaces dos módulos
src/server/        SQLite, autenticação, sessões, auditoria e importação
src/lib/           schemas, tipos, cliente de API e regras de domínio
src/data/          exemplos institucionais, eventos e perfis fictícios
src/assets/        ativos especificamente autorizados pelo usuário
src/app/fonts/     fontes locais, licenças e procedência
scripts/           lançador, ambiente e restauração da base isolada de testes
tests/             regras, segurança, navegação e acessibilidade automatizada
docs/              requisitos, decisões, implementação e resultados
referencias/       referências privadas, somente análise
Artes das Jornadas/ originais fornecidos; preservados e ignorados pelo Git
```

As artes JPG novas permanecem preservadas para consulta, sem substituir a abertura original restaurada. PDFs/AI e referências privadas não foram publicados nem enviados a serviços externos. Nenhum push realizado.

## Verificar

```powershell
npm.cmd run lint
npm.cmd test
npx.cmd playwright install chromium
npm.cmd run test:e2e
npm.cmd run build
npm.cmd run typecheck
```

Encerre o servidor de desenvolvimento antes de E2E/build. O teste de navegador inicia seu servidor em `127.0.0.1:3100` e usa **`.local/e2e.sqlite` isolada**, restaurada antes de cada cenário. Não modifica contas ou senhas da base de uso local. O Chromium só precisa ser instalado inicialmente ou após atualização do Playwright. Capturas em `tmp/` e rastros em `test-results/`, ignorados pelo Git.

Testes de domínio e conta cobrem vagas, duplicidade, oficinas, snapshots, CSV, hashes, expiração/revogação de sessão, permissões e transações. Testes de navegador percorrem primeiro acesso, perfil, vínculos, gestão administrativa, importação, proteção de rotas, isolamento, bloqueios, limites de login e fluxos existentes. Resultados reais e limites em [VALIDACAO.md](docs/VALIDACAO.md).

## Limites

Datas dos eventos usam referência fixa em **01/12/2026** para manter os exemplos reproduzíveis. Listas institucionais são fictícias. A ciência do aviso não substitui a definição institucional da política de privacidade e da base legal.

O backend local valida autenticação e permissões de fato, mas esta entrega **não é uma liberação de segurança para produção**. Permanecem pendentes HTTPS, gestão de credenciais e segredos, homologação, infraestrutura, backups, retenção, política institucional, revisão independente e proteção contra abuso em rede. O cookie Secure pode ser habilitado com HTTPS; no HTTP de loopback o padrão é desabilitado. Não publique as contas de teste.

Não implementados credenciamento, QR Code, presença, avaliações, certificados ou e-mails. O histórico não apresenta participação efetiva ou resultados institucionais inventados.

Documentação detalhada de rotas, arquivos, segurança, importação e testes dos perfis: [AUTENTICACAO.md](docs/AUTENTICACAO.md).

Inventário da entrega: [arquivos criados e modificados](docs/ARQUIVOS_V1_1.md).
