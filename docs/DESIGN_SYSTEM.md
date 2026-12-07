# Pakteen Design System

Visual authority: `docs/design-references/` — especially `01-header-hero.jpeg` (IMAGE 02 target).

Tokens live in `frontend/src/styles/globals.css` and map into Tailwind via `frontend/tailwind.config.js`.

## Official brand colors (Phase 05.5)

| Token | Hex | Role |
|---|---|---|
| Pakteen Blue | `#0049FD` | Primary actions, active nav, icons, main footer wave |
| Deep Navy | `#151A21` | Navigation, headlines, footer, technology strip |
| Cyan | `#02C5FD` | Supporting accent, dark-mode highlights, secondary footer wave |
| Purple | `#6228FB` | Thin brand bar only |
| Orange | `#FE6B01` | Stars, heart, thin brand bar, logo artwork |
| White | `#FFFFFF` | Surfaces and button text |
| Mist | `#F3F6FC` | Page background |
| Slate | `#5A6272` | Body text |
| Line | `#D9DEE8` | Borders and muted footer text |

Light Mode is mostly White and Mist, then Deep Navy, then Pakteen Blue. Cyan, Orange, and Purple stay small.

Dark Mode uses Deep Navy `#151A21` with elevated surfaces `#202834` and `#2A3444`.

Semantic tokens live in `frontend/src/styles/themes.css`. Do not paint large areas with Orange or Purple.

## Semantic theme mapping (Phase 05.5)

Light Mode: `--theme-bg #F3F6FC`, `--theme-surface #FFFFFF`, `--theme-heading #151A21`, `--theme-text #5A6272`, `--theme-primary / --theme-cta #0049FD`, `--theme-cta-text #FFFFFF`, `--theme-icon #0049FD`, `--theme-accent #02C5FD`, `--theme-border #D9DEE8`, `--theme-footer #151A21`.

Dark Mode: `--theme-bg #151A21`, `--theme-surface #202834`, `--theme-heading #FFFFFF`, `--theme-text #D9DEE8`, `--theme-primary / --theme-cta #0049FD`, `--theme-icon / --theme-accent #02C5FD`, `--theme-border #344153`, `--theme-footer #151A21`.

Primary buttons use solid Pakteen Blue with white text and hover `#0036C4`. The hero light atmosphere is Mist and White. Dark Mode uses Deep Navy with a subtle blue light.

## Typography

| Context | Family |
|---|---|
| English | Inter |
| Dari / Pashto | Noto Sans Arabic |
| Decorative English slogan | Great Vibes (cursive) |

Hero headline guidance (Dari desktop):

- Two balanced lines
- Line 1 uses the theme heading color
- Line 2 highlight uses Pakteen Blue in Light Mode and Cyan in Dark Mode (`منظم شود؟`)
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
- Pakteen Blue CTA with white text and a circular arrow chip.
- Soft rounded bottom edge into the page background.
- Photographic office asset required; CSS atmosphere is temporary until supplied.

## About section (Phase 02 / 02.1)

- Compact white section with a soft blue atmosphere
- Physical composition for all locales: text/statistics on the **left**, building photograph on the **right**
- Locale direction applies inside the text column; photograph is never mirrored
- Soft blue section label (`SectionLabel`)
- **Organic building composition** (`CompanyBuildingFrame.jsx`) — three SVG layers in one viewBox (`45 15 520 265`):
  1. Pale-blue organic background (`BLUE_PATH`)
  2. Pakteen Blue tapered upper-right accent (`GOLD_PATH` name retained; fill is blue)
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
- Card anatomy only: Pakteen Blue icon → localized title → Pakteen Blue circular arrow with a white icon
- Entire card is one `Link` to `/{locale}/services/{slug}`
- RTL physical order places Software Development on the **right**; English LTR places it on the **left**
- Soft blue SVG decorations behind the grid (`ServicesDecor`) — never mirror logos/icons

## Technology showcase (Phase 03)

- Single rounded navy gradient strip (`.technology-showcase`) — not a logo card grid
- White heading **inside** the strip
- Eight brand-colored local SVGs in fixed L→R order: Laravel → PHP → MySQL → JavaScript → Bootstrap → Vue.js → React → Flutter
- Native horizontal scroll + snap; accessible prev/next buttons; disable when no overflow
- Logo track uses `dir="ltr"` so brand order stays stable across locales

## Portfolio section (Phase 04)

- Visual authority: bottom of `docs/design-references/02-about-services-portfolio.jpeg`
- Soft blue section label (`SectionLabel`)
- Centered navy heading; no subtitle
- “View All Projects” is a compact underlined text link, absolutely positioned at logical `end` so the heading stays centered
- Five landscape project previews: `aspect-ratio: 1.65 / 1`, radius ≈ 10px, light shadow
- Default appearance is photograph-only; hover/focus reveals a navy overlay with category, title, and a Pakteen Blue arrow (no layout shift)
- Portfolio grid uses `dir="ltr"` to preserve physical image order across locales
- Development placeholders are labeled and excluded from production via `getHomepageProjects()`

## Contact + testimonials (Phase 05)

- Visual authority: `docs/design-references/03-contact-footer.jpeg`
- Physical desktop composition (all locales): contact + support illustration on the **left**, testimonials on the **right**
- White contact card (`.contact-card`) with a navy envelope heading chip, pale inputs (`.contact-input`), and a full-width Pakteen Blue submit button
- Frontend validation only — never fake successful delivery; prepare for future `POST /api/v1/inquiries`
- Testimonial card (`.testimonial-card`) with a pale quote mark, centered text, orange stars, side chevrons, and Pakteen Blue pagination dots
- Development testimonials excluded from production via `getHomepageTestimonials()`

## Footer (Phase 05)

- Organic crown SVG (`FooterWave.jsx`) — same geometry and timing; primary wave `#0049FD`, secondary wave `#02C5FD`, light separator, Deep Navy join
- Footer body is solid navy matching the SVG bottom (`gap = 0`)
- Desktop four columns ≈ 35% / 20% / 24% / 21% with pale vertical separators
- Social icons: white circles / navy glyphs; non-interactive until verified URLs exist
- Thin four-color brand bar (blue, cyan, purple, orange) above the copyright line; small orange heart on the closing slogan

## Official logos (Phase 05.3)

| Asset | Path | Usage |
|---|---|---|
| Light JPEG | `/assets/logos/pakteen-logo-light.jpeg` | Header / mobile menu in Light Mode |
| Dark JPEG | `/assets/logos/pakteen-logo-dark.jpeg` | Header / mobile in Dark Mode; footer always |

- Component: `frontend/src/components/common/BrandLogo.jsx`
- Config: `BRAND` in `frontend/src/config/siteConfig.js`
- JPEG mattes: light `#FFFFFF`, dark `#151A20` — `.logo-panel` / `.footer-logo-matte` match these so rectangular boxes do not clash
- Never mirror logos in RTL; never recolor or crop calligraphy
- The site now uses the same official palette as the logo, with Orange and Purple kept to the logo artwork, stars, and the thin brand bar
- Remaining: transparent PNG/SVG variants + dedicated favicon symbol

## Theme system (Phase 05.2)

Light Mode is the approved brand baseline. Dark Mode is a Deep Navy variation of the same identity — not an invert filter.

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
| `--theme-bg` | `#F3F6FC` |
| `--theme-surface` | `#FFFFFF` |
| `--theme-heading` | `#151A21` |
| `--theme-text` | `#5A6272` |
| `--theme-primary` | `#0049FD` |
| `--theme-cta` | `#0049FD` |
| `--theme-icon` | `#0049FD` |
| `--theme-accent` | `#02C5FD` |
| `--theme-border` | `#D9DEE8` |
| `--theme-footer` | `#151A21` |

### Dark Mode palette

| Token | Value |
|---|---|
| `--theme-bg` | `#151A21` |
| `--theme-bg-secondary` | `#1C2430` |
| `--theme-surface` | `#202834` |
| `--theme-surface-elevated` | `#2A3444` |
| `--theme-heading` | `#FFFFFF` |
| `--theme-text` | `#D9DEE8` |
| `--theme-border` | `#344153` |
| `--theme-icon` | `#02C5FD` |
| `--theme-accent` | `#02C5FD` |
| `--theme-cta` | `#0049FD` |
| `--theme-footer` | `#151A21` |
| `--theme-wave-primary` | `#0049FD` |
| `--theme-wave-secondary` | `#02C5FD` |

Official HEX tokens stay fixed. Semantic aliases remap with the theme. Orange remains available as `--color-orange` for stars and the brand bar.

### Guidance for future components

1. Prefer semantic utilities: `bg-background`, `bg-surface`, `text-heading`, `text-body-text`, `text-muted`, `border-theme-border`, `text-theme-icon`, `bg-decoration`.
2. Use Deep Navy for navigation, the technology strip, and the footer. Use Pakteen Blue for primary actions. Keep Orange and Purple small.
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
