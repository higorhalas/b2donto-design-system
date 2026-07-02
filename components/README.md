# B2donto · Slide Kit

A high-fidelity recreation of the **Briefing Raio-X 360°** deck format —
B2donto's signature pitch / diagnostic surface. Open `index.html` to view
the full 11-slide demo.

## Slides included

| # | Type | Pattern | Component |
|---|---|---|---|
| 01 | Capa | Sistema Autoprogressivo seal lockup | `CapaSlide.jsx` |
| 02 | Hero stat | Big-number with gradient | `BigStatSlide.jsx` |
| 03 | Section divider | Numbered opener | `SectionDividerSlide.jsx` |
| 04 | Diagnóstico 360° | Wheel infographic (5 axes) | inline SVG |
| 05 | Análise · Instagram | Card Stack lateral + findings grid | `CardStackAnalysisSlide.jsx` |
| 06 | Análise · Google MN | Card Stack lateral + findings grid | `CardStackAnalysisSlide.jsx` |
| 07 | Provocação | Big-quote with gradient punch word | `ProvocacaoSlide.jsx` |
| 08 | Comparativo | Sistema vs sorte (do/don't) | `CompareSlide.jsx` |
| 09 | Caso real | Client case study with R$ stats | `CaseSlide.jsx` |
| 10 | Plano de Ação | Radial Hub with priority-coloured cards | `RadialHubSlide.jsx` |
| 11 | Encerramento | Logo + gradient title + contacts | `ClosingSlide.jsx` |

## Files

- `index.html` — the demo deck. Self-contained: loads `slides.css`,
  `deck-stage.js`, and assets from `../../assets/`. Open it directly.
- `slides.css` — all slide-specific styles. Imports the root
  `colors_and_type.css`.
- `deck-stage.js` — slide deck host: scaling, keyboard nav (← / →,
  Home/End), thumbnail rail, slide counter, print-to-PDF, speaker-notes
  postMessage protocol. Drop new slides as direct children `<section>`.
- `CapaSlide.jsx`, `BigStatSlide.jsx`, `SectionDividerSlide.jsx`,
  `ProvocacaoSlide.jsx`, `CompareSlide.jsx`, `CaseSlide.jsx`,
  `CardStackAnalysisSlide.jsx`, `RadialHubSlide.jsx`, `ClosingSlide.jsx`,
  `SlideFooter.jsx` — React component versions of each slide pattern.
  Mirror the same class names so you can swap rendering modes freely.

## How to use

### As a static deck (recommended)

Copy `index.html`, `slides.css` and `deck-stage.js` somewhere, then
edit slide markup inside `<deck-stage>`. The file is editable directly
in the host editor — text and styling round-trip cleanly.

### As JSX components

Load React + Babel + the desired component file, then render slides
inside `<deck-stage>`. Use this when generating decks programmatically
from data (e.g. one briefing slide per clinic).

```html
<script src="https://unpkg.com/react@18.3.1/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js"></script>
<script src="https://unpkg.com/@babel/standalone@7.29.0/babel.min.js"></script>
<script type="text/babel" src="CapaSlide.jsx"></script>
<!-- … render into <deck-stage> … -->
```

## Conventions

- **Slide canvas = 1920×1080** (16:9). All `px` values in `slides.css`
  refer to that canvas; deck-stage scales the whole thing to fit any
  viewport.
- **Every internal slide carries a `.slide-footer`** with
  `<img>` of `b2donto-symbol-white.svg`, "Cliente · Gestor", and
  `XX / 11` page count. The capa, divider and closing slide override
  the footer.
- **Voice rule on copy:** assertive, numeric, provocative. Match the
  examples in the root `README.md` §2. The placeholder text in
  `index.html` is on-brand — riff on it, don't soften it.
- **Speaker notes** for each slide live in the `#speaker-notes` JSON
  block in `index.html`'s `<head>`. Keep the array length in sync with
  the slide count.

## Caveats

- **No real briefing data** — every name, number and clinic in this
  demo is fictional. Replace before sharing externally.
- **Stat-card values use Sora**, not a numeric monospace, because the
  source brand has only one type family. If the figures need to align
  vertically across rows, use `font-variant-numeric: tabular-nums`.
