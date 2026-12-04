# Simplificação da Área do Participante e centralização de inscrições e certificados

Realize as alterações abaixo no projeto existente Portal das Jornadas de Educação.

Antes de iniciar, leia o AGENTS.md, a documentação e analise o código atual. Preserve todas as alterações já desenvolvidas e aprovadas.

## 1. Simplificação do menu do participante

Remover as seguintes abas do menu lateral e da navegação mobile:

- Visão Geral.
- Meus vínculos profissionais.
- Eventos disponíveis.
- Suporte.
- Histórico de participações, caso exista como página separada.

Manter somente as seguintes abas principais:

- Meu Perfil.
- Minhas Inscrições e Certificados.

Manter as opções de Alterar senha e Sair, preferencialmente na parte inferior do menu ou no menu da conta.

Não excluir os dados ou as estruturas internas necessárias ao funcionamento das inscrições e dos vínculos profissionais.

## 2. Meu Perfil como página inicial

Definir Meu Perfil como a página padrão da área do participante.

Após realizar o login ou concluir a alteração obrigatória da senha, direcionar o participante diretamente para Meu Perfil.

Preservar todos os dados institucionais exclusivamente para leitura.

Não permitir edição de nome, CPF, e-mail, telefone, matrícula, GRE, município, escola, função, componente curricular ou qualquer outro dado cadastral.

Caso existam múltiplos vínculos profissionais, apresentá-los dentro de Meu Perfil, sem uma aba independente e sem opções de edição.

## 3. Minhas Inscrições e Certificados

Transformar a página Minhas Inscrições em uma central unificada de:

- Inscrições realizadas.
- Histórico de participação.
- Certificados disponíveis.
- Situação dos eventos.

Organizar os registros inicialmente em três abas de ano:

- 2025.
- 2026.
- 2027.

Selecionar o ano atual por padrão, quando disponível.

Preparar a estrutura para inclusão dinâmica de novos anos, sem precisar reconstruir a interface.

Apresentar somente os registros pertencentes ao participante autenticado.

## 4. Apresentação dos eventos

Criar ou adaptar os cartões dos eventos para apresentar:

- Nome da jornada.
- Identidade visual da temática.
- Nome ou identificação da edição.
- Data de realização.
- Local, quando disponível.
- Situação da inscrição.
- Situação da participação.
- Disponibilidade do certificado.

Preservar as funcionalidades existentes de consulta e gerenciamento das inscrições.

Quando houver certificado disponível, apresentar o botão "Baixar certificado".

Quando a participação estiver confirmada, mas ainda não houver certificado disponível, apresentar "Certificado aguardando disponibilização".

Quando não houver registros no ano selecionado, apresentar uma mensagem de estado vazio.

## 5. Histórico de anos anteriores

Preparar a estrutura conceitual e de dados para suportar registros históricos de participação e certificados já emitidos em anos anteriores.

Permitir futuramente que esses registros sejam vinculados ao participante pelo CPF, mesmo que seus dados profissionais tenham mudado.

Não exigir uma inscrição realizada pelo portal para que um registro histórico possa existir.

Preservar as informações originais do evento e da participação.

Não implementar neste momento o módulo administrativo completo de importação histórica ou geração automática de certificados.

## 6. Segurança e disponibilidade dos certificados

O participante somente poderá consultar seus próprios registros e baixar seus próprios certificados.

A autorização deverá ser verificada no servidor.

Não criar links públicos que exponham documentos pessoais sem controle de acesso.

Não gerar certificados fictícios como se fossem documentos válidos.

Exibir o botão de download funcional somente quando existir um documento associado ao participante.

## 7. Identidade visual

Preservar o layout existente e a identidade visual aprovada:

- Anton para títulos principais.
- Montserrat Bold para subtítulos e destaques.
- Montserrat Regular para textos e informações.
- Paleta institucional e cores específicas das quatro jornadas.

Manter o ambiente limpo, organizado e responsivo.

## 8. Restrições

Não alterar a página inicial pública.

Não alterar a página pública de Eventos ou suas páginas de detalhes.

Não modificar o painel administrativo, exceto por ajustes técnicos indispensáveis à compatibilidade.

Não excluir inscrições, contas ou vínculos existentes.

Não implementar novos módulos além das alterações solicitadas.

## 9. Validação e documentação

Verificar:

- Redirecionamento após o login.
- Redirecionamento após a alteração obrigatória de senha.
- Novo menu do participante.
- Perfil exclusivamente para consulta.
- Navegação entre os anos 2025, 2026 e 2027.
- Isolamento dos registros de cada participante.
- Estados das inscrições e certificados.
- Ausência de links quebrados.
- Responsividade em computadores e celulares.

Atualizar os testes pertinentes, os documentos de requisitos, as decisões e o CHANGELOG.

Apresentar um resumo das alterações realizadas e das limitações existentes.

Após minha aprovação, realizar o commit e o push para o GitHub.