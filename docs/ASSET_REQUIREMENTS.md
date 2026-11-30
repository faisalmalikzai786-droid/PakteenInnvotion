# Asset Requirements — Pakteen Innovation Center

Status key:

- **Immediate (Phase 01):** needed for accurate header/hero visual approval
- **Later:** required for subsequent homepage sections / pages
- **Content:** approved copy/translations rather than binary assets

## Immediate — Phase 01

| Asset | Status | Notes |
|---|---|---|
| Official company logo (JPEG light + dark) | Supplied (Phase 05.3) | `pakteen-logo-light.jpeg` / `pakteen-logo-dark.jpeg` via `BrandLogo`. Transparent PNG/SVG still preferred for seamless mats. |
| Leadership portrait (high-res, approved) | Missing | Using `frontend/public/assets/images/leadership-portrait-placeholder.svg`. Neutral placeholder only — not a fabricated person. |
| Hero office background photograph | Missing | Temporary CSS atmosphere + `frontend/public/assets/images/hero-office-placeholder.svg` approximate IMAGE 02 lighting (deep navy left → luminous right). Original blurred office photo still required for fidelity. |
| Approved leadership name + title | Missing | Temporary `[pending approval]` strings in locale files. |
| Company building exterior photograph | Missing (Phase 02) | Using `frontend/public/assets/images/company-building-placeholder.svg`. Preferred future path: `company-building.webp`. |
| Approved hero headline / highlight / description / CTA | Draft only | Reference-inspired development copy in `en`, `fa-AF`, `ps` JSON files. Native-speaker review required. |
| Confirmed English company spelling | Unconfirmed | References show inconsistent spellings (`Pakteen` / `Pekteen`). Using **Pakteen** provisionally. |

## Later phases

| Asset | Needed for | Status |
|---|---|---|
| Company building exterior photograph | About section | Missing |
| Original service icons (7) | Services cards | Interim: Lucide line icons in `ServiceIcon.jsx`. Replace if client supplies custom SVG set matching the reference. |
| Technology logos with usage rights | Technologies strip | Local SVGs in `frontend/public/assets/technologies/` based on Simple Icons (CC0) + brand-colored variants for navy strip. Confirm trademark/usage rights before production publication. |
| Portfolio / project images | Portfolio section + pages | Missing — using labeled SVG placeholders in `frontend/public/assets/projects/*.svg`. Replace with approved WebP photographs; update paths in `frontend/src/data/projects.js`. |
| Approved project titles / categories / descriptions | Portfolio section + pages | Missing — provisional locale strings only; mark `status: 'published'` and `isPlaceholder: false` after approval |
| Project image usage permissions | Portfolio publication | Missing |
| Customer-support headset illustration | Contact section | Missing — using `frontend/public/assets/images/customer-support-placeholder.svg` |
| Approved client testimonials + ratings | Testimonials carousel | Missing — DEV fixtures only; production excludes placeholders |
| Official footer logo (transparent preferred) | Footer | Interim: dark JPEG via `BrandLogo variant="footer"`; transparent PNG/SVG still preferred |
| Verified phone / email / address | Footer contact column | Missing — centralized in `CONTACT` as null / unverified |
| Official LinkedIn / YouTube / Telegram / Instagram URLs | Footer social | Missing — icons render as non-interactive until URLs set in `SOCIAL_LINKS` |
| Contact / support illustration | Contact section | Missing |
| Social profile URLs | Footer | Missing |
| Approved phone, email, address | Contact + footer | Missing (reference samples are unverified) |
| Testimonial permissions + photos (if any) | Testimonials | Missing — do not fabricate |
| Favicon / app icons derived from official logo | Global chrome | Temporary `favicon.svg` remains — need approved standalone brand-symbol crop (do not invent) |
| Locally licensed font files (if self-hosting outside npm) | Global typography | Currently using `@fontsource` packages |

## Content approvals required

- Official legal name in Dari, Pashto, and English
- Default public language
- Hero slide count and final slide content
- Navigation labels final wording
- Whether the English slogan “Together for a Smarter Future” is approved for public use
- All statistics, founding story, service list, and contact details before publication

## Replacement instructions

1. Place approved files under `frontend/public/assets/...`
2. Update paths in `frontend/src/config/siteConfig.js` (`ASSETS`) and/or `frontend/src/data/heroSlides.js`
3. Update locale strings for names/titles/copy
4. Remove or quarantine placeholders so they cannot ship accidentally
5. Record the change in `docs/DEVELOPMENT_PROGRESS.md`
