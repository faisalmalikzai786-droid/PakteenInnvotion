# Product Requirements Document (PRD)
## Pakteen Innovation Center — Corporate Website & Content Management System

**Version:** 1.0 — Initial design-based draft  
**Status:** Proposed for client review; not yet approved for implementation  
**Development environment:** Cursor AI  
**Frontend:** HTML5, Tailwind CSS, React.js (JavaScript)  
**Backend:** Native PHP (no backend framework)  
**Database:** MySQL  
**Languages:** Pashto (ps), Dari (fa-AF), English (en)

## 1. Purpose and scope

Build a responsive, multilingual corporate website presenting Pakteen Innovation Center, its services, technologies, portfolio and contact information, and generating qualified service inquiries. A proposed secure content management system (CMS) will allow authorized staff to maintain content without editing source code.

The three supplied reference images are the primary visual specification: the header and hero, the company/services/technology/portfolio sections, and the testimonials/contact/footer sections. Preserve their composition, branding and hierarchy. Other pages, administration and technical functionality in this document are proposals, not requirements directly visible in the references. Do not assume the sample copy, statistics, person caption, imagery, testimonials or contact information are verified business facts.

### 1.1 Objectives
- Establish a professional digital presence and showcase company expertise.
- Communicate services and projects in all three languages.
- Convert visitors into service inquiries via clear calls to action.
- Provide responsive, accessible, fast and secure browsing.
- Enable authorized staff to update published information through the CMS.

### 1.2 Users and permissions
- Visitor: browse pages, change language, view projects/articles, submit an inquiry; no registration required.
- Administrator (proposed): manage all website content, messages, settings and staff access.
- Editor (optional role, proposed): manage content and translations; cannot manage admin accounts or security settings. Inquiry access is separately authorized.

### 1.3 Non-goals for initial release
No e-commerce, online payment, public user accounts, client portals, CRM, AI chatbot or live chat unless subsequently approved. No Laravel, WordPress, Next.js, Node.js production backend or replacement of the requested stack.

## 2. Design specification — highest priority

### 2.1 Source references and order
1. `Home Image 2026-11-27 at 5.14.53 PM.jpeg` — navigation and hero (1024 × 380).
2. `WhatsApp Image 2026-11-27 at 5.14.54 PM.jpeg` — about, services, technology strip and portfolio (1024 × 727).
3. `WhatsApp Image 2026-11-27 at 5.14.53 PM.jpeg` — testimonials, contact form and footer (1024 × 506).

The references are compressed visual mockups, not production assets or an exact pixel specification. Store them in `docs/design-references/` in the local Cursor repository. Rebuild the interface as real semantic HTML and React components. Do not use the screenshots as full-page backgrounds or flatten text, navigation, forms or buttons into images. Request original logos, portraits, building images and project assets. Until supplied, use explicitly labeled placeholders in development, not invented official content.

### 2.2 Visual direction
Premium corporate technology style: deep navy, rich blue, white, pale blue and golden yellow; soft gradient backgrounds, smooth flowing curves, rounded shapes, white cards, restrained shadows, selective blue/gold accents. Retain the supplied visual character even when improving readability or responsiveness.

Proposed initial design tokens (approximate, pending brand approval):

| Token | Hex | Use |
|---|---|---|
| navy | #071E45 | header, footer, dark text |
| primary blue | #0A3B78 | section accents, technology strip |
| bright blue | #2378BC | gradients and secondary accents |
| gold | #FFC43A | CTA, active navigation, highlights |
| pale blue | #EAF2FF | soft backgrounds |
| off-white | #F7F9FD | main page background |
| white | #FFFFFF | cards and contrast text |
| body text | #344054 | descriptive copy |

Use a warm gold gradient (approximately #FFD86A to #F5B51C), navy/blue gradients, pill-shaped buttons, rounded cards and subtle shadows. Use restrained SVG/CSS background waves, not heavy decorative overlays. Define shared tokens in Tailwind theme/CSS variables. Suggested typefaces: Noto Sans Arabic for Dari and Pashto (verify Pashto glyphs and shaping), and Inter for English; font choices are not identifiable from screenshots. Use readable body type and responsive display headings. Suggested desktop maximum content width 1280px; adjust against visual review. Avoid adding unrelated visual elements, dark mode, excessive animations or generic template sections.

### 2.3 Responsive and direction rules
- Desktop: retain the reference arrangement in RTL; mirror direction-aware elements in English. Keep logos, photographs and non-directional icons unmirrored.
- Tablet: condense navigation where needed, reduce column counts and retain visual hierarchy.
- Mobile: collapsible accessible menu, language switcher, stacked hero/about/contact sections, responsive service grid, swipeable technology/portfolio content where suitable; no body-level horizontal scrolling.
- Review at 375, 390, 768, 1024 and 1440 CSS px; support zoom and keyboard navigation.
- Preserve legibility, image focal points, adequate contrast, and touch targets of about 44px. Reduced-motion preference disables non-essential animation.

## 3. Public sitemap

Proposed locale-prefixed routes; all public content pages exist in all three languages. The first page is directly shown; separate detail/list pages are inferred from the navigation and calls to action.

| Route (prefix `/{locale}`) | Purpose |
|---|---|
| `/` | Homepage |
| `/about` | Company overview |
| `/services` | Service listing |
| `/services/:slug` | Service detail and inquiry CTA |
| `/projects` | Portfolio listing |
| `/projects/:slug` | Project detail |
| `/articles` | Article listing |
| `/articles/:slug` | Article detail |
| `/contact` | Contact information and form |
| `/request-service` | Service request form (proposed dedicated flow) |
| `/privacy` | Privacy notice (proposed, reviewed before launch) |
| `*` | Localized 404 |

Default locale proposed: Dari (`fa-AF`), matching the screenshots. Client may change this to Pashto or English. `/` redirects to the default locale or saved valid preference. Shared routes use stable slugs across locales for v1. Use React Router for public navigation.

## 4. Homepage functional requirements

### H01 — Header/navigation
Left logo on an organic white panel, long rounded navy navigation bar across the top in the RTL reference, gold active Home pill and gold request-services CTA. Visible menu (RTL order): Home, About Us, Services, Portfolio, Articles, Contact Us; language selector. Active link follows current route. CTA opens service request. Mobile collapses to a keyboard-accessible menu with clear focus and close behavior. Logo returns to localized home.

### H02 — Hero/banner slider
RTL layout: prominent leadership portrait on left with office background; headline and CTA on right; blue gradient and rounded/wave lower edge. Include name/title overlay and optional decorative English slogan “Together for a Smarter Future” as displayed, subject to approval. Large bold heading with gold-highlighted phrase, supporting text and yellow CTA. Small pagination dots are shown in the reference; implement accessible slide navigation. Proposed: autoplay off by default; if enabled, pause/stop controls, hover/focus pause and reduced-motion support. Each slide has editable image, localized headline, highlight, description, CTA, order and publication status. CTA opens a service request or approved destination. Never fabricate an executive identity or credentials.

### H03 — Company overview
RTL: text and three icon/statistics columns on left, large building photo on right in a rounded asymmetrical frame, with gold/blue decorative shapes. Section label, heading, short company introduction. Reference copy states founding in Herat in 2022 and shows 2022 founding year, 150+ successful projects, 500+ satisfied customers. Treat all as unverified placeholders until confirmed; display approved values only. Statistics can be edited; count-up effect optional. Link to About page if approved.

### H04 — Services
Centered navy pill label and bold heading, followed by seven light rounded cards, navy icons and small gold arrow controls. RTL order (right to left): Software Development; Website Development; Mobile Application Development; Hosting & Domain; Corporate Email; Graphic Design & Branding; Technical Support & Consulting. Card links to service details. Desktop seven cards if space permits; wrap or reduce columns at narrower widths. Each card displays localized title, icon, optional accessible description and link. Do not add services without approval.

### H05 — Technologies
Rounded navy horizontal strip with white heading, original colored technology logos and navigation arrows. Reference lists Laravel, PHP, MySQL, JavaScript, Bootstrap, Vue.js, React and Flutter (left-to-right visual order). These are business technology showcases, not permission to change the website stack. Confirm the company actually uses them before publication. Implement usable previous/next controls and optional swipe; logos retain aspect ratio, accessible names and proper usage permissions. No automatic external navigation unless approved.

### H06 — Portfolio
Centered gold section label, heading, view-all link and five project preview images on desktop where feasible. Reference imagery suggests a laptop web interface, mobile applications, analytics dashboard and branded design; exact projects, clients, results and categories are not provided. Show approved project thumbnails and accessible titles; cards lead to detail pages, view-all opens listing. Optional category filter on listing; accessible empty state.

### H07 — Testimonials
RTL: right-side testimonial panel with heading, quote icon, customer name, gold star rating, arrows and pagination dots. Support approved testimonials, one visible at a time, with manual keyboard-accessible controls. No fabricated reviews or ratings. Hide section or show an approved empty state until genuine content exists.

### H08 — Contact form
RTL: left-side white rounded contact card with name and email inputs in one row, message textarea, gold submit button, and decorative support illustration alongside. All labels and messages localized. Required: name (2–100 characters), valid email (max 254), message (10–3000). Limits proposed. Validate client and server; show errors at fields; retain values on failure; disable submit during request; show success only after MySQL write succeeds. No file attachment or public account for v1. Add server-side rate limit and honeypot; CAPTCHA only if abuse warrants. Store submissions in admin inbox; optional SMTP notification configured separately.

### H09 — Footer
Deep navy background with curved white/blue/gold top edge; four columns in reference: logo/tagline, useful links, contact information, social links. Social icons shown: LinkedIn, YouTube, Telegram, Instagram. Localized copyright and footer slogan; current year may be generated dynamically. Use approved legal company name, logo, phone, email, address, and valid social URLs. Reference contact details and inconsistent spellings/domain are examples, not confirmed. Use tel/mailto links; external links safely configured. Stack columns on mobile.

## 5. Additional public pages (proposed)
- About: approved company history, mission/vision, statistics, image and leadership information if provided. Reuse brand system.
- Service listing/details: title, icon, overview, benefits/deliverables if provided, image and request CTA with selected service prefilled.
- Portfolio listing/details: title, cover, gallery, optional category, project description, client/technology/date/results only when approved; optional external URL.
- Articles listing/details: title, cover, localized excerpt/body, published date, category, pagination and SEO metadata. Only published content appears.
- Contact: approved contact information, existing form and optional map only if exact approved address is supplied.
- Service request: name, email, selected service, optional phone/company, project description. Store request separately or as inquiry type `service_request`; confirm receipt on successful storage. No quotation/payment workflow unless approved.
- Privacy and 404: localized content, accessible links back to home. All internal links must preserve locale.

## 6. Internationalization

| Language | Locale | Direction |
|---|---|---|
| Pashto — پښتو | `ps` | RTL |
| Dari — دری | `fa-AF` | RTL |
| English | `en` | LTR |

- Set document `lang` and `dir` per route. Use logical CSS properties and Tailwind logical utilities where applicable; direction-aware layout, alignment and arrows.
- Translate all menus, buttons, static labels, forms, error/success messages, page content, metadata and image alt text. Localize dates and numbers; technical names and contact values may remain shared. Keep email/URL/phone input direction appropriate.
- Use React i18next (proposed) and locale JSON for static UI; MySQL translation tables for dynamic content. Do not scatter hard-coded strings across components.
- Language switching preserves the current equivalent page and valid entity slug. Persist preference; avoid mixing languages silently.
- Drafts may be incomplete. Require reviewed translations for public release; if a translation is missing unexpectedly, show a localized unavailable message and link to an available language, rather than an unlabeled mixed-language page.
- All final translations must be reviewed by competent Dari, Pashto and English speakers; test Pashto-specific characters, joining and line wrapping.

## 7. Admin dashboard (proposed)

A protected `/admin` web interface built with React/Tailwind and PHP API. Sidebar navigation; functional, consistent corporate styling, but no admin design reference was provided.

| Module | Capabilities |
|---|---|
| Authentication | Login, logout, session expiry, password change; secure administrator provisioning |
| Dashboard | Real counts of published content, new/unread inquiries and recent submissions |
| Hero | CRUD, image, translations, CTA, reorder, publish/unpublish |
| About/statistics | Edit company copy, image, statistics, labels |
| Services | CRUD, icon/image, descriptions, slugs, order, translations, status |
| Technologies | CRUD, logo, display order, visibility |
| Portfolio | CRUD, category, cover/gallery, descriptions, optional project metadata, translations, status |
| Articles | CRUD, category, safe formatted content, SEO, drafts/publication |
| Testimonials | CRUD, approved reviewer data, rating 1–5, translations, order, status |
| Pages | Manage approved static page content and metadata |
| Media | Upload, list, replace/remove if unused; localized alt text |
| Inquiries | List/filter/view; new, read, in-progress, resolved, spam; service type and timestamps |
| Site settings | Company data, social links, default locale, footer, SEO defaults |
| Users | Administrator management and optional editor permissions |

CRUD = create, read, update, delete (or archive). Content uses draft/published/archived state, translation completeness checks, timestamps and confirmation for destructive actions. Server authorizes each operation. Dashboard translations are proposed to support all three languages; confirm staff preference. No public self-registration. Optional audit log of content/admin changes. No email sending from dashboard unless separately approved.

## 8. System architecture

React SPA built using Vite, HTML5 semantic markup, Tailwind CSS, React Router and locale resources. PHP returns JSON over HTTP REST endpoints; MySQL stores content and inquiries via PDO prepared statements. Node.js is a frontend build tool only, not a production server. Production serves compiled frontend and PHP API on the same HTTPS origin; Apache or Nginx/PHP-FPM depending on hosting. Prefer PHP 8.x and MySQL 8.x supported by the selected host; exact versions to be confirmed. No PHP framework. Keep public and admin layouts separate. Use native fetch or a shared small API client.

```text
Visitor / Admin browser
        |
React + Tailwind (static Vite build)
        | HTTPS / JSON, same origin
PHP REST API (routing, validation, auth, services)
        | PDO, prepared statements
MySQL database
        |
Approved media storage and optional SMTP (via PHP services)
```

Proposed repository layout:

```text
pakteen-website/
  docs/
    PRD.md
    design-references/
  frontend/
    src/
      components/      # shared UI and homepage sections
      layouts/         # public/admin layouts
      pages/           # public and admin routes
      locales/         # ps, fa-AF, en
      services/        # API client
      hooks/
      styles/
    public/
    package.json
  backend/
    public/index.php   # API entry point
    src/
      Controllers/
      Models/
      Services/
      Middleware/
      Validation/
    config/
    routes/
    storage/
  database/
    migrations/
    seeds/
  .env.example
  .gitignore
  README.md
```

Secrets/config and private storage must remain outside the public document root; environment configuration is ignored by Git. Routing serves `/api/*` through PHP and frontend routes via SPA fallback. Local Vite proxy forwards API requests to PHP to avoid unnecessary CORS differences.

## 9. Database requirements (proposed logical model)

Use InnoDB, `utf8mb4` throughout, UTC timestamps, primary/foreign keys, indexes, unique stable slugs, and transactions for writes spanning multiple tables. Translatable entities have separate translation tables with unique `(entity_id, locale)` and foreign keys. Each public entity has appropriate status and display order; use soft archive where data relationships require retention.

| Table(s) | Key fields / purpose |
|---|---|
| `users` | id, name, email unique, password_hash, role, status, timestamps |
| `hero_slides`, `hero_slide_translations` | image_id, order, status; locale, title, highlight, description, CTA, alt |
| `pages`, `page_translations` | slug, status; locale, title, body, SEO |
| `company_stats`, `company_stat_translations` | value, icon, order; localized label |
| `services`, `service_translations` | slug, icon, image_id, order, status; locale, title, summary, body, SEO |
| `technologies` | name, logo_id, order, status (technology names shared) |
| `project_categories`, `project_category_translations` | slug; localized category title |
| `projects`, `project_translations` | slug, category_id, cover_id, optional date/URL, status; localized title, body, SEO |
| `project_media` | project_id, media_id, order |
| `article_categories`, `article_category_translations` | slug; localized category title |
| `articles`, `article_translations` | slug, category_id, cover_id, author_id, published_at, status; localized title, excerpt, body, SEO |
| `testimonials`, `testimonial_translations` | reviewer approved data, rating, order, status; localized quote/title/name as needed |
| `media`, `media_translations` | storage path, MIME, size, dimensions; localized alt |
| `inquiries` | id, type, name, email, optional phone/company/service_id, message, locale, status, timestamps |
| `site_settings`, `site_setting_translations` | shared and localized settings, approved contact details, social URLs, SEO defaults |
| `audit_logs` (optional) | actor, action, entity, timestamp, safe metadata |

Do not store plaintext passwords or expose database credentials. Add indexes for public status/order, slugs and inquiry status/date. Migrations and development seed data must be reproducible; seed content clearly marked as demo and removed before production. Define retention/deletion rules for inquiries with the owner.

## 10. API requirements

Base path `/api/v1`. Public GET responses return only published data for requested valid locale, with pagination for lists. Validate all slugs, IDs, locale, request body and query parameters. Admin APIs require authenticated, authorized sessions; all state-changing admin endpoints require CSRF protection.

| Method/path | Purpose |
|---|---|
| GET `/homepage?locale=ps` | Hero, about, stats, services, technologies, featured projects, testimonials, settings |
| GET `/pages/{slug}?locale=ps` | Localized page |
| GET `/services` and `/services/{slug}` | Service list/detail |
| GET `/projects` and `/projects/{slug}` | Portfolio list/detail |
| GET `/articles` and `/articles/{slug}` | Article list/detail |
| GET `/settings?locale=ps` | Public site settings only |
| POST `/inquiries` | Submit contact or service request |
| POST `/auth/login`, POST `/auth/logout` | Admin session lifecycle |
| GET `/auth/me` | Current authorized user |
| GET `/admin/dashboard` | Dashboard metrics |
| GET/POST `/admin/{resource}` | Authorized list/create |
| GET/PATCH/DELETE `/admin/{resource}/{id}` | Authorized detail/update/archive/delete |
| POST `/admin/media` | Validated multipart media upload |
| PATCH `/admin/inquiries/{id}` | Update inquiry status |

`{resource}` is an allowlisted route, not arbitrary table access. List endpoints use bounded `page` and `limit`; localized content responses include locale. Standard JSON success shape `{ "data": ..., "meta": ... }`; error shape `{ "error": { "code": "VALIDATION_ERROR", "message": "...", "fields": {...} } }`. Frontend maps error codes to localized messages. Use appropriate HTTP status (200/201, 400/422, 401/403, 404, 409, 429, 500). Do not return stack traces, internal paths or private data to public clients.

## 11. Security and privacy

- Enforce HTTPS in production. Hash passwords with PHP `password_hash` and verify with `password_verify`; rotate sessions on login, use HttpOnly/Secure/SameSite cookies, expire inactive sessions, protect state-changing actions against CSRF, and rate-limit login attempts.
- Use server-side authorization and least privilege on every admin endpoint; separate public data queries from private data. No public admin creation.
- Use PDO parameterized queries, allowlisted sorting/filter fields, input validation and safe output rendering; sanitize allowed rich HTML server-side to prevent stored XSS. Do not execute untrusted HTML.
- Upload only approved image formats (JPEG/PNG/WebP initially), check actual MIME and dimensions, cap sizes (proposed 5 MB per image), generate filenames, prevent executable uploads, avoid unsanitized SVG, and serve non-executable media from controlled paths.
- Rate-limit inquiry submission and add honeypot; store only necessary personal data. Restrict inbox access; do not expose personal data in public APIs/logs. Establish privacy notice and retention policy with the owner before launch.
- Keep secrets outside public root and version control; least-privilege DB account; production error display disabled; sanitized logs, backup/restore and secure deployment procedures. Avoid third-party trackers unless approved and privacy requirements assessed.

## 12. SEO, performance and accessibility

- Per-locale unique titles/descriptions, canonical and reciprocal hreflang (`ps`, `fa-AF`, `en`, optional `x-default`), Open Graph tags, descriptive URLs, XML sitemap and robots rules. Exclude admin, drafts and private APIs from indexing; authentication remains mandatory.
- React SPA requires a crawlable metadata/content strategy: propose build-time prerendering of public routes or PHP-generated public HTML metadata and initial content with appropriate rebuild/cache invalidation after publishing. Validate actual HTML and search rendering; PHP remains backend, React remains frontend. Choose final strategy before implementation.
- Semantic landmarks, single logical H1, hierarchy, labels, localized alt text, accessible carousels, keyboard focus and contrast. Target WCAG 2.2 AA; verify rather than claim compliance without audit.
- Responsive compressed images (WebP where suitable), lazy-load below fold, prioritize hero image, explicit dimensions, code splitting, caching and production minification. Target LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at the 75th percentile once sufficient field data exists; use representative lab tests during development. No unnecessary heavy animation libraries.

## 13. Implementation roadmap for Cursor

1. **Design foundation:** repository, design reference folder, approved tokens, locale direction, header/hero; compare screenshots and approve at desktop/mobile before proceeding.
2. **Complete frontend homepage:** all nine sections using local mock data clearly labeled; shared React components; RTL/LTR; no backend dependency.
3. **Additional public pages:** React Router, translated UI, reusable page/card components and validated forms; frontend approval gate.
4. **Database and native PHP API:** migrations, PDO, content endpoints, inquiry storage, secure auth, tests. Replace mocks with API calls.
5. **CMS:** protected admin UI, CRUD, translation management, media, inbox and settings. Test role permissions and publication behavior.
6. **Integration and QA:** complete translations, accessibility, cross-browser/mobile, visual comparison, SEO, performance and security tests.
7. **Deployment:** confirm hosting and domain, HTTPS, DB migrations, backup, environment configuration, remove demo content, approved content/assets, smoke test and owner handover.

Cursor operating rules: read this PRD and all references before editing; do not change the required stack or redesign approved sections; make one scoped change at a time; preserve existing working features; run build/lint/tests after each stage; report files changed, validation and blockers; never invent business facts or use mock data as production content. Commit approved stages. Do not overwrite client assets.

## 14. Acceptance criteria / definition of done

| ID | Acceptance criterion |
|---|---|
| AC01 | Desktop RTL homepage follows all three references in layout, colors, section order, component shapes and hierarchy; owner approves visual review. |
| AC02 | All public routes support Pashto, Dari and English; correct lang/dir; language switch retains equivalent page; no broken RTL layouts or untranslated UI. |
| AC03 | Navigation, CTA, service links, portfolio/articles links, and accessible slider controls operate correctly. |
| AC04 | No horizontal body overflow at specified viewport widths; mobile menu, cards and forms remain usable; keyboard and reduced-motion tests pass. |
| AC05 | Valid contact/service inquiry creates one DB record, appears in admin, and displays localized success; invalid input is rejected; failure never displays success. |
| AC06 | Admin authentication, authorization, session, CSRF and rate-limit tests pass; unauthenticated requests cannot access private data or modify content. |
| AC07 | Admin can manage approved modules and translations; published changes appear publicly; drafts/archived content do not. |
| AC08 | Media validation, XSS and SQL injection negative tests pass; secrets not in frontend or repository. |
| AC09 | Public pages have correct localized metadata, crawlable content strategy verified, sitemap and no broken links; admin routes excluded from indexing. |
| AC10 | Build and deployment smoke tests pass; performance/accessibility targets tested; approved content only; backup and restore procedure documented. |

## 15. Open decisions and launch blockers

- Confirm official English spelling, Dari/Pashto name, logo variants, company history, leadership caption, statistics, services, contact and social URLs. References include inconsistent English spellings and sample details.
- Supply original brand assets, hero portrait(s), building image, service icons, technology logos, project images, testimonial permissions and all approved copy/translations. Do not publish placeholders or AI-invented company details.
- Confirm number of hero slides, default language, exact service request fields, whether SMTP notifications are required, CMS roles/language scope, extra pages and publication workflow.
- Confirm hosting/domain, supported PHP/MySQL versions, mail provider, storage, SEO rendering strategy, privacy notice and inquiry retention.
- Other public page designs and admin UI have no supplied mockups; propose layouts for review rather than treating them as visually approved.

**End of initial PRD.**
