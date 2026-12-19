/**
 * All site content in one file, so nobody needs to edit page code to update it.
 * "guess" fields mark placeholder details.
 */
import facadeDusk from '../assets/photos/facade-dusk.jpg'
import islandRoom from '../assets/photos/island-room.jpg'
import islandStair from '../assets/photos/island-stair.jpg'
import islandWaterfall from '../assets/photos/island-waterfall.jpg'
// Clean cover artworks (no poster text), from 'events posts/clean'
import monkeyMind from '../assets/photos/cover-monkey-mind.jpg'
import openingNight from '../assets/photos/opening-night.jpg'
import posterHawaii from '../assets/photos/cover-hawaii.jpg'
import posterIsland from '../assets/photos/cover-island-factory.jpg'
import posterPele from '../assets/photos/cover-pele.jpg'
import posterSkin from '../assets/photos/cover-skin-factory2.jpg'
import skinFace from '../assets/photos/skin-face.jpg'
import skinPink from '../assets/photos/skin-pink.jpg'
import warholMachines from '../assets/photos/warhol-machines.jpg'
import warholSelf from '../assets/photos/warhol-selfportraits.jpg'

export const place = {
  name: 'A Fábrica de Prazeres',
  tagline: 'Art lab and venue in a former tannery',
  address: ['Estrada das Eiras 114', '9370-620 Prazeres, Calheta', 'Madeira, Portugal'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=A+F%C3%A1brica+de+Prazeres+Estrada+das+Eiras+114+Prazeres',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100092522050924',
  price: 5,
  groupPrice: { perPerson: 4, from: 10, guess: true },
  /** Opening days (0 = Sunday … 6 = Saturday) and hours. */
  /** Fallback when a show doesn't set its own days. Wed–Sun like the posters ⚠ placeholder. */
  openDays: [3, 4, 5, 6, 0],
  opens: '11:00',
  closes: '19:00',
  /** Home hero = photo (opening night: people, Warhol prints, tanning drums); dusk = Visit block. */
  heroImages: { day: openingNight, dusk: facadeDusk },
  /** ⚠ PLACEHOLDERS: the factory publishes no email or phone. The .example address can never
   * reach a real inbox; swap both for real ones before launch. */
  contact: { email: 'hello@fabricadeprazeres.example', phone: '+351 000 000 000' },
}

/** One exhibition inside a show. Most openings put two exhibitions in the halls for one ticket. */
export type Part = { title: string; artist: string; text: string; tba?: boolean }
export type Photo = { src: string; alt: string }

export type Show = {
  id: string
  /** Short title for cards. */
  title: string
  artist: string
  start: string // ISO date
  end: string
  poster: string
  blurb: string
  /** Short description for the Home feature, written to stay within about 4 lines */
  summary?: string
  parts: Part[]
  gallery: Photo[]
  /** A line about the opening day. */
  opening?: string
  /** Entry price in euros; 0 = free. Defaults to place.price. */
  price?: number
  /** Opening days for this show, if different from the default (0 = Sunday). */
  openDays?: number[]
  hours?: [string, string]
  /** Where it happened, if not only at the factory (e.g. a festival). */
  festival?: string
  guessEnd?: boolean
}

/** Newest first. */
export const shows: Show[] = [
  {
    id: 'monkey-mind',
    title: 'Monkey mind',
    artist: 'David Gunderlach',
    start: '2027-01-07',
    end: '2027-03-28',
    guessEnd: true,
    openDays: [3, 4, 5, 6, 0], // the poster says WED – SUN, 11:00–19:00
    poster: monkeyMind,
    blurb: 'New paintings by David Gunderlach. The monkey is already waiting.',
    summary: 'New paintings on industrial plastic foil instead of canvas: loud colour, scribbled words, faces with too many teeth. Planned on a studio visit in Berlin. Plus a second exhibition, still to be announced, with one ticket for both.',
    opening: 'Thursday 7 January 2027, 11:00–19:00. Free entry all day.',
    parts: [
      {
        title: 'Monkey mind',
        artist: 'David Gunderlach',
        text: 'A solo show the team started planning with David Gunderlach on a studio visit in Berlin in July 2026. Gunderlach paints on industrial plastic foil instead of canvas: loud colour, scribbled words, faces with too many teeth. “Mom, you told me this world is a wonderful place.”',
      },
      {
        title: 'Second exhibition',
        artist: 'To be announced',
        text: 'The poster promises two halls and two exhibitions for one ticket. The second one hasn’t been named yet.',
        tba: true,
      },
    ],
    gallery: [],
  },
  {
    id: 'skin-factory-ii',
    title: 'Skin | Pele + The Factory II',
    artist: 'Fátima Spínola · Andy Warhol',
    start: '2026-09-10',
    end: '2026-11-28',
    poster: posterSkin,
    blurb: 'Fátima Spínola’s “Metes-me nojo” next to a second room of Warhol silk prints.',
    opening: 'Opened on 10 September 2026 with Eduardo Jesus, Regional Secretary for Culture, and Doroteia Leça, Mayor of Calheta. Music, wine and dancing well into the evening.',
    parts: [
      {
        title: 'Skin | Pele | Metes-me nojo',
        artist: 'Fátima Spínola',
        text: 'Painting, installation, video, light and sound about skin, in a building that was made to tan it. Part of the installation is built from old ceramic plates that people from the area brought in after an open call in July.',
      },
      {
        title: 'The Factory. The art of silk printing II',
        artist: 'Andy Warhol',
        text: 'A new set of Warhol silk-screen prints, mostly animals, hung between the tanning drums and rollers.',
      },
    ],
    gallery: [
      { src: skinFace, alt: 'A large painted face, split by sharp shapes, by Fátima Spínola' },
      { src: skinPink, alt: 'A room in pink light with a painted portrait and a wheelbarrow of plates' },
      { src: warholSelf, alt: 'Six Warhol self-portraits in bright colours' },
      { src: openingNight, alt: 'Opening night crowd in the halls' },
    ],
  },
  {
    id: 'island-factory',
    title: 'The island. Madeira + The Factory',
    artist: 'Stefan Nimmesgern · Andy Warhol',
    start: '2026-04-30',
    end: '2026-08-29',
    guessEnd: true,
    openDays: [3, 4, 5, 6, 0],
    poster: posterIsland,
    blurb: 'The official opening: Madeira photographs and Warhol between the tanning drums.',
    opening: 'The factory’s official opening, 30 April 2026 at noon, with the Mayor of Calheta. Free entry that day.',
    parts: [
      {
        title: 'The island. Madeira',
        artist: 'Stefan Nimmesgern',
        text: 'Monumental photographs from Nimmesgern’s National Geographic book “Madeira”: cliffs, laurel forest and waterfalls, printed big enough to fill a factory wall.',
      },
      {
        title: 'The Factory. The art of silk printing',
        artist: 'Andy Warhol',
        text: 'Warhol silk-screens, Marilyns included, among the old tanning barrels and machines.',
      },
    ],
    gallery: [
      { src: warholMachines, alt: 'Warhol prints between the tanning machines and barrels' },
      { src: islandWaterfall, alt: 'A large photograph of a waterfall on a factory wall' },
      { src: islandStair, alt: 'Landscape prints hanging above a stair and the old drums' },
      { src: islandRoom, alt: 'Two photographs of the Madeira coast in a concrete room' },
    ],
  },
  {
    id: 'pele-2023',
    title: 'Pele',
    artist: 'Fátima Spínola',
    start: '2023-08-03',
    end: '2023-08-06',
    price: 0,
    openDays: [0, 1, 2, 3, 4, 5, 6],
    hours: ['12:00', '19:00'],
    festival: 'Túnel 8 · Festival das Artes',
    poster: posterPele,
    blurb: 'The first show about skin, in the old tannery, during the Túnel 8 arts festival.',
    parts: [
      {
        title: 'Pele',
        artist: 'Fátima Spínola',
        text: 'Four days of painting and tape art in the hall next to the Hawaii photographs, made on the spot for the Túnel 8 arts festival.',
      },
    ],
    gallery: [],
  },
  {
    id: 'hawaii-2023',
    title: 'O Hawaii e a Madeira',
    artist: 'Stefan Nimmesgern',
    start: '2023-07-28',
    end: '2023-08-18',
    price: 0,
    openDays: [3, 4, 5, 6, 0],
    hours: ['12:00', '19:00'],
    poster: posterHawaii,
    blurb: 'The first time the factory opened its doors: two volcanic islands, side by side.',
    opening: 'The very first opening, 28 July 2023, with Madeiran string instruments played in the hall.',
    parts: [
      {
        title: 'O Hawaii e a Madeira',
        artist: 'Stefan Nimmesgern',
        text: 'Monumental photographs by a National Geographic photographer, freshly brought back from Hawaii, shown with the story of the Madeirans who emigrated there.',
      },
    ],
    gallery: [],
  },
]

export const showHref = (s: Show) => `/shows/${s.id}`
export const priceFor = (s: Show) => s.price ?? place.price
export const hoursFor = (s: Show): [string, string] => s.hours ?? [place.opens, place.closes]

/**
 * The prototype's clock. By default it is a Saturday afternoon during Monkey Mind, so the site
 * shows "Open now" (the usual state a visitor meets). Change it from the prototype panel in the
 * footer (kept for this browser tab), or in the address:
 *   ?now=2027-01-08T12:00  any moment, read as Madeira time
 *   ?now=live              the real clock
 */
export const DEMO_NOW = '2027-01-16T15:00'
export const CLOCK_KEY = 'fp-prototype-now'

/** "2027-01-16T15:00" read as Madeira wall-clock time (strings with Z or an offset are taken as they are). */
export function madeiraTime(wall: string): Date {
  if (/(Z|[+-]\d\d:?\d\d)$/.test(wall)) return new Date(wall)
  const guess = new Date(`${wall}Z`)
  if (Number.isNaN(guess.getTime())) return guess
  const shown = new Date(new Intl.DateTimeFormat('sv-SE', { timeZone: 'Atlantic/Madeira', dateStyle: 'short', timeStyle: 'medium' }).format(guess).replace(' ', 'T') + 'Z')
  return new Date(guess.getTime() - (shown.getTime() - guess.getTime()))
}

/** The clock setting in force: the address first, then the prototype panel, then the default. */
export function clockSetting(): string {
  return new URLSearchParams(window.location.search).get('now') ?? sessionStorage.getItem(CLOCK_KEY) ?? DEMO_NOW
}
export function nowDate(): Date {
  const q = clockSetting()
  if (q === 'live') return new Date()
  const d = madeiraTime(q)
  return Number.isNaN(d.getTime()) ? madeiraTime(DEMO_NOW) : d
}

/** Today in Madeira as ISO date, from the prototype's clock above. */
export function todayIso() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Atlantic/Madeira' }).format(nowDate())
}
export type Phase = 'upcoming' | 'on' | 'past'
export const phaseOf = (s: Show, today = todayIso()): Phase => (today < s.start ? 'upcoming' : today > s.end ? 'past' : 'on')

const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
/** "Thu–Sun" style label for a set of consecutive opening days. */
export function daysLabel(days: number[]) {
  if (days.length === 7) return 'Every day'
  const order = [1, 2, 3, 4, 5, 6, 0].filter((d) => days.includes(d))
  return `${DAY[order[0]]}–${DAY[order[order.length - 1]]}`
}
/** The show that sets the hours now: the current one, or the next one between shows. */
export function hoursShow(today = todayIso()) {
  return shows.find((s) => s.start <= today && today <= s.end) ?? [...shows].reverse().find((s) => s.start > today) ?? shows[0]
}
export const openDaysFor = (s?: Show) => s?.openDays ?? place.openDays

/** Main navigation (header, menu, footer). */
export const nav = [
  { label: "What's on", href: '/whats-on' },
  { label: 'Visit', href: '/visit' },
  { label: 'Book the venue', href: '/book' },
  { label: 'The Factory', href: '/factory' },
  { label: 'Exhibit with us', href: '/exhibit' },
]

/** Site languages. English is built; Portuguese second; not translated yet. */
export const languages = [
  { code: 'en', name: 'English' },
  { code: 'pt', name: 'Português' },
]

export const press = ['RTP Madeira', 'JM Madeira', 'Rádio Calheta', 'Funchal Notícias', 'Madeira Island News']
export const partners = ['APCA', 'DGArtes · República Portuguesa', 'Câmara Municipal da Calheta']
