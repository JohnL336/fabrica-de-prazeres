/**
 * Home: live state, start here, what's on, the factory, book the venue, press, visit.
 */
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import DirectionsOutlinedIcon from '@mui/icons-material/DirectionsOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { Eyebrow, Img, SectionGuessCaption } from '../components/Bits'
import { Symbol } from '../components/Symbol'
import { cardArea, clamp, darkPanel, sectionY, tintPanel, imgCorner, corner } from '../lib/layout'
import { CardCarousel } from '../components/CardCarousel'
import { PressMark } from '../components/PressMark'
import { Page } from '../components/Page'
import { StatusChip } from '../components/StatusChip'
import { daysLabel, hoursShow, openDaysFor, place, press, showHref, shows } from '../data/site'
import { icsHref } from '../lib/calendar'
import { fmtRange, getStatus } from '../lib/status'
import drum from '../assets/photos/drum.jpg'
import groupFacade from '../assets/photos/group-facade.jpg'
import longTable from '../assets/photos/long-table.jpg'
import warholMachines from '../assets/photos/warhol-machines.jpg'
import islandWaterfall from '../assets/photos/island-waterfall.jpg'
import skinPink from '../assets/photos/skin-pink.jpg'
import { at, cols, grid12, gutter, span } from '../theme/grid'
import { eventTypes } from '../data/venue'

/** Opening days follow the current (or next) show: Monkey mind opens Wed–Sun. */
const HOURS_SHOW = hoursShow()
const OPEN_DAYS = openDaysFor(HOURS_SHOW)
const DAYS = daysLabel(OPEN_DAYS)
const WEEK: [number, string][] = [[1, 'Monday'], [2, 'Tuesday'], [3, 'Wednesday'], [4, 'Thursday'], [5, 'Friday'], [6, 'Saturday'], [0, 'Sunday']]


// ---------------------------------------------------------------- Hero
function Hero() {
  return (
    <Box id="top" component="section" sx={{ position: 'relative', minHeight: { xs: 640, sm: 'min(900px, 56.25vw)' }, color: 'm3.inverseOnPaper', display: 'flex', alignItems: 'flex-end', overflow: 'hidden', bgcolor: 'm3.inversePaper' }}>

      <Img src={place.heroImages.day} alt="An opening night: visitors among Warhol prints and the old tanning drums" sx={{ position: 'absolute', inset: 0, height: '100%' }} />

      <Box sx={{ position: 'absolute', inset: 0, background: {
        xs: 'linear-gradient(180deg, rgba(22,22,26,0.5) 0%, rgba(22,22,26,1) 100%)',
        sm: 'linear-gradient(180deg, rgba(22,22,26,0.6) 0%, rgba(22,22,26,0.1) 28%, rgba(22,22,26,0.72) 55%, rgba(22,22,26,0.94) 100%), linear-gradient(90deg, rgba(22,22,26,0.45) 0%, transparent 70%)',
      } }} />
      <Container maxWidth="lg" sx={{ position: 'relative', pb: { xs: 6, md: 10 }, pt: 16 }}>
        <StatusChip sx={{ display: { xs: 'inline-flex', sm: 'none' }, mb: 3 }} />
        <Typography variant="h1" sx={{ maxWidth: 820 }}>
          A 1990s tannery,{' '}<br />now full of art.
        </Typography>
        <Typography variant="body1" sx={{ mt: 2, maxWidth: 560, opacity: 0.9 }}>
          Three halls, the old machines still in place, and a new exhibition every season. Come and see it, or make it yours for a night.
        </Typography>

        <Box sx={{ display: { xs: 'grid', sm: 'flex' }, gridTemplateColumns: '1fr 1fr', gap: 1.5, mt: 4, flexWrap: 'wrap', '& > *': { minWidth: 0, px: { xs: 2, sm: 4 }, whiteSpace: 'nowrap' } }}>
          <Button href="#visit" variant="contained" color="tertiary" size="large">Plan your visit</Button>
          <Button href="/book" variant="outlined" size="large" sx={{ color: 'inherit', borderColor: 'rgba(242,241,238,0.7)', '&:hover': { borderColor: 'm3.inverseOnPaper', bgcolor: 'rgba(242,241,238,0.08)' } }}>
            Book the venue
          </Button>
        </Box>
        <LiveStrip />
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- Live strip
function LiveStrip() {
  const st = getStatus()
  const show = st.kind === 'between-shows' ? st.next : st.show
  if (!show) return null
  const label = st.kind === 'between-shows' ? 'Next opening' : 'Now on'
  return (
    // The last row of the hero, above a thin line
    <Box sx={{ mt: { xs: 5, md: 7 }, pt: 2.5, borderTop: '1px solid rgba(242,241,238,0.24)', display: 'flex', alignItems: 'center', gap: { xs: 1, md: 3 }, flexWrap: 'wrap' }}>
        <Typography variant="overline" sx={{ color: 'tertiary.main' }}>{label}</Typography>
        <Typography variant="h6">{show.title}</Typography>
        <Typography variant="body2" sx={{ opacity: 0.75 }}>
          {fmtRange(show)} · €{place.price}, free on opening day
        </Typography>
        <Link href={showHref(show)} variant="button" sx={{ ml: { md: 'auto' }, display: 'inline-flex', alignItems: 'center', gap: 0.5, color: 'tertiary.main' }}>
          See the show <ArrowForwardIcon fontSize="small" />
        </Link>
    </Box>
  )
}

// ---------------------------------------------------------------- Three doors
const doors = [
  { title: 'Visit', line: `${DAYS} ${place.opens}–${place.closes} · €${place.price}`, href: '/visit', img: groupFacade, alt: 'A group of visitors in front of the factory' },
  { title: "What's on", line: 'Exhibitions in three halls', href: '/whats-on', img: warholMachines, alt: 'Warhol prints between the tanning drums' },
  { title: 'Book the venue', line: 'Dinners, parties, weddings, workshops', href: '/book', img: longTable, alt: 'A long table set for dinner in a hall' },
]
function Doors() {
  return (
    <Container maxWidth="lg" component="section" aria-label="Start here" sx={sectionY}>

      <Box sx={{ ...cols({ xs: [4], sm: [4, 4], md: [4, 4, 4] }), rowGap: 3 }}>

        {doors.map((d) => (
          <Card key={d.title} sx={{
            bgcolor: 'm3.paper',
            // No elevation; the arrow still nudges on hover
            '& .door-arrow': { transition: 'transform 150ms' }, '&:hover .door-arrow': { transform: 'translateX(4px)' } }}>
            <CardActionArea href={d.href}>
              <Box sx={{ ...imgCorner }}><Img src={d.img} alt={d.alt} ratio="3 / 2" /></Box>
              <Box sx={{ p: 3 }}>

                <Typography variant="h5" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {d.title}
                  <ArrowForwardIcon className="door-arrow" aria-hidden sx={{ flex: 'none' }} />
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary' }}>{d.line}</Typography>
              </Box>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Container>
  )
}

// ---------------------------------------------------------------- What's on
function WhatsOn() {
  const st = getStatus()
  const feature = st.kind === 'between-shows' ? st.next ?? shows[0] : st.show
  const past = shows.filter((s) => s.id !== feature.id && s.end < (feature.start))
  const isNext = st.kind === 'between-shows'
  return (
    <Box id="whats-on" component="section" sx={{ ...tintPanel, ...sectionY, overflowX: 'clip' }}>
      <Container maxWidth="lg">


        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', columnGap: 2, rowGap: 1, mb: 3 }}>
          <Typography variant="h5">What’s on</Typography>

          <Chip label={`${isNext ? 'Opens ' : 'Now · '}${fmtRange(feature)}`} sx={{ bgcolor: 'm3.tertiaryContainer', color: 'm3.onTertiaryContainer' }} />
        </Box>

        <Box sx={{ ...grid12, bgcolor: 'm3.paper', borderRadius: corner, overflow: 'hidden', rowGap: 0 }}>


          <Box sx={{ ...at('1 / span 6'), alignSelf: 'center', ...imgCorner }}>
            <Img src={feature.poster} alt={`Cover artwork for ${feature.title}`} ratio="1 / 1" />
          </Box>

          <Box sx={{ ...at('7 / span 6'), display: 'flex', flexDirection: 'column', justifyContent: 'center', p: { xs: 3, md: 5 }, px: { md: 0 } }}>
           <Box sx={{ width: '100%', ...span({ md: 5 }, { md: 6 }), mx: 'auto', display: 'flex', flexDirection: 'column', gap: { xs: 3, md: 4 } }}>
            <Box>
              <Typography variant="h3">{feature.title}</Typography>
              <Typography variant="h6" component="p" sx={{ color: 'text.secondary', mt: 0.5 }}>{feature.artist}</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                <Chip label={`€${place.price} entry`} variant="outlined" />
                <Chip label="Free on opening day" variant="outlined" />
                <Chip label={`${daysLabel(openDaysFor(feature))} ${place.opens}–${place.closes}`} variant="outlined" />
              </Box>
            </Box>

            <Typography variant="body1" sx={{ display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{feature.summary ?? feature.blurb}</Typography>

            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', flexDirection: { xs: 'column', sm: 'row' } }}>
              <Button size="large" variant="contained" startIcon={<CalendarMonthOutlinedIcon />} href={icsHref(feature)} download={`${feature.id}.ics`}>
                Add to calendar
              </Button>
              <Button size="large" variant="outlined" href={showHref(feature)}>About the show</Button>
            </Box>
           </Box>
          </Box>
        </Box>
        {feature.guessEnd && <SectionGuessCaption>Closing date is our guess.</SectionGuessCaption>}

        <PastCarousel past={past} />
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- The Factory
const factoryGallery: { src: string; alt: string; position?: string }[] = [
  { src: drum, alt: 'A wooden tanning drum' },
  // Framed from the top so the painted portrait stays whole
  { src: skinPink, alt: 'A pink-lit room from Skin | Pele: a large painted portrait and a wheelbarrow of shoes', position: '50% 15%' },
  { src: islandWaterfall, alt: 'A wall-sized photograph of a waterfall and two island landscapes, beside a striped pillar' },
]

/** Thin rule on the dark Factory section */
const onDarkRule = 'rgba(242,241,238,0.2)'

function Factory() {
  const stats = [['1993', 'tannery opened'], ['1,200 m²', 'three halls'], ['2026', 'opened to art']]
  return (
    <Box id="factory" component="section" sx={{ ...darkPanel, ...sectionY }}>

      <Container maxWidth="lg" sx={{ ...grid12, rowGap: 5, alignItems: 'center' }}>

        <Box sx={at('1 / span 5')}>
         <Box sx={span({ xs: 4, sm: 8, md: 4 }, { md: 5 })}>
          <Eyebrow onDark>The Factory</Eyebrow>
          <Typography variant="h3">Built to tan leather. Kept for art.</Typography>
          <Typography variant="body1" sx={{ mt: 3, opacity: 0.8 }}>
            The tannery ran for a single year, 1993 to 1994. The tanning drums, the rollers and the striped pillars never left. Since April 2026 they share the halls with painting, photography and print.
          </Typography>

          <Box component="dl" sx={{ m: 0, mt: 5, borderTop: 1, borderColor: onDarkRule }}>
            {stats.map(([v, l]) => (
              <Box key={l} sx={{ display: 'flex', alignItems: 'baseline', gap: 2, py: 2, borderBottom: 1, borderColor: onDarkRule }}>
                <Typography component="dt" variant="h5" sx={{ width: '4.5em', flexShrink: 0, whiteSpace: 'nowrap' }}>{v}</Typography>
                <Typography component="dd" variant="body1" sx={{ m: 0, opacity: 0.75 }}>{l}</Typography>
              </Box>
            ))}
          </Box>
          <Button href="/factory#story" variant="outlined" endIcon={<ArrowForwardIcon />} sx={{ mt: 5, width: { xs: '100%', sm: 'auto' }, color: 'inherit', borderColor: 'rgba(242,241,238,0.6)' }}>
            Read the story
          </Button>
         </Box>
        </Box>

        <Box
          role="region"
          aria-label="Photos of the factory"
          sx={{
            ...at('6 / span 7'),
            display: { xs: 'flex', sm: 'grid' },
            gap: gutter,
            overflowX: { xs: 'auto', sm: 'visible' },
            scrollSnapType: { xs: 'x mandatory', sm: 'none' },
            scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' },
            mx: { xs: -3, sm: 0 }, px: { xs: 3, sm: 0 }, scrollPaddingInline: { xs: 24, sm: 0 },
            gridTemplateColumns: { sm: 'calc((100% - 48px) / 3 * 2 + 24px) minmax(0, 1fr)' },
          }}
        >
          {factoryGallery.map((g, i) => (
            <Box key={g.alt} sx={{
              ...imgCorner, flex: { xs: '0 0 80%' }, scrollSnapAlign: 'start', aspectRatio: '1 / 1',
              gridRow: { sm: i === 0 ? 'span 2' : 'auto' },
            }}>
              <Img src={g.src} alt={g.alt} sx={{ height: '100%', objectPosition: g.position }} />
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- Book the venue
/**
 * Built from the patterns used elsewhere on Home.
 * - Heading block like the Factory: eyebrow, h4 title, intro held to 8 columns.
 * - Capacity as outlined chips under the intro (like the Monkey mind chips).
 * - Event types as the Past shows carousel: 4-column cards, photo with rounded corners, text below on 24px
 * padding, h6 + one grey line, arrows under the row.
 */
function Book() {
  return (
    <Box id="book" component="section" sx={{ ...sectionY, overflowX: 'clip' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', gap: 4, alignItems: { md: 'flex-end' }, justifyContent: 'space-between', flexDirection: { xs: 'column', md: 'row' }, mb: 5 }}>
          <Box sx={span({ sm: 6, md: 8 })}>
            <Eyebrow>Book the venue</Eyebrow>
            <Typography variant="h2">Make it yours for a night.</Typography>
            <Typography variant="body1" sx={{ mt: 2, color: 'text.secondary' }}>
              Three halls with the machines as your backdrop. Tables, chairs, basic light and sound are here; bring your own caterer.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 3 }}>
              <Chip label="3 halls · about 1,200 m²" variant="outlined" />
              <Chip label="Up to 300 standing" variant="outlined" />
              <Chip label="140 seated" variant="outlined" />
            </Box>
          </Box>

          <Box sx={{ display: { xs: 'grid', sm: 'flex' }, gridTemplateColumns: '1fr 1fr', gap: 1.5, flexWrap: 'wrap', flexShrink: 0, width: { xs: '100%', md: 'auto' }, '& > *': { minWidth: 0, px: { xs: 2, sm: 4 }, whiteSpace: 'nowrap' } }}>
            <Button href="/book#quote" variant="contained" size="large">Check your date</Button>
            <Button href="/book#halls" variant="outlined" size="large">See the halls</Button>
          </Box>
        </Box>
        <CardCarousel label="Events at the factory" prevLabel="Previous event types" nextLabel="More event types">
          {eventTypes.map((t) => (
            <Card key={t.id} sx={{ scrollSnapAlign: 'start' }}>
              <CardActionArea href={`/book?type=${t.id}#enquire`} sx={cardArea}>
                <Box sx={{ ...imgCorner }}><Img src={t.img} alt={t.alt} ratio="3 / 2" /></Box>
                <Box sx={{ p: 3 }}>
                  <Typography variant="h5">{t.label}</Typography>
                  <Typography variant="body1" sx={{ mt: 1, color: 'text.secondary' }}>{t.detail}</Typography>
                </Box>
              </CardActionArea>
            </Card>
          ))}
        </CardCarousel>

        <SectionGuessCaption>Capacity and weddings are estimates until the factory confirms them.</SectionGuessCaption>
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- Press
function Press() {
  return (
    <Box component="section" aria-label="In the press" sx={{ bgcolor: 'm3.paperLow', py: { xs: 6, md: 8 } }}>


      <Container maxWidth="lg" sx={{
        display: 'flex', flexWrap: { xs: 'nowrap', sm: 'wrap', md: 'nowrap' }, alignItems: 'center',
        justifyContent: { xs: 'flex-start', sm: 'center', md: 'space-between' }, rowGap: 4, columnGap: { xs: 5, md: 3 },
        // Phones get a swipe row that runs to both screen edges, snapping each logo to the page margin
        overflowX: { xs: 'auto', sm: 'visible' }, scrollSnapType: { xs: 'x mandatory', sm: 'none' },
        scrollPaddingInline: { xs: 24 }, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' },
        '& > *': { flexShrink: 0, scrollSnapAlign: 'start' },
        // the logos' own height plus breathing room, so tall marks are not clipped by the scroll box
        pt: { xs: 1, sm: 0 },
      }}>
        {press.map((p) => (
          <PressMark key={p} name={p} />
        ))}
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- Visit

function Visit() {
  return (
    <Box id="visit" component="section" sx={sectionY}>

      <Container maxWidth="lg">

      <Typography variant="h2" sx={{ mb: 5 }}>Plan your visit</Typography>

      <Box sx={{ ...cols({ xs: [4], sm: [8], md: [8, 4] }), rowGap: 3, alignItems: 'stretch' }}>

        <Box sx={{ ...imgCorner, position: 'relative', minHeight: { xs: 0, sm: 480, md: 'auto' }, aspectRatio: { xs: '2 / 3', sm: 'auto' }, display: 'flex', alignItems: 'flex-end', p: { xs: 2, sm: 3 } }}>
          <Img src={place.heroImages.dusk} alt="The factory façade at dusk" sx={{ position: 'absolute', inset: 0, height: '100%' }} />

          <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(22,22,26,0) 40%, rgba(22,22,26,0.5) 65%, rgba(22,22,26,0.8) 100%)' }} />
          <Box sx={{ position: 'relative', color: 'm3.inverseOnPaper', p: { xs: 1, sm: 1 }, width: '100%', display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'flex-start' }}>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h6">{place.address[0]}</Typography>
              <Typography variant="body1" sx={{ opacity: 0.85, mt: 0.5 }}>{place.address.slice(1).join(' · ')}</Typography>
              <Typography variant="caption" component="p" sx={{ opacity: 0.75, mt: 0.5 }}>On the ER210 above Calheta · parking along the road</Typography>
            </Box>
            <Button href={place.mapsUrl} target="_blank" rel="noreferrer" variant="contained" color="tertiary" startIcon={<DirectionsOutlinedIcon />} sx={{ flexShrink: 0, width: { xs: '100%', sm: 'auto' } }}>
              Get directions
            </Button>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: { xs: 2, md: 0 } }}>
          <Box>
            <Typography variant="h4" component="p">€{place.price}<Typography component="span" variant="body1" sx={{ color: 'text.secondary' }}> per person</Typography></Typography>

            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
              {['3 halls', '2 exhibitions', '1 ticket', 'Free on opening days'].map((c) => <Chip key={c} label={c} variant="outlined" />)}
            </Box>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: 3, rowGap: 1 }}>
            {WEEK.map(([n, d]) => {
              const open = OPEN_DAYS.includes(n)
              return (
                <Box key={d} sx={{ display: 'contents', color: open ? 'text.primary' : 'text.secondary' }}>
                  <Typography variant="body1">{d}</Typography>
                  <Typography variant="body1" sx={{ textAlign: 'right' }}>{open ? `${place.opens} – ${place.closes}` : 'Closed'}</Typography>
                </Box>
              )
            })}

            <Typography variant="caption" component="p" sx={{ gridColumn: '1 / -1', color: 'text.secondary', mt: 0.5 }}>
              Hours for {HOURS_SHOW.title}, from the show poster.
            </Typography>
          </Box>
          <Box sx={{ bgcolor: 'm3.tertiaryContainer', color: 'm3.onTertiaryContainer', borderRadius: corner, p: 2, display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
            <Symbol name="groups" weight={300} sx={{ flexShrink: 0 }} />
            <Box>
              <Typography variant="h6">Coming as a group?</Typography>
              <Typography variant="body1">€{place.groupPrice.perPerson} each for {place.groupPrice.from}+ people, coach parking, guided tour on request.</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr', lg: '1fr 1fr' }, gap: 1.5, mt: 'auto' }}>
            <Button href="/visit#groups" variant="contained" sx={{ px: 1.5 }}>Book a group visit</Button>
            <Button href="/visit#things-to-know" variant="outlined" sx={{ px: 1.5 }}>Things to know</Button>
          </Box>
        </Box>
      </Box>
      <SectionGuessCaption>The group price is our guess until the factory confirms.</SectionGuessCaption>
      </Container>
    </Box>
  )
}

export default function Home() {
  return (
    <Page>
        <Hero />
        <Doors />
        <WhatsOn />
        <Factory />
        <Book />
        <Press />
        <Visit />
    </Page>
  )
}

/**
 * Past shows as a carousel. Each card is 4 columns wide at every size: 3 visible on desktop,
 * 2 on tablets, 1 on phones. The arrows move one card at a time and switch off at either end;
 * swiping or a trackpad still scrolls it, with cards snapping into place.
 */
function PastCarousel({ past }: { past: typeof shows }) {
  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mt: { xs: 8, md: 10 }, mb: 3 }}>
        <Typography variant="h5">Past shows</Typography>
        <Link href="/whats-on#archive" variant="button" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>Full archive <ArrowForwardIcon fontSize="small" /></Link>
      </Box>
      <CardCarousel label="Past shows" prevLabel="Previous shows" nextLabel="More past shows">
        {past.map((s) => (
          <Card key={s.id} sx={{ scrollSnapAlign: 'start' }}>
            <CardActionArea href={showHref(s)} sx={cardArea}>

              <Box sx={{ ...imgCorner }}><Img src={s.poster} alt={`Cover artwork for ${s.title}`} ratio="1 / 1" /></Box>

              <Box sx={{ p: 3 }}>
                <Typography variant="caption" component="p" sx={{ color: 'text.secondary' }}>{fmtRange(s)}</Typography>

                <Typography variant="h5" sx={{ mt: 0.5 }}>{s.title}</Typography>
                <Typography variant="body1" sx={{ mt: 1, color: 'text.secondary', ...clamp(3) }}>{s.blurb}</Typography>
              </Box>
            </CardActionArea>
          </Card>
        ))}
      </CardCarousel>
    </>
  )
}
