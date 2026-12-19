/**
 * Exhibit with us: what we look for, how it works, past shows, submission form.
 */
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CheckIcon from '@mui/icons-material/Check'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import Link from '@mui/material/Link'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState, type FormEvent } from 'react'
import { Eyebrow, FormSubmit, Img, SectionGuessCaption } from '../components/Bits'
import { SentDialog } from '../components/SentDialog'
import { Page } from '../components/Page'
import { showHref, shows, todayIso } from '../data/site'
import {
  ask, exhibitFaq, exhibitPhotos, lookFor, media, nextReview, offer, periods, showKinds, steps,
} from '../data/exhibit'
import { imgCorner, sectionY, tintPanel, corner } from '../lib/layout'
import { at, cols, grid12, gutter, span } from '../theme/grid'

const REVIEW = nextReview(todayIso())
const onDarkOutline = { color: 'inherit', borderColor: 'rgba(242,241,238,0.6)' }

/** Every named artist so far, newest first, with the show they were in. */
const artists = shows.flatMap((s) =>
  s.parts.filter((p) => !p.tba).map((p) => ({ name: p.artist, show: p.title, year: s.start.slice(0, 4), href: showHref(s) })),
).filter((a, i, all) => all.findIndex((b) => b.name === a.name && b.year === a.year) === i)

// ---------------------------------------------------------------- hero
function Hero() {
  return (
    <Box component="section" sx={{ position: 'relative', bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper', overflow: 'hidden' }}>
      <Img src={exhibitPhotos.hero} alt="An empty white hall with light falling across the concrete floor" sx={{ position: 'absolute', inset: 0, height: '100%', opacity: 0.6 }} />
      <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(22,22,26,0.92) 0%, rgba(22,22,26,0.6) 55%, rgba(22,22,26,0.2) 100%)' }} />
      <Container maxWidth="lg" sx={{ position: 'relative', pt: { xs: 16, md: 24 }, pb: { xs: 7, md: 12 } }}>
        <Box sx={span({ sm: 6, md: 8 })}>

          <Typography variant="h1">
            Show your work in a factory
          </Typography>
          <Typography variant="body1" sx={{ mt: 3, opacity: 0.85 }}>
            Two exhibitions at a time, two to four months each, in halls built for tanning drums. We’re looking for the shows of 2027 and 2028.
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, flexWrap: 'wrap', mt: 5 }}>
            <Button href="#apply" variant="contained" color="tertiary" size="large" endIcon={<ArrowForwardIcon />}>Send your work</Button>
            <Button href="#how" variant="outlined" size="large" sx={onDarkOutline}>How it works</Button>
          </Box>
          <SectionGuessCaption sx={{ color: 'inherit', opacity: 0.75 }}>Next review: {REVIEW}. Review dates are our guess until the factory confirms.</SectionGuessCaption>
        </Box>
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- what we look for + proof
function LookFor() {
  return (
    <Container maxWidth="lg" id="spaces" component="section" sx={sectionY}>
      <Box sx={{ ...grid12, rowGap: 5 }}>
        <Box sx={at('1 / span 7')}>
          <Eyebrow>What we look for</Eyebrow>
          <Typography variant="h2" sx={{ mb: 5 }}>Big rooms want brave work</Typography>
          <Box sx={{ ...cols({ sm: [4, 4], md: [3, 3] }, { md: 6 }), rowGap: 4 }}>
            {lookFor.map((f, i) => (
              <Box key={f.title}>
                <Typography variant="h5" component="span" sx={{ color: 'tertiary.dark', display: 'block' }}>{String(i + 1).padStart(2, '0')}</Typography>
                <Typography variant="h5" sx={{ mt: 1 }}>{f.title}</Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>{f.text}</Typography>
              </Box>
            ))}
          </Box>
          <SectionGuessCaption sx={{ mt: 4 }}>What goes to the top of the pile is our reading of past shows, not yet confirmed by the factory.</SectionGuessCaption>
        </Box>

        <Box sx={{ ...imgCorner, ...at('9 / span 4'), alignSelf: 'center' }}><Img src={exhibitPhotos.warholMachines} alt="Warhol silk prints hung between the tanning machines" ratio="1 / 1" /></Box>
      </Box>
    </Container>
  )
}

function Artists() {
  return (
    <Box id="artists" component="section" sx={{ bgcolor: 'm3.paperLow', ...sectionY }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', gap: 3, alignItems: { md: 'flex-end' }, justifyContent: 'space-between', flexDirection: { xs: 'column', md: 'row' }, mb: 5 }}>
          <Box>
            <Eyebrow>In good company</Eyebrow>
            <Typography variant="h2">Who has shown here</Typography>
          </Box>
          <Button href="/whats-on#archive" variant="outlined" endIcon={<ArrowForwardIcon />}>Every show so far</Button>
        </Box>
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
          {artists.map((a) => (
            <Box component="li" key={a.name + a.year} sx={{ borderTop: 1, borderColor: 'divider' }}>
              <Link href={a.href} underline="none" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr auto', md: cols({ md: [4, 6, 2] }).gridTemplateColumns.md }, columnGap: gutter, alignItems: 'baseline', py: 2.5, color: 'inherit', '&:hover .name': { color: 'tertiary.dark' } }}>
                <Typography className="name" variant="h5" component="span" sx={{ transition: 'color .15s' }}>{a.name}</Typography>
                <Typography variant="body1" sx={{ opacity: 0.7, display: { xs: 'none', md: 'block' } }}>{a.show}</Typography>
                <Typography variant="button" sx={{ opacity: 0.7, textAlign: 'right' }}>{a.year}</Typography>
              </Link>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- how it works
function How() {
  return (
    <Container id="how" maxWidth="lg" component="section" sx={{ ...sectionY, scrollMarginTop: 24 }}>
      <Eyebrow>How it works</Eyebrow>
      <Typography variant="h2" sx={{ mb: 5 }}>From a link to an opening</Typography>
      <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, ...cols({ sm: [4, 4], md: [3, 3, 3, 3] }), rowGap: 3 }}>
        {steps.map((s, i) => (
          <Card component="li" key={s.title} sx={{ p: 3, position: 'relative' }}>
            <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: 'tertiary.main', color: 'm3.onTertiary', display: 'grid', placeItems: 'center', mb: 2 }}>
              <Typography variant="h6" component="span">{i + 1}</Typography>
            </Box>
            <Typography variant="h6">{s.title}</Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mt: 0.5 }}>{s.text}</Typography>
          </Card>
        ))}
      </Box>
      <Box sx={{ ...cols({ md: [6, 6] }), rowGap: 3, mt: { xs: 6, md: 8 } }}>
        {[{ title: 'What the factory gives', items: offer, tint: 'm3.paperLow', ink: 'text.primary' }, { title: 'What we ask of you', items: ask, tint: 'm3.paperLow', ink: 'text.primary' }].map((col) => (
          <Box key={col.title} sx={{ bgcolor: col.tint, color: col.ink, borderRadius: corner, p: { xs: 3, md: 4 } }}>
            <Typography variant="h4" sx={{ mb: 2 }}>{col.title}</Typography>
            {col.items.map((it) => (
              <Box key={it.title} sx={{ display: 'flex', gap: 1.5, py: 1.25 }}>
                <CheckIcon fontSize="small" sx={{ mt: 0.25, opacity: 0.8 }} />
                <Box>
                  <Typography variant="h6">{it.title}</Typography>
                  <Typography variant="body1" sx={{ opacity: 0.8 }}>{it.text}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        ))}
      </Box>

      <SectionGuessCaption>Review dates, planning time, install help, transport and the press timeline are estimates until the factory confirms them.</SectionGuessCaption>
    </Container>
  )
}

// ---------------------------------------------------------------- the form
type Sub = { name: string; email: string; link: string; based: string; media: string[]; kind: string; period: string; proposal: string; shown: string; consent: boolean }
const emptySub: Sub = { name: '', email: '', link: '', based: '', media: [], kind: '', period: 'Flexible', proposal: '', shown: '', consent: false }
const MAX = 600

function Apply() {
  const [s, setS] = useState<Sub>(emptySub)
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  const upd = (p: Partial<Sub>) => setS((x) => ({ ...x, ...p }))
  const toggle = (m: string) => upd({ media: s.media.includes(m) ? s.media.filter((x) => x !== m) : [...s.media, m] })
  const errors = {
    name: !s.name.trim() && 'Your name, or your collective’s',
    email: !/^\S+@\S+\.\S+$/.test(s.email) && 'An email address we can reply to',
    link: !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/.test(s.link.trim()) && 'A link to your website, portfolio or Instagram',
    media: !s.media.length && 'Pick at least one',
    proposal: (s.proposal.trim().length < 40 && 'A few lines, at least a sentence or two') || (s.proposal.length > MAX && `Keep it under ${MAX} characters`),
    consent: !s.consent && 'We need this to keep your submission until the review',
  }
  const err = (k: keyof typeof errors) => (tried && errors[k]) || undefined
  const reset = () => { setS(emptySub); setTried(false) }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    const first = (Object.keys(errors) as (keyof typeof errors)[]).find((k) => errors[k])
    if (first) { document.getElementById(`a-${first}`)?.focus(); return }
    setSent(true)
  }

  return (
    <Box id="apply" component="section" sx={{ ...tintPanel, ...sectionY, scrollMarginTop: 24 }}>
      <Container maxWidth="lg">
        {(
          <Box sx={{ ...grid12, rowGap: 4, alignItems: 'start' }}>
            <Box sx={{ ...at('1 / span 3'), position: { md: 'sticky' }, top: { md: 120 } }}>
              <Eyebrow>Send your work</Eyebrow>
              <Typography variant="h2">Five minutes, one link</Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mt: 2 }}>
                No files, no fee. Send a link to your work and a few lines about the show you dream of here.
              </Typography>
              <SectionGuessCaption sx={{ mt: 2 }}>The review months, fee and timing are our guesses until the factory confirms.</SectionGuessCaption>
            </Box>
            <Card component="form" noValidate onSubmit={submit} aria-label="Artist submission" sx={{ '@media (max-width: 599.95px)': { mx: -3, borderRadius: 0 }, ...at('5 / span 8'), p: { xs: 3, md: 4 }, display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <Typography variant="h5" sx={{ gridColumn: '1 / -1' }}>About you</Typography>
              <TextField id="a-name" required label="Your name" autoComplete="name" value={s.name} onChange={(e) => upd({ name: e.target.value })} error={!!err('name')} helperText={err('name')} />
              <TextField id="a-email" required label="Email" type="email" autoComplete="email" value={s.email} onChange={(e) => upd({ email: e.target.value })} error={!!err('email')} helperText={err('email')} />
              <TextField id="a-link" required label="Website or portfolio" type="url" value={s.link} onChange={(e) => upd({ link: e.target.value })} error={!!err('link')} helperText={err('link') ?? 'e.g. yourname.com. Instagram is fine too'} />
              <TextField label="Where you’re based" value={s.based} onChange={(e) => upd({ based: e.target.value })} helperText="Island, city or country" />

              <Box sx={{ gridColumn: '1 / -1', mt: 1 }}>
                <Typography id="a-media-label" variant="subtitle1" component="p" sx={{ mb: 1 }}>Your medium <Box component="span" aria-hidden sx={{ color: 'error.main' }}>*</Box></Typography>
                <Box id="a-media" tabIndex={-1} role="group" aria-labelledby="a-media-label" aria-describedby={err('media') ? 'a-media-err' : undefined} sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', outline: 'none' }}>
                  {media.map((m) => {
                    const on = s.media.includes(m)
                    return (
                      <Chip key={m} label={m} aria-label={m} aria-pressed={on} aria-describedby={err('media') ? 'a-media-err' : undefined} clickable onClick={() => toggle(m)} color={on ? 'tertiary' : 'default'} variant={on ? 'filled' : 'outlined'} icon={on ? <CheckIcon /> : undefined} />
                    )
                  })}
                </Box>
                {err('media') && <Typography id="a-media-err" role="alert" variant="caption" component="p" sx={{ color: 'error.main', mt: 1 }}>{err('media')}</Typography>}
              </Box>


              <Divider sx={{ gridColumn: '1 / -1', mx: { xs: -3, md: -4 }, my: 1 }} />
              <Typography variant="h5" sx={{ gridColumn: '1 / -1' }}>The show you have in mind</Typography>
              <TextField select label="What kind of show?" value={s.kind} onChange={(e) => upd({ kind: e.target.value })}>
                {showKinds.map((k) => <MenuItem key={k} value={k}>{k}</MenuItem>)}
              </TextField>
              <TextField select label="When?" value={s.period} onChange={(e) => upd({ period: e.target.value })}>
                {periods.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
              </TextField>
              {s.kind === 'One-off performance or event' && (
                <Box role="status" sx={{ gridColumn: '1 / -1', mt: -1, display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                  <Typography variant="caption" component="p" sx={{ color: 'm3.onPaperHigh' }}>Just one evening? Booking the venue is faster.</Typography>
                  <Link href="/book" variant="caption">Book the venue</Link>
                </Box>
              )}
              <TextField
                id="a-proposal" required multiline minRows={4} label="Tell us about it" value={s.proposal}
                onChange={(e) => upd({ proposal: e.target.value })} error={!!err('proposal')}
                helperText={err('proposal') ?? `${s.proposal.length} / ${MAX} · What would people see and feel in the halls?`}
                sx={{ gridColumn: '1 / -1' }}
              />
              <TextField label="Where have you shown before?" value={s.shown} onChange={(e) => upd({ shown: e.target.value })} helperText="Optional. First shows are welcome." sx={{ gridColumn: '1 / -1' }} />
              <Box sx={{ gridColumn: '1 / -1' }}>
                <FormControlLabel
                  control={<Checkbox id="a-consent" slotProps={{ input: { 'aria-invalid': !!err('consent'), 'aria-describedby': err('consent') ? 'a-consent-err' : undefined } }} checked={s.consent} onChange={(e) => upd({ consent: e.target.checked })} />}
                  label={<Typography variant="body1">Keep my details until the next review, then delete them if it’s a no.</Typography>}
                />
                {err('consent') && <Typography id="a-consent-err" role="alert" variant="caption" component="p" sx={{ color: 'error.main', display: 'block' }}>{err('consent')}</Typography>}
              </Box>
              <FormSubmit label="Send my work" />
            </Card>
          </Box>
        )}
        <SentDialog open={sent} onClose={() => setSent(false)} onDone={reset}
          title={`Thank you, ${s.name.split(' ')[0]}. It’s in the pile.`}
          text={`We look at every submission in ${REVIEW} and write to ${s.email} either way.`}
          steps={steps.slice(1).map((st) => [st.title, st.text] as [string, string])}
          primary={{ label: 'Back to the home page', href: '/' }}
          secondary={{ label: 'Send more work', onClick: () => setSent(false) }} />
      </Container>
    </Box>
  )
}

// ---------------------------------------------------------------- FAQ
function Faq() {
  return (
    // On the page grid (8 of 12 columns), not a narrower centred container
    // No top padding: it follows "How it works" on the same white, so the two read as one block before the tinted form
    <Container maxWidth="lg" id="faq" component="section" sx={{ pb: sectionY.py }}>
      <Box sx={grid12}><Box sx={at('5 / span 8')}>
      <Eyebrow>Questions</Eyebrow>
      <Typography variant="h2" sx={{ mb: 4 }}>Before you send</Typography>
      {exhibitFaq.map((f) => (
        <Accordion key={f.title} disableGutters elevation={0} sx={{ bgcolor: 'transparent', borderTop: 1, borderColor: 'divider', '&::before': { display: 'none' } }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ px: 0, py: 1.5, minHeight: 64 }}>
            <Typography variant="h6" component="span" sx={{ fontSize: '1.1875rem', lineHeight: '1.625rem' }}>{f.title}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0, pt: 0, pb: 3 }}>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>{f.text}</Typography>
            {f.title.startsWith('I only need') && <Button href="/book" variant="text" endIcon={<ArrowForwardIcon />} sx={{ mt: 1, px: 0 }}>Book the venue</Button>}
          </AccordionDetails>
        </Accordion>
      ))}
      <SectionGuessCaption>Fees, sales and language answers are our best guess until the owner checks them.</SectionGuessCaption>
      </Box></Box>
    </Container>
  )
}

export default function Exhibit() {
  return (
    <Page>
        <Hero />
        <LookFor />
        <Artists />
        <How />
        <Faq />
        <Apply />
    </Page>
  )
}
