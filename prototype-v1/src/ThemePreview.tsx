/**
 * Theme page (/theme): every token and shared component as the site uses it today,
 * laid out with the site's own section pattern (eyebrow, title, intro; white and tinted sections).
 */
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import FormControlLabel from '@mui/material/FormControlLabel'
import MenuItem from '@mui/material/MenuItem'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { useState, type ReactNode } from 'react'
import { LogoMark } from './components/Brand'
import { Eyebrow, GuessNote, SectionGuessCaption } from './components/Bits'
import { DatePick } from './components/DatePick'
import { NumberField } from './components/NumberField'
import { PhoneField } from './components/PhoneField'
import { PhaseTag, ShowCard } from './components/ShowCard'
import { StatusChip } from './components/StatusChip'
import { Symbol } from './components/Symbol'
import { shows } from './data/site'
import { cardArea, corner, darkPanel, sectionY, tintPanel } from './lib/layout'
import { secondary, tertiary, cornerRadius, roles, shape } from './theme/tokens'
import { theme } from './theme/theme'

/** A page section in the site's pattern: eyebrow, h4 title, optional intro. */
function Section({ eyebrow, title, intro, tint, children }: { eyebrow: string; title: string; intro?: ReactNode; tint?: boolean; children: ReactNode }) {
  return (
    <Box component="section" sx={{ ...(tint ? tintPanel : {}), ...sectionY }}>
      <Container maxWidth="lg">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Typography variant="h4" component="h2">{title}</Typography>
        {intro && <Typography variant="body1" sx={{ color: 'text.secondary', mt: 2, maxWidth: 720 }}>{intro}</Typography>}
        <Box sx={{ mt: 5 }}>{children}</Box>
      </Container>
    </Box>
  )
}

/** The role groups, in M3 order; inside each group the swatches run light to dark. */
const swatchGroups: [string, string[]][] = [
  ['Black · primary', ['primary', 'onPaper', 'inversePaper']],
  ['Paper and greys · secondary ramp', ['paper', 'paperLow', 'paperHigh', 'outlineVariant', 'outline', 'onPaperVariant', 'onPaperHigh']],
  ['Yellow · tertiary', ['tertiaryContainer', 'tertiary', 'tertiaryText']],
  ['Error', ['error']],
]

/** Perceived lightness (CIE L*, 0–100) of a #RRGGBB colour, to sort the swatches light to dark. */
const lightness = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  const y = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return y > 216 / 24389 ? 116 * Math.cbrt(y) - 16 : (24389 / 27) * y
}

/** Every colour role and what it does on the site right now (checked against the pages, Dec 2026), lightest first. */
const swatches: [string, string, string, string, string][] = ([
  ['primary', roles.primary, 'factoryBlack', roles.onPrimary, 'Contained buttons on light, success check marks, the email link'],
  ['tertiary', roles.tertiary, 'tertiary 700', roles.onTertiary, 'Yellow buttons, the open-now pill, active nav line and step, art timeline dots, the founder card'],
  ['tertiaryText', roles.tertiaryText, 'tertiary 900', roles.paper, 'Eyebrows, step numbers, Visit icons, dates and roles on light (tertiary.dark)'],
  ['tertiaryContainer', roles.tertiaryContainer, 'tertiary 100', roles.onTertiaryContainer, 'The Visit holidays note and the "not announced yet" note on show pages'],
  ['paper', roles.paper, 'white', roles.onPaper, 'The page and every card'],
  ['paperLow', roles.paperLow, 'secondary 25', roles.onPaper, 'Tinted sections, visit cards, info boxes, the Subscribe stripes'],
  ['paperHigh', roles.paperHigh, 'secondary 75', roles.onPaperHigh, 'Card hover, tonal buttons, the date chip, number circles'],
  ['onPaperHigh', roles.onPaperHigh, 'secondary 900', roles.paper, 'Text on paperHigh and on the info boxes'],
  ['onPaper', roles.onPaper, 'factoryBlack', roles.paper, 'Body text and headings on light'],
  ['onPaperVariant', roles.onPaperVariant, 'secondary 700', roles.paper, 'Secondary text, warning captions (text.secondary)'],
  ['outline', roles.outline, 'secondary 500', roles.paper, 'Field borders, outlined buttons, Factory timeline dots (factory years)'],
  ['outlineVariant', roles.outlineVariant, 'secondary 150', roles.onPaper, 'Dividers and list lines, outlined chips, carousel arrow rings'],
  ['inversePaper', roles.inversePaper, 'factoryBlack', roles.inverseOnPaper, 'Dark heroes and bands, footer, phone menu, the header once scrolled'],
  ['error', roles.error, 'error (M3 default)', roles.onError, 'Field errors, required asterisks'],
] as [string, string, string, string, string][]).sort((x, y) => lightness(y[1]) - lightness(x[1]))

const rampRole: Record<number, string> = { 25: 'paperLow', 75: 'paperHigh', 100: 'tonal hover', 150: 'outlineVariant', 500: 'outline', 700: 'onPaperVariant', 900: 'onPaperHigh' }

/** The M3 shape scale, kept for reference: the site uses one corner, cornerRadius. */
const shapeSteps: [keyof typeof shape, string][] = [
  ['none', 'Full-bleed photos: heroes and section backgrounds'],
  ['extraSmall', 'Not used'],
  ['small', `= cornerRadius (${cornerRadius}px): almost every corner on the site`],
  ['medium', 'Not used'],
  ['large', 'Not used'],
  ['extraLarge', 'Not used'],
  ['full', 'Status pill, show tags, icon buttons, dots (round by design)'],
]

/** Every component's corner: what Material Design 3 asks for, what this site uses, and where it is set. */
type ShapeRow = { component: string; m3: string; ours: string; where: string; how: 'cornerRadius' | 'own' | 'round' | 'square' }
const cr = `${cornerRadius}`
const shapeRows: ShapeRow[] = [
  { component: 'Buttons (filled, tonal, outlined, text)', m3: 'full', ours: cr, where: 'theme.shape', how: 'cornerRadius' },
  { component: 'Text fields, selects, phone and date fields', m3: 'extraSmall · 4', ours: cr, where: 'theme.shape', how: 'cornerRadius' },
  { component: 'Menus (select drop-downs)', m3: 'extraSmall · 4', ours: cr, where: 'theme.shape', how: 'cornerRadius' },
  { component: 'Cards', m3: 'medium · 12', ours: cr, where: 'theme.shape', how: 'cornerRadius' },
  { component: 'Photos in cards and galleries', m3: 'follow the container', ours: cr, where: 'lib/layout.ts · imgCorner', how: 'cornerRadius' },
  { component: 'Panels and info boxes', m3: '—', ours: cr, where: 'lib/layout.ts · corner', how: 'cornerRadius' },
  { component: 'Date picker pop-up', m3: 'large · 16', ours: cr, where: 'theme.shape', how: 'cornerRadius' },
  { component: 'Date picker, phone sheet', m3: 'extraLarge · 28, top only', ours: `${cr}, top only`, where: 'components/DatePick.tsx', how: 'cornerRadius' },
  { component: 'Enquiry sent dialog (Book)', m3: 'extraLarge · 28', ours: `${cornerRadius * 3}; phones: top only`, where: 'pages/BookVenue.tsx · borderRadius: 3', how: 'own' },
  { component: '"Not announced yet" note, Visit "today" row', m3: '—', ours: cr, where: 'borderRadius: 1', how: 'cornerRadius' },
  { component: 'Chips', m3: 'small · 8', ours: '16', where: 'MUI’s own chip radius', how: 'own' },
  { component: 'Status pill, show tags', m3: 'full', ours: 'pill', where: 'StatusChip.tsx, ShowCard.tsx', how: 'round' },
  { component: 'Icon buttons, step numbers, dots', m3: 'full', ours: 'circle', where: 'MUI default, the pages', how: 'round' },
  { component: 'Hero and section photos (full bleed)', m3: 'none · 0', ours: '0', where: '—', how: 'square' },
]
const howTone: Record<ShapeRow['how'], { bg: string; fg: string }> = {
  cornerRadius: { bg: 'tertiary.main', fg: 'm3.onTertiary' },
  own: { bg: 'm3.tertiaryContainer', fg: 'm3.onTertiaryContainer' },
  round: { bg: 'm3.paperHigh', fg: 'm3.onPaperHigh' },
  square: { bg: 'transparent', fg: 'text.secondary' },
}

const grid = (min: number) => ({ display: 'grid', gap: 3, gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}px, 100%), 1fr))` })
const label = { color: 'text.secondary', display: 'block', mb: 1.5 } as const

export default function ThemePreview() {
  return (
    <Box component="main" sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      {/* Hero: dark, like the site's own heroes, with the header lockup */}
      <Box component="section" sx={{ ...darkPanel, ...sectionY }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: { xs: 6, md: 8 } }}>
            <LogoMark sx={{ width: 64 }} />
            <Box>
              <Typography variant="subtitle1" component="span" sx={{ display: 'block', fontWeight: 500, lineHeight: 1.15 }}>A Fábrica de Prazeres</Typography>
              <Typography variant="body2" component="span" sx={{ display: 'block', opacity: 0.7 }}>Madeira</Typography>
            </Box>
          </Box>
          <Eyebrow onDark>Theme</Eyebrow>
          <Typography variant="h2" component="h1">Black, paint yellow, bluish grey.</Typography>
          <Typography variant="body1" sx={{ mt: 3, maxWidth: 640, opacity: 0.85 }}>
            Material UI with a Material Design 3 look: black from the factory, MUI blueGrey and yellow, DM Sans.
            Everything below is what the pages use today.
          </Typography>
        </Container>
      </Box>

      <Section eyebrow="Colour roles" title="Colours and where they go" intro="Each role from tokens.ts, the step it takes (greys from the secondary ramp below, yellows from the tertiary ramp) and its job on the site.">
        {swatchGroups.map(([group, names]) => (
        <Box key={group} sx={{ mb: 5 }}>
        <Typography variant="subtitle1" component="h3" sx={{ mb: 2 }}>{group}</Typography>
        <Box sx={grid(200)}>
          {swatches.filter(([name]) => names.includes(name)).map(([name, bg, from, fg, use]) => (
            <Box key={name}>
              <Box sx={{ bgcolor: bg, color: fg, borderRadius: corner, p: 2, minHeight: 96, border: 1, borderColor: 'divider', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Typography variant="button">{name}</Typography>
                <Typography variant="caption">{from}</Typography>
              </Box>
              <Typography variant="caption" component="p" sx={{ color: 'text.secondary', mt: 1 }}>{use}</Typography>
            </Box>
          ))}
        </Box>
        </Box>
        ))}
        <Ramp title="Secondary: the bluish-grey ramp" ramp={secondary} roles={rampRole}
          intro="Secondary is a ramp, not one colour: every grey on the site is one hue at different lightness, MUI blueGrey steps plus three of our own (25 and 75 for the papers, 150 for dividers). In code: secondary[25] … secondary[900]; MUI's secondary.main is 500." />
        <Ramp title="Tertiary: the paint-yellow ramp" ramp={tertiary} roles={{ 100: 'tertiaryContainer', 700: 'tertiary', 900: 'tertiaryText' }}
          intro="MUI yellow steps plus our own 900: MUI's 900 turns orange and fails contrast on white, so ours keeps the hue of 700 and only drops the lightness (6.6:1 on white)." />
      </Section>

      <Section tint eyebrow="Paper" title="Sections, cards and hover" intro="Light sections alternate white and paperLow; cards stay white on both and fill with paperHigh on hover.">
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { md: '1fr 1fr' } }}>
          {([['White section · paper', { bgcolor: 'm3.paper' }], ['Tinted section · paperLow', tintPanel]] as const).map(([name, panel]) => (
            <Box key={name} sx={{ ...panel, p: 3, borderRadius: corner, border: 1, borderColor: 'divider' }}>
              <Typography variant="button" sx={label}>{name}</Typography>
              <Card><CardActionArea sx={cardArea}><Box sx={{ p: 3 }}>
                <Typography variant="h6" component="p">Card · hover me</Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>Rest: paper ({roles.paper}). Hover: paperHigh ({roles.paperHigh}).</Typography>
              </Box></CardActionArea></Card>
            </Box>
          ))}
        </Box>
        <Box sx={{ ...darkPanel, p: 3, borderRadius: corner, mt: 3 }}>
          <Typography variant="button" sx={{ display: 'block', mb: 1, opacity: 0.7 }}>Dark band · inversePaper</Typography>
          <Typography variant="body1">Heroes, the footer, the phone menu, and the header once the page scrolls.</Typography>
        </Box>
      </Section>

      <Section eyebrow="Type" title="DM Sans on MUI’s default type" intro="MUI’s own sizes, line heights and letter spacing, set in DM Sans. Headings are Semibold (600); buttons stay in sentence case.">
        {typeGroups.map(([group, note, rows]) => (
          <Box key={group} sx={{ mb: 6 }}>
            <Typography variant="subtitle1" component="h3">{group}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>{note}</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, borderTop: 1, borderColor: 'divider', pt: 2 }}>
              {rows.map(({ name, spec, use, sample }) => (
                <Box key={name} sx={{ display: 'flex', gap: 3, alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <Box sx={{ width: { xs: '100%', sm: 260 }, flexShrink: 0 }}>
                    <Typography variant="caption" component="p" sx={{ color: 'text.secondary' }}>{name} · {spec}</Typography>
                    <Typography variant="caption" component="p" sx={{ color: use.startsWith('Not used') ? 'text.disabled' : 'text.secondary', mt: 0.25 }}>{use}</Typography>
                  </Box>
                  <Box sx={{ minWidth: 0, flex: '1 1 300px' }}>{sample}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Section>

      <Section tint eyebrow="Actions" title="Buttons and chips" intro="Black buttons on light, yellow on dark. Tonal is the quiet one (Ask about a hall, press kit). Large (56px) for page-level calls.">
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', mb: 3 }}>
          <Button variant="contained" size="large">Send enquiry</Button>
          <Button variant="contained">Book a group visit</Button>
          <Button variant="tonal">Ask about the Machine Hall</Button>
          <Button variant="outlined">Things to know</Button>
          <Button variant="text" endIcon={<ArrowForwardIcon />}>Facebook</Button>
        </Box>
        <Box sx={{ ...darkPanel, p: 3, borderRadius: corner, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', mb: 4 }}>
          <Button variant="contained" color="tertiary" size="large">Plan your visit</Button>
          <Button variant="outlined" size="large" sx={{ color: 'inherit', borderColor: 'rgba(242,241,238,0.6)' }}>About the show</Button>
          <StatusChip />
          <PhaseTag phase="on" />
          <PhaseTag phase="past" />
        </Box>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
          <Chip label="Now · 7 Jan – 4 Apr" sx={{ bgcolor: 'm3.paperHigh', color: 'm3.onPaperHigh' }} />
          <Chip label="Free on opening day" color="tertiary" />
          <Chip label="Thu–Sun 11:00–19:00" variant="outlined" />
          <Chip label="Up to 300 standing" variant="outlined" />
        </Box>
      </Section>

      <Section eyebrow="Components" title="Cards, boxes and notes" intro="The show card is the one card used everywhere. Info boxes sit on paperLow; guesses get one grey caption per section, never a mark on a heading or inside a card.">
        <Box sx={{ ...grid(280), alignItems: 'start' }}>
          {shows[0] && <ShowCard show={shows[0]} showPhase />}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Card sx={{ p: 3, bgcolor: 'm3.paperLow' }}>
              <Typography variant="h6" component="p">Visit card</Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>paperLow, no outline: the hours on Visit and the facts on show pages.</Typography>
            </Card>
            <Box sx={{ bgcolor: 'm3.paperLow', color: 'm3.onPaperHigh', borderRadius: corner, p: 2, display: 'flex', gap: 1.5 }}>
              <Symbol name="groups" size={24} weight={300} />
              <Typography variant="body1">Info box: paperLow with onPaperHigh text (groups on Home, the opening on show pages).</Typography>
            </Box>
            <Box sx={{ bgcolor: 'm3.tertiaryContainer', color: 'm3.onTertiaryContainer', borderRadius: corner, p: 2.5 }}>
              <Typography variant="body1">Yellow note: tertiaryContainer, for the Visit holidays tip.</Typography>
            </Box>
            <Box><GuessNote>Not announced yet: we’ll add it when the factory does</GuessNote></Box>
          </Box>
          <Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
              <Symbol name="event_available" size={32} weight={300} sx={{ color: 'tertiary.dark', flexShrink: 0 }} />
              <Box>
                <Typography variant="h6" component="p">Thin-line icons</Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>Material Symbols, weight 300, in tertiaryText.</Typography>
              </Box>
            </Box>
            <SectionGuessCaption>Warning caption: the only place a ⚠ appears, at the top or bottom of a section.</SectionGuessCaption>
          </Box>
        </Box>
      </Section>

      <Section tint eyebrow="Forms" title="Fields" intro="Labels sit above the box and never float; required fields carry a red asterisk. On phones the date picker opens as a bottom sheet.">
        <PreviewForm />
      </Section>

      <Section eyebrow="Shape" title="One corner for everything" intro={<>Almost every corner follows one value, <b>cornerRadius</b> in tokens.ts (now {cornerRadius}px, the M3 small step). MUI uses it as <code>theme.shape.borderRadius</code>, so in sx <code>borderRadius: 1</code> means one corner. Change it to change them all.</>}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 7 }}>
          {shapeSteps.map(([name, use]) => {
            const r = shape[name]
            const ours = r === cornerRadius
            return (
              <Box key={name} sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                <Box sx={{ width: 96, height: 64, flexShrink: 0, bgcolor: ours ? 'tertiary.main' : 'm3.paperHigh', borderRadius: `${Math.min(r, 32)}px` }} />
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="subtitle1" component="p">{name} · {r === 999 ? 'pill' : `${r}px`}</Typography>
                  <Typography variant="body2" sx={{ color: use === 'Not used' ? 'text.disabled' : 'text.secondary' }}>{use}</Typography>
                </Box>
              </Box>
            )
          })}
        </Box>
        <Typography variant="h6" component="h3" sx={{ mb: 2 }}>Each component’s corner</Typography>
        <TableContainer sx={{ border: 1, borderColor: 'divider', borderRadius: corner }}>
          <Table size="small" aria-label="Corner radius by component">
            <TableHead>
              <TableRow sx={{ '& th': { fontWeight: 600, bgcolor: 'm3.paperLow', whiteSpace: 'nowrap' } }}>
                <TableCell>Component</TableCell>
                <TableCell>Material Design 3</TableCell>
                <TableCell>This site</TableCell>
                <TableCell>Set in</TableCell>
                <TableCell>How</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {shapeRows.map((r) => (
                <TableRow key={r.component} sx={{ '&:last-child td': { borderBottom: 0 } }}>
                  <TableCell sx={{ fontWeight: 500 }}>{r.component}</TableCell>
                  <TableCell>{r.m3}</TableCell>
                  <TableCell>{r.ours}</TableCell>
                  <TableCell sx={{ color: 'text.secondary' }}><code>{r.where}</code></TableCell>
                  <TableCell>
                    <Box component="span" sx={{ display: 'inline-block', px: r.how === 'square' ? 0 : 1, py: 0.25, borderRadius: corner, bgcolor: howTone[r.how].bg, color: howTone[r.how].fg, whiteSpace: 'nowrap' }}>{r.how}</Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Section>
    </Box>
  )
}

/** Every type style the site uses, largest first, with where it appears (checked against the pages, Dec 2026). */
type TypeRow = { name: string; spec: string; use: string; sample: ReactNode }
type Variant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'subtitle1' | 'subtitle2' | 'body1' | 'body2' | 'caption' | 'button' | 'overline'
/** Font size in px: the phone size, and the desktop one from responsiveFontSizes' last media query. */
function sizes(v: Variant): [number, number] {
  const t = theme.typography[v] as Record<string, unknown>
  const px = (x: unknown) => Math.round(parseFloat(String(x)) * 16)
  const queries = Object.keys(t).filter((k) => k.startsWith('@media'))
  const last = queries.length ? (t[queries[queries.length - 1]] as { fontSize: string }).fontSize : t.fontSize
  return [px(t.fontSize), px(last)]
}
const range = (a: number, b: number, unit = 'px') => (a === b ? `${a}${unit}` : `${a} → ${b}${unit}`)
const signed = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}`
/** Size · weight · letter spacing, phone → desktop where they differ. Letter spacing is in em, so it scales with the size. */
const spec = (v: Variant) => {
  const t = theme.typography[v]
  const [small, big] = sizes(v)
  const em = parseFloat(String(t.letterSpacing ?? 0)) || 0
  const ls = (px: number) => Math.round(em * px * 100) / 100
  const track = ls(small) === ls(big) ? `${signed(ls(big))}px` : `${signed(ls(small))} → ${signed(ls(big))}px`
  return `${range(small, big)} · ${t.fontWeight} · ${track}`
}
const row = (v: Variant, use: string): TypeRow => ({ name: v, spec: spec(v), use, sample: <Typography key={v} variant={v} component="p" sx={{ minWidth: 0 }}>The tannery is open</Typography> })
const typeGroups: [string, string, TypeRow[]][] = [
  ['Headings', 'MUI’s h1–h6 sizes, all Semibold (600), with our own letter spacing ladder. responsiveFontSizes shrinks them on smaller screens: phone → desktop.', [
    row('h1', 'Not used directly'),
    row('h2', 'Page heroes (h1) on every page'),
    row('h3', 'Big section titles: Home feature show, the Factory close'),
    row('h4', 'Section titles, the Book "enquiry sent" title, show part numbers'),
    row('h5', 'Panel and card titles, big numbers, step numbers, Subscribe title, phone menu links'),
    row('h6', 'Card titles, form section titles; FAQ and list headings at 19px'),
  ]],
  ['Text', 'MUI defaults.', [
    row('subtitle1', 'Logo name, today’s hours, emphasised lines, large buttons'),
    row('subtitle2', 'Form question labels (group type, medium), small list heads'),
    row('body1', 'Running text, intros, card text, field text'),
    row('body2', 'Footer text, addresses, phone menu details'),
    row('button', 'Buttons, nav links, chips, status pill, field labels (sentence case)'),
    row('caption', 'Captions, warning captions, helper and error text, dates on show cards, show tags'),
    row('overline', 'Eyebrows above section titles, Factory timeline eras, form step label (was cardCaps)'),
  ]],
]

/** One colour ramp: a swatch per step, with the role that uses it. */
function Ramp({ title, intro, ramp, roles: used }: { title: string; intro: string; ramp: Record<number, string>; roles: Record<number, string> }) {
  const steps = Object.keys(ramp).map(Number)
  return (
    <>
      <Typography variant="h6" component="h3" sx={{ mt: 7, mb: 1 }}>{title}</Typography>
      <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, maxWidth: 720 }}>{intro}</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(3, 1fr)', md: 'repeat(7, 1fr)' }, gap: 1 }}>
        {steps.map((k) => (
          <Box key={k}>
            <Box sx={{ bgcolor: ramp[k], height: 64, borderRadius: corner, border: 1, borderColor: 'divider' }} />
            <Typography variant="caption" component="p" sx={{ mt: 1 }}>{k}{used[k] ? ` · ${used[k]}` : ''}</Typography>
            <Typography variant="caption" component="p" sx={{ color: 'text.secondary' }}>{ramp[k].toUpperCase()}</Typography>
          </Box>
        ))}
      </Box>
    </>
  )
}

function PreviewForm() {
  const [guests, setGuests] = useState('60')
  const [date, setDate] = useState('2027-03-13')
  const [phone, setPhone] = useState('')
  return (
    <Card sx={{ p: { xs: 3, md: 4 }, maxWidth: 760, display: 'grid', gap: 3, gridTemplateColumns: { sm: '1fr 1fr' } }}>
      <TextField select required label="What are you planning?" defaultValue="dinner" sx={{ gridColumn: '1 / -1' }}>
        {['Dinner', 'Party or opening', 'Wedding', 'Workshop'].map((t) => <MenuItem key={t} value={t.split(' ')[0].toLowerCase()}>{t}</MenuItem>)}
      </TextField>
      <NumberField required label="Guests" value={guests} onValue={setGuests} />
      <DatePick label="Date" value={date} onChange={setDate} />
      <TextField required label="Email" placeholder="you@example.com" />
      <PhoneField label="Phone" value={phone} onChange={setPhone} />
      <TextField label="Name" error helperText="Tell us your name" sx={{ gridColumn: '1 / -1' }} />
      <FormControlLabel control={<Checkbox />} label="Keep me posted about new shows" sx={{ gridColumn: '1 / -1' }} />
    </Card>
  )
}
