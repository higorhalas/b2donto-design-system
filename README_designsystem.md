# B2donto · Design System

> **Aceleração comercial para clínicas odontológicas.**
> Premium B2B brand for a Brazilian sales-acceleration consultancy that
> serves dental clinics. Not an agency — a system.

This design system documents the visual identity, voice, and reusable
UI patterns of **B2donto**. It is built so a design agent (or a human
designer) can produce on-brand presentations, marketing pieces, and
prototypes without re-inventing tokens or copying styles from old files.

The brand language is in **Brazilian Portuguese (pt-BR)**. Most copy,
component labels and slide text in this system are kept in Portuguese
to match the source material — translate as needed for English contexts.

---

## 1 · Company & product context

B2donto positions itself as a **commercial accelerator** (not a
marketing agency) for dental clinics in Brazil. Its core promise:
"Crescimento com processo, não com sorte" — growth from a validated
system, not luck. The pitch leans heavily on a single hero number:
**23x average ROI on media investment over 4 years.**

### Signature methodology — "Sistema Autoprogressivo"

The product is essentially a packaged consulting playbook with named
stages. Different surfaces reference it as 6, 8 or 4 steps depending
on the audience. The full 8-stage hub used in pitch decks:

1. **Briefing Raio-X 360°** — discovery and diagnostic
2. **Vitrine Digital 3E** — digital storefront tune-up
3. **Narrativa D.E.P.O.S.I.T.O.** — narrative system for content
4. **Conversão Autoprogressiva nos Anúncios** — paid-media conversion
5. **Comercial Lucrativo** — commercial enablement
6. **Aceleração Comercial** — main delivery engagement
7. **Equipe de Criação interna para anúncios** — in-house creative team
8. **Inteligência Artificial Integrada** — AI tooling integrated to ops

A shorter 5-step wheel — "Agendamento Autoprogressivo" — covers the
appointment-booking cycle (Imersão → MAIA → Análise → CRM → Recuperação
de Base).

### Surfaces this brand ships on

| Surface | Output | Notes |
|---|---|---|
| Pitch & briefing decks | PPTX / 16:9 slides | The hero surface. Highly designed; multiple infographic patterns (Wheel, Radial Hub, Card Stack, Target). |
| Instagram posts | 1080×1080 / Reels 1080×1920 | Bold provocations, dark navy bg, cyan accent text. |
| Sales / consultancy artifacts | One-pagers, "Raio-X" diagnostic reports | Internal-facing, very data-driven. |
| (Implied) marketing site | Not provided | Pattern-extendable from the design system. |

### Sources used to build this system

All read-only. If the reader has access, originals live here:

- **Local codebase** — `/Users/higorhenrique/Documents/Claude/Projects/B2Donto/`
  - `design-system-b2donto.html` — primary source document (sections
    01–10: identidade, logo, paleta, tipografia, tom, templates,
    infográficos, gráficos, componentes, recursos).
  - `INSTRUCOES-CUSTOMIZAR-BRIEFING-SKILL.md` — step-by-step customization
    plan for a sibling Claude skill (`briefing-raiox-360`) that
    generates client diagnostic decks. Excellent ground-truth source
    for tone, copy structure, and slide composition.
  - `assets/logos/` — full logo lockup family (gradient / white / navy)
    plus the dent symbol in 3 weights.
  - `assets/backgrounds/` — bg-navy at 4 ratios (1:1, 16:9, 9:16, master).
  - `assets/reference/` — high-res reference renders of the four
    signature infographic patterns.

A copy of the original HTML guide is preserved in
`reference/design-system-b2donto-original.html` for cross-checking.

- **No Figma file provided.**
- **No deck files (.pptx) attached** — visual references for slides
  come from the HTML guide's template thumbnails.
- **No production marketing-site code** was shared.

---

## 2 · Content fundamentals

Voice is **A.D.E.P.** — Assertivo, Data-driven, Estratégico, Provocativo.
Self-described as "sofisticada como uma consultoria — direta como uma
cirurgia" (sophisticated like a consultancy, direct like a surgery).

### Casing & address

- **Brand name:** always lower-case "donto" — render as `B2donto`,
  never `B2Donto`, never `B2DONTO`. The wordmark visually weights
  `B2` ExtraBold + `donto` Light.
- **Address:** uses "você" (informal you), but in a B2B-respectful
  register — never gírias, never infantil. Often addresses the reader
  as "dentista", "doutor(a)", or by the role ("gestor", "clínica").
- **Headlines:** Sentence case for most copy. ALL CAPS reserved for
  eyebrows, captions, and infographic captions (with +18% letterspacing).
- **Numbers always lead.** "23x ROI", "R$ 800.832 de faturamento",
  "300+ clínicas", "12k seguidores com 3 likes médios". A claim
  without a number is suspect.

### Sentence shape

Short, declarative, often two-clause with an em-dash or period split.
Frequent contrast pairs:
- "Sistema validado **vs.** achismo."
- "Crescimento com processo, **não** com sorte."
- "Você não recebe só leads, **você recebe um sistema completo.**"

### Examples — do / don't

**Use:**
- "Retorno médio de 23x sobre investimento" — fact + number
- "Sistema validado de conversão" — technical authority
- "Cada minuto sem resposta reduz a chance de conversão" — urgency from data
- "Bio sem CTA para WhatsApp, perdendo 100% dos cliques de interesse" — diagnostic with consequence
- "Cliente afirma atender classe A, mas visual do feed é genérico — discrepância crítica" — confront discrepancy

**Avoid:**
- "Talvez você consiga mais pacientes" — incerteza
- "A gente faz um marketing legal" — vago, fraco
- "Vamos tentar uma campanha" — sugere achismo
- "Engajamento está meio fraquinho" — diminutivo, sem dado
- "Confia na gente que dá certo" — emocional sem prova

### Emoji policy

**Effectively none.** The brand reads ✓ / ✕ as in-text typographic
marks (always paired with cyan / coral, never colored emoji). Unicode
symbols like → ↻ ① ◉ appear in diagrams and rule cards. No 🦷 dental
emoji, no fire/rocket emojis, no faces. Anything tonally "fun" reads
as off-brand.

### Vibe

Premium consultancy. Confident. Slightly confrontational. Built to
project competence in a B2B sale, not warmth in a B2C ad.

---

## 3 · Visual foundations

### Backgrounds — dark-first, always

The brand is **dark-first**. There is no light theme. Every surface
sits on `#050922` (Black Hole) or `#0A0E2E` (Deep Navy), with one
exception: a `Pure White` and `Off White` are used inside Wheel
infographics where the centre cap is bright.

- **Page background:** `--b2d-black-hole` (`#050922`).
- **Slides/posts background:** the `bg-navy-*` raster images at the
  correct ratio, OR the linear `--grad-navy` gradient (`#050922 →
  #0F1A4F` at 135°).
- **Ambient glow on long pages:** three radial gradients (cyan
  top-right, purple mid-left, blue bottom-centre) — see `--bg-ambient`.

### Gradient signature

```
linear-gradient(135deg, #00E1C3 0%, #4A6CF7 45%, #A713B9 100%)
```

This is **the** brand gradient. It travels diagonally from cyan
through blue into purple. Use it on:
- The dent symbol (default gradient logo)
- One large CTA per page maximum
- Display-text accents (background-clip: text)
- A 60px-tall accent strip above section headers

Do **not** invent alternate gradients. Soft transparent variants
(`--grad-brand-soft`) are allowed for card washes only.

### Type

Single family: **Sora** (Google Fonts, loaded via CSS @import).
Weights 300 / 400 / 500 / 600 / 700 / 800. Scale runs
12 → 15 → 18 → 24 → 40 → 48 → 64px. Tightened tracking on display
(-2%), wide letterspacing on captions (+18%, UPPERCASE).
**No font substitution made — Sora is free and CDN-loaded.**

### Spacing

4-px base unit. Common rhythm: 24 / 32 / 48 / 64 / 80 between
sections. Cards have 24 – 28px internal padding. Slide margins are
roughly 6% of width.

### Borders & cards

- Hairlines are **white at 8% alpha** (`--b2d-line`). Stronger
  borders are 16% (`--b2d-line-strong`). Accent borders are cyan
  at 22% (`--b2d-line-cyan`).
- Cards are `linear-gradient(180deg, rgba(255,255,255,0.04),
  rgba(255,255,255,0.01))` on top of the navy background, with one
  hairline white border. They feel like glass plates, not lifted
  paper. **No drop-shadow on cards by default** — the elevation
  comes from the inner gradient, not from blur.

### Corner radii

- `8px` for small chips & buttons
- `14px` for stat cards & inner panels
- `18px` for primary cards (`--radius-md`)
- `28px` for hero panels (`--radius-lg`)
- `999px` for badges/pills

### Shadows

Used sparingly. Two systems coexist:

1. **Soft black shadows** for elevation: `0 12px 30px -10px rgba(0,0,0,0.6)`.
2. **Cyan glow shadows** for "active / live" elements:
   `0 0 30px rgba(0,225,195,0.35)` with a hairline `0 0 0 1px
   rgba(0,225,195,0.4)` inset. Used on the Radial Hub centre, the
   active Card Stack item, the primary CTA on hover.

Inset cyan glows (`inset 0 0 20px rgba(0,225,195,0.06)`) appear on
active cards.

### Hover & press states

- **Buttons (primary cyan):** translateY(-2px) + cyan-tinted drop
  shadow. No darkening of the colour itself.
- **Buttons (ghost):** border switches from `--b2d-line-strong`
  → `--b2d-cyan`, text colour to cyan.
- **Cards:** translateY(-4px) + border switches to `line-strong` +
  add `--shadow-lg`.
- **Press:** no separate spec — keep the hover transform, drop the
  shadow back to base.
- **Transitions:** 150–250ms with `cubic-bezier(0.16, 1, 0.3, 1)`
  (snappy ease-out). No bounces. No spring.

### Transparency & blur

- Sticky nav: `rgba(5,9,34,0.72)` + `backdrop-filter: blur(18px)`.
- Toast / floating UI: same recipe.
- Inside cards: no blur. The "glass" feel is faked with the linear
  gradient + hairline border alone, which renders correctly even
  where `backdrop-filter` is disabled.

### Imagery / photography

No photography assets are shipped. The brand's "imagery" is
synthetic: navy backgrounds with embedded glow gradients. If real
photography is added, the visual rule is **cool-tone, low saturation,
slight grain** — never warm or sunny. Heads should be on dark
backgrounds; products / phones get cyan rim-lighting.

### Animation

The static guide animates only one element: a `gradient-blob` that
morphs `border-radius` over 6s, alternating. There are **no scroll
animations, no fade-ins on load, no parallax**. Motion is reserved
for:
- The brand-gradient blob (decoration only)
- Hover lifts (150ms)
- Toast slide-up (300ms)

Easing is `cubic-bezier(0.16, 1, 0.3, 1)` (out-quart-ish).

### Layout

- 1240px content max-width.
- 32px horizontal page padding.
- Sticky top nav with translucent navy background.
- Sections separated by a single horizontal hairline.
- "Protection gradients" are not used over imagery (because there is
  no imagery). When type sits on a coloured swatch in the palette
  grid, contrast is handled by swapping text colour, not by a tint.

---

## 4 · Iconography

The B2donto brand **does not ship an icon system**. Both the design
guide and the briefing skill avoid filled UI icons completely.

Visual marks used in their place:

| Mark | Where it's used | How |
|---|---|---|
| **✓ / ✕** | Do/Don't rules, voice-compare lists | As text, sized to match body. Cyan for ✓, coral `#FF7090` for ✕. |
| **→ / ↻ / ↓ / ⌄** | Arrows in infographics, chevron beneath the Sistema Autoprogressivo target | Plain unicode or thin-stroke SVG path inside a circular bordered button. |
| **● / ◉ / ⊙ / ⊕** | Anatomy callouts in the design system | Unicode glyphs, sized 38px inside coloured rule-icon boxes. |
| **① ② ③ …** | Step numbers in Wheel, Card Stack, Radial Hub | Large outlined numerals (cyan `-webkit-text-stroke: 1.5px var(--b2d-cyan)`, transparent fill). The outlined-numeral treatment is a strong brand mark — prefer it over any pictographic icon. |
| **🦷 dent symbol** | Logo only | Imported as PNG/SVG. Never drawn inline. Treat as a fixed logo asset. |

**Substitution policy**

If a UI absolutely needs pictographic icons (e.g. a settings menu),
substitute with **Lucide icons** loaded from
`https://unpkg.com/lucide-static@latest/icons/` — they are 1.5-stroke,
geometric, and read like the existing thin-stroke arrow vocabulary.
Stroke colour `--b2d-cool-grey`, hover state `--b2d-cyan`. **Flag any
substitution to the project owner**, because the source brand does
not actually use a pictographic system. (None has been used in this
design system itself.)

### Logo assets

All in `assets/logos/`:

- `b2donto-symbol-original.png` — the dent symbol in full gradient (PNG, transparent bg, 512×510). **Default mark.**
- `b2donto-symbol-original.svg` — same mark, SVG version.
- `b2donto-symbol-white.svg` — mono white symbol, for dark photo bgs.
- `b2donto-symbol-navy.svg` — mono navy symbol, for light bgs.
- `b2donto-logo-gradient.svg` — full lockup (symbol + wordmark) in gradient.
- `b2donto-logo-white.svg` — full lockup in white.
- `b2donto-logo-navy.svg` — full lockup in navy.

### Background assets

In `assets/backgrounds/`:

- `bg-navy-3000.png` — master, 3000×1688.
- `bg-navy-1920x1080.{jpg,png}` — 16:9 slides.
- `bg-navy-1080x1080.jpg` — IG feed.
- `bg-navy-1080x1920.jpg` — IG story / reels.

### Reference infographics

In `assets/reference/` (high-res references — copy into a design as PNG when needed):

- `sistema-autoprogressivo-target.png` — 4-step target seal (the
  Sistema Autoprogressivo brand seal). The dent floats above a
  bullseye, 4 outlined numerals at 12 / 3 / 6 / 9, two cyan arcs
  signal "cycle".
- `wheel-agendamento-autoprogressivo.png` — 5-petal wheel diagram
  in alternating teal tones (`#155560` / `#1F727A`) with a white
  centre cap reading "AGENDAMENTO / AUTOPROGRESSIVO" and 5 cyan
  numbered bubbles.
- `radial-hub-metodologia-6etapas.png` & `…-8etapas.png` — the
  signature method diagram: dent at centre with a cyan glow ring,
  a faint spirograph background, dotted cyan connectors out to 6
  or 8 cards.
- `card-stack-numerado.png` / `card-stack-metodologia-full.png` —
  vertical stack of step-cards used as the "you are here"
  navigation pattern on multi-slide decks.

---

## 5 · File index

Root files

- `README.md` — this file.
- `colors_and_type.css` — design tokens (colors, type, spacing,
  radii, shadows, motion) and semantic class helpers.
- `SKILL.md` — Claude Skill / Agent Skill manifest. Drop this whole
  folder into `~/.claude/skills/b2donto-design/` to use as a skill
  in Claude Code.

Folders

- `assets/logos/` — logo + symbol family.
- `assets/backgrounds/` — navy backgrounds in 4 ratios.
- `assets/reference/` — high-res infographic templates (Wheel, Radial
  Hub, Card Stack, Sistema Autoprogressivo target).
- `preview/` — small HTML cards that populate the Design System review tab.
- `ui_kits/decks/` — slide UI kit. Open `ui_kits/decks/index.html`
  for an interactive 12-slide demo deck using the Briefing Raio-X
  360° structure. JSX components live alongside.
- `reference/` — original source files (the as-shipped HTML design
  guide and the briefing customization instructions). For
  cross-checking; not for editing.

---

## 6 · Caveats & known gaps

- **No production code or marketing site** was provided, so we
  inferred component patterns (buttons, badges, stat cards) from
  the static HTML brand guide rather than a live app. The UI kit
  focuses on the deck surface, which is where the brand actually
  ships.
- **No iconography system exists in the source.** Documented and
  substituted as described in §4. Confirm with brand owner before
  shipping any production UI that requires a fuller icon set.
- **Sora is loaded via Google Fonts CDN.** No TTF copies needed for
  this brand — the source guide uses the same CDN. The `fonts/`
  folder is therefore omitted. If offline usage is required, drop
  TTFs in `fonts/` and swap the `@import` in `colors_and_type.css`.
- **No Figma file** was attached — design context here is reverse-
  engineered from the source HTML alone. If a Figma file becomes
  available later, expand the UI kit and slide kit from it.
