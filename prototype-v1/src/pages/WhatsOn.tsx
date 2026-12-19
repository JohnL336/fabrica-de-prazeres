/**
 * What's on: the current show, what comes next, past shows.
 */
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { Eyebrow, Img, SectionGuessCaption } from '../components/Bits'
import { ShowCard } from '../components/ShowCard'
import { Page } from '../components/Page'
import { visuallyHidden } from '@mui/utils'
import { StatusChip } from '../components/StatusChip'
import { daysLabel, hoursFor, openDaysFor, phaseOf, place, priceFor, showHref, shows, todayIso } from '../data/site'
import { icsHref } from '../lib/calendar'
import { sectionY, imgCorner } from '../lib/layout'
import { fmtRange } from '../lib/status'
import { at, cols, grid12, gutter, span } from '../theme/grid'

const today = todayIso()
const daysUntil = (iso: string) => Math.round((Date.parse(`${iso}T12:00:00Z`) - Date.parse(`${today}T12:00:00Z`)) / 86400000)

/** The show that leads the page: the one on now, else the next one, else the latest. */
const feature = shows.find((s) => phaseOf(s, today) === 'on') ?? [...shows].reverse().find((s) => phaseOf(s, today) === 'upcoming') ?? shows[0]
const featurePhase = phaseOf(feature, today)

function Feature() {
  const [opens, closes] = hoursFor(feature)
  const n = daysUntil(feature.start)
  // The overline carries the dates so upcoming and past shows add the range
  const range = fmtRange(feature)
  const when = (featurePhase === 'upcoming' ? `${n === 1 ? 'Opens tomorrow' : `Opens in ${n} days`} · ${range}` : featurePhase === 'on' ? `On now · until ${fmtRange(feature).split('– ')[1]}` : `Last show · ${range}`)
  return (
    <Box component="section" sx={{ bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper', pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        {/* The menu already says What’s on, so the page title is for screen readers only */}
        <Typography variant="h1" sx={visuallyHidden}>What’s on</Typography>
        <StatusChip sx={{ display: { xs: 'inline-flex', sm: 'none' }, mb: 4 }} />
        <Box sx={{ ...grid12, rowGap: { xs: 3, md: 4 }, alignItems: 'center' }}>
          <Box component="a" href={showHref(feature)} sx={{ ...at('1 / span 6'), display: 'block', ...imgCorner, boxShadow: '0 32px 64px -24px rgba(0,0,0,0.7)' }}>
            <Img src={feature.poster} alt={`Cover artwork for ${feature.title}`} ratio="1 / 1" />
          </Box>


          {/* Text held to 5 of the 6 columns and centred in the right half; the button row may run a little wider so both buttons stay on one line */}
          <Box sx={{ ...at('7 / span 6'), display: 'flex', flexDirection: 'column', gap: { xs: 3, md: 4 }, width: '100%', ...span({ md: 5 }, { md: 6 }), justifySelf: { md: 'center' } }}>
            <Box>

              <Typography variant="subtitle1" component="p" sx={{ color: 'tertiary.main' }}>{when}</Typography>
              <Typography variant="h2" sx={{ mt: 2 }}>{feature.title}</Typography>
              <Typography variant="h6" sx={{ opacity: 0.8, mt: 0.5 }}>{feature.artist}</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                <Chip label={`${daysLabel(openDaysFor(feature))} · ${opens}–${closes}`} variant="outlined" sx={{ color: 'inherit', borderColor: 'rgba(242,241,238,0.35)' }} />
                <Chip label={priceFor(feature) ? `€${priceFor(feature)} · one ticket` : 'Free'} variant="outlined" sx={{ color: 'inherit', borderColor: 'rgba(242,241,238,0.35)' }} />
                <Chip label="Free on opening day" variant="outlined" sx={{ color: 'inherit', borderColor: 'rgba(242,241,238,0.35)' }} />
              </Box>
            </Box>


            <Typography variant="body1" sx={{ opacity: 0.8 }}>{feature.summary ?? feature.blurb}</Typography>

            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: { xs: 'wrap', lg: 'nowrap' }, width: { lg: 'max-content' }, flexDirection: { xs: 'column', sm: 'row' } }}>
              {featurePhase !== 'past' && (
                <Button variant="contained" color="tertiary" size="large" startIcon={<CalendarMonthOutlinedIcon />} href={icsHref(feature)} download={`${feature.id}.ics`}>
                  Add opening to calendar
                </Button>
              )}
              <Button variant="outlined" size="large" href={showHref(feature)} endIcon={<ArrowForwardIcon />} sx={{ color: 'inherit', borderColor: 'rgba(242,241,238,0.6)' }}>
                About the show
              </Button>
            </Box>
          </Box>
        </Box>
        {feature.guessEnd && <SectionGuessCaption sx={{ color: 'inherit', opacity: 0.7, mt: 4 }}>Closing date is our guess.</SectionGuessCaption>}
      </Container>
    </Box>
  )
}

/** From the hand-painted wall sign: 3x HALLS · 2x EXHIBITIONS · 1x ENTRY. */
function OneTicket() {
  const tiles = [['3', 'halls', 'Machine Hall, Long Hall and Studio'], ['2', 'exhibitions', 'Usually two shows run side by side'], ['1', 'entry', `€${place.price} for everything; free on opening days`]]
  return (
    <Box component="section" aria-label="How a visit works" sx={{ bgcolor: 'm3.paperLow' }}>
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 }, ...cols({ md: [4, 4, 4] }), rowGap: { xs: 3, md: 4 } }}>
        {tiles.map(([n, w, line], i) => (
          // Dividers between the blocks (secondary 150): a line above on phones, a line to the left from md; colour set per breakpoint so the responsive border doesn't reset it
          <Box key={w} sx={i === 0 ? undefined : { borderTop: { xs: 1, md: 0 }, borderLeft: { md: 1 }, borderColor: { xs: 'm3.outlineVariant', md: 'm3.outlineVariant' }, pt: { xs: 3, md: 0 }, pl: { md: 3 } }}>
            <Typography variant="h4" component="p">{n} {w}</Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>{line}</Typography>
          </Box>
        ))}
      </Container>
    </Box>
  )
}

function Archive() {
  const past = shows.filter((s) => s.id !== feature.id)
  const years = [...new Set(past.map((s) => s.start.slice(0, 4)))]
  const [year, setYear] = useState('all')
  const list = past.filter((s) => year === 'all' || s.start.startsWith(year))
  return (
    <Box id="archive" component="section" sx={{ ...sectionY, scrollMarginTop: 24 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', gap: 2, alignItems: { sm: 'flex-end' }, justifyContent: 'space-between', flexDirection: { xs: 'column', sm: 'row' }, mb: 4 }}>
          <Box>
            <Eyebrow>Archive</Eyebrow>
            <Typography variant="h2">Every show so far</Typography>
          </Box>
          <Box role="group" aria-label="Filter by year" sx={{ display: 'flex', gap: 1 }}>
            {['all', ...years].map((y) => (
              <Chip key={y} label={y === 'all' ? 'All' : y} clickable onClick={() => setYear(y)} aria-pressed={year === y}
                color={year === y ? 'primary' : 'default'} variant={year === y ? 'filled' : 'outlined'} />
            ))}
          </Box>
        </Box>

        <Box sx={{ ...cols({ xs: [4], sm: [4, 4], md: [4, 4, 4] }), rowGap: gutter }}>
          {list.map((s) => <ShowCard key={s.id} show={s} showPhase={phaseOf(s, today) !== 'past'} />)}
        </Box>
        <Typography variant="caption" component="p" sx={{ color: 'text.secondary', mt: 3 }}>
          Before 2026 the factory opened only for short summer shows. The official opening was 30 April 2026.
        </Typography>
      </Container>
    </Box>
  )
}

export default function WhatsOn() {
  return (
    <Page>
        <Feature />
        <OneTicket />
        <Archive />

    </Page>
  )
}
