/**
 * Book the venue: halls, event types, what's included, FAQ. Sizes, capacities and policies are placeholders.
 */
import groupInHall from '../assets/photos/group-in-hall.jpg'
import longTable from '../assets/photos/long-table.jpg'
import longTable2 from '../assets/photos/long-table-2.jpg'
import machineHall from '../assets/photos/machine-hall-wide.jpg'
import pingpongHall from '../assets/photos/machine-hall-pingpong.jpg'
import music from '../assets/photos/music.jpg'
import drumHall from '../assets/photos/drum-hall.jpg'
import partyLights from '../assets/photos/party-lights.jpg'
import yoga from '../assets/photos/yoga.jpg'

// Hero: the drum hall
export const venueHero = drumHall

export type Layout = 'standing' | 'dinner' | 'theatre'
export const layoutLabel: Record<Layout, string> = {
  standing: 'Standing',
  dinner: 'Seated dinner',
  theatre: 'Rows of chairs',
}

export type Hall = {
  id: 'machine' | 'long' | 'studio'
  name: string
  line: string
  area: number // m²
  ceiling: string
  capacity: Record<Layout, number>
  goodFor: string[]
  img: string
  alt: string
}

export const halls: Hall[] = [
  {
    id: 'machine',
    name: 'Machine Hall',
    line: 'Tanning drums, rollers and yellow-and-black pillars, all still in place.',
    area: 550,
    ceiling: '≈ 7 m',
    capacity: { standing: 150, dinner: 80, theatre: 120 },
    goodFor: ['Parties', 'Long dinners', 'Film & photo'],
    img: machineHall,
    alt: 'The Machine Hall: a row of tanning drums under a high roof',
  },
  {
    id: 'long',
    name: 'Long Hall',
    line: 'White gallery walls with the current exhibition as your backdrop.',
    area: 400,
    ceiling: '≈ 5 m',
    capacity: { standing: 120, dinner: 60, theatre: 90 },
    goodFor: ['Openings', 'Receptions', 'Talks'],
    img: groupInHall,
    alt: 'A group of about sixty visitors in the Long Hall, paintings on the walls',
  },
  {
    id: 'studio',
    name: 'Studio',
    line: 'A smaller room with coloured light from the windows. Quiet and warm.',
    area: 150,
    ceiling: '≈ 4 m',
    capacity: { standing: 40, dinner: 24, theatre: 30 },
    goodFor: ['Yoga', 'Workshops', 'Meetings'],
    img: yoga,
    alt: 'Yoga mats in the Studio, coloured light on the walls',
  },
]

/** All three halls opened up together. */
export const wholeVenue = { area: 1200, standing: 300, dinner: 140, theatre: 210 }

export type EventType = {
  id: string
  label: string
  line: string
  /** A longer description (at least two lines) for the Book page cards; Home keeps `line` */
  detail: string
  img: string
  alt: string
  layout: Layout
  guess?: boolean
}

export const eventTypes: EventType[] = [
  { id: 'dinner', detail: 'Long tables set between the tanning machines, for a family dinner or a wedding party.', label: 'Dinners & weddings', line: 'Long tables between the machines', img: longTable, alt: 'A long table set for dinner', layout: 'dinner', guess: true },
  { id: 'party', detail: 'DJ, coloured lights and room to dance for up to 300 people, with the art still on the walls.', label: 'Parties & openings', line: 'DJ, lights, up to 300 people', img: partyLights, alt: 'Coloured club lights over a dance floor', layout: 'standing' },
  { id: 'company', detail: 'Rows of chairs, a projector and coffee for team days, launches and talks.', label: 'Company days & talks', line: 'Rows of chairs, a projector, coffee', img: longTable2, alt: 'Guests around a table of painted plates', layout: 'theatre' },
  { id: 'workshop', detail: 'Small groups in the Studio for classes, retreats and hands-on workshops.', label: 'Workshops & yoga', line: 'Small groups in the Studio', img: yoga, alt: 'Yoga class in coloured light', layout: 'theatre' },
  { id: 'concert', detail: 'Acoustic sets and small concerts, with the old drums as your backdrop.', label: 'Concerts', line: 'Acoustic sets with the drums behind you', img: music, alt: 'Two guitarists playing in a hall', layout: 'theatre' },
  { id: 'shoot', detail: 'Raw concrete, big machines and daylight for film, fashion and photo shoots.', label: 'Film & photo shoots', line: 'Raw concrete, machines, daylight', img: pingpongHall, alt: 'An empty machine hall with a ping-pong table', layout: 'standing' },
]

export const included = [
  'The hall or halls you book',
  'Tables and chairs',
  'Basic light and sound',
  'Power and Wi-Fi',
  'The current exhibition as backdrop',
  'Parking along the road',
]
export const notIncluded = ['Catering (bring your own, we can suggest local cooks)', 'Bar staff', 'Decoration']

export const faq = [
  { q: 'How much does it cost?', a: 'It depends on the halls, the day and how long you stay, so we send a price for your date. Weekdays (Monday and Tuesday, when we’re closed to visitors) cost less.' },
  { q: 'Can we bring our own caterer?', a: 'Yes. There’s no house caterer. You bring your own, or we send you the names of cooks and bars from Calheta who have worked here before.' },
  { q: 'How late can we stay?', a: 'Until midnight. Music has to be lower after 23:00 because there are neighbours up the road.' },
  { q: 'Can the art be moved?', a: 'No. The exhibitions stay on the walls, and most guests say that is the best part. The machines don’t move either.' },
  { q: 'Is it step-free?', a: 'The three halls are on the ground floor with flat concrete floors. The upper rooms are reached by stairs only.' },
  { q: 'How far ahead should we ask?', a: 'For parties and dinners, two to three months. For a shoot or a workshop, a couple of weeks is often fine.' },
]

export const replyTime = 'two working days'

export type Fit =
  | { kind: 'hall'; hall: Hall }
  | { kind: 'whole' }
  | { kind: 'too-big' }

/** Which space fits this many guests in this layout. */
export function fitFor(guests: number, layout: Layout): Fit {
  const hall = [...halls].reverse().find((h) => guests <= h.capacity[layout])
  if (hall) return { kind: 'hall', hall }
  return guests <= wholeVenue[layout] ? { kind: 'whole' } : { kind: 'too-big' }
}
