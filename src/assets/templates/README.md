# Modelo de cadastro de participantes

`MODELO_CADASTRO_PARTICIPANTES.xlsx` é um modelo vazio criado para a V1.2. Contém somente cabeçalhos e instruções com exemplos sintéticos; não contém base institucional ou dados pessoais reais. É a única exceção específica de planilha ao `.gitignore`.

Abas Participantes e Instruções; 15 colunas conforme `src/lib/import-contract.ts`. Nome completo, CPF, E-mail e Código INEP são obrigatórios e têm cabeçalhos roxos. CPF, INEP e matrícula usam formato texto até a linha 10.001. As instruções não são registros importáveis e a aba principal começa vazia.

Criado localmente com artifact-tool, ajustada a compatibilidade OOXML e conferido com ExcelJS (abas, textos, zeros, formatos e leitura de dados pelo importador). Sem dependência adicional em execução. O modelo é servido pela rota administrativa `/api/admin/importacao/modelo`, com autenticação e sem cache, fora de public/. Não substituir este arquivo por uma planilha preenchida.
