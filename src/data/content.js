/**
 * All site copy lives here.
 *
 * Business facts come from the client research of 17 Dec 2026 (Instagram
 * @kingers_w126_ and a public parts listing). Structure follows the client's
 * design mock. Anything neither source evidenced is marked in the README
 * rather than invented.
 */

const unsplash = (id, w = 1600, h) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}${
    h ? `&h=${h}` : ''
  }&q=80`

export const images = {
  hero: unsplash('photo-1617814076367-b759c7d7e738', 2400, 1400),
  aboutDetail: unsplash('photo-1583267746897-2cf415887172', 1200, 1400),
  aboutStar: unsplash('photo-1606664515524-ed2f786a0bd6', 1200, 900),
  events: unsplash('photo-1485291571150-772bcfc10da5', 1600, 1200),
  contact: unsplash('photo-1530046339160-ce3e530c7d2f', 1600, 1200),
  gallery: [
    unsplash('photo-1555652736-e92021d28a10', 900, 700),
    unsplash('photo-1607603750909-408e193868c7', 900, 700),
    unsplash('photo-1449965408869-eaa3f722e40d', 900, 700),
    unsplash('photo-1580273916550-e323be2ae537', 900, 700),
    unsplash('photo-1619642751034-765dfdf7c58e', 900, 700),
    unsplash('photo-1530046339160-ce3e530c7d2f', 900, 700),
  ],
}

export const business = {
  name: 'Kingers W126 Club',
  tagline: 'Enthusiasts & Specialists',
  region: 'West Midlands',
  phoneDisplay: '07500 462 000',
  phoneHref: 'tel:+447500462000',
  email: 'info@kingersw126club.co.uk',
  city: 'Birmingham',
  instagram: '@kingers_w126_',
  instagramHref: 'https://www.instagram.com/kingers_w126_/',
  clubInstagram: '@kingers_w126_club',
  clubInstagramHref: 'https://www.instagram.com/kingers_w126_club/',
}

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Events', href: '#events' },
  { label: 'Parts', href: '#parts' },
  { label: 'Contact', href: '#contact' },
]

/** The five-up strip beneath the hero. */
export const features = [
  {
    icon: 'community',
    title: 'Meet the Community',
    body: 'Join a group of W126 owners and enthusiasts across the Midlands.',
  },
  {
    icon: 'support',
    title: 'Expert Support',
    body: 'Advice from people who work on these cars every day.',
  },
  {
    icon: 'parts',
    title: 'Parts & Repairs',
    body: 'Used parts from every model, and a workshop that fits them.',
  },
  {
    icon: 'events',
    title: 'Meets & Shows',
    body: 'Local meets, shows and club gatherings through the year.',
  },
  {
    icon: 'benefits',
    title: 'One Model Only',
    body: 'W126 and nothing else — SE, SEL and SEC.',
  },
]

/** "What We Offer" — six cards, all evidenced by the research. */
export const services = [
  {
    icon: 'wrench',
    title: 'Servicing & MOT',
    body: 'Routine through to major servicing, plus MOT work.',
  },
  {
    icon: 'engine',
    title: 'Repairs & Diagnostics',
    body: 'Hard starting, rough running, electrical faults and leaks.',
  },
  {
    icon: 'box',
    title: 'Used & Rare Parts',
    body: 'Engines, electrics, interiors, panels and the trim nobody keeps.',
  },
  {
    icon: 'restore',
    title: 'Full Overhauls',
    body: 'Colour changes, interior swaps and complete rebuilds.',
  },
  {
    icon: 'sunroof',
    title: 'Sunroofs & Interiors',
    body: 'Sunroof repair, leather re-trims, door cards, curtains and glass.',
  },
  {
    icon: 'handshake',
    title: 'Buying & Selling',
    body: 'Complete cars come up through the workshop from time to time.',
  },
]

export const about = {
  eyebrow: 'About Us',
  title: 'The Kingers W126 Club',
  body: [
    'We are a group of Mercedes-Benz W126 owners, enthusiasts and specialists based in the West Midlands.',
    'The workshop deals in one car and one car only — repairs, servicing, interiors and full overhauls, alongside a yard of used parts from every model in the range. The club is the people around it.',
  ],
  quote: 'We only deal with W126.',
}

/**
 * Event dates are NOT confirmed — the research found none. These render as
 * "Date TBC" until the client supplies real ones.
 */
export const events = [
  { title: 'Club Meet', place: 'West Midlands', date: null },
  { title: 'Classic Car Show', place: 'To be announced', date: null },
  { title: 'Annual Gathering', place: 'West Midlands', date: null },
]

export const partsCategories = [
  { name: 'Engines & Drivetrain', spec: 'Units and ancillaries across the range', meta: '300 — 560' },
  { name: 'Electrics', spec: 'Looms, modules, switchgear, lighting', meta: 'SE · SEL · SEC' },
  { name: 'Interiors', spec: 'Complete interiors, door cards, curtains, glass', meta: 'Leather & Velour' },
  { name: 'Body & Trim', spec: 'Panels, mouldings, boomerang trim, side repeaters', meta: 'Rare Trim Held' },
]
