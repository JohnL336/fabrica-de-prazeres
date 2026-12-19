/**
 * Visit page content. `guess: true` marks placeholder details.
 */
import aerial from '../assets/photos/aerial.jpg'
import exteriorBanners from '../assets/photos/exterior-banners.jpg'
import exteriorStairs from '../assets/photos/exterior-stairs.jpg'
import roadParking from '../assets/photos/road-parking.jpg'
import { place, shows, openDaysFor } from './site'

export const visitPhotos = { hero: exteriorStairs, aerial, road: roadParking, banners: exteriorBanners }

export type Fact = { title: string; text: string; guess?: boolean }

/** How the opening days work, from what the Page has done so far. */
export const hoursNotes: Fact[] = [
  { title: 'Open on public holidays', text: 'In 2026 the factory opened on Corpus Christi and Madeira Day. Holidays that fall on an open day are usually open.' },
  { title: 'Closed between shows', text: 'The halls close for about a week while one show comes down and the next goes up. The dates are on What’s on.' },
  { title: 'Rare one-off closures', text: 'An odd closed Sunday or a short day during the Prazeres Rally gets announced on Facebook first.' },
]

export const routes: (Fact & { time: string })[] = [
  { title: 'From Funchal', time: '≈ 50 min', text: 'By car on the VR1 west to Calheta, then up the ER222/ER210 to Prazeres.', guess: true },
  { title: 'From Calheta beach', time: '≈ 15 min', text: 'Up the hill by car or taxi. A good stop before or after the beach.', guess: true },
  { title: 'By bus', time: '≈ 1 h 45', text: 'Rodoeste buses from Funchal stop in Prazeres village; the factory is a short walk away. Check the times before you go.', guess: true },
]

export const parking: Fact = {
  title: 'Parking',
  text: 'Free, along Estrada das Eiras right outside. A coach can stop in front to let people off.',
  guess: true,
}

/** "Things to know". */
export const thingsToKnow: Fact[] = [
  { title: 'Allow about an hour', text: 'Three halls and two exhibitions. Longer on opening days, when there is usually music.', guess: true },
  { title: 'Step-free halls', text: 'The halls are on the ground floor and the floor is flat concrete. Call ahead if you need help at the door.', guess: true },
  { title: 'Bring a layer', text: 'Prazeres sits about 600 m up, and the old tannery halls stay cool even in summer.' },
  { title: 'Photos welcome', text: 'Take pictures for yourself and tag #FábricaDePrazeres. No flash near the silk prints.', guess: true },
  { title: 'Children welcome', text: 'Under 12s go free with an adult. Some works are big, sharp-edged installations: please hold hands.', guess: true },
  { title: 'Pay at the door', text: `€${place.price} cash or card. Free on opening days.`, guess: true },
]

export const nearby: Fact[] = [
  { title: 'Quinta Pedagógica dos Prazeres', text: 'The village farm with animals, herb gardens and a small gallery. A few minutes away.' },
  { title: 'MUDAS museum, Calheta', text: 'Contemporary art by the sea. Make it an art day: MUDAS in the morning, the factory after lunch.' },
  { title: 'Levada walks', text: 'Prazeres is a starting point for walks down to Paul do Mar and along the levadas.' },
]

// ---------------------------------------------------------------- groups
export const groupTypes = ['Seniors or club', 'School or college', 'Tour or cruise group', 'Friends or family', 'Company outing'] as const

export const groupRules = {
  from: place.groupPrice.from,
  perPerson: place.groupPrice.perPerson,
  /** Largest group shown round at once; bigger ones are split in two. */
  maxAtOnce: 40,
  replyTime: '2 working days',
  guess: true,
}

/** What a group needs to know after sending (the "Sent" screen). */
export const groupExpect: Fact[] = [
  { title: 'Coach drop-off', text: 'In front of the door; free parking along the road.', guess: true },
  { title: 'Toilets', text: 'On site, by the entrance.', guess: true },
  { title: 'About an hour', text: 'Add 20 minutes with a guided tour.', guess: true },
]

/** The show on a given date, and whether the factory is open that day. */
export function openOn(iso: string) {
  const show = shows.find((s) => s.start <= iso && iso <= s.end)
  if (!show) return { show: undefined, open: false }
  const dow = new Date(`${iso}T12:00:00Z`).getUTCDay()
  return { show, open: openDaysFor(show).includes(dow) || iso === show.start }
}
