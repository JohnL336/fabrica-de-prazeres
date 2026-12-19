/**
 * Exhibit with us page content. `guess: true` marks placeholder details.
 */
import islandRoom from '../assets/photos/island-room.jpg'
import longHallLight from '../assets/photos/long-hall-light.jpg'
import skinPink from '../assets/photos/skin-pink.jpg'
import warholMachines from '../assets/photos/warhol-machines.jpg'

export const exhibitPhotos = { hero: longHallLight, islandRoom, skinPink, warholMachines }

export type Item = { title: string; text: string; guess?: boolean }

export const lookFor: Item[] = [
  { title: 'Big work', text: 'The halls are big, rough and full of machines. Large paintings, installation, light and sound hold their own here.' },
  { title: 'Any medium', text: 'Painting, photography, print, tape art, video, installation, performance. So far: all of these.' },
  { title: 'From anywhere', text: 'Fátima Spínola from Madeira, Stefan Nimmesgern and David Gunderlach from Germany, Warhol from New York.' },
  { title: 'Made for here', text: 'A show about skin in an old tannery. Ideas that talk to the factory, the village or the island go to the top of the pile.', guess: true },
]

export const steps: Item[] = [
  { title: 'Send your work', text: 'Five minutes: a link to your portfolio and a few lines about the show you have in mind.' },
  { title: 'We review twice a year', text: 'Every March and September we look at everything that came in. You hear back either way.', guess: true },
  { title: 'A call or a studio visit', text: 'If it could fit, we talk, online or in your studio. For Monkey mind that meant a trip to Berlin.' },
  { title: 'We plan the show', text: 'Usually six months to a year ahead: dates, halls, poster, opening day.', guess: true },
]

export const offer: Item[] = [
  { title: 'The halls for 2–4 months', text: 'Usually shared with one other exhibition, one ticket for both.' },
  { title: 'A free opening day', text: 'With you in the halls, music, and the village coming up the hill.' },
  { title: 'Posters, press and social', text: 'The factory has made JM Madeira’s cover and RTP’s “Casa das Artes”.' },
  { title: 'Help to hang and light', text: 'The team installs with you and lights the work.', guess: true },
]

export const ask: Item[] = [
  { title: 'Getting the work here', text: 'Transport and insurance are agreed per show; island artists have it easier.', guess: true },
  { title: 'A text and good photos', text: 'For the poster, the website and the press, about two months before opening.', guess: true },
  { title: 'Be there on opening day', text: 'People come to meet the artist. It’s the best day of the show.' },
]

export const media = ['Painting', 'Photography', 'Print', 'Installation', 'Video', 'Sound', 'Performance', 'Sculpture', 'Other'] as const
export const showKinds = ['Solo show', 'Two artists', 'Group show', 'One-off performance or event'] as const
export const periods = ['Spring 2027', 'Summer 2027', 'Autumn 2027', '2028 or later', 'Flexible'] as const

export const exhibitFaq: Item[] = [
  { title: 'Is there a fee to apply or to show?', text: 'No. Entry tickets pay for the running of the halls.', guess: true },
  { title: 'Can work be sold?', text: 'Yes. Sales go through you; the factory takes a commission agreed before the show.', guess: true },
  { title: 'I only need one evening, for a performance or a launch.', text: 'Then book the venue instead: it’s faster, and you choose the date.' },
  { title: 'Which language?', text: 'English or Portuguese, whichever is easier for you. German works too.', guess: true },
]

/** Next review month: March or September, whichever comes next. */
export function nextReview(today: string) {
  const [y, m] = today.split('-').map(Number)
  if (m < 3) return `March ${y}`
  if (m < 9) return `September ${y}`
  return `March ${y + 1}`
}
