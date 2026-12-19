/**
 * Book the venue: event types, halls, quick quote, enquiry form.
 */
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import Link from '@mui/material/Link'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import type { Theme } from '@mui/material/styles'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Eyebrow, Img, SectionGuessCaption } from '../components/Bits'
import { cardArea, imgCorner, sectionY, tintPanel, corner } from '../lib/layout'
import { CardCarousel } from '../components/CardCarousel'
import { NumberField } from '../components/NumberField'
import { Page } from '../components/Page'
import { place, todayIso } from '../data/site'
import {
  eventTypes, faq, fitFor, halls, included, layoutLabel, notIncluded, replyTime, venueHero, wholeVenue,
  type Fit, type Layout,
} from '../data/venue'
import { at, cols, grid12, gutter } from '../theme/grid'
import { DatePick } from '../components/DatePick'
import { FormSubmit } from '../components/Bits'
import { SentDialog } from '../components/SentDialog'
import { PhoneField } from '../components/PhoneField'

// ---------------------------------------------------------------- shared state
type Space = 'suggest' | 'machine' | 'long' | 'studio' | 'whole'
/** other: the visitor's own words, used when type is 'other' */
type Booking = { type: string; other: string; guests: string; date: string; space: Space }

const today = todayIso()
/** "Other" is only in the two lists, not among the photo cards; picking it opens a field to describe the event. */
const OTHER = 'other'
const typeOptions = [...eventTypes.map(({ id, label }) => ({ id, label })), { id: OTHER, label: 'Other' }]
const otherField = { label: 'Describe your event', placeholder: 'A market, a book launch, a school visit…', slotProps: { htmlInput: { maxLength: 80 } } }
/** Scroll to a section and move keyboard focus to its heading, so Tab carries on from there. */
const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ block: 'start', behavior: 'smooth' })
  const h = el.querySelector<HTMLElement>('h2, h3')
  if (h) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }) }
}
const layoutOf = (type: string): Layout => eventTypes.find((t) => t.id === type)?.layout ?? 'standing'
const fmtDate = (iso: string) =>
  iso ? new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : ''

function fitText(fit: Fit, layout: Layout) {
  const how = layoutLabel[layout].toLowerCase()
  switch (fit.kind) {
    case 'hall': return `Fits the ${fit.hall.name}: up to ${fit.hall.capacity[layout]}, ${how}`
    case 'whole': return `Needs all three halls: up to ${wholeVenue[layout]}, ${how}`
    case 'too-big': return `More than the factory holds (${wholeVenue[layout]} max, ${how})`
  }
}

/** Live answer under the guest count: which space fits. */
/** Reserve: always take the same space (2 lines), showing a resting hint before any guests are
 * entered, so the card and the hero around it never change height while typing. */
function FitLine({ guests, type, onDark, reserve }: { guests: string; type: string; onDark?: boolean; reserve?: boolean }) {
  const n = Number(guests)
  if (!n) {
    if (!reserve) return null
    return (
      <Box role="status" sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', minHeight: 40, color: onDark ? 'rgba(242,241,238,0.7)' : 'text.secondary' }}>
        <InfoOutlinedIcon sx={{ fontSize: 16, mt: '2px', flexShrink: 0 }} />
        <Typography variant="caption" component="p">Add your guests to see which hall fits.</Typography>
      </Box>
    )
  }
  const layout = layoutOf(type)
  const fit = fitFor(n, layout)
  const bad = fit.kind === 'too-big'
  return (
    <Box role="status" sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', minHeight: reserve ? 40 : undefined, color: bad ? 'error.main' : onDark ? 'tertiary.main' : 'm3.onPaperHigh' }}>
      {bad ? <CloseIcon sx={{ fontSize: 16, mt: '2px', flexShrink: 0 }} /> : <CheckIcon sx={{ fontSize: 16, mt: '2px', flexShrink: 0 }} />}
      <Typography variant="caption" component="p">{fitText(fit, layout)}</Typography>
    </Box>
  )
}


// ---------------------------------------------------------------- hero + quick quote
function Hero({ b, set, onCheck }: { b: Booking; set: (p: Partial<Booking>) => void; onCheck: () => void }) {
  const submit = (e: FormEvent) => { e.preventDefault(); onCheck() }
  return (
    <Box component="section" sx={{ position: 'relative', color: 'm3.inverseOnPaper', bgcolor: 'm3.inversePaper', overflow: 'hidden' }}>
      <Img src={venueHero} alt="Tanning drums and art in the Machine Hall" sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: { xs: 'auto', sm: 0 }, height: { xs: 460, sm: '100%' } }} />
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(22,22,26,0.7) 0%, rgba(22,22,26,0.45) 35%, rgba(22,22,26,0.92) 100%), linear-gradient(90deg, rgba(22,22,26,0.6) 0%, transparent 75%)' }} />
      <Container maxWidth="lg" sx={{ position: 'relative', pt: { xs: 14, md: 20 }, pb: { xs: 6, md: 10 }, ...grid12, rowGap: 5, alignItems: { xs: 'end', md: 'center' } }}>
        <Box sx={at('1 / span 6')}>

          <Typography variant="h2" component="h1">
            Make the factory{' '}<br />yours for a night.
          </Typography>
          <Typography variant="body1" sx={{ mt: 2, maxWidth: 520, opacity: 0.9 }}>
            Three halls in a 1990s tannery, with the machines and the art left in place. Dinners, parties, talks, workshops and shoots.
          </Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: { xs: 3, md: 6 }, rowGap: 3, mt: 5 }}>
            {[['3', 'halls'], ['1,200 m²', 'in total'], [`${wholeVenue.standing}`, 'guests standing']].map(([v, l]) => (
              <Box key={l}>
                <Typography variant="h4" sx={{ color: 'tertiary.main' }}>{v}</Typography>
                <Typography variant="body1" sx={{ opacity: 0.75 }}>{l}</Typography>
              </Box>
            ))}
          </Box>
          <SectionGuessCaption sx={{ color: 'inherit', opacity: 0.7, mt: 4 }}>Capacity and reply time are estimates until the factory confirms them.</SectionGuessCaption>
        </Box>

        <Card id="quote" component="form" onSubmit={submit} aria-label="Quick quote" sx={{ ...at('7 / span 6'), p: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'column', gap: 2, scrollMarginTop: 24 }}>
          <Box>
            <Typography variant="h5">Check your date</Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>Three answers, then we’ll suggest a hall.</Typography>
          </Box>
          <TextField select label="What are you planning?" value={b.type} onChange={(e) => set({ type: e.target.value })}>
            {typeOptions.map((t) => <MenuItem key={t.id} value={t.id}>{t.label}</MenuItem>)}
          </TextField>
          {b.type === OTHER && <TextField {...otherField} value={b.other} onChange={(e) => set({ other: e.target.value })} />}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            <NumberField label="Guests" value={b.guests} onValue={(v) => set({ guests: v })} />
            <DatePick label="Date" value={b.date} onChange={(v) => set({ date: v })} min={today} />
          </Box>
          <FitLine guests={b.guests} type={b.type} reserve />
          <Button type="submit" variant="contained" color="tertiary" size="large" endIcon={<ArrowForwardIcon />}>Continue to enquiry</Button>
          <Typography variant="caption" component="p" sx={{ color: 'text.secondary', textAlign: 'center' }}>Free to ask · we reply within {replyTime}</Typography>
        </Card>
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- event types
function Types({ selected, onPick }: { selected: string; onPick: (id: string) => void }) {
  const phone = useMediaQuery((t: Theme) => t.breakpoints.down('sm'))
  return (
    <Box id="types" component="section" sx={{ ...sectionY, scrollMarginTop: 24, overflowX: 'clip' }}><Container maxWidth="lg">
      <Eyebrow>What you can do here</Eyebrow>
      <Typography variant="h2" sx={{ mb: 1 }}>Pick your kind of event</Typography>
      <Typography variant="body1" sx={{ color: 'text.secondary', mb: 5, maxWidth: 620 }}>
        All of these have happened in the halls already. Pick one and we’ll fill it in for you.
      </Typography>

      {(() => { const cards = eventTypes.map((t) => {
          const on = selected === t.id
          return (
            <Card key={t.id} sx={{ position: 'relative', scrollSnapAlign: 'start', boxShadow: on ? (th) => `inset 0 0 0 3px ${th.palette.tertiary.main}` : 'none' }}>
              <CardActionArea onClick={() => onPick(t.id)} aria-pressed={on} sx={cardArea}>
                <Box sx={{ ...imgCorner, position: 'relative' }}>
                  <Img src={t.img} alt={t.alt} ratio="3 / 2" />
                  {on && (
                    <Box sx={{ position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: '50%', bgcolor: 'tertiary.main', color: 'm3.onTertiary', display: 'grid', placeItems: 'center' }}>
                      <CheckIcon fontSize="small" />
                    </Box>
                  )}
                </Box>
                <Box sx={{ p: { xs: 2, sm: 3 } }}>
                  <Typography variant="h5">{t.label}</Typography>
                  <Typography variant="body1" sx={{ mt: 1, color: 'text.secondary' }}>{t.detail}</Typography>
                </Box>
              </CardActionArea>
            </Card>
          )
        })
        // A swipe carousel on phones (one card at a time, dots); the grid from tablets up
        return phone
          ? <CardCarousel label="Kinds of event" prevLabel="Previous kinds of event" nextLabel="More kinds of event">{cards}</CardCarousel>
          : <Box sx={{ ...cols({ sm: [4, 4], md: [4, 4, 4] }), rowGap: gutter }}>{cards}</Box>
      })()}
      <SectionGuessCaption>Weddings are an estimate until the factory confirms them.</SectionGuessCaption>
    </Container></Box>
  )
}

// ---------------------------------------------------------------- halls
function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box>

      <Typography variant="button" sx={{ color: 'text.secondary', display: 'block' }}>{label}</Typography>
      <Typography variant="h5">{children}</Typography>
    </Box>
  )
}

function Halls({ onAsk }: { onAsk: (space: Space) => void }) {
  return (
    <Box id="halls" component="section" sx={{ ...tintPanel, ...sectionY, scrollMarginTop: 24 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, flexDirection: { xs: 'column', md: 'row' }, mb: 5 }}>
          <Box>
            <Eyebrow>The halls</Eyebrow>
            <Typography variant="h2">Three halls, one factory</Typography>
          </Box>
        </Box>
        <Box sx={{ ...cols({ md: [4, 4, 4] }), rowGap: 3 }}>
          {halls.map((h) => (
            <Card key={h.id} sx={{ display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ ...imgCorner }}><Img src={h.img} alt={h.alt} ratio="3 / 2" /></Box>
              <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
                <Box>
                  <Typography variant="h5">{h.name}</Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>{h.line}</Typography>
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, py: 2, borderTop: 1, borderBottom: 1, borderColor: 'divider' }}>
                  <Stat label="Floor">≈ {h.area} m²</Stat>
                  <Stat label="Ceiling">{h.ceiling}</Stat>
                </Box>
                <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: '1fr auto', rowGap: 0.75 }}>
                  {(Object.keys(layoutLabel) as Layout[]).map((l) => (
                    <Box key={l} sx={{ display: 'contents' }}>
                      <Typography component="dt" variant="body1" sx={{ color: 'text.secondary' }}>{layoutLabel[l]}</Typography>
                      <Typography component="dd" variant="subtitle2" sx={{ m: 0, textAlign: 'right' }}>{h.capacity[l]}</Typography>
                    </Box>
                  ))}
                </Box>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {h.goodFor.map((g) => <Chip key={g} label={g} size="small" variant="outlined" />)}
                </Box>
                <Button variant="tonal" onClick={() => onAsk(h.id)} sx={{ mt: 'auto' }}>Ask about the {h.name}</Button>
              </Box>
            </Card>
          ))}
        </Box>

        <Box sx={{ mt: 3, bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper', borderRadius: corner, overflow: 'hidden' }}>

          <Box sx={{ p: { xs: 3, md: 5 }, display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 3fr) minmax(0, 6fr) minmax(0, 3fr)' }, columnGap: 5, rowGap: 4, alignItems: 'center' }}>
            <Box>
              <Typography variant="h5">The whole factory</Typography>
              <Typography variant="body1" sx={{ opacity: 0.8, mt: 1 }}>Open all three halls into one route for the biggest nights.</Typography>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', columnGap: 3, pl: { md: 5 }, borderLeft: { md: '1px solid rgba(242,241,238,0.16)' } }}>
              {[[wholeVenue.standing, 'standing'], [wholeVenue.dinner, 'seated dinner'], [wholeVenue.theatre, 'rows of chairs']].map(([v, l]) => (
                <Box key={l}>
                  <Typography variant="h4" sx={{ color: 'tertiary.main' }}>{v}</Typography>
                  <Typography variant="body1" sx={{ opacity: 0.7, whiteSpace: { md: 'nowrap' } }}>{l}</Typography>
                </Box>
              ))}
            </Box>
            <Button variant="contained" color="tertiary" size="large" onClick={() => onAsk('whole')} sx={{ justifySelf: { xs: 'stretch', md: 'end' }, whiteSpace: 'nowrap' }}>Ask about the whole factory</Button>
          </Box>
        </Box>
        <SectionGuessCaption>Sizes and capacities are our estimate until the owner confirms them.</SectionGuessCaption>
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- included + FAQ
function Included() {
  return (
    <Container id="included" maxWidth="lg" component="section" sx={{ ...sectionY, ...grid12, rowGap: 6 }}>
      <Box sx={at('1 / span 6')}>
        <Eyebrow>What’s included</Eyebrow>
        <Typography variant="h3" sx={{ mb: 4 }}>Here when you arrive</Typography>
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1.5 }}>
          {included.map((i) => (
            <Box component="li" key={i} sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
              <Box sx={{ width: 28, height: 28, borderRadius: '50%', bgcolor: 'm3.paperHigh', color: 'm3.onPaperHigh', display: 'grid', placeItems: 'center', flex: 'none' }}><CheckIcon sx={{ fontSize: 18 }} /></Box>
              <Typography variant="body1">{i}</Typography>
            </Box>
          ))}
        </Box>
        <Typography variant="h6" sx={{ mt: 4, mb: 1.5 }}>You bring</Typography>
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1 }}>
          {notIncluded.map((i) => (
            <Box component="li" key={i} sx={{ display: 'flex', gap: 1.5, alignItems: 'center', color: 'text.secondary' }}>
              <Box sx={{ width: 28, height: 28, borderRadius: '50%', border: 1, borderColor: 'divider', display: 'grid', placeItems: 'center', flex: 'none' }}><CloseIcon sx={{ fontSize: 16 }} /></Box>
              <Typography variant="body1">{i}</Typography>
            </Box>
          ))}
        </Box>
        <SectionGuessCaption>What’s included is our guess from photos of past events.</SectionGuessCaption>
      </Box>
      <Box sx={at('7 / span 6')}>
        <Eyebrow>Questions</Eyebrow>
        <Typography variant="h3" id="faq" sx={{ mb: 4, scrollMarginTop: 24 }}>Before you ask</Typography>
        {faq.map((f, i) => (
          <Accordion key={f.q} disableGutters defaultExpanded={i === 0} sx={{ bgcolor: 'transparent', borderTop: 1, borderColor: 'divider', '&:before': { display: 'none' }, '&:last-of-type': { borderBottom: 1, borderColor: 'divider' } }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ px: 0, py: 1.5, minHeight: 64 }}>
              <Typography variant="h6" component="span" sx={{ fontSize: '1.1875rem', lineHeight: '1.625rem' }}>{f.q}</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 0, pt: 0, pb: 3 }}>
              <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 620 }}>{f.a}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
        <SectionGuessCaption>Answers are our best guess until the owner checks them.</SectionGuessCaption>
      </Box>
    </Container>
  )
}

// ---------------------------------------------------------------- enquiry
const spaceLabel: Record<Space, string> = { suggest: 'Let us suggest', machine: 'Machine Hall', long: 'Long Hall', studio: 'Studio', whole: 'The whole factory' }
const needsList = ['Help finding a caterer', 'DJ or live music set-up', 'Projector and screen', 'Finishing after 23:00', 'A visit to see the halls first']

type Contact = { name: string; email: string; phone: string; alt: string; decide: string; about: string; needs: string[] }
const emptyContact: Contact = { name: '', email: '', phone: '', alt: '', decide: '', about: '', needs: [] }

/** Tall: the value can need 2 lines on the narrowest phones (< 360 px); reserve them there so the form below doesn't move. */
function SummaryRow({ label, value, tall }: { label: string; value?: string; tall?: boolean }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '72px 1fr', sm: '110px 1fr' }, gap: 1, py: 1.25, ...(tall && { '@media (max-width: 359.95px)': { minHeight: 61 } }), borderBottom: 1, borderColor: 'rgba(242,241,238,0.14)' }}>
      <Typography variant="body1" sx={{ opacity: 0.65 }}>{label}</Typography>
      <Typography variant="body1" sx={{ opacity: value ? 1 : 0.45 }}>{value || '–'}</Typography>
    </Box>
  )
}

function Summary({ b, c }: { b: Booking; c: Contact }) {
  const title = b.type === OTHER ? b.other.trim() || 'Other' : eventTypes.find((t) => t.id === b.type)?.label
  const n = Number(b.guests)
  const layout = layoutOf(b.type)
  const suggested = n ? fitFor(n, layout) : undefined
  const space = b.space !== 'suggest' ? spaceLabel[b.space]
    : suggested?.kind === 'hall' ? `${suggested.hall.name} (suggested)`
    : suggested?.kind === 'whole' ? 'Whole factory (suggested)' : ''
  return (
    <Box sx={{ bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper', borderRadius: corner, p: { xs: 3, md: 4 }, position: { md: 'sticky' }, top: 112 }}>
      <Typography variant="overline" sx={{ color: 'tertiary.main' }}>Your enquiry</Typography>
      <Typography variant="h5" sx={{ mt: 1, mb: 2, overflowWrap: 'anywhere' }}>{title ?? 'Your event'}</Typography>
      <SummaryRow label="Guests" value={n ? `${n} · ${layoutLabel[layout].toLowerCase()}` : ''} />
      <SummaryRow label="Date" value={fmtDate(b.date)} />
      <SummaryRow label="Or" value={fmtDate(c.alt)} />
      <SummaryRow label="Space" value={space} tall />
      <SummaryRow label="From" value={c.name} />
      <Box sx={{ mt: 2 }}><FitLine guests={b.guests} type={b.type} onDark reserve /></Box>
      <Typography variant="caption" component="p" sx={{ mt: 3, opacity: 0.7 }}>
        No payment and no commitment. We check the date and send you a price within {replyTime}.
      </Typography>
    </Box>
  )
}

function Enquiry({ b, set }: { b: Booking; set: (p: Partial<Booking>) => void }) {
  const [c, setC] = useState<Contact>(emptyContact)
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  const upd = (p: Partial<Contact>) => setC((x) => ({ ...x, ...p }))
  const n = Number(b.guests)
  const errors = {
    type: !b.type && 'Pick the kind of event',
    other: b.type === OTHER && !b.other.trim() && 'A few words, so we know what you have in mind',
    guests: !(n > 0) && 'How many people, roughly?',
    date: (!b.date && 'Pick a date, even a rough one') || (b.date < today && 'That date has passed'),
    name: !c.name.trim() && 'Your name, so we know who to write to',
    email: !/^\S+@\S+\.\S+$/.test(c.email) && 'An email address we can reply to',
  }
  const err = (k: keyof typeof errors) => (tried && errors[k]) || undefined
  const tooBig = n > 0 && fitFor(n, layoutOf(b.type)).kind === 'too-big'

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    const first = (Object.keys(errors) as (keyof typeof errors)[]).find((k) => errors[k])
    if (first) { document.getElementById(`f-${first}`)?.focus(); return }
    setSent(true)
  }
  const reset = () => { setTried(false); setC(emptyContact); set({ type: '', other: '', guests: '', date: '', space: 'suggest' }) }

  return (
    <Box id="enquire" component="section" sx={{ ...tintPanel, ...sectionY, scrollMarginTop: 24 }}>
      <Container maxWidth="lg">
            <Eyebrow>Enquiry</Eyebrow>
            <Typography variant="h2" sx={{ mb: 1 }}>Tell us about your event</Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 5 }}>Takes about two minutes. Fields marked <Box component="span" sx={{ color: 'error.main' }}>*</Box> are needed.</Typography>
            <Box sx={{ ...cols({ md: [8, 4] }), rowGap: 4, alignItems: 'start' }}>
              <Card component="form" noValidate onSubmit={submit} aria-label="Event enquiry" sx={{ '@media (max-width: 599.95px)': { mx: -3, borderRadius: 0 }, p: { xs: 3, md: 4 }, display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
                <Typography variant="h5" sx={{ gridColumn: '1 / -1' }}>The event</Typography>
                <TextField id="f-type" select required label="What are you planning?" value={b.type} onChange={(e) => set({ type: e.target.value })} error={!!err('type')} helperText={err('type') ?? ' '} sx={{ gridColumn: '1 / -1' }}>
                  {typeOptions.map((t) => <MenuItem key={t.id} value={t.id}>{t.label}</MenuItem>)}
                </TextField>
                {b.type === OTHER && (
                  <TextField id="f-other" required {...otherField} value={b.other} onChange={(e) => set({ other: e.target.value })} error={!!err('other')} helperText={err('other') ?? ' '} sx={{ gridColumn: '1 / -1' }} />
                )}
                <NumberField id="f-guests" required label="Guests" value={b.guests} onValue={(v) => set({ guests: v })} error={!!err('guests') || tooBig}
                  slotProps={{ formHelperText: { role: 'status' } }}
                  helperText={err('guests') ?? (tooBig
                    ? <>More than we can hold ({wholeVenue[layoutOf(b.type)]}). <Link href={place.facebookUrl} target="_blank" rel="noreferrer" color="inherit" underline="always">Message us on Facebook</Link></>
                    : `The factory holds up to ${wholeVenue.standing} standing, ${wholeVenue.dinner} at dinner`)} />
                <TextField select label="Space" value={b.space} onChange={(e) => set({ space: e.target.value as Space })}>
                  {(Object.keys(spaceLabel) as Space[]).map((s) => <MenuItem key={s} value={s}>{spaceLabel[s]}</MenuItem>)}
                </TextField>
                <DatePick id="f-date" required label="Date" value={b.date} onChange={(v) => set({ date: v })} error={!!err('date')} helperText={err('date') ?? ' '} min={today} />
                <DatePick label="Or another date" value={c.alt} onChange={(v) => upd({ alt: v })} helperText="Helps if your first date is taken" min={today} />
                <DatePick label="You’ll decide by" value={c.decide} onChange={(v) => upd({ decide: v })} helperText="Optional" min={today} sx={{ gridColumn: { sm: '1 / 2' } }} />
                <TextField label="Tell us a little more" multiline minRows={3} value={c.about} onChange={(e) => upd({ about: e.target.value })} placeholder="A 50th birthday dinner, with a band after…" sx={{ gridColumn: '1 / -1' }} />
                <Box sx={{ gridColumn: '1 / -1' }}>
                  <Typography variant="subtitle1" component="p" sx={{ mb: 0.5 }}>Anything you’ll need?</Typography>
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
                    {needsList.map((nd) => (
                      <FormControlLabel key={nd} label={<Typography variant="body1">{nd}</Typography>}
                        control={<Checkbox checked={c.needs.includes(nd)} onChange={(e) => upd({ needs: e.target.checked ? [...c.needs, nd] : c.needs.filter((x) => x !== nd) })} />} />
                    ))}
                  </Box>
                </Box>
                {/* full-width divider: runs edge to edge of the card, past its padding */}
                <Divider sx={{ gridColumn: '1 / -1', mx: { xs: -3, md: -4 }, my: 1 }} />
                <Typography variant="h5" sx={{ gridColumn: '1 / -1' }}>You</Typography>
                <TextField id="f-name" required label="Your name" autoComplete="name" value={c.name} onChange={(e) => upd({ name: e.target.value })} error={!!err('name')} helperText={err('name') ?? ' '} sx={{ gridColumn: '1 / -1' }} />
                <TextField id="f-email" required label="Email" type="email" autoComplete="email" value={c.email} onChange={(e) => upd({ email: e.target.value })} error={!!err('email')} helperText={err('email') ?? ' '} />
                <PhoneField label="Phone" value={c.phone} onChange={(v) => upd({ phone: v })} helperText="Optional" />
                <FormSubmit label="Send enquiry" />
              </Card>
              {/* hidden on phones: it would only repeat the form, below its send button */}
              <Box sx={{ display: { xs: 'none', sm: 'block' }, alignSelf: { md: 'stretch' } }}><Summary b={b} c={c} /></Box>
            </Box>
            <SectionGuessCaption>The reply time is our guess until the factory confirms.</SectionGuessCaption>

        <SentDialog open={sent} onClose={() => setSent(false)} onDone={reset}
          title={<>Thanks, {c.name.split(' ')[0]}.<br />Your enquiry is in.</>}
          text={`We’ll reply to ${c.email} within ${replyTime}.`}
          steps={[['We check the date', 'and hold it for you for a week.'], ['We send a price', 'for your halls, day and hours.'], ['You come and see', 'the halls before you decide.']]}
          primary={{ label: 'Back to the home page', href: '/' }}
          secondary={{ label: 'Start another enquiry', onClick: () => setSent(false) }} />
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- page
export default function BookVenue() {
  // Home's event cards link to /book?type=<id>#enquire, so the form opens with that kind of event picked
  const [b, setB] = useState<Booking>(() => {
    const t = new URLSearchParams(window.location.search).get('type') ?? ''
    return { type: eventTypes.some((e) => e.id === t) ? t : '', other: '', guests: '', date: '', space: 'suggest' }
  })
  const set = (p: Partial<Booking>) => setB((x) => ({ ...x, ...p }))
  return (
    <Page>
        <Hero b={b} set={set} onCheck={() => scrollTo('enquire')} />
        <Types selected={b.type} onPick={(id) => { set({ type: id }); scrollTo('enquire') }} />
        <Halls onAsk={(space) => { set({ space }); scrollTo('enquire') }} />
        <Included />
        <Enquiry b={b} set={set} />
    </Page>
  )
}
