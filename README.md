# Kingers W126

Marketing site for Kingers W126 — a Birmingham workshop dealing in one car, the
Mercedes-Benz W126 S-Class: repairs, servicing and MOT work, sunroofs, interiors,
colour-coding and full overhauls, plus a large used-parts operation breaking every
model in the range and posting UK-wide.

Copy is drawn from the client research of 17 Dec 2026 (Instagram `@kingers_w126_`
and a public parts listing). Anything that research did not evidence is left out
rather than invented — the open questions are listed below.

Dark, full-bleed, high-contrast: matte black (`#0A0A0A`) and charcoal (`#141414`)
grounds, white primary type, muted silver secondary, and a single crimson accent
(`#C8102E`). Wide-tracked uppercase display type set in DIN throughout.
No rounded corners anywhere, and every section fades in on scroll.

## Stack

- **Vite** + **React 19**
- **Tailwind CSS v4** (`@tailwindcss/vite`, theme tokens in `src/index.css`)
- **DIN**, self-hosted from `public/fonts` — see the licence note below
- **lucide-react** for icons
- **oxlint** for linting

## Commands

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run preview
```

```bash
npm run lint
```

## Structure

```
src/
  App.jsx                 section order for the single page
  index.css               DIN @font-face, theme tokens, .display/.label/.btn-* utilities
  data/content.js         all copy, contact details and image URLs — edit the site from here
  hooks/useReveal.js      one IntersectionObserver for every .reveal element
  hooks/useScrolled.js    drives the transparent → solid nav transition
  components/
    Navbar.jsx            hamburger left, centred logo, call + Instagram right;
                          full-screen menu at every width
    Hero.jsx              100svh hero with layered scrims
    Lineup.jsx            "The Range" — SEC, SEL and SE cards
    Services.jsx          workshop / parts / overhaul split rows
    StatBar.jsx           four-up stat strip
    Shop.jsx              used-parts categories
    CarsForSale.jsx       complete-cars band
    Heritage.jsx          about the business, then the W126 chassis timeline
    Contact.jsx           click-to-call plus enquiry form
    Footer.jsx            phone, link columns, Instagram
    Figure.jsx            image with hover zoom, tone grading, load fallback
    Logo.jsx              crown + wordmark lockup
    SectionHeading.jsx    shared eyebrow/title/rule/lede block
    SocialIcons.jsx       hand-drawn Instagram mark (lucide dropped its brand set)
```

## Still to confirm with the client

The research flagged these as unknown, so the site does not state them. Each needs
an answer before launch:

- **Exact workshop address**, and whether customers can turn up or it is by
  appointment only. The site currently says "Birmingham — collection and viewing
  by arrangement".
- **Opening hours** — omitted entirely rather than guessed.
- **Email and WhatsApp** — only the phone number and Instagram are published.
- **Delivery terms**: UK only or international, and postage pricing. The site says
  "posted UK-wide", which the research supports.
- **"Thousands of parts in stock"** is the client's own public wording and is used
  as the parts heading — worth confirming before launch. The second half of that
  line ("if we haven't got it, we know where it is") is *not* used, per the
  research note to verify first.
- **Cars for sale**: current stock and prices. The band points at the phone and
  Instagram instead of listing cars.
- **Testimonials and reviews** — none are published, as none were verified.

## Things to swap before launch

- **Photography.** Every image is an Unsplash placeholder of a modern car, and none
  of them is a W126. The client has 800+ photographs of real cars on Instagram;
  those should replace these. All URLs sit in the `images` object at the top of
  `src/data/content.js`. `Figure`'s `tone` prop (`default` | `flat` | `heavy`)
  grades a shot that arrives too warm or too bright.
- **Forms.** The enquiry form validates and shows a confirmation, but posts
  nowhere — wire it to Netlify Forms or an inbox. The phone number is a real
  `tel:` link and works today.
- **Owner's name.** The About copy uses "Manprit" only, not the full name from the
  research.

## Typeface

The whole site is set in DIN, self-hosted as woff2 in `public/fonts` and declared
at the top of `src/index.css` (400 / 500 / 700 / 900). The logo is artwork, not
live type, so it is unaffected.

**Licence:** the supplied files came from fontlot.com marked *"Free for Personal
Use"*. FF DIN is a commercial Monotype typeface, so a web licence is needed before
this goes live commercially. Swapping in licensed woff2 files under the same four
names in `public/fonts` requires no code change.

## Brand assets

`public/kingers-logo.png` (white lockup) and `public/kingers-crown.png` (crown mark,
used as the favicon) were extracted from the supplied logo artwork. Vector versions
would be sharper on large displays if they can be sourced.
