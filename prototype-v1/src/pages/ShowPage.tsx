/**
 * One show: poster, date and one action up top, then what's in the halls, photos and a visit card.
 */
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import DirectionsOutlinedIcon from '@mui/icons-material/DirectionsOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import type { ReactNode } from 'react'
import { Eyebrow, GuessNote, Img, SectionGuessCaption } from '../components/Bits'
import { PhaseTag, ShowCard } from '../components/ShowCard'
import { Page } from '../components/Page'
import { daysLabel, hoursFor, openDaysFor, phaseOf, place, priceFor, shows, todayIso, type Show } from '../data/site'
import { icsHref } from '../lib/calendar'
import { sectionY, imgCorner, corner } from '../lib/layout'
import { CardCarousel } from '../components/CardCarousel'
import { SquareGallery } from '../components/SquareGallery'
import { fmtRange } from '../lib/status'
import { at, cols, colWidth, grid12, span } from '../theme/grid'

const today = todayIso()
const longDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const daysUntil = (iso: string) => Math.round((Date.parse(`${iso}T12:00:00Z`) - Date.parse(`${today}T12:00:00Z`)) / 86400000)

function whenLine(s: Show) {
  const p = phaseOf(s, today)
  if (p === 'upcoming') { const n = daysUntil(s.start); return n === 1 ? 'Opens tomorrow' : `Opens in ${n} days` }
  if (p === 'on') return `On now · last day ${longDate(s.end)}`
  return `Ended ${longDate(s.end)}`
}

function Top({ s }: { s: Show }) {
  const p = phaseOf(s, today)
  return (
    <Box component="section" sx={{ bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper', pt: { xs: 11, md: 15 }, pb: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Link href="/whats-on" variant="button" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, opacity: 0.8, mb: { xs: 3, md: 5 } }}>
          <ArrowBackIcon fontSize="small" /> What’s on
        </Link>
        <Box sx={{ ...grid12, rowGap: { xs: 3, md: 4 }, alignItems: 'center' }}>
          <Box sx={{ ...at('1 / span 6'), ...imgCorner, boxShadow: '0 32px 64px -24px rgba(0,0,0,0.7)', maxWidth: { xs: 'none', sm: colWidth({ sm: 4 }).sm, md: 'none' }, mx: { xs: 'auto', md: 0 }, width: '100%' }}>
            <Img src={s.poster} alt={`Cover artwork for ${s.title}`} ratio="1 / 1" />
          </Box>

          <Box sx={{ ...at('7 / span 6'), display: 'flex', flexDirection: 'column', gap: { xs: 3, md: 4 }, width: '100%', ...span({ md: 5 }, { md: 6 }), justifySelf: { md: 'center' } }}>
            <Box>

              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap' }}>

                <PhaseTag phase={p} sx={{ bgcolor: 'transparent', border: 1, ...(p === 'past' ? { color: 'inherit', borderColor: 'rgba(242,241,238,0.35)' } : { color: 'tertiary.main', borderColor: 'tertiary.main' }) }} />
                <Typography variant="subtitle1" component="p" sx={{ color: 'tertiary.main' }}>{p === 'past' ? fmtRange(s) : p === 'on' ? `Last day ${longDate(s.end)}` : `${whenLine(s)} · ${fmtRange(s)}`}</Typography>
              </Box>
              <Typography variant="h1" sx={{ mt: 2 }}>{s.title}</Typography>
              <Typography variant="h6" sx={{ opacity: 0.8, mt: 0.5 }}>{s.artist}</Typography>
              {s.festival && <Typography variant="body1" sx={{ opacity: 0.75, mt: 1 }}>Part of {s.festival}</Typography>}
            </Box>
            <Typography variant="body1" sx={{ opacity: 0.8 }}>{s.summary ?? s.blurb}</Typography>

            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', flexDirection: { xs: 'column', sm: 'row' } }}>
              {p === 'past' ? (
                <Button variant="contained" color="tertiary" size="large" href="/whats-on" endIcon={<ArrowForwardIcon />}>See what’s on now</Button>
              ) : (
                <>
                  <Button variant="contained" color="tertiary" size="large" href="/visit">Plan your visit</Button>
                  <Button variant="outlined" size="large" startIcon={<CalendarMonthOutlinedIcon />} href={icsHref(s)} download={`${s.id}.ics`} sx={{ color: 'inherit', borderColor: 'rgba(242,241,238,0.6)' }}>
                    Add opening to calendar
                  </Button>
                </>
              )}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

function Fact({ label, children, last }: { label: string; children: ReactNode; last?: boolean }) {
  return (
    <Box sx={{ py: 2, borderBottom: last ? 0 : 1, borderColor: 'divider', ...(last && { pb: 0 }) }}>
      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>{label}</Typography>
      {children}
    </Box>
  )
}

function VisitCard({ s }: { s: Show }) {
  const [opens, closes] = hoursFor(s)
  const price = priceFor(s)
  const past = phaseOf(s, today) === 'past'
  return (
    // No outline; the card's own fill sets it apart
    <Card sx={{ p: 3, position: { md: 'sticky' }, top: 112, bgcolor: 'm3.paperLow' }}>
      <Typography variant="h6">{past ? 'When it was on' : 'Visit'}</Typography>
      <Fact label="Dates"><Typography variant="h6">{fmtRange(s)}</Typography></Fact>
      <Fact label="Open">
        <Typography variant="h6">{daysLabel(openDaysFor(s))}, {opens}–{closes}</Typography>
      </Fact>
      <Fact label="Entry">
        <Typography variant="h6">{price ? `€${price}, all exhibitions` : 'Free'}</Typography>
        {price > 0 && <Typography variant="body1" sx={{ color: 'text.secondary' }}>Free on opening day ({longDate(s.start)})</Typography>}
      </Fact>

      <Fact label="Where" last={past}>
        <Typography variant="h6">{place.address[0]}</Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>{place.address[1]}</Typography>
      </Fact>
      {!past && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 3 }}>
          <Button variant="contained" href={place.mapsUrl} target="_blank" rel="noreferrer" startIcon={<DirectionsOutlinedIcon />}>Get directions</Button>
          <Link href="/visit#getting-here" variant="button" sx={{ alignSelf: 'center', mt: 1 }}>Groups, parking and access</Link>
        </Box>
      )}
    </Card>
  )
}

function Body({ s }: { s: Show }) {
  return (
    <Container maxWidth="lg" component="section" sx={{ ...sectionY, ...cols({ md: [8, 4] }), rowGap: 5, alignItems: 'start' }}>
      <Box>
        <Eyebrow>In the halls</Eyebrow>
        <Typography variant="h2" sx={{ mb: 4 }}>
          {s.parts.length > 1 ? `${s.parts.length} exhibitions, one ticket` : 'The exhibition'}
        </Typography>
        <Box sx={{ display: 'grid', gap: 2 }}>
          {s.parts.map((pt, i) => (
            <Box key={pt.title} sx={{ ...cols({ xs: [1, 3], sm: [1, 7], md: [1, 7] }, { md: 8 }), py: 3, borderTop: 1, borderColor: 'divider' }}>
              <Typography variant="h4" component="span" sx={{ color: pt.tba ? 'text.disabled' : 'tertiary.dark' }}>{String(i + 1).padStart(2, '0')}</Typography>
              <Box>
                <Typography variant="h4" sx={{ color: pt.tba ? 'text.secondary' : 'text.primary' }}>{pt.title}</Typography>
                <Typography variant="h6" sx={{ color: 'text.secondary' }}>{pt.artist}</Typography>
                <Typography variant="body1" sx={{ mt: 1.5, maxWidth: 620 }}>{pt.text}</Typography>
                {pt.tba && <Box sx={{ mt: 1.5 }}><GuessNote>Not announced yet: we’ll add it when the factory does</GuessNote></Box>}
              </Box>
            </Box>
          ))}
        </Box>
        {s.opening && (
          <Box sx={{ mt: 4, bgcolor: 'm3.tertiaryContainer', color: 'm3.onTertiaryContainer', borderRadius: corner, p: 3 }}>
            <Typography variant="h6">Opening day</Typography>
            <Typography variant="body1">{s.opening}</Typography>
          </Box>
        )}
        {s.gallery.length > 0 && (
          <>
            <Typography variant="h2" sx={{ mt: 8, mb: 3 }}>In the factory</Typography>

            <SquareGallery items={s.gallery.slice(0, 3)} label={`Photos of ${s.title}`} />
            <Typography variant="caption" component="p" sx={{ color: 'text.secondary', mt: 1.5 }}>Photos: A Fábrica de Prazeres on Facebook. Artworks © the artists.</Typography>
          </>
        )}
      </Box>
      <VisitCard s={s} />
      {s.guessEnd && <SectionGuessCaption sx={{ gridColumn: '1 / -1', mt: 0 }}>Closing date is our guess.</SectionGuessCaption>}
    </Container>
  )
}

function More({ s }: { s: Show }) {
  const others = shows.filter((x) => x.id !== s.id)
  return (
    // The Home past-shows carousel: 4-column cards, arrows under the row; the row runs to the screen edges
    <Box component="section" sx={{ ...sectionY, overflowX: 'clip' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 4 }}>
          <Typography variant="h2">More shows</Typography>
          <Link href="/whats-on#archive" variant="button" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>All shows <ArrowForwardIcon fontSize="small" /></Link>
        </Box>
        <CardCarousel label="More shows" prevLabel="Previous shows" nextLabel="More shows">
          {others.map((o) => <ShowCard key={o.id} show={o} showPhase sx={{ scrollSnapAlign: 'start' }} />)}
        </CardCarousel>
      </Container>
    </Box>
  )
}

function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ pt: 20, pb: 12, textAlign: 'center' }}>
      <Typography variant="h1">We can’t find that show</Typography>
      <Typography variant="body1" sx={{ color: 'text.secondary', mt: 2 }}>It may have moved. Everything we’ve shown is on the What’s on page.</Typography>
      <Button variant="contained" href="/whats-on" sx={{ mt: 4 }}>See what’s on</Button>
    </Container>
  )
}

export default function ShowPage({ id }: { id: string }) {
  const s = shows.find((x) => x.id === id)
  return (
    <Page>
        {s ? (<><Top s={s} /><Body s={s} /><More s={s} /></>) : <><Box sx={{ bgcolor: 'm3.inversePaper', pt: { xs: 8, md: 11 } }} /><NotFound /></>}
    </Page>
  )
}
