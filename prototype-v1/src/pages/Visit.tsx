/**
 * Visit: hours, price, directions, good to know, group visits.
 */
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CheckIcon from '@mui/icons-material/Check'
import DirectionsOutlinedIcon from '@mui/icons-material/DirectionsOutlined'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Eyebrow, FormSubmit, Img, SectionGuessCaption } from '../components/Bits'
import { SentDialog } from '../components/SentDialog'
import { NumberField } from '../components/NumberField'
import { Page } from '../components/Page'
import { StatusChip } from '../components/StatusChip'
import { daysLabel, hoursShow, openDaysFor, place, todayIso } from '../data/site'
import {
  groupExpect, groupRules, groupTypes, hoursNotes, nearby, openOn, parking, routes, thingsToKnow, visitPhotos, type Fact,
} from '../data/visit'
import { sectionY, tintPanel, imgCorner, corner } from '../lib/layout'
import { at, cols, grid12, span } from '../theme/grid'
import { DatePick } from '../components/DatePick'
import { Symbol } from '../components/Symbol'
import { PhoneField } from '../components/PhoneField'

const SHOW = hoursShow()
const OPEN_DAYS = openDaysFor(SHOW)
const DAYS = daysLabel(OPEN_DAYS)
const WEEK: [number, string][] = [[1, 'Monday'], [2, 'Tuesday'], [3, 'Wednesday'], [4, 'Thursday'], [5, 'Friday'], [6, 'Saturday'], [0, 'Sunday']]
const today = todayIso()
const onDarkOutline = { color: 'inherit', borderColor: 'rgba(242,241,238,0.6)' }
const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })

/** Heading with the guess marker when needed. */
/** h3 by default; h5 in Opening hours, Things to know and Nearby; h6 in the Getting here box. */
function FactTitle({ f, variant = 'h3', sx }: { f: Fact; variant?: 'h3' | 'h5' | 'h6'; sx?: object }) {
  return <Typography variant={variant} sx={sx}>{f.title}</Typography>
}

// ---------------------------------------------------------------- hero: the 30-second answer (F1)
const wide = cols({ md: [2, 2, 4] }, { md: 8 })
// One row of 2 + 2 + 4 from 1000px (where "Free at openings" first fits in 2 columns); below that 2 + 2 then Where
const factCols = { ...wide, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' }, '@media (min-width: 1000px)': { gridTemplateColumns: wide.gridTemplateColumns.md, '& > :nth-of-type(3)': { gridColumn: 'auto' } } }

function KeyFact({ label, children, sx }: { label: string; children: ReactNode; sx?: object }) {
  return (
    <Box sx={{ borderLeft: 2, borderColor: 'tertiary.main', pl: 2, ...sx }}>
      <Typography variant="overline" sx={{ display: 'block', opacity: 0.7, mb: 0.5 }}>{label}</Typography>
      {children}
    </Box>
  )
}

function Hero() {
  return (
    <Box component="section" sx={{ position: 'relative', bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper', overflow: 'hidden' }}>
      <Img src={visitPhotos.hero} alt="The white factory building with its outside stair and palm trees" sx={{ position: 'absolute', inset: 0, height: '100%' }} />
      <Box sx={{ position: 'absolute', inset: 0, background: { xs: 'linear-gradient(180deg, rgba(22,22,26,0.75) 0%, rgba(22,22,26,0.55) 30%, rgba(22,22,26,0.95) 70%)', md: 'linear-gradient(90deg, rgba(22,22,26,0.95) 0%, rgba(22,22,26,0.8) 45%, rgba(22,22,26,0.15) 100%)' } }} />
      <Container maxWidth="lg" sx={{ position: 'relative', pt: { xs: 14, md: 20 }, pb: { xs: 6, md: 12 } }}>
        <Box sx={span({ sm: 6, md: 8 })}>

          <Typography variant="h1">Plan your visit</Typography>
          <StatusChip sx={{ mt: 3 }} />
          <Box sx={{ ...factCols, rowGap: 2.5, mt: 5 }}>
            <KeyFact label="Open">
              <Typography variant="h6">{DAYS}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>{place.opens}–{place.closes}</Typography>
            </KeyFact>
            <KeyFact label="Entry">
              <Typography variant="h6">€{place.price}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>Free at openings</Typography>
            </KeyFact>
            <KeyFact label="Where" sx={{ gridColumn: { sm: '1 / -1' } }}>
              <Typography variant="h6">Prazeres, Calheta</Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>{place.address[0]}</Typography>
            </KeyFact>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, flexWrap: 'wrap', mt: 5 }}>
            <Button href={place.mapsUrl} target="_blank" rel="noreferrer" variant="contained" color="tertiary" size="large" startIcon={<DirectionsOutlinedIcon />}>Get directions</Button>
            <Button href="#groups" variant="outlined" size="large" sx={onDarkOutline}>Coming as a group?</Button>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- hours
const noteIcons = ['celebration', 'construction', 'event_busy']
function Hours() {
  const dow = new Date(`${today}T12:00:00Z`).getUTCDay()
  const showOn = SHOW.start <= today && today <= SHOW.end
  return (
    <Container id="hours" maxWidth="lg" component="section" sx={{ ...sectionY, scrollMarginTop: 24 }}>

      <Eyebrow>Opening hours</Eyebrow>
      <Typography variant="h2" sx={{ mb: { xs: 4, md: 5 } }}>{DAYS}, {place.opens}–{place.closes}</Typography>
      <Box sx={{ ...grid12, rowGap: 5, alignItems: 'start' }}>
        <Box sx={{ ...at('9 / span 4'), gridRow: { md: 1 } }}>
          <Card sx={{ p: { xs: 2.5, md: 3 }, bgcolor: 'm3.paperLow' }}>
            {WEEK.map(([n, d]) => {
              const open = OPEN_DAYS.includes(n)
              const isToday = showOn && n === dow
              return (
                <Box key={d} sx={{ display: 'flex', justifyContent: 'space-between', py: 1.25, px: 1.5, borderRadius: 1, color: open ? 'text.primary' : 'text.secondary', bgcolor: isToday ? 'm3.paperHigh' : 'transparent' }}>
                  <Typography variant={isToday ? 'subtitle1' : 'body1'} component="p">{d}{isToday ? ' · today' : ''}</Typography>
                  <Typography component="p" variant={isToday ? 'subtitle1' : 'body1'}>{open ? `${place.opens} – ${place.closes}` : 'Closed'}</Typography>
                </Box>
              )
            })}
            <Typography variant="caption" component="p" sx={{ color: 'text.secondary', mt: 1.5, px: 1.5 }}>
              Hours for {SHOW.title}, from the show poster. Last entry about 18:30.
            </Typography>
          </Card>
        </Box>
        <Box sx={{ ...at('1 / span 7'), gridRow: { md: 1 }, display: 'flex', flexDirection: 'column', gap: 3 }}>
          {hoursNotes.map((f, i) => (
            <Box key={f.title} sx={{ display: 'flex', gap: 2 }}>

              <Symbol name={noteIcons[i] ?? 'info'} size={32} weight={300} sx={{ color: 'tertiary.dark', flexShrink: 0 }} />
              <Box>
                <FactTitle f={f} variant="h5" />
                <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>{f.text}</Typography>
              </Box>
            </Box>
          ))}

          <Box sx={{ bgcolor: 'm3.tertiaryContainer', color: 'm3.onTertiaryContainer', borderRadius: corner, p: 2.5, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <Typography variant="body1" sx={{ flex: '1 1 240px' }}>
              Coming on a holiday or a Sunday in winter? Check the Facebook page that morning, it is where changes appear first.
            </Typography>
            <Button href={place.facebookUrl} target="_blank" rel="noreferrer" variant="text" sx={{ color: 'inherit', mx: { xs: 'auto', sm: 0 } }} endIcon={<ArrowForwardIcon />}>Facebook</Button>
          </Box>
        </Box>
      </Box>
      <SectionGuessCaption>The last-entry time is our guess until the factory confirms.</SectionGuessCaption>
    </Container>
  )
}

// ---------------------------------------------------------------- getting here
const routeIcons = ['directions_car', 'beach_access', 'directions_bus']

function GettingHere() {
  return (
    <Box id="getting-here" component="section" sx={{ ...tintPanel, ...sectionY, scrollMarginTop: 24 }}>
      <Container maxWidth="lg">
        <Eyebrow>Getting here</Eyebrow>
        <Typography variant="h2" sx={{ mb: 5 }}>Up the hill from Calheta</Typography>
        <Box sx={{ ...cols({ md: [6, 6] }), rowGap: 3, alignItems: 'stretch' }}>

          <Box sx={{ ...imgCorner, position: 'relative', aspectRatio: { xs: '2 / 3', sm: '1 / 1' }, display: 'flex', alignItems: 'flex-end', p: { xs: 2, sm: 3 } }}>
            <Img src={visitPhotos.aerial} alt="The factory roofs from above, beside the road through Prazeres" sx={{ position: 'absolute', inset: 0, height: '100%' }} />

            <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: { xs: 'linear-gradient(180deg, rgba(22,22,26,0.1) 0%, rgba(22,22,26,0.6) 30%, rgba(22,22,26,0.85) 100%)', sm: 'linear-gradient(180deg, rgba(22,22,26,0) 40%, rgba(22,22,26,0.5) 65%, rgba(22,22,26,0.8) 100%)' } }} />
            <Box sx={{ position: 'relative', color: 'm3.inverseOnPaper', p: 1, width: '100%', display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'flex-end', justifyContent: 'space-between' }}>

              <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
                <Typography variant="h4">{place.address[0]}</Typography>
                <Typography variant="body1" sx={{ opacity: 0.85, mt: 0.5 }}>{place.address.slice(1).join(' · ')}</Typography>
                <Typography variant="caption" component="p" sx={{ opacity: 0.75, mt: 0.5 }}>On the ER210 above Calheta · parking along the road</Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, width: { xs: '100%', sm: 'auto' }, '& .MuiButton-root': { whiteSpace: 'nowrap' } }}>

                <Button href={place.mapsUrl} target="_blank" rel="noreferrer" variant="contained" color="tertiary" startIcon={<DirectionsOutlinedIcon />}>Get directions</Button>
                <Button variant="outlined" sx={onDarkOutline} onClick={() => navigator.clipboard?.writeText(place.address.join(', '))}>
                  Copy address
                </Button>
              </Box>
            </Box>
          </Box>


            <Card sx={{ px: { xs: 2.5, md: 5 }, py: { md: 2.5 }, display: 'flex', flexDirection: 'column' }}>
              {routes.map((r, i) => (
                <Box key={r.title} sx={{ py: 2.5, flex: { md: 1 }, alignItems: { md: 'center' }, display: 'flex', gap: 2, borderTop: i ? 1 : 0, borderColor: 'divider' }}>
                  <Symbol name={routeIcons[i]} weight={300} sx={{ color: 'tertiary.dark', flexShrink: 0 }} />
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 1, alignItems: 'baseline' }}>
                      <FactTitle f={{ ...r, guess: false }} variant="h6" />
                      <Typography variant="button" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>{r.time}</Typography>
                    </Box>
                    <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>{r.text}</Typography>
                  </Box>
                </Box>
              ))}

              <Box sx={{ py: 2.5, flex: { md: 1 }, alignItems: { md: 'center' }, display: 'flex', gap: 2, borderTop: 1, borderColor: 'divider' }}>
                <Symbol name="local_parking" weight={300} sx={{ color: 'tertiary.dark', flexShrink: 0 }} />
                <Box sx={{ flex: 1 }}>
                  <FactTitle f={{ ...parking, guess: false }} variant="h6" />
                  <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>{parking.text}</Typography>
                </Box>
              </Box>
            </Card>
        </Box>

        <SectionGuessCaption>
          Travel times, bus routes and parking are estimates; check before you go. On rally days (Rali Vinho da Madeira, early August) the roads around Prazeres close for hours. The factory has stayed open, but plan extra time.
        </SectionGuessCaption>
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- things to know
// Thin-line Material Symbols, 64px, weight 300, in the tertiary text colour like the hours notes and routes
const knowIcons = ['schedule', 'accessible', 'thermostat', 'photo_camera', 'child_care', 'euro']

function ThingsToKnow() {
  return (
    <Container id="things-to-know" maxWidth="lg" component="section" sx={{ ...sectionY, scrollMarginTop: 24 }}>
      <Eyebrow>Before you come</Eyebrow>
      <Typography variant="h2" sx={{ mb: 10 }}>Things to know</Typography>
      <Box sx={{ ...cols({ sm: [4, 4], md: [4, 4, 4] }), rowGap: { xs: 6, md: 10 } }}>
        {thingsToKnow.map((f, i) => (
          <Box key={f.title} sx={{ ...span({ md: 3 }, { md: 4 }) }}>
            <Symbol name={knowIcons[i] ?? 'info'} size={64} weight={300} sx={{ color: 'tertiary.dark', display: 'block', mb: 1.5 }} />
            <FactTitle f={{ ...f, guess: false }} variant="h5" />
            <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.75 }}>{f.text}</Typography>
          </Box>
        ))}
      </Box>

      <SectionGuessCaption sx={{ mt: { xs: 6, md: 10 } }}>
        Visit length, access, photo rules, children's entry and payment are still to be confirmed with the factory; check before you go.
      </SectionGuessCaption>
    </Container>
  )
}

// ---------------------------------------------------------------- groups (F3)
type Group = {
  type: string; size: string; date: string; alt: string; time: string; tour: boolean; access: string
  name: string; email: string; phone: string; notes: string
}
const emptyGroup: Group = { type: '', size: '', date: '', alt: '', time: 'either', tour: false, access: '', name: '', email: '', phone: '', notes: '' }
const timeLabel: Record<string, string> = { morning: 'Morning (11–13)', afternoon: 'Afternoon (14–18)', either: 'Either is fine' }

/** Live hints keep a fixed height (HINT_H, fits the longest message) so the form never shifts while typing. */
const HINT_H = { xs: 60, sm: 40 }
function Hint({ tone, children }: { tone: 'ok' | 'info' | 'warn'; children: ReactNode }) {
  const color = { ok: 'm3.onPaperHigh', info: 'text.secondary', warn: 'error.main' }[tone]
  const Icon = tone === 'ok' ? CheckIcon : tone === 'warn' ? WarningAmberOutlinedIcon : InfoOutlinedIcon
  return (
    <Box role="status" sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', color, gridColumn: '1 / -1', mt: -1, minHeight: HINT_H }}>
      <Icon sx={{ fontSize: 16, mt: '2px', flexShrink: 0 }} />
      <Typography variant="caption" component="p">{children}</Typography>
    </Box>
  )
}

function SizeHint({ n }: { n: number }) {
  if (!n) return <Hint tone="info">Groups of {groupRules.from} or more pay €{groupRules.perPerson} each.</Hint>
  if (n < groupRules.from) return <Hint tone="info">Under {groupRules.from}? No need to book: just come, €{place.price} each.</Hint>
  const total = n * groupRules.perPerson
  const split = n > groupRules.maxAtOnce ? ` We’ll show you round in two groups.` : ''
  return <Hint tone="ok">Group price: {n} × €{groupRules.perPerson} = €{total}{split}</Hint>
}

function DateHint({ iso }: { iso: string }) {
  if (!iso) return <Hint tone="info">Open {daysLabel(openDaysFor(hoursShow()))}, {place.opens}–{place.closes}. Pick a date to check.</Hint>
  if (iso < today) return <Hint tone="warn">That date has passed.</Hint>
  const { show, open } = openOn(iso)
  if (!show) return <Hint tone="warn">No show on then: the factory is closed between shows. Pick another date, or ask us below.</Hint>
  if (!open) return <Hint tone="warn">Closed on that day ({daysLabel(openDaysFor(show))} only). For big groups we may open: say so in the message.</Hint>
  if (iso === show.start) return <Hint tone="ok">Opening day of {show.title}: free entry, but busy.</Hint>
  return <Hint tone="ok">Open: {show.title} is on.</Hint>
}

function SummaryRow({ label, value }: { label: string; value?: string }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1.25, borderBottom: 1, borderColor: 'rgba(242,241,238,0.15)' }}>
      <Typography variant="body1" sx={{ opacity: 0.7 }}>{label}</Typography>
      <Typography variant="body1" sx={{ textAlign: 'right' }}>{value || '—'}</Typography>
    </Box>
  )
}

function GroupSummary({ g }: { g: Group }) {
  const n = Number(g.size)
  const price = !n ? '' : n < groupRules.from ? `€${n * place.price} at the door` : `€${n * groupRules.perPerson}`
  return (
    <Card sx={{ bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper', p: { xs: 3, md: 4 }, position: { md: 'sticky' }, top: { md: 112 } }}>
      <Typography variant="h5" sx={{ mb: 1 }}>Your group visit</Typography>
      <SummaryRow label="Group" value={g.type} />
      <SummaryRow label="People" value={g.size} />
      <SummaryRow label="Date" value={g.date && longDate(g.date)} />
      <SummaryRow label="Time" value={timeLabel[g.time]} />
      <SummaryRow label="Guided tour" value={g.tour ? 'Yes, please' : 'No'} />
      <SummaryRow label="Estimate" value={price} />
      <Typography variant="caption" component="p" sx={{ opacity: 0.7, mt: 2 }}>
        €{groupRules.perPerson} each from {groupRules.from} people, guided tour included. Pay on the day.
      </Typography>
    </Card>
  )
}

function Groups() {
  const [g, setG] = useState<Group>(emptyGroup)
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  const upd = (p: Partial<Group>) => setG((x) => ({ ...x, ...p }))
  const n = Number(g.size)
  const errors = {
    type: !g.type && 'What kind of group are you?',
    size: !(n > 0) && 'Roughly how many people?',
    date: (!g.date && 'Pick a date, even a rough one') || (g.date < today && 'That date has passed'),
    name: !g.name.trim() && 'Your name, so we know who to write to',
    email: !/^\S+@\S+\.\S+$/.test(g.email) && 'An email address we can reply to',
  }
  const err = (k: keyof typeof errors) => (tried && errors[k]) || undefined
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    const first = (Object.keys(errors) as (keyof typeof errors)[]).find((k) => errors[k])
    if (first) { document.getElementById(`g-${first}`)?.focus(); return }
    setSent(true)
  }
  const reset = () => { setG(emptyGroup); setTried(false) }

  return (
    <Box id="groups" component="section" sx={{ ...tintPanel, ...sectionY, scrollMarginTop: 24 }}>
      <Container maxWidth="lg">
        {(
          <>
            <Box sx={{ ...span({ md: 8 }), mb: 5 }}>
              <Eyebrow>Groups and schools</Eyebrow>
              <Typography variant="h2">Bring a group</Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mt: 2 }}>
                Seniors’ clubs, schools, tour buses, families on a day out: groups of {groupRules.from} or more pay €{groupRules.perPerson} each and get a guided walk through the halls. Tell us when, and we’ll keep the morning for you.
              </Typography>
              <SectionGuessCaption sx={{ mt: 2 }}>Group price, tour and reply time are our guesses until the factory confirms.</SectionGuessCaption>
            </Box>
            <Box sx={{ ...cols({ md: [8, 4] }), rowGap: 4, alignItems: 'start' }}>
              <Card component="form" noValidate onSubmit={submit} aria-label="Group visit request" sx={{ '@media (max-width: 599.95px)': { mx: -3, borderRadius: 0 }, p: { xs: 3, md: 4 }, display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
                <Typography variant="h5" sx={{ gridColumn: '1 / -1' }}>Your visit</Typography>
                <Box sx={{ gridColumn: '1 / -1' }}>
                  <Typography id="g-type-label" variant="subtitle1" component="p" sx={{ mb: 1 }}>What kind of group? <Box component="span" aria-hidden sx={{ color: 'error.main' }}>*</Box></Typography>
                  <Box id="g-type" tabIndex={-1} role="radiogroup" aria-labelledby="g-type-label" sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', outline: 'none' }}>
                    {groupTypes.map((t) => (
                      <Chip
                        key={t} label={t} role="radio" aria-label={t} aria-checked={g.type === t}
                        clickable onClick={() => upd({ type: t })}
                        color={g.type === t ? 'tertiary' : 'default'} variant={g.type === t ? 'filled' : 'outlined'}
                        icon={g.type === t ? <CheckIcon /> : undefined}
                      />
                    ))}
                  </Box>
                  <Typography variant="caption" component="p" sx={{ color: 'error.main', mt: 1, minHeight: 20 }}>{err('type')}</Typography>
                </Box>
                <NumberField id="g-size" required label="How many people?" max={300} value={g.size} onValue={(v) => upd({ size: v })} error={!!err('size')} helperText={err('size') ?? 'Including teachers or guides'} />
                <TextField select label="Time of day" value={g.time} onChange={(e) => upd({ time: e.target.value })}>
                  {Object.entries(timeLabel).map(([k, v]) => <MenuItem key={k} value={k}>{v}</MenuItem>)}
                </TextField>
                <SizeHint n={n} />
                <DatePick id="g-date" required label="Preferred date" value={g.date} onChange={(v) => upd({ date: v })} error={!!err('date')} helperText={err('date') ?? ' '} min={today} />
                <DatePick label="Or another date" value={g.alt} onChange={(v) => upd({ alt: v })} helperText="Helps if the first is taken" min={today} />
                <DateHint iso={g.date} />
                <FormControlLabel
                  sx={{ gridColumn: '1 / -1' }}
                  control={<Checkbox checked={g.tour} onChange={(e) => upd({ tour: e.target.checked })} />}
                  label={<Typography variant="body1">Guided tour with the team (about 20 minutes, English or Portuguese)</Typography>}
                />
                <TextField label="Access needs" value={g.access} onChange={(e) => upd({ access: e.target.value })} helperText="Wheelchairs, walking sticks, a coach that needs space…" sx={{ gridColumn: '1 / -1' }} />

                <Divider sx={{ gridColumn: '1 / -1', mx: { xs: -3, md: -4 }, my: 1 }} />
                <Typography variant="h5" sx={{ gridColumn: '1 / -1' }}>Who should we write to?</Typography>
                <TextField id="g-name" required label="Your name" autoComplete="name" value={g.name} onChange={(e) => upd({ name: e.target.value })} error={!!err('name')} helperText={err('name') ?? ' '} sx={{ gridColumn: '1 / -1' }} />
                <TextField id="g-email" required label="Email" type="email" autoComplete="email" value={g.email} onChange={(e) => upd({ email: e.target.value })} error={!!err('email')} helperText={err('email') ?? ' '} />
                <PhoneField label="Phone" value={g.phone} onChange={(v) => upd({ phone: v })} helperText="Optional, handy on the day" />
                <TextField label="Anything else?" multiline minRows={2} value={g.notes} onChange={(e) => upd({ notes: e.target.value })} sx={{ gridColumn: '1 / -1' }} />
                <FormSubmit label="Request group visit" />
              </Card>
              {/* hidden on phones: it would only repeat the form, below its send button */}
              <Box sx={{ display: { xs: 'none', sm: 'block' }, alignSelf: { md: 'stretch' } }}><GroupSummary g={g} /></Box>
            </Box>
          </>
        )}
        <SentDialog open={sent} onClose={() => setSent(false)} onDone={reset}
          title={`Thanks, ${g.name.split(' ')[0]}. Request sent.`}
          text={`${g.size} people on ${longDate(g.date)}. We’ll confirm by email to ${g.email} within ${groupRules.replyTime}.`}
          steps={groupExpect.map((f) => [f.title, f.text] as [string, string])}
          primary={{ label: 'Back to the home page', href: '/' }}
          secondary={{ label: 'Send another request', onClick: () => setSent(false) }} />
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- nearby
function Nearby() {
  return (
    <Container maxWidth="lg" id="nearby" component="section" sx={sectionY}>
      <Box sx={{ ...grid12, rowGap: 4, alignItems: 'center' }}>
        <Box sx={{ ...at('1 / span 6'), ...imgCorner }}>
          <Img src={visitPhotos.banners} alt="The factory front with show banners and palm trees" ratio="1 / 1" />
        </Box>

        <Box sx={{ ...at('7 / span 6'), width: '100%', ...span({ md: 5 }, { md: 6 }), justifySelf: { md: 'center' } }}>
          <Eyebrow>Make a day of it</Eyebrow>
          <Typography variant="h2" sx={{ mb: 4 }}>Nearby</Typography>
          {nearby.map((f, i) => (
            <Box key={f.title} sx={{ display: 'flex', gap: 3, py: 2.5, borderTop: i ? 1 : 0, borderColor: 'divider' }}>
              <Typography variant="h5" component="span" sx={{ color: 'tertiary.dark', minWidth: 32, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</Typography>
              <Box>
                <FactTitle f={f} variant="h5" />
                <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>{f.text}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  )
}

export default function Visit() {
  return (
    <Page>
        <Hero />
        <Hours />
        <GettingHere />
        <ThingsToKnow />
        <Groups />
        <Nearby />
    </Page>
  )
}
