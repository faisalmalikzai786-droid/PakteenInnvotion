# Development Progress

## Phase status

**Phase 06.6 — Service request page: Implemented / awaiting visual approval**

Homepage ambient background: one continuous light or dark canvas sits behind the homepage sections. Cards, the closing call to action, and the footer wave are unchanged. Awaiting visual approval.

Sample images are temporary. The leadership portrait is still available by setting `heroVisual` to `leadership` in `homepageMedia.js`.

Contact, About, Portfolio, and Articles page layouts were not redesigned in this phase. The service request page is a new route.

## Phase 06.6 — Service request page

- Route: `/:locale/request-service`
- Header, mobile menu, homepage project buttons, the closing homepage call to action, and service request buttons open this page
- A service detail link adds `?service={id}` and preselects that service
- Contact links that are not request buttons still open the contact flow
- The form has four steps, keeps answers in memory, and does not write personal details to localStorage
- Files are checked locally and are not uploaded
- Submit shows a development preview and does not claim the request was received or stored
- Future adapter: `POST /api/v1/service-requests` in `frontend/src/services/serviceRequestApi.js`, with `serviceRequestBackendReady` false
- Dari and Pashto copy for this page is a development draft and needs native-speaker review
- Privacy acknowledgment links to the existing privacy placeholder
- Browser check: all four steps, multi-select, detail-page preselection, review, and the preview confirmation were exercised in English. Dari and Pashto render right to left. Light and dark themes use the existing tokens. Page overflow was 0 at 360, 390, and 768, and the layout stayed inside the viewport at 1024, 1440, and 1920. The mobile step labels now fit in four columns.
- localStorage after a completed preview contained only the existing theme and locale keys
- The service detail helper sentence still describes the older contact destination. The button itself opens the request page
- No test script exists in the frontend package

## Phase 06.5.2 — Homepage visual assets

- Sample sheet extracted into `frontend/public/images/homepage/`
- Original sheet kept at `frontend/public/images/homepage/source/homepage-assets-reference.jpg`
- The source sheet is 1024×576, so every crop is below the recommended pixel size and was not upscaled
- Hero shows the technology sample. Set `HOMEPAGE_MEDIA.heroVisual` to `leadership` to restore the portrait
- The office photo is labeled as an illustration, not the Pakteen office
- Project sample covers appear only while `import.meta.env.DEV` is true, and only on placeholder records
- A ninth icon, the pen tool, was saved and not used because Graphic Design uses the palette tile

## Phase 06.5.1 — Homepage enhancement

- Homepage order is hero, about, eight services, technology cursor, existing technology carousel, what we build, featured projects, why choose us, the existing contact and testimonial panel, and a closing call to action
- The leadership portrait and slogan artwork stay in the hero. The new laptop composition was not used as a replacement
- Website Design, SEO Optimization, and Website Maintenance were added to the shared service catalog. Software Development and Technical Support remain on the services page and are not in the homepage eight
- Testimonials, project records, and contact details were not invented. Development placeholders stay labeled
- The technology carousel timing and the footer wave paths and durations were not changed
- Pashto copy for the new homepage text is a draft and needs native-speaker review. The Dari showcase heading is also a draft because none was supplied

## Phase 06.5 — Contact Us

- Route: `/:locale/contact`, replacing the development placeholder
- Header and footer Contact links already pointed here
- Phone, email, WhatsApp, office address, map, hours, and social URLs stay hidden because `CONTACT.contactVerified` is false and those values are empty
- The page form validates locally and states that no message was sent. It does not show a success state without a confirmed API response
- Future submit adapter: `POST /api/v1/contact/inquiries` in `frontend/src/services/contactApi.js`
- FAQ, map, and hours sections render only when verified records exist
- The homepage contact form was left unchanged
- Dari and Pashto copy is development content and still needs native-speaker review

## Phase 06.4 — Articles and insights

- Routes: `/:locale/articles` and `/:locale/articles/:slug`
- Header Articles already pointed at this route. The approved footer useful-links list was left unchanged
- There is no homepage articles section, so none was added
- No approved articles, authors, dates, or cover photographs exist. Five development samples are visible only while `import.meta.env.DEV` is true
- A production build shows the empty catalog and returns not-found for those sample URLs
- Featured article, author, publication dates, related services, and the newsletter stay hidden. No subscription is simulated
- Search, category, and tag filters share the listing URL. Load More reveals the fifth sample in development
- Article body is structured data rendered as elements. HTML from content is not injected
- Canonical, Open Graph, hreflang, and BlogPosting JSON-LD are attached only for a published article that has a real publication date. Draft previews are `noindex`
- The app remains a client-rendered Vite bundle. Crawlers that do not run JavaScript still see the default tags in `index.html`
- Dari and Pashto interface copy is development content and still needs native-speaker review

## Phase 06.3 — Portfolio

- Routes stay `/:locale/projects` and `/:locale/projects/:slug`, matching the existing header, footer, and homepage links
- Public pages list only projects with `status: 'published'` and `isPlaceholder !== true`
- The five current records remain draft placeholders. In development they can be previewed with a clear notice. A production build hides them and returns not-found for their URLs
- Featured project, client facts, challenge, solution, features, technologies, results, and related services stay hidden until approved data exists
- The gallery lightbox is available for images on a visible project. Current images are the existing labeled SVG placeholders
- Request buttons now open the Phase 06.6 service request page. No request is submitted

## Phase 06.2 — Services

- Routes: `/:locale/services` and `/:locale/services/:slug`
- Seven existing categories and slugs are unchanged
- Listing: hero, seven-card grid, proposed advantages, proposed process, existing technology carousel, contact CTA
- Detail template: hero, pending overview, related services, and the same proposed process
- Features, benefits, solutions, per-service technologies, FAQs, and related projects stay hidden until verified data exists
- Request links go to the homepage contact form with `?service={id}` for a future form. The form does not read that value yet and does not pretend a request was sent
- Invalid slugs use the existing not-found page

## Phase 06.1 — About Us page

- Route: `/:locale/about` (replaces the development placeholder)
- Components: `PageHero`, `Breadcrumb`, `CompanyIntroduction`, `AboutStatistics`, `MissionVision`, `CoreValues`, `CompanyTimeline`, `LeadershipSection`, `TeamMemberCard`, `ServiceRequestCTA`, `Reveal`
- Reused: `Header`, `Footer`, `FooterWave`, `CompanyBuildingFrame`, `SectionLabel`, `SectionHeading`, theme tokens
- Company introduction uses the existing Herat 2022 paragraph and the approved building frame. Statistics reuse 2022, 150+, and 500+; only the two counts animate, and only once
- The journey timeline component is ready, but it renders nothing until a milestone is marked verified
- Building photograph is still missing (`approvedSrc` is null); the organic frame shows the pending label
- Mission, vision, core values, and leadership identity are marked development placeholders — not official claims
- Request Services and Contact Us both go to the homepage contact form (`#contact-testimonials`)
- Translation keys under `aboutPage` in en, fa-AF, and ps; native-speaker review still required
- Homepage, technology carousel, and footer wave animation were not modified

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

Phase 06.6 — Service Request page. Do not start until Phase 06.5 is visually approved.
