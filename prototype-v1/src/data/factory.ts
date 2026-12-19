/**
 * The Factory page content: the story, the people, the press. `guess: true` marks placeholder details.
 */
import drum from '../assets/photos/drum.jpg'
import drumHall from '../assets/photos/drum-hall.jpg'
import founderVlad from '../assets/photos/founder-vlad.jpg'
import longHallLight from '../assets/photos/long-hall-light.jpg'
import machineHall from '../assets/photos/machine-hall-wide.jpg'
import monkeyCutout from '../assets/photos/monkey-cutout.png'
import monkeyMask from '../assets/photos/monkey-mask.jpg'
import music from '../assets/photos/music.jpg'
import openingNight from '../assets/photos/opening-night.jpg'
import pingpong from '../assets/photos/machine-hall-pingpong.jpg'
import spiralStair from '../assets/photos/spiral-stair.jpg'
import warholMachines from '../assets/photos/warhol-machines.jpg'
import yoga from '../assets/photos/yoga.jpg'
import { shows } from './site'

export const factoryPhotos = { hero: machineHall, founder: founderVlad, monkeyCutout, monkeyMask, drum, drumHall, spiralStair, pingpong, longHallLight, warholMachines }

export type Moment = { when: string; title: string; text: string; href?: string; guess?: boolean; era: 'tannery' | 'quiet' | 'art' }

/** The story, oldest first. */
export const timeline: Moment[] = [
  { when: 'Sep 1993', era: 'tannery', title: 'A tannery opens in Prazeres', text: 'Leather is tanned in big wooden drums on the hill above Calheta.' },
  { when: 'Oct 1994', era: 'tannery', title: 'And closes a year later', text: 'The village and local politicians protest against the pollution. The tannery shuts after barely a year.' },
  { when: '1994–2022', era: 'quiet', title: 'Nearly thirty quiet years', text: 'The halls stand empty. The drums, rollers and striped pillars stay where the workers left them.', guess: true },
  { when: 'May 2023', era: 'art', title: 'A play is born in the empty hall', text: 'O Infinito Estrangeiro rehearses inside the factory with BoloMacaco, then plays at MUDAS.' },
  { when: '28 Jul 2023', era: 'art', title: 'The doors open for the first time', text: 'O Hawaii e a Madeira by Stefan Nimmesgern. Free entry, string instruments in the hall.', href: '/shows/hawaii-2023' },
  { when: 'Aug 2023', era: 'art', title: 'Pele at the Túnel 8 festival', text: 'Fátima Spínola paints and tapes the walls for four days.', href: '/shows/pele-2023' },
  { when: '2024–2025', era: 'art', title: 'Yoga, music, rehearsals', text: 'The halls host sessions and shoots while the factory gets ready to open for good.' },
  { when: '30 Apr 2026', era: 'art', title: 'Official opening', text: 'The island. Madeira and Warhol’s silk prints, side by side. €5 for everything.', href: '/shows/island-factory' },
  { when: '10 Sep 2026', era: 'art', title: 'Second opening, on the front page', text: 'Skin | Pele and Warhol II open with the Regional Secretary for Culture and the Mayor of Calheta. JM Madeira puts it on the cover.', href: '/shows/skin-factory-ii' },
  { when: '7 Jan 2027', era: 'art', title: 'Monkey mind', text: 'New paintings by David Gunderlach, planned on a studio visit in Berlin.', href: '/shows/monkey-mind' },
]

export const stats: [string, string][] = [
  ['1', 'year as a tannery'],
  ['3', 'halls, 1,200 m²'],
  [String(shows.length), 'shows since 2023'],
  ['€5', 'one ticket for all'],
]

export const people = {
  founder: {
    name: 'Vladislav Bejder',
    role: 'Founder and artistic director',
    text: 'Vlad runs BoloMacaco, the creative studio behind the factory, and picks every show. He brought the old tannery back to life, kept its machines, and goes to meet the artists himself, as far as Berlin.',
  },
  monkey: {
    title: 'Why a monkey?',
    text: 'BoloMacaco is Portuguese for “cake monkey”: bolo + macaco. The studio started in October 2022, and the monkey has been on the posters ever since.',
    quote: 'The monkey is already waiting.',
  },
  partners: [
    { name: 'APCA', role: 'Agência de Promoção da Cultura Atlântica: produces the shows' },
    { name: 'DGArtes · República Portuguesa', role: 'Direção-Geral das Artes: supports the programme' },
    { name: 'Câmara Municipal da Calheta', role: 'The town council: a partner since 2023' },
  ],
}

export type Mention = { outlet: string; when: string; title: string }
export const pressList: Mention[] = [
  { outlet: 'JM Madeira', when: '12 Sep 2026', title: 'Cover and double page: “Andy Warhol e Fátima Spínola abrilhantam Fábrica de Prazeres”' },
  { outlet: 'Funchal Notícias', when: '13 Sep 2026', title: 'The past and present of Prazeres: from tannery to “Fábrica de Prazeres”' },
  { outlet: 'Rádio Calheta', when: '5 May 2026', title: 'Report on the new art space in Prazeres' },
  { outlet: 'RTP Madeira', when: '16 Apr 2026', title: '“Casa das Artes”, filmed in the halls' },
  { outlet: 'JM Madeira', when: '18 Jul 2023', title: '“Fábrica de Prazeres abre pela primeira vez as portas”' },
]

export const alsoHere: { title: string; text: string; img: string; alt: string }[] = [
  { title: 'Music', text: 'Vinyl sets, string players and dancing late into opening nights.', img: music, alt: 'Musicians playing between the machines' },
  { title: 'Yoga and workshops', text: 'Mats under the coloured windows, and the “Knockout” evening for letting things go.', img: yoga, alt: 'Yoga mats in coloured light in a hall' },
  { title: 'Openings', text: 'Every show starts with a free day: the artists, wine and the whole village.', img: openingNight, alt: 'A crowd at an opening night' },
]
