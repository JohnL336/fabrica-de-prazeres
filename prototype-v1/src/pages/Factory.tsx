/**
 * The Factory: the story page.
 */
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import type { Theme } from '@mui/material/styles'
import { visuallyHidden } from '@mui/utils'
import { Eyebrow, Img, SectionGuessCaption } from '../components/Bits'
import { DoodleBurst } from '../components/DoodleBurst'
import { CardCarousel } from '../components/CardCarousel'
import '@fontsource/permanent-marker/latin-400.css'
import '@fontsource/rubik-dirt/latin-400.css'
import '@fontsource/alfa-slab-one/latin-400.css'
import { Page } from '../components/Page'
import { alsoHere, factoryPhotos, people, pressList, stats, timeline, type Moment } from '../data/factory'
import { halls } from '../data/venue'
import { cardArea, clamp, sectionY, tintPanel, imgCorner } from '../lib/layout'
import { PressMark } from '../components/PressMark'
import { at, cols, grid12 } from '../theme/grid'

const onDarkOutline = { color: 'inherit', borderColor: 'rgba(242,241,238,0.6)' }

// ---------------------------------------------------------------- hero
function Hero() {
  return (
    <Box component="section" sx={{ position: 'relative', bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper', overflow: 'hidden' }}>
      <Img src={factoryPhotos.hero} alt="The Machine Hall: tanning drums, rollers and striped pillars" sx={{ position: 'absolute', inset: 0, height: '100%', opacity: 0.55 }} />
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(22,22,26,0.7) 0%, rgba(22,22,26,0.35) 40%, rgba(22,22,26,0.95) 100%)' }} />
      <Container maxWidth="lg" sx={{ position: 'relative', pt: { xs: 16, md: 26 }, pb: { xs: 6, md: 10 } }}>

        <Typography variant="h1" sx={{ maxWidth: 820 }}>
          Built to tan leather.{' '}<br />Kept for art.
        </Typography>
        <Typography variant="body1" sx={{ mt: 3, opacity: 0.85, maxWidth: 600 }}>
          A tannery that ran for one year, left standing for thirty, and opened to art in 2026. The machines never left.
        </Typography>
        <Box sx={{ ...cols({ xs: [2, 2], md: [3, 3, 3, 3] }), rowGap: 2.5, mt: { xs: 5, md: 8 } }}>
          {stats.map(([v, l]) => (
            <Box key={l} sx={{ borderLeft: 2, borderColor: 'tertiary.main', pl: 2 }}>
              <Typography variant="h4" component="p">{v}</Typography>
              <Typography variant="body1" sx={{ opacity: 0.8 }}>{l}</Typography>
            </Box>
          ))}
        </Box>
        <SectionGuessCaption sx={{ color: 'inherit', opacity: 0.7, mt: 4 }}>Hall count and size are estimates until the factory confirms them.</SectionGuessCaption>
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- the story (vertical timeline)
const eraLabel: Record<Moment['era'], string> = { tannery: 'The tannery', quiet: 'The quiet years', art: 'The art factory' }

function Story() {
  return (
    <Container id="story" maxWidth="lg" component="section" sx={{ ...sectionY, scrollMarginTop: 24 }}>
      <Box sx={{ ...grid12, rowGap: 5 }}>
        <Box sx={{ ...at('1 / span 4'), position: { md: 'sticky' }, top: { md: 120 }, alignSelf: 'start' }}>
          <Eyebrow>The story</Eyebrow>
          <Typography variant="h3">From leather to light</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mt: 2 }}>
            Prazeres is a farming village 600 m above Calheta. In 1993 a tannery started work here, and the village did not want it. Thirty years later the same halls are the west of Madeira’s newest place for art.
          </Typography>
          <Box sx={{ ...cols({ md: [2, 2] }, { md: 4 }), rowGap: 3, display: { xs: 'none', md: 'grid' }, mt: 5 }}>
            <Box sx={{ ...imgCorner }}><Img src={factoryPhotos.drum} alt="A wooden tanning drum" ratio="1 / 1" /></Box>
            <Box sx={{ ...imgCorner }}><Img src={factoryPhotos.drumHall} alt="Tanning drums along the hall" ratio="1 / 1" /></Box>
            <Box sx={{ ...imgCorner }}><Img src={factoryPhotos.longHallLight} alt="Light falling down the long hall" ratio="1 / 1" /></Box>
            <Box sx={{ ...imgCorner }}><Img src={factoryPhotos.spiralStair} alt="The spiral stair in coloured light" ratio="1 / 1" /></Box>
          </Box>
        </Box>
        <Box component="ol" sx={{ ...at('7 / span 6'), listStyle: 'none', p: 0, m: 0, position: 'relative' }}>
          {timeline.map((m, i) => {
            const newEra = i === 0 || timeline[i - 1].era !== m.era
            const art = m.era === 'art'
            return (
              <Box component="li" key={m.when} sx={{ position: 'relative', pl: { xs: 4, md: 5 }, pb: 4 }}>
                {/* the line and dot */}
                <Box aria-hidden sx={{ position: 'absolute', left: 7, top: 8, bottom: i === timeline.length - 1 ? 'auto' : -8, height: i === timeline.length - 1 ? 0 : 'auto', width: 2, bgcolor: art ? 'tertiary.main' : 'm3.outlineVariant' }} />
                <Box aria-hidden sx={{ position: 'absolute', left: 0, top: 4, width: 16, height: 16, borderRadius: '50%', border: 2, borderColor: art ? 'tertiary.main' : 'm3.outlineVariant', bgcolor: art ? 'tertiary.main' : 'background.default' }} />
                {newEra && <Typography variant="overline" sx={{ display: 'block', color: art ? 'tertiary.dark' : 'text.secondary', mb: 1 }}>{eraLabel[m.era]}</Typography>}
                <Typography variant="button" sx={{ color: art ? 'tertiary.dark' : 'text.secondary' }}>{m.when}</Typography>
                <Typography variant="h6" sx={{ mt: 0.5 }}>{m.title}</Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5, maxWidth: 560 }}>{m.text}</Typography>
                {m.href && (
                  <Link href={m.href} variant="button" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                    About the show <ArrowForwardIcon sx={{ fontSize: 16 }} />
                  </Link>
                )}
              </Box>
            )
          })}
          <Box component="li" sx={{ pl: { xs: 4, md: 5 } }}>

            <SectionGuessCaption sx={{ mt: 0 }}>Some dates in the factory's story are our best reading of the sources; the owner has not checked them yet.</SectionGuessCaption>
          </Box>
        </Box>
      </Box>
    </Container>
  )
}

// ---------------------------------------------------------------- the halls
function Halls() {
  return (
    <Box id="halls" component="section" sx={{ bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper', ...sectionY }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', gap: 3, alignItems: { md: 'flex-end' }, justifyContent: 'space-between', flexDirection: { xs: 'column', md: 'row' }, mb: 5 }}>
          <Box>
            <Eyebrow onDark>Inside</Eyebrow>
            <Typography variant="h2">Three halls, one ticket</Typography>
          </Box>
          <Button href="/book#halls" variant="outlined" endIcon={<ArrowForwardIcon />} sx={onDarkOutline}>Sizes and capacity</Button>
        </Box>
        <Box sx={{ ...cols({ md: [4, 4, 4] }), rowGap: 3 }}>
          {halls.map((h) => (
            <Box key={h.id}>
              <Box sx={{ ...imgCorner }}><Img src={h.img} alt={h.alt} ratio="3 / 2" /></Box>
              {/* Text padded like the card text (ShowCard: p 3) */}
              <Box sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <Typography variant="h5">{h.name}</Typography>
                  <Typography variant="button" sx={{ opacity: 0.7 }}>≈ {h.area} m²</Typography>
                </Box>
                <Typography variant="body1" sx={{ opacity: 0.8, mt: 0.5 }}>{h.line}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <SectionGuessCaption sx={{ color: 'inherit', opacity: 0.7, mt: 4 }}>Hall sizes are estimates until the factory confirms them.</SectionGuessCaption>
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- people
/** Two artistic faces for the monkey slogan only */
const marker = '"Permanent Marker", "Segoe Print", cursive'
const dirt = '"Rubik Dirt", "DM Sans", sans-serif'
const slab = '"Alfa Slab One", Rockwell, serif'
/** Rubber-stamp wear for the slab word: fine noise with a few bigger bites, mostly solid */
const stamp = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.55' numOctaves='3' seed='12'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.4'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`

function People() {
  const { founder, monkey, partners } = people
  return (
    <Container maxWidth="lg" id="people" component="section" sx={sectionY}>
      <Eyebrow>Who’s behind it</Eyebrow>
      <Typography variant="h2" sx={{ mb: 5 }}>The people and the monkey</Typography>
      <Box sx={{ ...cols({ md: [6, 6] }), rowGap: 3 }}>
        <Box>
          <Box sx={{ ...imgCorner, mb: 3 }}><Img src={factoryPhotos.founder} alt={`${founder.name} among the Warhol Marilyns in the factory`} ratio="3 / 2" /></Box>
          <Typography variant="button" sx={{ color: 'tertiary.dark' }}>{founder.role}</Typography>
          <Typography variant="h4" sx={{ mt: 1 }}>{founder.name}</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mt: 2 }}>{founder.text}</Typography>
          <Typography variant="h6" sx={{ mt: 4, mb: 1.5 }}>Collaborators</Typography>
          {partners.map((p) => (
            <Box key={p.name} sx={{ display: 'flex', gap: 2, py: 1.25, borderTop: 1, borderColor: 'divider', flexWrap: 'wrap' }}>
              <Typography variant="subtitle2" component="p" sx={{ minWidth: 220 }}>{p.name}</Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', flex: '1 1 240px' }}>{p.role}</Typography>
            </Box>
          ))}
        </Box>
        <Card sx={{ bgcolor: 'tertiary.main', color: 'm3.onTertiary', p: { xs: 3, md: 5 }, display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ flex: 1, pb: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <Box sx={{ width: '50%', position: 'relative', isolation: 'isolate' }}>
              <DoodleBurst sx={{ position: 'absolute', zIndex: -1, width: '200%', left: '-50%', top: '-36%', color: 'm3.inversePaper' }} />

              <Img src={factoryPhotos.monkeyCutout} alt="The BoloMacaco monkey" sx={{ objectFit: 'contain' }} />
            </Box>

            <Box aria-hidden sx={{ mt: 1, textAlign: 'center', fontWeight: 700, textTransform: 'uppercase', lineHeight: 0.95, letterSpacing: '-0.02em' }}>
              <Box sx={{ fontFamily: marker, fontSize: '1.25rem', fontWeight: 400, textTransform: 'none', letterSpacing: '0.02em', transform: 'rotate(-6deg)', mb: 0.5 }}>the</Box>
              <Box sx={{ fontFamily: slab, fontWeight: 400, letterSpacing: '0.01em', fontSize: { xs: '3rem', md: '3.75rem' }, maskImage: stamp, WebkitMaskImage: stamp, maskSize: '220px', WebkitMaskSize: '220px' }}>Monkey</Box>
              <Box sx={{ fontFamily: marker, fontSize: '1.5rem', fontWeight: 400, textTransform: 'none', letterSpacing: 0, my: 0.75, transform: 'rotate(3deg)' }}>is already</Box>
              <Box component="span" sx={{ display: 'inline-block', fontFamily: dirt, fontWeight: 400, fontSize: { xs: '2.25rem', md: '2.75rem' }, bgcolor: 'm3.inversePaper', color: 'tertiary.main', px: 1.5, py: 0.75, transform: 'rotate(-4deg)' }}>Waiting.</Box>
            </Box>
          </Box>
          <Typography variant="h4">{monkey.title}</Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>{monkey.text}</Typography>
          <Box component="span" sx={visuallyHidden}>“{monkey.quote}”</Box>
        </Card>
      </Box>
    </Container>
  )
}

// ---------------------------------------------------------------- more than exhibitions
function AlsoHere() {
  const phone = useMediaQuery((t: Theme) => t.breakpoints.down('sm'))
  return (
    <Box id="events" component="section" sx={{ ...tintPanel, ...sectionY }}>
      <Container maxWidth="lg">
        <Eyebrow>More than exhibitions</Eyebrow>
        <Typography variant="h2" sx={{ mb: 5 }}>What else happens here</Typography>
        {(() => { const cards = alsoHere.map((a) => (
            <Card key={a.title} sx={{ scrollSnapAlign: 'start' }}>
              <CardActionArea href="/book" sx={cardArea}>

                <Box sx={{ ...imgCorner }}><Img src={a.img} alt={a.alt} ratio="3 / 2" /></Box>
                <Box sx={{ p: 3 }}>
                  <Typography variant="h5">{a.title}</Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1, ...clamp(2) }}>{a.text}</Typography>
                </Box>
              </CardActionArea>
            </Card>
          ))
          // Phones: a swipe carousel; larger screens keep the grid
          return phone
            ? <CardCarousel label="More than exhibitions" prevLabel="Previous events" nextLabel="More events">{cards}</CardCarousel>
            : <Box sx={{ ...cols({ md: [4, 4, 4] }), rowGap: 3 }}>{cards}</Box>
        })()}
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', mt: 8 }}>
          <Typography variant="body1">Want to hold your own?</Typography>
          <Button href="/book" variant="contained" size="large" endIcon={<ArrowForwardIcon />}>Book the venue</Button>
        </Box>
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- press
function Press() {
  return (
    <Container maxWidth="lg" id="news" component="section" sx={sectionY}>
      <Box sx={{ ...grid12, rowGap: 4 }}>
        <Box sx={at('1 / span 6')}>
          <Eyebrow>Press</Eyebrow>
          <Typography variant="h2">In the news</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mt: 2 }}>
            Writing about the factory? Photos and facts are ready for you.
          </Typography>
          <Button href="mailto:bolomacaco@bolomacaco.com?subject=Press%20request" variant="tonal" sx={{ mt: 3 }}>Ask for the press kit</Button>
          <SectionGuessCaption sx={{ mt: 2 }}>The press kit and its contact are our guess until the factory confirms.</SectionGuessCaption>
        </Box>
        <Box component="ul" sx={{ ...at('7 / span 6'), listStyle: 'none', p: 0, m: 0 }}>
          {pressList.map((p, i) => (
            <Box component="li" key={p.outlet + p.when} sx={{ ...cols({ sm: [2, 6], md: [2, 4] }, { md: 6 }), rowGap: 0.5, py: 2.5, borderTop: i ? 1 : 0, borderColor: 'divider' }}>
              <Box>

                <PressMark name={p.outlet} />
                <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1 }}>{p.when}</Typography>
              </Box>
              <Typography variant="body1">{p.title}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  )
}

// ---------------------------------------------------------------- close
function Close() {
  return (
    <Box component="section" sx={{ bgcolor: 'm3.paperLow' }}>
      <Container maxWidth="lg" sx={{ position: 'relative', py: { xs: 10, md: 14 }, textAlign: 'center' }}>
        <Typography variant="h2">Come and see it for yourself</Typography>

        <Box sx={{ display: { xs: 'grid', sm: 'flex' }, gridTemplateColumns: '1fr 1fr', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap', mt: 4, '& > *': { minWidth: 0, px: { xs: 2, sm: 4 }, whiteSpace: 'nowrap' } }}>
          <Button href="/visit" variant="contained" size="large">Plan your visit</Button>
          <Button href="/whats-on" variant="outlined" size="large">What’s on</Button>
        </Box>
      </Container>
    </Box>
  )
}

export default function Factory() {
  return (
    <Page>
        <Hero />
        <Story />
        <Halls />
        <People />
        <AlsoHere />
        <Press />
        <Close />
    </Page>
  )
}
