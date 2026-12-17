# Kingers W126 Club

Marketing site for Kingers W126 Club — bespoke engineering, restomods and widebody
conversions for the Mercedes-Benz W126 S-Class chassis.

Dark, full-bleed, high-contrast: matte black (`#0A0A0A`) and charcoal (`#141414`)
grounds, white primary type, muted silver secondary, and a single crimson accent
(`#C8102E`). Wide-tracked uppercase display type (Syncopate) over Inter body copy.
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
  index.css               theme tokens, base layer, .display/.label/.btn-* utilities
  data/content.js         all copy, nav links and image URLs — edit the site from here
  hooks/useReveal.js      one IntersectionObserver for every .reveal element
  hooks/useScrolled.js    drives the transparent → solid nav transition
  components/
    Navbar.jsx            sticky nav, transparent on top, mobile drawer
    Hero.jsx              100svh hero with layered scrims
    Lineup.jsx            "The Lineup" — three signature builds
    Services.jsx          alternating 50/50 engineering rows
    StatBar.jsx           four-up stat strip
    Shop.jsx              parts categories
    Heritage.jsx          full-bleed banner plus timeline
    Contact.jsx           commission enquiry form
    Footer.jsx            newsletter, link columns, socials
    Figure.jsx            image with hover zoom, tone grading, load fallback
    Logo.jsx              crown + wordmark lockup
    SectionHeading.jsx    shared eyebrow/title/rule/lede block
    SocialIcons.jsx       hand-drawn brand marks (lucide dropped its brand set)
```

## Things to swap before launch

- **Photography.** Every image is an Unsplash placeholder of a modern car, referenced
  in one place — the `images` object at the top of `src/data/content.js`. Replace the
  ids (or the whole helper) with real W126 photography. `Figure`'s `tone` prop
  (`default` | `flat` | `heavy`) grades a shot that arrives too warm or too bright.
- **Forms.** The commission enquiry and newsletter forms validate and show a
  confirmation state in the browser, but post nowhere — wire them to a form endpoint
  or CRM.
- **Contact details.** Address, phone and email in `src/components/Contact.jsx` are
  placeholders, as are the build specs, heritage dates and parts counts in
  `src/data/content.js`.
- **Links.** "Shop", footer links and "View Specs" all point at the enquiry section
  until real pages exist.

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
