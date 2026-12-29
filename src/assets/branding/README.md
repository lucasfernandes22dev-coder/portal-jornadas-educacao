# Logos fornecidas pelo usuário — 02/12/2026

Uso atual após a simplificação da home em 03/12/2026: o PNG das formações aparece na abertura; o catálogo utiliza os novos JPGs documentados em `../journeys/README.md`. A assinatura GEFDP aparece abaixo da arte principal e nos rodapés das páginas internas. Os registros anteriores de uso no catálogo, abaixo, descrevem a disposição anterior.

O usuário adicionou estes dois PNGs em `Artes das Jornadas/` e solicitou seu uso no portal local. São cópias binárias dos arquivos fornecidos, sem redesenho, recoloração ou alteração dos originais. O uso nesta demonstração não equivale à homologação institucional de uma versão pública.

| Ativo | Origem | SHA-256 |
|---|---|---|
| `gefdp-logo.png` | `Logo da GFDP.png` | `4bcacb756b4221c12c85ed95b82c1a7cd8c2b87849b302254b9601bc68de3720` |
| `gefdp-logo-branca.png` (28/12/2026) | `Logo da GFDP ESTADO.png` | `57710a1405c7fe6e37fd95dedf7cd98b72ecbd37b809f12a7c316141d2fea6d8` |
| `formacoes-identidade.png` | `Logo das formações.png` (versão atualizada em 03/12/2026) | `cd2e28391e4813eb366add8261c0df1c29a2afb22874499d3e93984f1576bc88` |

`brand-assets.tsx` usa importações estáticas e `next/image`, com otimização pelo servidor local. A arte das formações conserva a composição completa na versão atualizada pelo usuário, de 1640 × 811, e aparece na abertura da home e no catálogo. A versão anterior media 1920 × 1080 e tinha SHA-256 `abdb19ce183816e18fad562aa0ee88170e432d82eb0a1b1f96185e26ffa72af6`. A nova cópia é idêntica ao arquivo atualizado, sem edição do PNG pela aplicação. Na abertura, CSS aplica cantos arredondados e sombra; o roxo pertence à própria arte, sem painel roxo adicional. A assinatura GEFDP fica abaixo da abertura e no rodapé. O PNG da GEFDP mede 8000 × 3374; seu conteúdo ocupa o retângulo (765, 1227)–(7224, 2147). A janela CSS `.gefdp-logo` apenas oculta as margens transparentes, preservando a proporção do conteúdo (6459 / 920). No rodapé, uma superfície branca mantém as cores originais legíveis. A assinatura branca (1600 × 400, conteúdo em (20, 152)–(1580, 250)) fica centralizada sob o cartão da abertura da home, sobre as ondas; `.gefdp-signature-white` recorta as margens da mesma forma.

Somente estes PNGs autorizados são ativos da aplicação. O PDF `CANECA_GEFDPcópia.pdf` foi analisado localmente como referência de identidade; não foi incorporado ao site. Os PDFs das capas e os materiais privados de `referencias/` continuam fora dos ativos web. Nenhum material foi enviado a serviços externos.
