# Chicotada · 95.1/100

`http://127.0.0.1:4175/` · público `geral` · aparelho `medio`

## Portões medidos: 68.1/70

| Portão | Nota | Medida |
|---|---|---|
| ✓ `cta-360` | 8/8 | a.button.button-ouro "Liberar 3 meses grátis" (data-cta=principal) · topo 398px, base 454px, dobra 640px |
| ✓ `cta-desktop` | 2/2 | a.button.button-ouro "Liberar 3 meses grátis" · base 572px, dobra 900px |
| ✓ `sem-rolagem-lateral` | 3/3 | nenhuma |
| ✓ `contraste` | 7/7 | 518/518 textos passam em 4.5:1 (texto grande: 3:1) · sobre imagem (conferir no print): 8 |
| ✓ `alvos` | 4/4 | 70/70 alvos no celular com ≥ 44px |
| ✓ `fonte` | 4/4 | 96/96 blocos de leitura com ≥ 16px · 0 textos abaixo de 13px |
| ✓ `lcp` | 5/5 | LCP 2.00 s no perfil lento (360px, CPU 4×, 4G ruim) · elemento: h1 |
| ✓ `cls` | 2/2 | CLS 0.001 |
| ✗ `peso` | 1.6/3 | 1746 KB transferidos (orçamento 1200 KB) · JS 35 KB (orçamento 250 KB) |
| ✓ `seo` | 4/4 | ✓ lang="pt-BR" · ✓ title com 53 caracteres · ✓ description com 153 caracteres · ✓ 1 h1 · ✓ og:image ok, viewport ok |
| ✓ `movimento` | 2/2 | nada infinito com prefers-reduced-motion |
| ✓ `atmosfera` | 6/6 | 10/10 capítulos com camada visual (gradiente, luz, textura, foto) |
| ✓ `visual` | 5/5 | 1 fotos/vídeos + 2 efeitos (canvas, 3D, SVG) · tem visual na primeira tela · mínimo: 3 peças visuais, 1 na dobra |
| ✓ `tipografia` | 3/3 | h1 em "Inter Tight" (carregada) · 68px a 1440 (mín. 56) · letter-spacing -0.03em (≤ −0,01) · entrelinha 1.02 (≤ 1,12) |
| ✓ `profundidade` | 5/5 | 36 elementos com sombra em camadas (mín. 3) · CTA com relevo |
| ✓ `eixo` | 4/4 | 11/11 cards e botões centralizados (ou à direita com texto à esquerda) · 6 cards · conteúdo dos cards centralizado |
| ✗ `enxuto` | 2.5/3 | 6/9 capítulos dentro do orçamento (hero ≤ 35, seção ≤ 90 palavras) · jargão: nenhum |

### Onde corrigir

**enxuto**
- section.hero "GESTÃO DE MINISTÉRIOS DE IGREJA A escala": 67 palavras (limite 35)
- #assinar: 331 palavras (limite 90)
- #faq: 96 palavras (limite 90)

## Rubrica: 27/30

| Item | Nota | Evidência |
|---|---|---|
| `nivel` | 5/6 | Print 1440-dobra.png: painel navy com luz dourada, h1 Inter Tight 68px apertado em duas cores, quadro de escalas emergindo com selos flutuantes, CTA dourado em pílula com relevo, cards que mostram mini-quadro/captura real. Não dou 6: sem foto de ensaio próprio (prompt entregue) e a captura real é PNG pesado. |
| `hero-frase` | 4/4 | h1: 'A escala da igreja inteira, pronta sem planilha.' 8 palavras; específica (igreja inteira = todos os ministérios, não só louvor), concreta (escala/planilha), do cliente, sem jargão; apoio carrega a troca direta sem aprovação do líder. Print 360-dobra.png. |
| `roteiro` | 2/3 | 9 capítulos com função única em chicote/ficha.md (fisgar, dor, recursos, como funciona, produto real, casos, planos, dúvidas, chamada final) e CTA repetido + barra do polegar. Não dou 3: planos e FAQ passam do orçamento de palavras por texto legal obrigatório (CDC/LGPD). |
| `metafora` | 4/4 | Metáfora escrita na ficha: quadro de escalas sob a luz do templo. Card=placa do quadro com filete dourado, número=selo dourado, divisor=fio dourado, passo=escada com selos, botão=placa dourada com relevo. Bento com o diferencial maior, pódio nos planos, nenhum 1-2-3 em fila. |
| `composicao` | 3/3 | chicote/composicao.md completo: eixo, colunas, pesos e porquê com número por capítulo (Fitts no CTA de 56px, Hick no cabeçalho, escala 1,25 dos tokens de chicote/medidas). Um peso 1 por dobra: frase no hero, declaração, preço no pódio. |
| `costuras` | 3/3 | Continuação de cor navy hero→declaração com fio dourado, ritmo escuro/claro nas viradas, chamada final fundida ao rodapé, cabeçalho fixo de 64px com CTA fora do menu, rodapé como base do quadro (chamada→prático→legal). Sem linha cinza de 1px entre capítulos. |
| `copy` | 2/2 | Nenhum jargão da lista (portão enxuto confirma), botões dizem a ação ('Liberar 3 meses grátis'), nenhuma prova inventada: casos declarados demonstrativos, captura real rotulada com perfis ilustrativos, preços e condições intactos. |
| `publico` | 2/2 | Público geral no celular vindo de DM: corpo 17px, nada abaixo de 13px, alvos 72/72 ≥44px, contraste 531/531, CTA na dobra a 360px e barra do polegar; medido pela chicotada, não no olho. |
| `imagem` | 2/3 | 3 peças: quadro SVG no hero, captura real da Central de Escalas (lazy, alt com significado), arco SVG na chamada final; prompts em chicote/prompts.md para foto do templo, og PNG e equipe. Não dou 3: a captura é PNG de 1,6 MB (peso 1,8/3) e falta a foto de ensaio. |

## Avisos (não pontuam, mas pesam na rubrica)
- CTA visível em só 6 de 20 telas de rolagem a 360px: repita o CTA a cada ~1,5 tela ou use barra fixa
- imagens maiores que o necessário: img.real-product-image 1723px exibida a 619px
- a página tem 880 palavras nos capítulos: corte até caber em ~630

## Prints

- 360px: `360-dobra.png`, `360-inteira.png`
- 390px: `390-dobra.png`, `390-inteira.png`
- 1440px: `1440-dobra.png`, `1440-inteira.png`

**95.1/100. Continua chicoteando:** corrija primeiro o portão de maior peso que falhou.
