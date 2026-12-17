/**
 * All site copy lives here.
 *
 * Sourced from the client research of 17 Dec 2026 (Instagram @kingers_w126_
 * and a public parts listing). Anything not evidenced there is deliberately
 * absent rather than invented — see "Still to confirm" in the README.
 */

/**
 * Unsplash placeholders. Swap `id` for the client's own photography —
 * every image on the site is referenced from this file.
 */
const unsplash = (id, w = 1600, h) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${
    h ? `&h=${h}` : ''
  }&q=80`

export const images = {
  hero: unsplash('photo-1617814076367-b759c7d7e738', 2400, 1400),
  range: {
    sec: unsplash('photo-1583267746897-2cf415887172', 1200, 1500),
    sel: unsplash('photo-1555652736-e92021d28a10', 1200, 1500),
    se: unsplash('photo-1607603750909-408e193868c7', 1200, 1500),
  },
  work: {
    workshop: unsplash('photo-1619642751034-765dfdf7c58e', 1600, 1200),
    parts: unsplash('photo-1530046339160-ce3e530c7d2f', 1600, 1200),
    overhaul: unsplash('photo-1580273916550-e323be2ae537', 1600, 1200),
  },
  chassis: unsplash('photo-1485291571150-772bcfc10da5', 2400, 1100),
  contact: unsplash('photo-1449965408869-eaa3f722e40d', 1600, 1200),
}

export const business = {
  name: 'Kingers W126',
  phoneDisplay: '07500 462000',
  phoneHref: 'tel:+447500462000',
  city: 'Birmingham',
  instagram: '@kingers_w126_',
  instagramHref: 'https://www.instagram.com/kingers_w126_/',
  clubInstagram: '@kingers_w126_club',
  clubInstagramHref: 'https://www.instagram.com/kingers_w126_club/',
}

export const navLinks = [
  { label: 'Workshop', href: '#workshop' },
  { label: 'Parts', href: '#parts' },
  { label: 'Cars', href: '#cars' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

/** The W126 range — what comes through the door. */
export const range = [
  {
    code: '01',
    name: 'SEC Coupé',
    chassis: 'C126',
    spec: '380 · 420 · 500 · 560 SEC',
    note: 'The flagship coupé. Trim, mouldings and interiors are the hard part — we hold them.',
    image: 'sec',
  },
  {
    code: '02',
    name: 'SEL Long Wheelbase',
    chassis: 'V126',
    spec: '280 · 300 · 420 · 500 · 560 SEL',
    note: 'Rear curtains, tables and door cards included. Complete cars come up for sale here too.',
    image: 'sel',
  },
  {
    code: '03',
    name: 'SE Saloon',
    chassis: 'W126',
    spec: '260 · 280 · 300 · 380 · 420 · 500 SE',
    note: 'Daily-driven survivors through to full colour-change overhauls.',
    image: 'se',
  },
]

/** The three sides of the business. */
export const work = [
  {
    index: '01',
    title: 'The Workshop',
    lede: 'Your car treated as our own.',
    body: 'Diagnostics and repair on hard starting, rough running, electrical faults and leaks. Servicing from routine through to major, MOT work, sunroof repair and replacement, suspension and lowering, lights and general fitting. Jobs are often booked weeks ahead.',
    items: ['Repairs & Fault-Finding', 'Servicing & MOT', 'Sunroof Repair', 'Suspension & Lowering'],
    image: 'workshop',
  },
  {
    index: '02',
    title: 'Parts & Breaking',
    lede: 'Breaking every W126 — SE, SEL and SEC.',
    body: 'A large stock of used parts: engines, electrics, complete interiors, body panels and the trim nobody else keeps — mouldings, boomerang trim, side repeaters, air filter caps. Penta and Lorinser wheels sourced and fitted. Parts posted out across the UK.',
    items: ['Engines & Electrics', 'Interiors', 'Body Panels & Trim', 'Penta & Lorinser Wheels'],
    image: 'parts',
  },
  {
    index: '03',
    title: 'Interiors & Full Overhaul',
    lede: 'Velour in, leather out — or the whole car at once.',
    body: 'Interior changes and complete swaps, door panels, rear curtains and glass replacement. Outside: colour-coded bumpers, mouldings, side skirts and mirror covers, vinyl roof removal, chrome to gold, painted inserts, full colour change and complete overhaul.',
    items: ['Leather Re-Trims', 'Colour-Coding', 'Chrome to Gold', 'Full Colour Change'],
    image: 'overhaul',
  },
]

export const stats = [
  { value: 'W126', label: 'Only — Nothing Else' },
  { value: 'All Models', label: 'SE · SEL · SEC Breaking' },
  { value: 'UK-Wide', label: 'Parts Posted Out' },
  { value: 'Birmingham', label: 'Workshop & Collection' },
]

export const partsCategories = [
  {
    name: 'Engines & Drivetrain',
    spec: 'Units and ancillaries from across the range',
    meta: '300 — 560',
  },
  {
    name: 'Electrics',
    spec: 'Looms, modules, switchgear, lighting',
    meta: 'SE · SEL · SEC',
  },
  {
    name: 'Interiors',
    spec: 'Complete interiors, door cards, curtains, glass',
    meta: 'Leather & Velour',
  },
  {
    name: 'Body & Trim',
    spec: 'Panels, mouldings, boomerang trim, side repeaters',
    meta: 'Rare Trim Held',
  },
]

/** Facts about the chassis itself, not claims about the business. */
export const chassisTimeline = [
  {
    year: '1979',
    title: 'The W126 Arrives',
    body: 'Mercedes-Benz replaces the W116 with the most aerodynamic saloon of its generation — the S-Class that defined the decade.',
  },
  {
    year: '1981',
    title: 'The SEC Coupé',
    body: 'The pillarless C126 coupé joins the range, sharing the saloon running gear under a shorter, lower body.',
  },
  {
    year: '1985',
    title: 'The Facelift',
    body: 'Revised engines and bodywork bring the 260, 300, 420 and 560 badges, and the smoothed bumpers and skirts of the later cars.',
  },
  {
    year: '1991',
    title: 'End of the Line',
    body: 'Production closes after twelve years. Every surviving car now depends on specialists and the parts they hold.',
  },
]
