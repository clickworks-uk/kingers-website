/**
 * Unsplash placeholders. Swap `id` for client photography when it lands —
 * every image on the site is referenced from this file.
 */
const unsplash = (id, w = 1600, h) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${
    h ? `&h=${h}` : ''
  }&q=80`

export const images = {
  hero: unsplash('photo-1617814076367-b759c7d7e738', 2400, 1400),
  builds: {
    k560: unsplash('photo-1583267746897-2cf415887172', 1200, 1500),
    k500: unsplash('photo-1555652736-e92021d28a10', 1200, 1500),
    k420: unsplash('photo-1607603750909-408e193868c7', 1200, 1500),
  },
  services: {
    powertrain: unsplash('photo-1619642751034-765dfdf7c58e', 1600, 1200),
    exterior: unsplash('photo-1580273916550-e323be2ae537', 1600, 1200),
    interior: unsplash('photo-1449965408869-eaa3f722e40d', 1600, 1200),
  },
  heritage: unsplash('photo-1485291571150-772bcfc10da5', 2400, 1100),
  commission: unsplash('photo-1530046339160-ce3e530c7d2f', 1600, 1200),
}

export const navLinks = [
  { label: 'The Builds', href: '#builds' },
  { label: 'Bespoke', href: '#bespoke' },
  { label: 'Shop', href: '#shop' },
  { label: 'Heritage', href: '#heritage' },
  { label: 'Contact', href: '#contact' },
]

export const builds = [
  {
    code: '01',
    name: 'K-560 SEC Widebody',
    chassis: 'C126 Coupé',
    spec: '5.6L V8 • 420 HP • Forged Monoblock Wheels',
    note: 'Full carbon widebody arches, 60 mm track increase, hand-built 6.0 top-end.',
    image: 'k560',
  },
  {
    code: '02',
    name: 'K-500 SEL Restomod',
    chassis: 'V126 Long Wheelbase',
    spec: '5.0L V8 • 365 HP • Air Suspension',
    note: 'Bare-shell restoration, modern drivetrain electronics, concours paintwork.',
    image: 'k500',
  },
  {
    code: '03',
    name: 'K-420 Track Edition',
    chassis: 'W126 Saloon',
    spec: '4.2L V8 • 340 HP • Stripped Chassis',
    note: 'Seam-welded shell, coilover conversion, titanium exhaust, roll structure.',
    image: 'k420',
  },
]

export const services = [
  {
    index: '01',
    title: 'Powertrain & Performance',
    lede: 'Every engine leaves the bench signed by the technician who built it.',
    body: 'Complete M117 and M119 rebuilds to AMG specification, bespoke camshaft profiles, standalone engine management, and hand-formed stainless exhaust systems tuned on our in-house dyno.',
    items: ['Engine Rebuilds', 'AMG-Spec Tuning', 'Custom Stainless Exhaust', 'Dyno Development'],
    image: 'powertrain',
  },
  {
    index: '02',
    title: 'Exterior & Aero',
    lede: 'The silhouette stays Sindelfingen. The stance does not.',
    body: 'Widebody conversions in pre-preg carbon and hand-laid composite, period-correct monoblock wheels in bespoke sizing, and coilover or air suspension engineering that drops the chassis without breaking its geometry.',
    items: ['Widebody Conversions', 'Coilover & Air Suspension', 'Monoblock Wheels', 'Deep Gloss Paintwork'],
    image: 'exterior',
  },
  {
    index: '03',
    title: 'Interior Atelier',
    lede: 'Four hundred hours of hand-stitching, under one roof.',
    body: 'Full leather re-trims in Nappa or semi-aniline hide, Alcantara headliners, bespoke instrument graphics, and discreet modern audio and connectivity hidden entirely behind original trim.',
    items: ['Hand-Stitched Leather', 'Alcantara Headliners', 'Bespoke Instrumentation', 'Concealed Audio'],
    image: 'interior',
  },
]

export const stats = [
  { value: '100%', label: 'Hand-Built' },
  { value: '40+', label: 'Years of Heritage' },
  { value: 'Bespoke', label: 'Aero Kits' },
  { value: 'Worldwide', label: 'Shipping' },
]

export const shopCategories = [
  {
    name: 'Aero & Body',
    spec: 'Carbon front lips, arch kits, rear valances',
    count: '24 Parts',
  },
  {
    name: 'Wheels',
    spec: 'Forged monoblock 17–19" in bespoke offsets',
    count: '12 Sets',
  },
  {
    name: 'Interior',
    spec: 'Trim kits, pedal sets, steering wheels',
    count: '31 Parts',
  },
  {
    name: 'Performance',
    spec: 'Exhaust systems, suspension, cooling',
    count: '18 Parts',
  },
]

export const heritage = [
  {
    year: '1979',
    title: 'The Chassis Arrives',
    body: 'The W126 S-Class enters production — the most aerodynamically advanced saloon of its generation, and the benchmark we still build to.',
  },
  {
    year: '1991',
    title: 'The Last Coupé',
    body: 'Production of the C126 SEC ends after twelve years. 74,060 coupés built. Every one of them now irreplaceable.',
  },
  {
    year: '2009',
    title: 'Kingers Founded',
    body: 'A two-bay workshop, one 500 SEC shell, and a conviction that the chassis deserved more than preservation.',
  },
  {
    year: 'Today',
    title: 'The Club',
    body: 'Commissions delivered to fourteen countries, each one documented, numbered, and built entirely in-house.',
  },
]
