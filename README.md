# B2donto · Design System + Briefing Raio-X 360°

Design system oficial da **B2donto** (aceleradora comercial para clínicas
odontológicas) e o kit de slides do **Briefing Raio-X 360°** — a peça de
diagnóstico/onboarding da marca.

Este repositório existe para servir como **fonte de verdade de design** para
o Claude Design: tokens, componentes de slide reutilizáveis, um styleguide
navegável e um exemplo real de produto final.

## Estrutura

- `tokens/` — Design tokens (cores, tipografia, espaçamento, raios, sombras)
  - `colors_and_type.css` — variáveis raiz + estilos tipográficos
  - `slides.css` — estilos do kit de slides (1920x1080)
- `components/` — Padrões de slide reutilizáveis (React .jsx + HTML .html)
  - Capa, BigStat, SectionDivider, Compare, Case, CardStackAnalysis,
    RadialHub, Closing... + `deck-stage.js` (host do deck: scaling, nav, print)
- `preview/` — Styleguide visual navegável (abrir os .html no browser)
- `references/` — `TEMPLATES.md` (personalização por slide) + `criterios-analise.md`
- `examples/oralgold/` — Exemplo real de produto final (arquivo único self-contained)
- `README_designsystem.md` — Documento master do design system (marca, voz, tokens)

## Identidade visual (resumo)

- Marca dark-first. Base Black Hole `#050922` / Deep Navy `#0A0E2E`.
- Acento Cyan Pulse `#00E1C3` + gradiente assinatura
  `linear-gradient(135deg, #00E1C3 0%, #4A6CF7 45%, #A713B9 100%)`.
- Tipografia: Sora (300-800), fonte única.
- Canvas de slide: 1920x1080, glow ambiente radial cyan/purple/blue.

Detalhes completos em `README_designsystem.md` e nos tokens em `tokens/`.

## Como o Claude Design usa isto

1. Ler `tokens/` para as variáveis de design.
2. Ler `components/` para os padrões de slide reutilizáveis.
3. Consultar `examples/oralgold/` como referência de produto final.
4. Consultar `preview/` para ver cada token/componente renderizado.

---
_Nota: no exemplo Oral Gold, 2 screenshots (Facebook e Google Meu Negócio)
aparecem como placeholder — os PNGs originais estavam bloqueados na exportação._
