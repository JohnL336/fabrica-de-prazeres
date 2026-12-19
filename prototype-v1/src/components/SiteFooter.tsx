import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { SentDialog } from './SentDialog'
import { useState, type FormEvent } from 'react'
import { daysLabel, hoursShow, openDaysFor, place, showHref } from '../data/site'
import { LogoMark } from './Brand'
import { SectionGuessCaption } from './Bits'
import { LangSwitch } from './LangSwitch'
import { PrototypePanel } from './PrototypePanel'
import { at, cols, grid12 } from '../theme/grid'


/** The footer site map: every page and each of its sections (in page order). */
function siteMap() {
  const show = hoursShow()
  return [
    { label: "What's on", href: '/whats-on', links: [
      { label: show.title, href: showHref(show) },
      { label: 'Every show so far', href: '/whats-on#archive' },
    ] },
    { label: 'Visit', href: '/visit', links: [
      { label: 'Opening hours', href: '/visit#hours' },
      { label: 'Getting here', href: '/visit#getting-here' },
      { label: 'Things to know', href: '/visit#things-to-know' },
      { label: 'Groups', href: '/visit#groups' },
      { label: 'Nearby', href: '/visit#nearby' },
    ] },
    { label: 'Book the venue', href: '/book', links: [
      { label: 'Check your date', href: '/book#quote' },
      { label: 'Event types', href: '/book#types' },
      { label: 'The halls', href: '/book#halls' },
      { label: "What's included", href: '/book#included' },
      { label: 'Questions', href: '/book#faq' },
      { label: 'Enquire', href: '/book#enquire' },
    ] },
    { label: 'The Factory', href: '/factory', links: [
      { label: 'The story', href: '/factory#story' },
      { label: 'Halls and sizes', href: '/factory#halls' },
      { label: 'The people and the monkey', href: '/factory#people' },
      { label: 'What else happens here', href: '/factory#events' },
      { label: 'In the news', href: '/factory#news' },
    ] },
    { label: 'Exhibit with us', href: '/exhibit', links: [
      { label: 'The spaces', href: '/exhibit#spaces' },
      { label: 'Who has shown here', href: '/exhibit#artists' },
      { label: 'How it works', href: '/exhibit#how' },
      { label: 'Apply', href: '/exhibit#apply' },
      { label: 'Questions', href: '/exhibit#faq' },
    ] },
  ]
}

/** The newsletter, out of the footer into its own band just above it. */
function Newsletter() {
  const [sent, setSent] = useState(false)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  // The site's own message instead of the browser's bubble
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError(email.trim() ? 'That doesn’t look like an email address' : 'Add your email to sign up')
      document.getElementById('newsletter-email')?.focus()
      return
    }
    setSent(true)
  }
  return (
    <Box component="section" aria-labelledby="newsletter-title" sx={{ bgcolor: 'm3.paper', backgroundImage: (t) => ({ xs: `repeating-linear-gradient(-45deg, ${t.palette.m3.paperLow} 0 32px, transparent 32px 64px)`, sm: `repeating-linear-gradient(-45deg, ${t.palette.m3.paperLow} 0 64px, transparent 64px 128px)` }), py: { xs: 6, md: 8 } }}>
      <Container maxWidth="lg">
        <Box id="newsletter" component="form" noValidate onSubmit={submit} sx={{ ...grid12, rowGap: 3, alignItems: 'center', scrollMarginTop: 24 }}>
          <Box sx={at('1 / span 6')}>
            <Typography id="newsletter-title" variant="h4">Next opening in your inbox</Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1 }}>We write only when something opens.</Typography>
            <Typography variant="caption" component="p" sx={{ color: 'text.secondary', mt: 1 }}>Prototype: nothing is sent.</Typography>
          </Box>
          <Box sx={at('7 / span 6')}>
            {(
              // the button sits level with the input box (below the field label: 0.875rem × 1.75 line + 6px gap = 30.5px) beside it, or full width under it on phones
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'stretch', sm: 'flex-start' }, gap: { xs: 1.5, sm: 1 } }}>
                <TextField
                  id="newsletter-email" required type="email" label="Your email" value={email}
                  onChange={(e) => { setEmail(e.target.value); setError('') }}
                  error={!!error} helperText={error || undefined}
                  sx={{ flex: 1, '& .MuiOutlinedInput-root': { bgcolor: 'background.paper' } }}
                />
                <Button type="submit" variant="contained" color="tertiary" size="large" sx={{ mt: { sm: 'calc(0.875rem * 1.75 + 6px)' }, flexShrink: 0 }}>Sign up</Button>
              </Box>
            )}
          </Box>
        </Box>
        <SentDialog open={sent} onClose={() => setSent(false)} onDone={() => setEmail('')}
          title="Thanks, you’re on the list."
          text={`We’ll write to ${email} only when something opens.`}
          primary={{ label: 'See what’s on', href: '/whats-on' }}
          secondary={{ label: 'Done', onClick: () => setSent(false) }} />
      </Container>
    </Box>
  )
}

const YEAR = new Date().getFullYear()

export function SiteFooter() {
  const show = hoursShow()
  return (
    <>
    <Newsletter />
    <Box component="footer" sx={{ bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper' }}>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 }, ...cols({ xs: [4], sm: [8], md: [4, 8] }), rowGap: 6 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>

          <Box sx={{ display: { xs: 'none', md: 'block' }, color: 'rgba(242,241,238,0.5)' }}>
            <LogoMark sx={{ width: 132, mb: 2 }} />
            <Typography variant="h6" component="p" sx={{ fontWeight: 500, fontSize: '1.1875rem', lineHeight: 1.3 }}>{place.name}</Typography>
            <Typography variant="body2" component="p" sx={{ fontSize: '1rem', lineHeight: 1.3 }}>Madeira</Typography>
          </Box>

          <Box sx={{ containerType: 'inline-size', display: { md: 'none' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '3.4cqw', color: 'rgba(242,241,238,0.5)' }}>
              <LogoMark sx={{ width: '20cqw', flexShrink: 0 }} />
              <Box sx={{ lineHeight: 1, flex: 1, minWidth: 0 }}>
                <Typography component="p" sx={{ fontWeight: 500, fontSize: '6cqw', lineHeight: 1.05, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>{place.name}</Typography>
                <Typography sx={{ fontSize: '4.6cqw', lineHeight: 1.05 }}>Madeira</Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: 'grid', gap: 2, '& p, & a': { opacity: 0.85 } }}>
            <Box>
              {place.address.map((l) => <Typography key={l} variant="body2">{l}</Typography>)}
              <Link href={place.mapsUrl} target="_blank" rel="noreferrer" variant="body2" sx={{ color: 'inherit', textDecoration: 'underline' }}>Open in Google Maps</Link>
            </Box>
            <Box>
              <Link href={`mailto:${place.contact.email}`} variant="body2" sx={{ display: 'block', color: 'inherit', textDecoration: 'underline', overflowWrap: 'anywhere' }}>{place.contact.email}</Link>
              <Typography variant="body2">{place.contact.phone}</Typography>
              <Link href={place.facebookUrl} target="_blank" rel="noreferrer" variant="body2" sx={{ color: 'inherit', textDecoration: 'underline' }}>Follow on Facebook</Link>
            </Box>
            <SectionGuessCaption sx={{ color: 'inherit', opacity: 0.7, mt: 0 }}>Placeholder email and phone.</SectionGuessCaption>
            <Box>
              <Typography variant="body2">Open {daysLabel(openDaysFor(show))} · {place.opens} – {place.closes}</Typography>
              <Typography variant="body2">€{place.price} · free on opening days</Typography>
            </Box>
          </Box>
        </Box>
        <Box component="nav" aria-label="Site map" sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(3, minmax(0, 1fr))' }, columnGap: 3, rowGap: { xs: 5, md: 8 }, alignContent: 'start' }}>
          {siteMap().map((g) => (
            <Box key={g.href}>
              <Link href={g.href} variant="h6" sx={{ display: 'block', mb: 1.5, color: 'tertiary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>{g.label}</Link>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1 }}>
                {g.links.map((l) => (
                  <li key={l.href}><Link href={l.href} variant="subtitle1" sx={{ color: 'inherit', opacity: 0.85, textDecoration: 'none', '&:hover': { opacity: 1, textDecoration: 'underline' } }}>{l.label}</Link></li>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Container>

      <Container maxWidth="lg">

        <Box sx={{ py: 3, borderTop: '1px solid rgba(242,241,238,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
          <Typography variant="caption" component="p" sx={{ opacity: 0.6 }}>
            © {YEAR} {place.name}. All rights reserved.
          </Typography>
          <LangSwitch />
        </Box>
      </Container>
      <PrototypePanel />
    </Box>
    </>
  )
}
