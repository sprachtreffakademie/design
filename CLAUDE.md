# Sprachtreff Akademie design repo

Design work (Instagram posts, carousels, stories, flyers) for Sprachtreff Akademie, a German language school in Fès, Morocco.

## How to talk to the user (always)

- Write every chat reply in **Moroccan Darija, in Arabic letters** (الدارجة المغربية بالحروف العربية).
- Explain like to a beginner: short sentences, simple everyday words, step by step (1، 2، 3).
- No technical jargon. If a technical word is needed (Canva, GIF, PNG), keep it as is and say in one simple sentence what it means.
- Keep it short: what I did, what the user should do, and any question at the end.
- This is only about chat replies. Design text follows the `sprachtreff-brand` skill, and code, commits and files in the repo stay in English.

- Always load the `sprachtreff-brand` skill first for any design here. It overrides the other brand skills.
- `brand-guidelines` (Anthropic look) and `tillwell-brand` (a sample brand for another company) are reference examples only. Never apply their colours, logos or voice to Sprachtreff work.
- Use `canvas-design`, `frontend-design`, `brandkit`, `brand-identity` and `theme-factory` for craft and layout ideas only.
- Logos: `library/brand-logos/sprachtreff/`. Fonts: `.claude/skills/sprachtreff-brand/assets/fonts/`.
- Output: `posters/<yyyy-mm-dd>-<topic>/slide-NN.png` plus `caption.md`.

## Canva template for every design (always)

Every design made here must also be delivered as an **editable Canva template**, so the user can change it in Canva. Give the user the Canva edit link in the reply.

- Make a new Canva design at the same size as the slides (1080×1350 post, 1080×1920 story), one page per slide.
- Build it from separate, editable elements, never one flat screenshot:
  - texts with `add_text`, then `format_text` for colour and size;
  - cards, pills and backgrounds with `insert_shape`, using brand colours;
  - the logo, illustrations and icons as uploaded images (`create-upload-url`, then `insert_fill`).
- Known Canva limits:
  - fonts can't be picked from here, so tell the user to set Alexandria / Readex Pro themselves;
  - shape paths accept only M/L/H/V/C/S/A/Z commands;
  - no animations; videos (MP4/MOV) can't be uploaded from here.
- Compare a thumbnail with the PNG and fix any differences, then commit the transaction.
- Write the Canva link in the design's `caption.md`.
