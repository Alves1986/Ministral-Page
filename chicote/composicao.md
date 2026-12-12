# Composição: Ministral — página de vendas

Tokens: `chicote/medidas/tokens.css` (geral/medio: corpo 17px, mínimo 13px, escala 1,25, alvo 44px, CTA 48px, contraste 4,5:1, peso ≤ 1,2 MB) · Grade: 12 colunas (desktop) / 4 (celular) · Base: 8px
Metáfora: o quadro de escalas sob a luz do templo (ver ficha.md). Luz dourada de cima, sombras navy, creme #F5F7FC, dourado #D6B25E, Inter/Inter Tight. Nenhum verde/teal.

## Capítulo 1: Hero
- **Estrutura dominante:** frase-pôster + produto emergindo (quadro de escalas desenhado em SVG/CSS subindo do painel, com selos flutuantes)
- **Eixo:** centro no celular (frase, apoio e CTA centrados — decisão); desktop texto 6/12 à esquerda + quadro 6/12 à direita (exceção texto+visual)
- **Celular (360px):** cabeçalho 64px → pílula da oferta → h1 → apoio (2 linhas) → CTA principal inteiro na dobra de 640px → redutor de risco → quadro emergindo
- **Pesos da dobra:** 1. h1 (40px no celular, 65px+ no desktop, Inter Tight apertado −0,03em, entrelinha 1,02; duas cores: creme + dourado) 2. CTA dourado com relevo (56px de altura, largura total no celular — Fitts: maior alvo, metade de baixo da tela) 3. quadro de escalas
- **Rota do olhar:** pílula → frase → apoio → CTA → quadro (o selo "troca direta" aponta de volta ao diferencial)
- **CTA:** "Liberar 3 meses grátis" → cadastro direto (ministral.app/?register=true), `data-cta="principal"`. Antes apontava para a âncora de planos: quem já decidiu não deve rolar a página inteira.
- **Movimento:** nenhum no hero (aparece no primeiro quadro); selos estáticos.
- **Imagem:** quadro de escalas em SVG inline (peça visual desenhada com código, ~zero peso, no lugar do PNG de 1,6 MB que estourava o orçamento de 1,2 MB). A captura real do painel desce para o capítulo de prova, com lazy.

## Costura 1 → 2
- **Tipo:** continuação de cor + fio condutor. O painel navy do hero escorre para a declaração; o fio dourado do quadro vira a linha da declaração. Sem linha cinza, sem corte seco.

## Capítulo 2: O problema (declaração)
- **Estrutura dominante:** declaração gigante em duas cores sobre painel navy (uma vez por página)
- **Eixo:** centro, medida limitada. Peso 1: a frase. Sem CTA aqui (a dobra anterior já chamou; cadência de ~1,5 tela).

## Capítulo 3: Recursos
- **Estrutura dominante:** bento com hierarquia (1 card grande = escalas/troca direta, o diferencial; 2 menores = pessoas, presença/GloryCoins) — nunca 3 cards iguais
- **Eixo:** conteúdo dos cards centralizado, grupo centrado. Cada card mostra uma mini-peça (linhas do quadro, selos), não só ícone.
- **CTA:** ao fim do capítulo.

## Capítulo 4: Como funciona
- **Estrutura dominante:** escada (passos descendo com trilho dourado à esquerda no celular)
- **Eixo:** texto à esquerda com o trilho; números em selo dourado.

## Capítulo 5: Produto real
- **Estrutura dominante:** produto sangrando (captura real da Central de Escalas, lazy, com moldura e sombra nível 3) + texto ao lado
- **Por quê:** prova sem inventar depoimento; a tela real vale mais que foto de banco (SaaS).

## Capítulo 6: Casos de uso por função
- **Estrutura dominante:** pilha de placas do quadro (pastoral, voluntários, louvor), conteúdo centralizado
- **Regra:** cenários demonstrativos declarados como tais (CDC Art. 37), sem depoimento fictício.

## Capítulo 7: Planos
- **Estrutura dominante:** pódio (Enterprise Free no centro e mais alto no desktop; primeiro no celular, por importância)
- **Eixo:** cards centrados, conteúdo centralizado, preço alinhado. Pilha de valor antes do preço; nota legal legível (≥13px).
- **CTA:** cada plano com seu botão; o gratuito é o principal.

## Capítulo 8: Dúvidas
- **Estrutura dominante:** conversa (perguntas em sanfona acessível, alvo ≥ 56px)
- **Nota:** FAQ e planos carregam texto legal obrigatório (CDC/LGPD) e passam do orçamento de 90 palavras/seção da skill. Cortar esse texto para caber na nota seria esconder preço, cancelamento e reembolso — não se faz. Perda declarada no portão `enxuto`.

## Capítulo 9: Chamada final + rodapé
- **Estrutura dominante:** frase-pôster curta + CTA, fundida ao rodapé (sobreposição: o painel da chamada sobe sobre o rodapé)
- **Rodapé:** forma da metáfora = a base do quadro: última chamada → prático (WhatsApp, e-mail, acessar sistema) → legal (termos, privacidade, cookies). Máx. 6 links de navegação.

## Cabeçalho
- **Comportamento no celular:** fixo, 64px (10% da tela de 640px, dentro do limite de 12%), marca + CTA "3 meses grátis" fora do menu + menu. CTA nunca escondido no hambúrguer.
- **Comportamento no desktop:** fixo translúcido navy, marca + 4 destinos + acessar sistema + CTA.
- **Por quê:** quem chega da DM decide em segundos; a ação principal precisa estar sempre a um toque (Fitts/Hick).

## Efeitos
- Grão estático em SVG (`feTurbulence`) sobre os painéis navy: matéria sem imagem, zero JS.
- Luz radial dourada vindo de cima em cada capítulo escuro; capítulos claros em creme com radial dourado suave — ritmo escuro/claro marcando as viradas.
- Sem animação infinita; entradas só com `prefers-reduced-motion: no-preference` e conteúdo visível sem JS.
- Barra fixa inferior no celular com o CTA (área do polegar), com `padding-bottom` no corpo para não tampar o rodapé; some quando o hero ou os planos estão na tela para não duplicar a chamada.
