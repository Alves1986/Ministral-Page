# Prompts de imagem: Ministral — página de vendas

Estilo do ensaio (um só para a página toda): fotografia editorial cinematográfica, templo contemporâneo à noite, luz dourada quente vindo de cima, navy profundo nas sombras.
Tratamento de cor: saturação levemente contida, contraste suave, véu navy/dourado por cima no CSS (mesmo tratamento em todas as fotos).

## Vaga 1: hero, fundo do painel (atrás do quadro de escalas)
- **Onde:** painel do hero, camada de fundo com véu navy; o quadro de escalas (SVG) fica por cima. 16:9 no desktop, 4:5 no celular.
- **Prompt (inglês):** cinematic editorial photograph inside a contemporary church at night before the service, rows of empty chairs, warm golden light falling from above through soft haze, deep navy blue shadows, calm and expectant atmosphere, wide empty dark area in the lower center for a product panel to be placed, subtle film grain, no text, no logos, no watermark, no people facing camera
- **Proporção:** landscape 16:9 (ChatGPT/Gemini) / --ar 16:9 (Midjourney)
- **Reserva na página:** já entregue — gradiente navy com luz radial dourada de cima + grão em SVG. A página não tem buraco sem a foto.

## Vaga 2: og:image (compartilhamento no WhatsApp/Instagram)
- **Onde:** meta og:image, 1200×630, com a frase do hero em HTML por cima não é possível — a frase vai na arte gerada ou fica só a cena + logo.
- **Prompt (inglês):** cinematic editorial photograph, a church volunteer schedule board softly out of focus in deep navy and gold tones, warm golden light from above, generous empty dark space on the left third for a headline, deep navy blue and antique gold palette, subtle film grain, no text, no logos, no watermark, no people
- **Proporção:** landscape 1200×630
- **Reserva na página:** já entregue — `public/og-ministral.svg` (arte em código, navy + dourado + frase) e og:image apontando para a captura real já publicada enquanto a arte final não chega. Atenção: alguns mensageiros não renderizam SVG em og:image; gerar o PNG 1200×630 a partir do SVG ou deste prompt antes de divulgar.

## Vaga 3: capítulo de prova (equipe servindo)
- **Onde:** ao lado da captura real da Central de Escalas, retrato 4:5, com o mesmo véu navy/dourado.
- **Prompt (inglês):** editorial photograph from behind of a small church volunteer team preparing the room before a Sunday service, one person placing chairs, another checking a phone, warm golden practical lights, deep navy shadows, candid documentary style, no one looking at the camera, subtle film grain, no text, no logos, no watermark
- **Proporção:** portrait 4:5
- **Reserva na página:** já entregue — captura real do sistema (prova mais forte que foto de banco para SaaS). Foto gerada nunca entra como se fosse equipe/cliente real.
