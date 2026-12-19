/**
 * Fabrica de Prazeres design tokens: the single source for the theme.
 *
 * Styling, not a design system: the colours are sampled from the factory itself
 * (pillar stripes, painted walls), and the type follows the business card.
 * The structure follows Material Design 3: reference colours → colour roles,
 * a type scale, a shape scale. theme.ts maps these onto Material UI.
 */

import { blueGrey, yellow } from '@mui/material/colors'

/** Reference colours. Black and white sampled from the factory; the yellows and greys are the tertiary and secondary ramps below. */
export const ref = {
  factoryBlack: '#16161A', // black pillar stripes, business card
  concreteWhite: '#F2F1EE', // whitewashed walls
  white: '#FFFFFF',
} as const

/**
 * Secondary: the bluish-grey ramp (hue ≈ 199°), MUI blueGrey steps plus three of our own (25 and 75 for the papers, 150 for dividers).
 * Every grey role below points at a step here; MUI's palette.secondary maps onto it too.
 */
export const secondary = {
  25: '#F1F3F4', // ours: paperLow
  75: '#DBE2E5', // ours: paperHigh (between blueGrey 50 and 100)
  100: blueGrey[100], // #CFD8DC: tonal button hover
  150: '#C0CBD0', // ours: outlineVariant (halfway between blueGrey 100 and 200)
  500: blueGrey[500], // #607D8B: outline
  700: blueGrey[700], // #455A64: onPaperVariant
  900: blueGrey[900], // #263238: onPaperHigh
} as const

/**
 * Tertiary: the paint-yellow ramp, MUI yellow steps plus one of our own.
 * MUI's yellow 900 (#F57F17) turns orange and fails AA on white, so our 900 keeps the hue of yellow 700
 * (≈ 43°, full saturation) and only drops the lightness to 24%: 6.6:1 on white.
 */
export const tertiary = {
  100: yellow[100], // #FFF9C4: tertiaryContainer
  700: yellow[700], // #FBC02D: tertiary, closest to the pillar stripes
  900: '#7A5700', // ours: tertiaryText
} as const

/** Colour roles (Material Design 3 names). Light scheme. */
export const roles = {
  primary: ref.factoryBlack,
  onPrimary: ref.concreteWhite,

  tertiary: tertiary[700], // the accent: date lines, highlights, CTAs on dark
  onTertiary: ref.factoryBlack,
  tertiaryContainer: tertiary[100],
  onTertiaryContainer: '#4A3C0A',
  tertiaryText: tertiary[900],

  error: '#B3261E',
  onError: ref.white,

  // "paper" is the site's name for M3's surface family (all surface roles are paper roles): paper (white page and cards), paperLow (tinted sections, info boxes),
  // paperHigh (card hover, tonal buttons). Every grey is a step of the secondary ramp, never warm or yellow.
  paper: ref.white,
  onPaper: ref.factoryBlack,
  onPaperVariant: secondary[700], // AA on white and on the tinted panels
  paperLow: secondary[25], // tinted sections; cards on them stay white
  paperHigh: secondary[75], // card hover, tonal buttons, the date chip, number circles
  onPaperHigh: secondary[900], // text on paperHigh and on the info boxes
  outline: secondary[500], // field borders, outlined buttons: 3:1+ on white and paperLow
  outlineVariant: secondary[150], // dividers and list lines, outlined chips, carousel arrow rings

  inversePaper: ref.factoryBlack,
  inverseOnPaper: ref.concreteWhite,
} as const

/** Type: DM Sans on MUI's default typography (see theme.ts). h1–h6 are Semibold (600); the logo name is Medium (500). */
export const fontFamily = '"DM Sans", "Segoe UI", system-ui, sans-serif'

/** Material Design 3 shape scale (corner radius, px). Kept for reference on the theme page: the site itself uses one corner, cornerRadius. */
export const shape = {
  none: 0,
  extraSmall: 4,
  small: 8,
  medium: 12,
  large: 16,
  extraLarge: 28,
  full: 999,
} as const

/**
 * The one corner control: MUI's base radius (theme.shape.borderRadius), so in sx `borderRadius: 1` = this.
 * Buttons, cards, fields, menus, tooltips, dialogs, date pickers, photos and panels all follow it.
 * Chips keep MUI's own 16px; pills and circles stay round.
 */
export const cornerRadius = 8

/** Breakpoints. */
export const breakpoints = { xs: 0, sm: 600, md: 800, lg: 1280, xl: 1440 } as const
