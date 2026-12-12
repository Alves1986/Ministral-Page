# Chicotada · 32.3/100 (só portões; preencha a rubrica)

`http://127.0.0.1:4174/` · público `geral` · aparelho `medio`

## Portões medidos: 32.3/70

| Portão | Nota | Medida |
|---|---|---|
| ✗ `cta-360` | 0/8 | a.button.button-light "Assinar Plano Pro" (detectado pelo texto (marque com data-cta="principal")) · topo 8946px, base 9000px, dobra 640px → FORA DA PRIMEIRA TELA |
| ✓ `cta-desktop` | 2/2 | a.button.button-lime "WhatsApp" · base 59px, dobra 900px |
| ✓ `sem-rolagem-lateral` | 3/3 | nenhuma |
| ✗ `contraste` | 3.5/7 | 487/580 textos passam em 4.5:1 (texto grande: 3:1) · 18 abaixo de 3:1 |
| ✗ `alvos` | 1.4/4 | 26/72 alvos no celular com ≥ 44px |
| ✗ `fonte` | 0/4 | 23/150 blocos de leitura com ≥ 16px · 32 textos abaixo de 13px |
| ✓ `lcp` | 5/5 | LCP 2.48 s no perfil lento (360px, CPU 4×, 4G ruim) · elemento: p |
| ✓ `cls` | 2/2 | CLS 0.000 |
| ✗ `peso` | 0/3 | 3283 KB transferidos (orçamento 1200 KB) · JS 33 KB (orçamento 250 KB) |
| ✗ `seo` | 3.2/4 | ✓ lang="pt-BR" · ✓ title com 39 caracteres · ✓ description com 143 caracteres · ✓ 1 h1 · ✗ og:image faltando, viewport ok |
| ✓ `movimento` | 2/2 | nada infinito com prefers-reduced-motion |
| ✗ `atmosfera` | 0/6 | 0/10 capítulos com camada visual (gradiente, luz, textura, foto) · chapados: section.hero.section-pad "ORGANIZAÇÃO QUE LIBERA TEMPO Menos; #como-funciona; #recursos; section.steps-section.section-pad "COMO FUNCIONA Do caos da  |
| ✗ `visual` | 3.7/5 | 2 fotos/vídeos + 0 efeitos (canvas, 3D, SVG) · tem visual na primeira tela · mínimo: 3 peças visuais, 1 na dobra |
| ✗ `tipografia` | 1.5/3 | h1 em "Space Grotesk" (GENÉRICA: carregue uma fonte de título de verdade) · 74px a 1440 (mín. 56) · letter-spacing -0.073em (≤ −0,01) · entrelinha 0.97 (≤ 1,12) |
| ✗ `profundidade` | 0/5 | 0 elementos com sombra em camadas (mín. 3) · CTA CHAPADO: dê brilho interno, borda inferior e sombra |
| ✗ `eixo` | 3/4 | 6/6 cards e botões centralizados (ou à direita com texto à esquerda) · 7 cards · 4 com texto encostado à esquerda |
| ✗ `enxuto` | 2/3 | 3/9 capítulos dentro do orçamento (hero ≤ 35, seção ≤ 90 palavras) · jargão: nenhum |

### Onde corrigir

**contraste**
- div.hero-note "3 meses grátis no Plano Enterprise no ca": 3.12:1 (mín. 4.5)
- div.visual-label.label-top "VISÃO GERAL DA OPERAÇÃO": 3.67:1 (mín. 4.5)
- div.visual-label.label-bottom "UMA OPERAÇÃO MAIS LEVE COMEÇA AQUI": 3.67:1 (mín. 4.5)
- span "PARA QUEM COORDENA PESSOAS E PRECISA DE ": 3.24:1 (mín. 4.5)
- span.trust-item "3 MESES GRÁTIS NO ENTERPRISE": 3.88:1 (mín. 4.5)
- span.trust-item "ESCALAS PREVISÍVEIS": 3.88:1 (mín. 4.5)
- span.trust-item "COBRANÇA TRANSPARENTE VIA ASAAS": 3.88:1 (mín. 4.5)
- span.feature-number "01": 2.2:1 (mín. 4.5)
- span.feature-number "02": 2.2:1 (mín. 4.5)
- span.feature-number "03": 2.2:1 (mín. 4.5)
- span.step-number "1": 3.92:1 (mín. 4.5)
- span.step-number "2": 3.92:1 (mín. 4.5)

**alvos**
- a.skip-link "Pular para o conteúdo principal": 227×35
- a.wordmark "MINISTRAL": 176×40
- button.mobile-menu-button "Abrir menu": 31×44
- a.text-link "Ver como funciona": 139×16
- a.feature-link "Conhecer este recurso": 286×40
- a.feature-link "Conhecer este recurso": 286×40
- a.feature-link "Conhecer este recurso": 286×40
- a.text-link "Ver o painel real": 122×15
- a.text-link "Acessar o sistema": 136×15
- a.text-link.contact-email "suporte@ministral.app": 163×15
- a.wordmark "MINISTRAL": 176×40
- a "Como funciona": 151×12

**fonte**
- div.eyebrow "ORGANIZAÇÃO QUE LIBERA TEMPO": 10px (abaixo do mínimo absoluto 13px)
- p.hero-lead "O Ministral coloca equipes, escalas e pa": 15px (texto de leitura abaixo de 16px)
- div.hero-note "3 meses grátis no Plano Enterprise no ca": 11px (abaixo do mínimo absoluto 13px)
- div.hero-note "3 meses grátis no Plano Enterprise no ca": 11px (texto de leitura abaixo de 16px)
- div.visual-label.label-top "VISÃO GERAL DA OPERAÇÃO": 8px (abaixo do mínimo absoluto 13px)
- span.real-dashboard-note "CAPTURA REAL DO SISTEMA · PERFIS ILUSTRA": 7px (abaixo do mínimo absoluto 13px)
- span.real-dashboard-note "CAPTURA REAL DO SISTEMA · PERFIS ILUSTRA": 7px (texto de leitura abaixo de 16px)
- div.visual-label.label-bottom "UMA OPERAÇÃO MAIS LEVE COMEÇA AQUI": 7px (abaixo do mínimo absoluto 13px)
- span "PARA QUEM COORDENA PESSOAS E PRECISA DE ": 7px (abaixo do mínimo absoluto 13px)
- span "PARA QUEM COORDENA PESSOAS E PRECISA DE ": 7px (texto de leitura abaixo de 16px)
- span.trust-item "3 MESES GRÁTIS NO ENTERPRISE": 7px (abaixo do mínimo absoluto 13px)
- span.trust-item "ESCALAS PREVISÍVEIS": 7px (abaixo do mínimo absoluto 13px)

**atmosfera**
- section.hero.section-pad "ORGANIZAÇÃO QUE LIBERA TEMPO Menos: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- #como-funciona: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- #recursos: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- section.steps-section.section-pad "COMO FUNCIONA Do caos da : fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- section.proof-section.section-pad "“ A ferramenta certa não : fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- section.real-product-section.section-pad "CAPTURA REAL DO SI: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- #casos-de-uso: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- #assinar: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- #faq: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu
- footer.site-footer "MINISTRAL A operação da sua equipe, fina: fundo chapado. Dê luz (radial), textura (grão), gradiente longo ou foto com véu

**visual**
- faltam peças visuais: baixe fotos (node scripts/pexels.mjs) ou desenhe com efeitos/ (pontos, maquete, holofote)

**eixo**
- article.pricing-card.pricing-card-featured "Enterprise Free : texto do card alinhado à esquerda
- article.pricing-card.pro "Pro Para continuar após o período : texto do card alinhado à esquerda
- article.pricing-card.enterprise "Enterprise ASSINATURA MENSA: texto do card alinhado à esquerda
- #cookie-banner: texto do card alinhado à esquerda

**enxuto**
- section.hero.section-pad "ORGANIZAÇÃO QUE LIBERA TEMPO Menos confl": 100 palavras (limite 35)
- #recursos: 106 palavras (limite 90)
- section.steps-section.section-pad "COMO FUNCIONA Do caos da semana a u: 127 palavras (limite 90)
- #casos-de-uso: 116 palavras (limite 90)
- #assinar: 331 palavras (limite 90)
- #faq: 123 palavras (limite 90)

## Rubrica: pendente

Preencha `rubrica.json` (ver `referencias/10-pontuacao.md`) e rode de novo com `--rubrica`.

## Avisos (não pontuam, mas pesam na rubrica)
- CTA visível em só 1 de 18 telas de rolagem a 360px: repita o CTA a cada ~1,5 tela ou use barra fixa
- imagens maiores que o necessário: img 1673px exibida a 613px; img.real-product-image 1723px exibida a 476px
- medida de linha ou justificado problemático: p "O Ministral foi pensado para igrejas e o" ~92 car./linha; p "Não utilizamos cookies de publicidade ou" ~113 car./linha
- cabeçalho fixo com 77px a 360×640 (12% da tela): o limite é 12% (77px)
- a página tem 1075 palavras nos capítulos: corte até caber em ~630
- sem dados estruturados JSON-LD (LocalBusiness, Product, FAQPage)
- CTA detectado pelo texto: marque o principal com data-cta="principal" para a medida ser exata

## Prints

- 360px: `360-dobra.png`, `360-inteira.png`
- 390px: `390-dobra.png`, `390-inteira.png`
- 1440px: `1440-dobra.png`, `1440-inteira.png`

**32.3/100. Continua chicoteando:** corrija primeiro o portão de maior peso que falhou.
