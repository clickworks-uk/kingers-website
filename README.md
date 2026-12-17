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

## Brand assets

`public/kingers-logo.png` (white lockup) and `public/kingers-crown.png` (crown mark,
used as the favicon) were extracted from the supplied logo artwork. Vector versions
would be sharper on large displays if they can be sourced.
