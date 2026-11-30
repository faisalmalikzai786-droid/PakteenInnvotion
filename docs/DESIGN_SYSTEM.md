# Pakteen Design System

Visual authority: `docs/design-references/` — especially `01-header-hero.jpeg` (IMAGE 02 target).

Tokens live in `frontend/src/styles/globals.css` and map into Tailwind via `frontend/tailwind.config.js`.

## Permanent brand colors

| Token | Hex | Usage |
|---|---|---|
| Navy | `#071E45` | Primary dark, headlines, leadership panel |
| Primary | `#0A3B78` | Rich corporate blue, navy gradient start |
| Blue | `#2378BC` | Vibrant accents, hero lighting |
| Sky Blue | `#8EB9ED` | Luminous mid-tones |
| Light Blue | `#EAF2FF` | Soft highlights |
| White | `#FFFFFF` | Logo panel, contrast |
| Gold | `#FFC43A` | Active nav, accents |
| Gold Light | `#FFD86A` | CTA gradient start |
| Gold Dark | `#F5B51C` | CTA gradient end / highlight phrase |
| Text Primary | `#071E45` | Headlines |
| Text Secondary | `#344054` | Body copy |
| Background | `#F7F9FD` | Page canvas |

**Do not** use muted gray, slate, or desaturated blue as the dominant treatment.

**Do not** introduce purple, green, orange, or unrelated brand colors.

## Gradients

```css
--gradient-navy: linear-gradient(100deg, #0A3B78 0%, #071E45 100%);
--gradient-gold: linear-gradient(110deg, #FFD86A 0%, #FFC43A 50%, #F5B51C 100%);
```

Hero atmosphere uses a left-to-right progression: deep navy → primary → blue → sky → light blue → white.

## Typography

| Context | Family |
|---|---|
| English | Inter |
| Dari / Pashto | Noto Sans Arabic |
| Decorative English slogan | Great Vibes (cursive) |

Hero headline guidance (Dari desktop):

- Two balanced lines
- Line 1 entirely navy
- Line 2: navy phrase + golden highlight (`منظم شود؟`)
- Structured locale fields: `headlineLine1`, `headlineLine2Before`, `headlineLine2Highlight`

## Header + hero composition

- Header is an **overlay** integrated into the hero — not a separate full-width white bar.
- Desktop composition uses ~94–96% width.
- Approximate desktop width:height guide ≈ **2.7:1** (not forced on mobile).
- Physical RTL desktop chrome (left → right): Logo → Contact → Articles → Portfolio → Services → About → Home → Language → Request Services CTA.
- Request Services CTA stays at the **far-right** end of the navy pill.
- Logo sits in a large organic asymmetric white panel.

## Hero rules

- Portrait on the left (RTL), naturally blended — no large rectangular image card.
- Leadership caption card at bottom-left of the portrait area.
- Three-line angled cursive slogan: “Together / for a Smarter / Future”.
- Premium gold CTA with circular arrow chip.
- Soft rounded bottom edge into the page background.
- Photographic office asset required; CSS atmosphere is temporary until supplied.

## About section (Phase 02 / 02.1)

- Compact white section with soft pale-blue atmosphere and a light gold accent near the upper-left
- Physical composition for all locales: text/statistics on the **left**, building photograph on the **right**
- Locale direction applies inside the text column; photograph is never mirrored
- Golden pill section label (`SectionLabel`)
- **Organic building composition** (`CompanyBuildingFrame.jsx`) — three SVG layers in one viewBox (`45 15 520 265`):
  1. Pale-blue organic background (`BLUE_PATH`)
  2. Golden tapered upper-right accent (`GOLD_PATH`)
  3. Foreground photograph clipped by `PHOTO_PATH` (`preserveAspectRatio="xMidYMid slice"`)
- **Do not modify** the approved SVG path coordinates in `CompanyBuildingFrame.jsx`
- Do **not** replace the organic frame with CSS `border-radius`, masks, or absolute decorative rectangles
- Scale the whole SVG with `width: 100%; height: auto`
- Three horizontal statistics with pale-blue vertical separators; static values; `dir="ltr"` for numeric order `2022 | 150+ | 500+`

## Services section (Phase 03)

- Visual authority: `docs/design-references/02-about-services-portfolio.jpeg`
- Centered **navy** section label (`SectionLabel` `tone="navy"`) — compact pill, white text
- Centered navy heading; compact spacing below About
- Seven compact white service cards in one desktop row (`services-grid` → 7 / 4 / 3 / 2 columns)
- Card anatomy only: navy icon → localized title → small golden circular arrow
- Entire card is one `Link` to `/{locale}/services/{slug}`
- RTL physical order places Software Development on the **right**; English LTR places it on the **left**
- Soft organic gold / pale-blue SVG decorations behind the grid (`ServicesDecor`) — never mirror logos/icons

## Technology showcase (Phase 03)

- Single rounded navy gradient strip (`.technology-showcase`) — not a logo card grid
- White heading **inside** the strip
- Eight brand-colored local SVGs in fixed L→R order: Laravel → PHP → MySQL → JavaScript → Bootstrap → Vue.js → React → Flutter
- Native horizontal scroll + snap; accessible prev/next buttons; disable when no overflow
- Logo track uses `dir="ltr"` so brand order stays stable across locales

## Portfolio section (Phase 04)

- Visual authority: bottom of `docs/design-references/02-about-services-portfolio.jpeg`
- Golden pill section label (`SectionLabel` default gold tone)
- Centered navy heading; no subtitle
- “View All Projects” is a compact underlined text link, absolutely positioned at logical `end` so the heading stays centered
- Five landscape project previews: `aspect-ratio: 1.65 / 1`, radius ≈ 10px, light shadow
- Default appearance is photograph-only; hover/focus reveals a navy gradient overlay with category, title, and small gold arrow (no layout shift)
- Portfolio grid uses `dir="ltr"` to preserve physical image order across locales
- Development placeholders are labeled and excluded from production via `getHomepageProjects()`

## Contact + testimonials (Phase 05)

- Visual authority: `docs/design-references/03-contact-footer.jpeg`
- Physical desktop composition (all locales): contact + support illustration on the **left**, testimonials on the **right**
- White contact card (`.contact-card`) with navy envelope heading chip, pale inputs (`.contact-input`), full-width gold submit
- Frontend validation only — never fake successful delivery; prepare for future `POST /api/v1/inquiries`
- Testimonial card (`.testimonial-card`) with pale quote mark, centered text, gold stars, side chevrons, navy active pagination dots
- Development testimonials excluded from production via `getHomepageTestimonials()`

## Footer (Phase 05)

- Organic crown SVG (`FooterWave.jsx`) — single viewBox; blue left, white separator, gold right, navy join
- Footer body is solid navy matching the SVG bottom (`gap = 0`)
- Desktop four columns ≈ 35% / 20% / 24% / 21% with pale vertical separators
- Social icons: white circles / navy glyphs; non-interactive until verified URLs exist
- Thin gold copyright separator; dynamic year; small heart accent on closing slogan

## Official logos (Phase 05.3)

| Asset | Path | Usage |
|---|---|---|
| Light JPEG | `/assets/logos/pakteen-logo-light.jpeg` | Header / mobile menu in Light Mode |
| Dark JPEG | `/assets/logos/pakteen-logo-dark.jpeg` | Header / mobile in Dark Mode; footer always |

- Component: `frontend/src/components/common/BrandLogo.jsx`
- Config: `BRAND` in `frontend/src/config/siteConfig.js`
- JPEG mattes: light `#FFFFFF`, dark `#151A20` — `.logo-panel` / `.footer-logo-matte` match these so rectangular boxes do not clash
- Never mirror logos in RTL; never recolor or crop calligraphy
- Website navy/gold palette is independent of logo blue/cyan/purple/orange artwork
- Remaining: transparent PNG/SVG variants + dedicated favicon symbol

## Theme system (Phase 05.2)

Light Mode is the approved brand baseline. Dark Mode is a midnight-blue variation of the same identity — not an invert filter.

### Architecture

| Piece | Location |
|---|---|
| Semantic tokens | `frontend/src/styles/themes.css` |
| Provider | `frontend/src/context/ThemeContext.jsx` |
| Hook | `frontend/src/hooks/useTheme.js` → `{ theme, setTheme, toggleTheme }` |
| Toggle UI | `frontend/src/components/common/ThemeToggle.jsx` |
| Persistence | `localStorage` key `pakteen-theme` (`light` \| `dark`) |
| FOUC prevention | Inline script in `frontend/index.html` sets `data-theme` before paint |
| Root attribute | `<html data-theme="light|dark">` (independent of `lang` / `dir`) |

Default for first-time visitors: **Light Mode**. No System Mode in this phase.

### Light Mode palette (baseline)

Matches permanent brand colors above. Semantic aliases:

| Token | Value |
|---|---|
| `--theme-bg` | `#F7F9FD` |
| `--theme-surface` | `#FFFFFF` |
| `--theme-heading` | `#071E45` |
| `--theme-text` | `#344054` |
| `--theme-decoration` | `#EAF2FF` |
| `--theme-footer` | `#071E45` |
| `--theme-gold` | `#FFC43A` |

### Dark Mode palette

| Token | Value |
|---|---|
| `--theme-bg` | `#081426` |
| `--theme-bg-secondary` | `#0D1C32` |
| `--theme-surface` | `#112541` |
| `--theme-surface-elevated` | `#172D49` |
| `--theme-heading` | `#F1F5FC` |
| `--theme-text` | `#BCCCE0` |
| `--theme-muted` | `#91A6C3` |
| `--theme-border` | `#284361` |
| `--theme-icon` | `#8EB9ED` |
| `--theme-decoration` | `#183354` |
| `--theme-input` | `#081426` |
| `--theme-footer` | `#040D1C` |
| `--theme-gold` | `#FFC43A` (unchanged) |
| `--theme-wave-separator` | `#C5D6EA` |

Immutable brand tokens (`--color-navy`, `--color-gold*`, pure white for nav/logo treatments) are **not** remapped. Page-chrome aliases (`--color-background`, body/heading text, pale/light blue) remap under `[data-theme="dark"]`.

### Guidance for future components

1. Prefer semantic utilities: `bg-background`, `bg-surface`, `text-heading`, `text-body-text`, `text-muted`, `border-theme-border`, `text-theme-icon`, `bg-decoration`.
2. Keep brand navy/gold/white for intentional navy strips, gold CTAs, and logo panels.
3. Do not hardcode `#F7F9FD` / `#FFFFFF` section gradients — use `--theme-section-gradient*`.
4. Do not change approved SVG path geometry for theme; only fills/stops that are theme-aware.
5. Theme toggle belongs beside the language switcher; reuse `ThemeToggle`.

## Responsive review widths

375 / 390 / 768 / 1024 / 1440 / 1920

## Visual process rules

1. Original design references are the primary visual authority.
2. Preserve the corporate visual identity in every future phase.
3. Do not introduce generic AI website layouts.
4. Never redesign an approved section without explicit permission.
5. Compare every new homepage section against its reference image.
6. Visual approval is mandatory before the next phase.
