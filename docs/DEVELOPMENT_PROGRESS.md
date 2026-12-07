# Development Progress

## Phase status

**Phase 06.1 — About Us page: Implemented / awaiting visual approval**

Homepage layouts are unchanged. Phase 06.2 is **not** started.

## Phase 06.1 — About Us page

- Route: `/:locale/about` (replaces the development placeholder)
- Components: `PageHero`, `Breadcrumb`, `CompanyIntroduction`, `AboutStatistics`, `MissionVisionValues`, `LeadershipSection`, `TeamMemberCard`, `WhyChooseUs`, `ServiceRequestCTA`
- Reused: `Header`, `Footer`, `FooterWave`, `CompanyBuildingFrame`, `CompanyStatistics`, `SectionLabel`, `SectionHeading`, theme tokens
- Company introduction and statistics use the existing 2022 Herat copy and `companyOverview.js` values (2022, 150+, 500+)
- Building photograph is still missing (`approvedSrc` is null); the organic frame shows the pending label
- Mission, vision, values, leadership identity, and “Why Choose Pakteen” descriptions are marked development placeholders — not official claims
- Service request button goes to the homepage contact form (`#contact-testimonials`), because the request page is not built
- New translation keys under `aboutPage` in en, fa-AF, and ps; native-speaker review still required
- Footer wave geometry and timing were not modified

### Missing assets and approval

- Official company building photograph
- Approved leadership name, title, biography, and portrait
- Approved mission, vision, and core values
- Approved “Why Choose Pakteen” descriptions
- Dari and Pashto copy for the new keys needs human review

## Phase 05.5 — Color refinement

- Official palette applied with White, Mist, Deep Navy, and Pakteen Blue as the dominant colors
- Primary buttons, active navigation, and the contact submit control use `#0049FD` with white text
- Navigation and technology strip use solid Deep Navy `#151A21`
- Hero light atmosphere is Mist/White; dark atmosphere stays Deep Navy
- Footer waves: primary `#0049FD`, secondary `#02C5FD`, separator light, body `#151A21`
- Orange and Purple limited to stars, the heart, and the thin copyright brand bar
- Footer animation timing and SVG paths unchanged
- Logo artwork unchanged

## Phase 05.3 — Official logos

- Official JPEGs: `pakteen-logo-light.jpeg` / `pakteen-logo-dark.jpeg` in `public/assets/logos/`
- `BrandLogo` switches light/dark with theme; footer always uses dark asset
- Header organic logo panel retained; matte colors match JPEG backgrounds
- Favicon: temporary — dedicated brand-symbol asset still required
- WebP derivatives not generated (no local converter); originals kept (~58–62 KB)
- Footer wave animation untouched

## Phase 05.2 — Light / Dark theme

- Centralized `ThemeProvider` + `useTheme()`; root `data-theme` independent of locale
- Semantic tokens in `themes.css`; Light Mode preserves approved baseline
- Dark Mode midnight-blue surfaces; gold identity unchanged
- `ThemeToggle` beside language switcher (desktop nav pill + mobile drawer + floating mobile icon)
- Persistence: `localStorage` `pakteen-theme`; FOUC script in `index.html`
- Footer wave fills use `--theme-footer` / `--theme-wave-separator`; animation timing/amplitude unchanged
- CompanyBuildingFrame paths unchanged; blue decorative stops theme-aware
- Localized theme labels (en / fa-AF / ps)

## Phase 05.1 — Animated footer waves

- Native SVG `<animate>` path morphing on existing FooterWave layers (no new libraries)
- Approved dynamic timings: navy/white **3.5s**, blue **4.2s**, gold **3.8s** (`-0.65s` offset)
- Amplitude enhanced (~40%); bottom SVG edge remains at `y=84`
- `prefers-reduced-motion` + pause/resume preserved
- Lint + production build passed

## Phase 05 implementation

- Combined **Contact + Testimonials** composition after Portfolio (contact left, testimonials right)
- Testimonial carousel (1 slide, prev/next, pagination dots, keyboard accessible)
- Contact form with localized frontend validation (name / email / message)
- Honest backend-unavailable status — **no** fake delivery, storage, or external send
- Customer-support headset SVG placeholder + organic gold/pale-blue backdrop
- Public **Footer** with organic SVG wave (blue left, white separator, gold right, navy join)
- Four footer columns: logo/slogan, useful links, contact placeholders, social placeholders
- Copyright bar with dynamic year + closing slogan
- Dari / Pashto / English translations
- DEV-only testimonial fixtures; production excludes draft/`isPlaceholder` records

## Files created

- `frontend/src/components/home/ContactTestimonialsSection.jsx`
- `frontend/src/components/home/ContactTestimonialsDecor.jsx`
- `frontend/src/components/home/ContactSection.jsx`
- `frontend/src/components/home/TestimonialsSection.jsx`
- `frontend/src/components/common/ContactForm.jsx`
- `frontend/src/components/common/TestimonialCarousel.jsx`
- `frontend/src/components/common/StarRating.jsx`
- `frontend/src/components/layout/Footer.jsx`
- `frontend/src/components/layout/FooterWave.jsx`
- `frontend/src/data/testimonials.js`
- `frontend/public/assets/images/customer-support-placeholder.svg`
- `frontend/public/assets/logos/pakteen-logo-footer-placeholder.svg`

## Files modified

- `frontend/src/pages/HomePage.jsx` — append ContactTestimonialsSection
- `frontend/src/layouts/PublicLayout.jsx` — render Footer site-wide
- `frontend/src/config/siteConfig.js` — CONTACT, SOCIAL_LINKS, footer/support assets
- `frontend/src/styles/globals.css` — contact, testimonial, footer styles
- `frontend/src/components/home/PortfolioSection.jsx` — tighter bottom padding
- `frontend/src/locales/fa-AF.json` / `ps.json` / `en.json`
- `docs/DESIGN_SYSTEM.md`
- `docs/ASSET_REQUIREMENTS.md`
- `docs/DEVELOPMENT_PROGRESS.md`

## Protected previous work

- Building SVG paths + viewBox unchanged
- Services (7) + Technologies + Portfolio (5) present in regression checks
- Header/Hero architecture unchanged

## Validation summary

| Area | Result |
|---|---|
| Contact left / testimonials right @1024 | Confirmed |
| Section height @1024 | ≈ 304px |
| Form empty submit | Localized field errors |
| Valid submit | Honest “backend not connected” status; no send |
| Footer wave paths | 4 layers; gap to body = 0 |
| Footer columns @1024 / 375 | 4 / 1 |
| Overflow | None at 1024 / 375 |
| Lint + production build | Passed |

## Visual QA

- `docs/qa/phase05-contact-testimonials-1024.png`
- `docs/qa/phase05-footer-1024.png`

## Remaining differences vs `03-contact-footer.jpeg`

1. Support illustration is a labeled SVG placeholder (not the original 3D asset)
2. Testimonials are development fixtures, not approved reviews
3. Contact/social details are pending-approval placeholders
4. Footer logo is a light-on-navy placeholder variant

## Missing assets / approvals

- Original customer-support illustration
- Approved testimonials + ratings
- Official footer logo
- Verified phone, email, address
- Official social profile URLs
- Native-speaker translation review

## Preview

http://localhost:5173/fa-AF#contact-testimonials

## Next phase (not started)

Phase 06 — Internal Website Pages
