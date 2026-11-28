---
name: sprachtreff-brand
description: Applies the Sprachtreff Akademie brand (German language school in Fès, Morocco) to every design, poster, Instagram post or carousel, story, flyer, banner or caption made for the school. Use for ANY Sprachtreff work. It overrides the generic brand skills (brand-guidelines, tillwell-brand, theme-factory themes).
---

# Sprachtreff Akademie brand

Sprachtreff Akademie is a German language school in **Fès, Morocco**. It teaches German from **A1 to C1** and helps students all the way to Germany: **Ausbildung**, **student visa**, **work contracts** and the dossier.
The audience is young Moroccans (about 17 to 30) who dream of Germany, and their parents.

The full source of truth is `references/brand-brief.md`. Read it before the first design of a session.

**Talking to the user:** always reply in Moroccan Darija (Arabic letters), with simple beginner words and short steps, no jargon. See `CLAUDE.md`.

**Canva template:** every design also gets an editable Canva template (separate text, shape and image elements), and the reply gives its link. See `CLAUDE.md`.

## Precedence
- This skill wins over `brand-guidelines` (Anthropic colours), `tillwell-brand` (another company), and the `theme-factory` presets.
- Use `canvas-design`, `frontend-design`, `brandkit` and `brand-identity` for craft (composition, type, layout quality) only, never for palette or logo.

## Non-negotiables
1. Spell the name exactly **Sprachtreff Akademie**: one word "Sprachtreff", "Akademie" with a k.
2. **Logo:** use the real files in `library/brand-logos/sprachtreff/` (repo root). Never redraw, recolour, stretch, outline or add effects.
   | file | when |
   |---|---|
   | `logo_full_transparent.png` | light backgrounds |
   | `logo_full_white_text.png` | dark backgrounds |
   | `logo_full.png` | on white (flattened) |
   | `logo_pin.png` | symbol alone: corner bug, avatar |
   - Minimum width: 120 px for the full lockup, 40 px for the pin.
   - Keep clear space around it. On a photo, use a calm area or a soft white or Ink plate.
3. **Sign-off on every piece** (on a carousel, at least the last slide):
   - the logo;
   - the red pill **حقق الحلم ديالك**;
   - real phone and WhatsApp vector icons (inline SVG, never emoji);
   - **0535620482** and **0601023268** in red pills.
4. **Never invent facts.** No prices, dates, success rates, addresses, websites, social handles or exam partner logos (Goethe, telc, ÖSD) unless the user gives them. Use a visible `[À CONFIRMER]` placeholder instead.
5. No emoji, no clip-art flags, no cheesy stock clichés, no purple.

## Colour tokens
| token | hex | share | use |
|---|---|---|---|
| Ink | `#0B0A0B` | ~25% | headlines, dark backgrounds |
| Red | `#EB0209` | ~10% | CTA, slogan pill, key words |
| Gold | `#F9C900` | ~5% | badges, numbers, underlines, icons on dark |
| Paper | `#FFFFFF` | ~40% | main background |
| Cream | `#FFF6E5` | ~15% | warm premium background, cards |
| Orange | `#F17805` | ≤5% | big numerals, stickers |
| Deep Red | `#B00008` | detail | shadows and gradients of red |
| Graphite | `#2B2B2E` | detail | body text on light |
| Gold gradient | `#FFF07A → #FFC81E → #FF8E0A` | detail | premium highlight words |
| Moroccan Green | `#006233` | rare | only Moroccan flag content |

- Never put gold text on white.
- Let one colour lead. Never use black, red and gold at equal weight: it reads as a flag.
- Pairings that work:
  - Ink + Gold (premium);
  - White + Red (energy, offers);
  - Cream + Ink + Red (warm editorial).

## Type
| role | Latin / German | Arabic |
|---|---|---|
| Headline | Cabinet Grotesk 800–900 | Alexandria 800–900 |
| Body | Cabinet Grotesk 500 | Readex Pro 400–700 |
| Info lines, phone numbers | Space Mono Bold | Readex Pro 700 |

- The bundled fonts are in `assets/fonts/`: Alexandria, Readex Pro and Space Mono.
- **Cabinet Grotesk is not bundled yet** (Fontshare is unreachable from this environment).
  - If the user supplies the files, put them in `assets/fonts/`.
  - Until then, use **Alexandria 800** for Latin headlines too (it has a Latin set close to the wordmark), and say so.
- Never use Inter, Montserrat, Poppins, Roboto, Anton, Bebas or Playfair as hero fonts.
- Arabic headlines on photos are white with a dark stroke.
- Latin brand words are UPPERCASE: A1, B1, VISA, AUSBILDUNG.

## Languages
- **Darija in Arabic script** is the main voice: headlines, hooks.
- **German** supplies the keyword: AUSBILDUNG, Deutschkurs, Willkommen.
- **French** is for official lines: "Pour plus d'information".
- Set Arabic text blocks with `dir="rtl"` and `lang="ar"`.
- Keep Darija natural and short. If you are unsure of a phrase, flag it for the school to check rather than guessing.

## Visual language
- **Motifs:**
  - map pin shapes (frames, bullets);
  - the logo's circuit lines with round dot ends (connectors, timelines, dividers);
  - routes from Fès to Germany;
  - German universities and palaces;
  - passports, visas and certificates;
  - the classroom.
- **Shapes:** rounded pills and rounded cards with soft shadows.
- **Photos:** real people and real places, in warm natural light. If no photo is supplied, design a strong typographic layout or a clearly marked photo slot. Never fake a "real student".
- **Messages:** one clear message per poster or slide, with a big Arabic headline plus a German keyword.
- **Levels:** show A1 A2 B1 B2 C1 as clean badges.

## Instagram formats and production
- **Sizes:**
  - post or carousel slide: **1080×1350** (4:5);
  - story or WhatsApp status: **1080×1920**. Keep the top 250 px and bottom 300 px free of key content.
- **How to build:**
  - Build each slide as HTML/CSS with the fonts loaded via `@font-face` from `assets/fonts/`.
  - Export it with Playwright: `page.setViewportSize({width:1080,height:1350})`, then `screenshot`. This gives correct Arabic shaping.
  - For a carousel, export `slide-01.png`, `slide-02.png` and so on into `posters/<yyyy-mm-dd>-<topic>/`.
- **Carousel structure:**
  1. Hook: a big Darija question or promise.
  2. Value slides, 3 to 6 of them: one idea each, numbered, joined by a circuit-line motif that continues across slide edges.
  3. CTA and sign-off: logo, slogan pill, phone pills, "Pour plus d'information".
- **Consistency:** keep the same margins (≥ 80 px), logo corner bug position and colour lead on every slide of one carousel.
- **Caption:** write it alongside the slides in Darija plus key German words, with a WhatsApp CTA and no emoji. Hashtags are allowed: #Ausbildung #Deutschland #Fès #تعلم_الألمانية.

## Pre-delivery checklist
- [ ] Name spelled correctly; real logo file used, unaltered, above minimum size.
- [ ] Sign-off present: slogan pill, both numbers, vector WhatsApp and phone icons.
- [ ] One colour leads; no gold text on white; contrast is readable on a phone.
- [ ] No invented facts, no emoji.
- [ ] Arabic renders joined and right-to-left (inspect the PNG, don't assume).
- [ ] Exact pixel size; nothing important in the edges that Instagram crops.
