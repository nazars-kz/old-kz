# Design analysis: K&Z Design (service, industry and platform pages)

Sources (`design/`, standalone HTML prototypes with fonts and images inlined as base64):

| File                                     | Page                                     | Page type     |
| ---------------------------------------- | ---------------------------------------- | ------------- |
| `design/templates/saas.html`             | SaaS UI/UX Design Agency                 | Platform page |
| `design/templates/healthcare.html`       | Healthcare UI/UX Design Agency           | Industry page |
| `design/templates/product-redesign.html` | Product Redesign for SaaS & B2B Products | Service page  |

Design language: English. Viewports: one responsive file per page (breakpoints 1100 / 900 /
720 px, fluid type with `clamp()`), checked at 1440 and 390.
The prototypes link to `home.html`, `/services`, `/industries`, `/platforms`, `/cases`,
`/about-us`, `/contact-us` and legal pages: none of those are designed in this set.

## Pages

| #   | Page                                                | Proposed path                | Parent     | Source                | Notes                                                                                                                                     |
| --- | --------------------------------------------------- | ---------------------------- | ---------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | SaaS & web apps                                     | `/platforms/saas`            | Platforms  | saas.html             | template for all platforms (SaaS, Mobile apps, Websites)                                                                                  |
| 2   | Healthcare                                          | `/industries/healthcare`     | Industries | healthcare.html       | template for all industries (11 listed: Healthcare, Logistics, Fintech, HR, AI, Energy, Sales, Proptech, Social, Marketing, Retail, Web3) |
| 3   | Product redesign                                    | `/services/product-redesign` | Services   | product-redesign.html | template for all services (5 listed: Product redesign, Pre-launch, UX audit, Design systems, Team extension)                              |
| —   | Home, list pages, cases, about, contact, legal, 404 | —                            | —          | not designed          | links exist in header/footer                                                                                                              |

## Sections per page

Shared building blocks (same markup and classes on all three pages):

- **Hero** (`i-hero`): breadcrumb (parent / page, serif 26px), H1 in 2 lines with italic accent word
  (serif 86px → 44px), lead (21px), 2 buttons (solid + outline), "Led by the partners" with 2
  avatars, and a full-width animated canvas band. The canvas differs per page type: SaaS = drifting
  data lines with an orange growth curve; Healthcare = "pulse" threads that react to the pointer;
  Redesign = tangled lines on the left combed into order on the right.
- **Case studies** (`i-cases`): section head (label + H2 + aside text + "Explore all projects"
  link), a sample note line, 4–5 alternating rows: image (link) + tag line (mono: number ·
  category · type · platform), case name (serif 49px), facts list (What we did / Problem solved /
  Result; Result can be highlighted), "View case study" link. Same cases repeat across pages
  (Signal Sigma, PrintBuy, HR Hub on 2 pages each).
- **Numbered columns** (`i-pains` / `s-signs` / `i-spec`): label + H2, 3–6 items (number, serif
  title, text) with thin vertical dividers. Specifics variant has a lead paragraph on the left.
- **Index rows** (`a1-rows`): number, serif title (32px), text, arrow; whole row is a link.
  Used for "What we design" / "Expertise".
- **Process**: vertical line with numbered steps (orange dots); on SaaS a "Where is your product
  now?" switcher (3 cards) swaps steps 1–2; on Redesign a 7-step sticky line where the step under
  the reading line becomes active.
- **Formats** (Redesign only): 3 option cards.
- **Link cards** (`i-cards`, 2/3/4/5 columns): serif title, short text, arrow. Used for Services,
  Platforms, "Other …", "Explore".
- **Icon tiles** (`i-tiles`): 12 industries with outline icons, 4 columns, arrow.
- **Reviews** (`i-rev`): head with Clutch badge ("Top UX Company 2023–2026", 5.0 from 59 reviews),
  large serif quote with emphasised words, author (photo, name, role), case card, counter 01/03,
  prev/next, autoplay ring, swipe, keyboard arrows.
- **FAQ** (`i-faq`): lead (label, H2, "Ask your question" link) + 4 accordion items (`details`),
  first open.
- **CTA "Let's talk"** (`i-cta`): label, H2, 3 facts with check marks, button + "We'll get back to
  you within 24 hours", 2 partner photos with name and role.

Order per page:

1. **SaaS**: Hero · Cases (4) · Typical problems (5 columns) · Expertise (4 rows) · Platform
   specifics (lead + 3) · Services (5 cards) · Process with stage switcher (3 stages, 6 steps) ·
   Industries (12 tiles) · Reviews (3) · FAQ (4) · CTA · Other platforms (2 cards).
2. **Healthcare**: Hero · Cases (4) · Typical problems (5) · Industry specifics (3) · Reviews ·
   What we design (4 rows) · FAQ (4) · CTA · Explore (services, platforms, other industries: 8 cards).
3. **Product redesign**: Hero · Cases (5) · Signs it's time (6) · What it includes (6) · Process (7
   steps) · Formats (3) · Reviews · Platforms (3 cards) · Industries (tiles) · FAQ (4) · CTA ·
   Other services (4 cards).

## Component inventory

| Component            | Layer     | Variants / sizes                                                 | Appears on                 | Notes                                                                    |
| -------------------- | --------- | ---------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------ |
| Button               | primitive | solid (ink 7% bg), line (1px outline) · with arrow               | hero, CTA (all pages)      | radius 6px, 16px/500, magnetic on pointer                                |
| TextLink             | primitive | with arrow                                                       | ~10 per page               | arrow nudges on hover                                                    |
| Label (eyebrow)      | primitive | default (orange square + 13px/500 muted)                         | every section              |                                                                          |
| MonoText             | primitive | number, tag line, caption                                        | everywhere                 | Inter 13px muted (mono font defined but overridden to Inter)             |
| Heading              | primitive | h1 display, h2 section, h3 card (49 / 32 / 29 / 26 / 22px serif) | everywhere                 | Nib Pro 300, italic accent via `em`                                      |
| Arrow icon           | primitive | 1.6 / 1.8 stroke                                                 | links, cards, rows, tiles  |                                                                          |
| SectionHeader        | pattern   | plain, with aside (text + link), with lead                       | 30+ sections               | label + H2 (+ aside)                                                     |
| NumberedItem         | pattern   | column, specifics, sign                                          | 4 sections                 | number + serif title + text                                              |
| IndexRow             | pattern   | —                                                                | Expertise / What we design | link row                                                                 |
| LinkCard             | pattern   | 2–5 per row                                                      | 6 sections                 | serif title + text + arrow                                               |
| IconTile             | pattern   | —                                                                | Industries                 | icon + label + arrow                                                     |
| CaseRow              | pattern   | image left/right                                                 | Cases                      | facts list, highlighted result                                           |
| ProcessLine + Step   | pattern   | static, with stage switcher, sticky active                       | Process                    |                                                                          |
| ReviewSlider + Quote | pattern   | —                                                                | Reviews                    | client component                                                         |
| Accordion item       | pattern   | —                                                                | FAQ                        | native `details`                                                         |
| PartnerCard          | pattern   | photo + name + role; avatars pair                                | Hero, CTA                  |                                                                          |
| ClutchBadge          | pattern   | —                                                                | Reviews                    |                                                                          |
| Header               | layout    | —                                                                | all                        | logo, 4 links, "Let's talk"; **no mobile menu** (links hidden < 900px)   |
| Footer               | layout    | dark                                                             | all                        | brand line, about, Studio links, Elsewhere (socials), email, legal links |

## Design tokens (candidates)

### Colors

| Value                       | Where used                                      | Proposed role                      |
| --------------------------- | ----------------------------------------------- | ---------------------------------- |
| #FFFFFF                     | page                                            | background                         |
| #14171C                     | text, footer bg                                 | foreground / inverse bg            |
| rgba(20,23,28,.56)          | secondary text                                  | muted foreground                   |
| rgba(20,23,28,.07)          | solid button bg                                 | subtle                             |
| #E4E4E4 / rgba(20,23,28,.1) | thin lines                                      | border                             |
| #F6F5F2                     | process band (soft gradient)                    | soft surface                       |
| #FC814A / #E5622A           | label square, numbers, dots, growth line, stars | accent / accent-strong             |
| rgba(255,255,255,.86 / .6)  | footer text                                     | inverse foreground / inverse muted |

### Typography (fluid between 390 and 1440)

| Style                                                                                            | Family  | Weight | Size desktop / mobile | Line height | Letter spacing | Where                             |
| ------------------------------------------------------------------------------------------------ | ------- | ------ | --------------------- | ----------- | -------------- | --------------------------------- |
| display                                                                                          | Nib Pro | 300    | 86 / 44               | 1.0         | -0.025em       | H1                                |
| h2                                                                                               | Nib Pro | 300    | 48 / 32               | 1.06        | -0.025em       | section titles                    |
| case-title                                                                                       | Nib Pro | 300    | 49 / 32               | 1.02        | -0.025em       | case name                         |
| quote                                                                                            | Nib Pro | 300    | 46 / 28               | 1.14        | -0.025em       | reviews                           |
| h3-lg                                                                                            | Nib Pro | 300    | 32 / 24               | 1.08        | -0.03em        | index rows, footer brand line     |
| h3                                                                                               | Nib Pro | 300    | 29 / 24               | 1.06        | -0.025em       | columns                           |
| h3-sm                                                                                            | Nib Pro | 300    | 27 / 22               | 1.15        | -0.025em       | FAQ, cards (26/22), crumb (26/20) |
| lead                                                                                             | Inter   | 400    | 21 / 19               | 1.45        | -0.012em       | hero lead                         |
| body                                                                                             | Inter   | 400    | 15.5 / 15             | 1.6         | 0              | texts                             |
| small                                                                                            | Inter   | 400    | 15                    | 1.5         | 0              | card text, facts                  |
| ui                                                                                               | Inter   | 500    | 16 / 15               | normal      | -0.005em       | buttons, links, nav               |
| label                                                                                            | Inter   | 500    | 13                    | 1           | 0              | eyebrows                          |
| mono                                                                                             | Inter   | 400    | 13                    | 1.2         | 0              | numbers, tags                     |
| Fonts embedded: Nib Pro (300, 300 italic, 400, 400 italic, 600; **commercial font**), Newsreader |
| (fallback), Inter 400/500, Google Sans Flex and JetBrains Mono (embedded but not visible).       |

### Layout

Container: max 1600px content, side padding clamp(24px, 3.9vw, 72px) (56px at 1440).
Section spacing: clamp(128px, 14vw, 240px) top on desktop, 128px mobile. Radii 6px (buttons), 8 / 12px.
Thin 1px lines everywhere. Breakpoints: 1100, 900, 720.

## Content model

| Content                                           | Where                       | Proposed model                                                 | Certain? |
| ------------------------------------------------- | --------------------------- | -------------------------------------------------------------- | -------- |
| Platform pages (SaaS, Mobile, Websites)           | /platforms/*                | collection "Platforms", one template                           | ask      |
| Industry pages (12)                               | /industries/*               | collection "Industries", one template                          | ask      |
| Service pages (5)                                 | /services/*                 | collection "Services", one template                            | ask      |
| Case studies                                      | Cases block on every page   | collection "Cases" (picked per page); detail page not designed | ask      |
| Reviews                                           | Reviews block on every page | collection "Reviews" (picked per page) or shared list          | ask      |
| Partners (2 people)                               | Hero, CTA                   | global "Studio" (partners, Clutch rating, CTA facts)           | yes      |
| Header links, footer, email, socials, legal links | all pages                   | global                                                         | yes      |
| FAQ, problems, specifics, process                 | per page                    | list fields of each page                                       | yes      |

## Forms

None in the designs. Every "Let's talk / Discuss your project" goes to `#talk` (CTA block) whose
button links to `#`. A contact form or a booking link (Calendly etc.) is needed: ask.

## Motion & interactions

| Page / element                         | Trigger                                | What changes                                                                                        | Duration · easing                 | Repeats                | Built?             |
| -------------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------- | ---------------------- | ------------------ |
| Page                                   | load (after fonts)                     | crumb, H1 lines (mask rise), lead, buttons, partners fade/rise with per-item delay (--t 200–1250ms) | ~900ms · cubic-bezier(.16,1,.3,1) | once                   |                    |
| Hero canvas                            | always while visible                   | SaaS growth lines / Healthcare pulse (pointer lifts threads) / Redesign tangle → order              | rAF                               | loop                   |                    |
| Section H2                             | scroll into view                       | split into lines, each line rises from a mask                                                       | ~900ms · .16,1,.3,1 · stagger     | once                   |                    |
| `data-rv` blocks, list items           | scroll into view                       | fade + rise, list items one by one; photos clip reveal                                              | ~800ms · stagger                  | once                   |                    |
| Buttons (`data-mag`)                   | pointer near                           | drift toward cursor, spring back                                                                    | smoothed                          | —                      |                    |
| Buttons / links / cards / rows / tiles | hover                                  | bg/line change, arrow nudges right                                                                  | ~300ms                            | —                      |                    |
| Case image                             | hover                                  | soft wave (SVG displacement)                                                                        | 900ms                             | —                      |                    |
| Process stage cards (SaaS)             | click / arrows                         | swaps steps 1–2                                                                                     | —                                 | —                      |                    |
| Process (Redesign)                     | scroll                                 | step under reading line becomes active                                                              | —                                 | —                      |                    |
| Reviews                                | autoplay 10s, prev/next, swipe, arrows | quote words fade in, ring progress                                                                  | —                                 | loop (pauses on hover) |                    |
| FAQ                                    | click                                  | opens/closes answer, plus → minus                                                                   | —                                 | —                      |                    |
| Smooth scroll                          | wheel                                  | Lenis (from CDN)                                                                                    | lerp .085                         | —                      | drop (CDN, weight) |
| All                                    | prefers-reduced-motion                 | animations off                                                                                      | —                                 | —                      |                    |

## Third-party

- Lenis from cdn.jsdelivr.net (will be replaced by native scroll or a small local helper).
- Clutch logo/rating (static, no widget).

## Gaps and assumptions

- No mobile menu: nav links disappear below 900px. Proposed: a burger menu in the same style.
- Home, list pages (Services, Industries, Platforms, Cases), case detail, About, Contact,
  Insights, legal pages, 404 are not designed.
- Placeholder texts: "Result to confirm with the team.", "Signal Sigma results are from the published
  case. Other case details… are sample copy for review." (review note, not for the live site).
- One review image is broken in the prototype (case picture).
- Font licence for Nib Pro must be confirmed for web use.

## Open questions

1. Template pages for all services / industries / platforms, added in the admin?
2. Cases and reviews as shared lists picked per page? Case detail pages exist elsewhere?
3. What should "Let's talk" do: contact form, booking link, email?
4. What about the pages that are not designed (home, about, lists, legal)? Existing site?
5. Nib Pro web licence.
6. Languages, team, database, domain.
