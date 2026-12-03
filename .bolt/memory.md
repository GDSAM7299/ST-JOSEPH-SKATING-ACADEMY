# Project memory

## Product intent & audience

- Public-facing marketing website for **St Joseph Sports Academy** — a multi-sport academy with flagship programmes in **roller skating** and **basketball** (plus football, athletics, badminton, yoga & fitness).
- **Phase 1 only**: front-end website. No backend, student portal, admin dashboard, DB, or payments. Store is a landing page with category placeholders for a later phase.
- Audience: prospective students and parents browsing programmes, coaches, gallery, and enrolling via enquiry form / WhatsApp.
- Nine pages: Home, About, Basketball, Skating, Programmes, Coaches, Gallery, Contact, Store.
- Real-world anchor: academy operates at St. Joseph School, Padianallur, Chennai (see Decisions).

## Brand personality & voice

- Premium, professional, energetic sports-brand tone — "Building Champions. Developing Character." headline.
- Aspirational but credible: athletic excellence plus character development.
- Honest UX: forms state clearly that submissions aren't stored online yet, with WhatsApp hand-off as fallback.

## Visual design & UX direction

- **Identity**: navy-and-orange sports palette; dark and light alternating sections.
- **Typography**: bold condensed display type paired with modern body text; strong hierarchy.
- **Feel**: large immersive photography, scroll-in reveal animations, hover effects, smooth transitions.
- **Components**: reusable UI kit (buttons, section headings, badges, placeholder frames, reveal-on-scroll wrapper).
- Gallery: filterable by category, click-to-enlarge viewer; testimonial carousel auto-rotates.
- Mobile: slide-down menu, fully responsive, responsive image cropping with fixed aspect ratios (safe for arbitrary photo shapes).
- Router: lightweight **hash-based routing** (no router dependency).

## Decisions, constraints & rationale

- Stack: Vite + React + **TypeScript** + Tailwind; minimal dependencies (lucide-react only for icons, per `.bolt/prompt`); `@/` path alias.
- **Image system**: single central registry `src/data/images.ts` (45 entries, `{ base, alt }`; currently all Pexels URLs). The `imgSrc()` helper appends Pexels CDN resize/crop params; all 8 call sites route through it (`PhotoFrame`, `PageHero`, homepage directs, gallery). Pages also consume images via `src/data/content.ts`. Spare/unused entries: `coachGym`, `faceStudio`, `faceDuo`.
- **Logo**: deliberately not invented — header/footer show temporary "SJ" monogram with a marked slot awaiting the official logo.
- **Agreed swap plan (awaiting client assets, no code changes made yet)**:
  - Create `public/images/` (public folder does not exist yet); flat folder with logo + photos.
  - Re-point each registry `base` to local paths (`/images/...`), update `alt` text; no entries deleted, no component changes.
  - Adjust `imgSrc()` to skip Pexels params for local paths (~2-line change, inside `images.ts`).
  - Replace monogram with logo in header/footer once file exists.
  - Missing photos simply keep placeholders (per-image all-or-nothing swap). Guidance given: ≥1200px wide, hero images wider than tall.
- **Real contact details live** (single config file consumed site-wide): Phone +91 97908 27923; email stjosephsportsacademy@gmail.com (**inferred**, confirmation pending); St. Joseph School, M.A. Nagar, Padianallur, Redhills, Chennai – 600052; maps link https://maps.app.goo.gl/1Hi8XgjhqsDHUZvb9.
- **Training schedule confirmed** (config single source of truth; contact page, programmes page, footer): Mon–Fri 4:00–6:00 PM all batches/sports; Sat 6:00–8:00 AM; no Sunday classes.
- Form validation is client-side only; no fake backend persistence.
- Site data (programmes, coaches, testimonials, achievements, store categories) lives in central data/config files.

## Open questions & assumptions

- **Awaiting from client**: official logo file (PNG/transparent preferred) and real academy photographs, ideally grouped by usage (hero, basketball, skating, coaches, gallery, achievements, store) — or descriptive filenames for mapping.
- Email address awaiting confirmation of exact spelling.
- Social links still placeholders — awaiting official URLs.
- Full store (catalog, cart, payments), student portal, admin dashboard, DB integrations planned for later phases.
- Age groups and coach profiles remain placeholder content.
- Assumption: WhatsApp is the primary enquiry channel alongside the web form.