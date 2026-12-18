# Kingers W126 Club

Site for the Kingers W126 Club — Mercedes-Benz W126 enthusiasts and specialists
in the West Midlands. Servicing, repairs, interiors and full overhauls, a large
used-parts operation breaking every model in the range, and the club around it.

Structure and styling follow the client's design mock: deep navy ground
(`#050B16` / `#0A1628`), Mercedes-blue accent (`#2F80ED`), rounded cards and
pill buttons, a five-up feature strip under the hero, then About, Services,
Gallery, Events, Parts, a membership band and Contact.

Copy is drawn from the client research of 17 Dec 2026 (Instagram
`@kingers_w126_` and a public parts listing). Anything neither that research
nor the mock evidenced is left out rather than invented.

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
  index.css               DIN @font-face, navy theme tokens, card/button utilities
  data/content.js         all copy, contact details and image URLs
  hooks/useReveal.js      one IntersectionObserver for every .reveal element
  hooks/useScrolled.js    drives the nav background on scroll
  components/
    Navbar.jsx            logo, horizontal links, socials, Join The Club
    Hero.jsx              centred lockup, side kickers, call to action
    FeatureRow.jsx        five-up icon strip
    About.jsx             two images, copy and pull quote
    ServicesGrid.jsx      six service cards
    Gallery.jsx           scrolling image rail with arrow controls
    Events.jsx            meets list — dates render TBC until confirmed
    Parts.jsx             used-parts categories
    JoinBand.jsx          membership call to action
    Contact.jsx           click-to-call plus enquiry form
    Footer.jsx            lockup, links, socials, contact details
    Figure.jsx            image with hover zoom, tone grading, load fallback
    Logo.jsx              crown wordmark
    SocialIcons.jsx       hand-drawn brand marks (lucide dropped its brand set)
```

## Differences from the mock

- **Logo.** The mock shows a three-pointed-star lockup with a serif wordmark.
  The site uses the crown lockup the client supplied, since that is the artwork
  we hold — and a Mercedes-Benz star carries trademark considerations for a
  club. Swap `public/kingers-logo.png` if they have the other mark.
- **Headings** are set in DIN, per the client's instruction that everything but
  the logo use it. The mock's headings are a serif; adding one would mean a
  second licensed family.
- **Events** in the mock carry specific dates (12 Apr, 24 May, 14 Jun). None
  were evidenced, so each entry renders "TBC" until the club supplies real
  dates — set `date: { day, month }` in `events` in `src/data/content.js`.
- **Facebook and YouTube** icons point at the club Instagram, as no accounts on
  those platforms were found.

## Still to confirm with the client

The research flagged these as unknown, so the site does not state them. Each needs
an answer before launch:

- **Exact workshop address**, and whether customers can turn up or it is by
  appointment only. The site currently says "Birmingham — collection and viewing
  by arrangement".
- **Opening hours** — omitted entirely rather than guessed.
- **Email.** `info@kingersw126club.co.uk` is published because the client's mock
  shows it — confirm the mailbox exists before launch.
- **WhatsApp** — not published, as the number was not confirmed.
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
