import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import GlobalStyles from '@mui/material/GlobalStyles'
import useScrollTrigger from '@mui/material/useScrollTrigger'
import { appPath } from '../lib/base'
import { useState } from 'react'
import { LogoMark } from './Brand'
import { LangSwitch } from './LangSwitch'
import { StatusChip } from './StatusChip'
import { nav } from '../data/site'

/** Dark header that sits over the hero. Mobile: logo, status, menu. */
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const path = appPath()
  const here = path.startsWith('/shows/') ? '/whats-on' : path
  // Sticky on every screen size. Transparent over the hero at the top; factory black once the page scrolls.
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 })
  return (
    <>

    <GlobalStyles styles={(t) => ({ html: { scrollPaddingTop: 72, [t.breakpoints.up('md')]: { scrollPaddingTop: 88 } } })} />
    <AppBar position="fixed" sx={{ bgcolor: scrolled ? 'm3.inversePaper' : 'transparent', color: 'm3.inverseOnPaper', zIndex: 1100, transition: 'background-color 200ms', pb: { xs: scrolled ? 1.5 : 0, md: 0 } }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 0, md: 88 }, pt: { xs: scrolled ? 1.5 : 3, md: 0 }, transition: 'padding-top 200ms', alignItems: { xs: 'flex-start', md: 'center' }, gap: 3 }}>
          <Link href="/" aria-label="A Fábrica de Prazeres, home" underline="none" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mr: 'auto' }}>
            <LogoMark sx={{ width: { xs: 52, md: 64 } }} />

            <Box component="span" sx={{ display: { xs: 'block', md: 'none', lg: 'block' }, lineHeight: 1 }}>
              <Typography variant="subtitle1" component="span" sx={{ display: 'block', fontWeight: 500, lineHeight: 1.15 }}>A Fábrica de Prazeres</Typography>

              <Typography variant="body2" component="span" sx={{ display: 'block', opacity: 0.8, lineHeight: 1.15 }}>Madeira</Typography>
            </Box>
          </Link>

          <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', md: 'flex' }, gap: { md: 2.5, lg: 3 } }}>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} variant="button" aria-current={n.href === here ? 'page' : undefined} underline={n.href === here ? 'none' : 'hover'}
                sx={{ py: 0.5, whiteSpace: 'nowrap', borderBottom: 2, borderColor: n.href === here ? 'tertiary.main' : 'transparent' }}>{n.label}</Link>
            ))}
          </Box>
          <LangSwitch sx={{ display: { xs: 'none', md: 'flex' } }} />
          <StatusChip sx={{ display: { xs: 'none', sm: 'inline-flex' } }} />
          <IconButton aria-label="Open menu" onClick={() => setOpen(true)} sx={{ color: 'inherit', display: { md: 'none' }, mt: -1 }}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { width: 300, bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper', p: 3 } } }}>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', mb: 4 }}>
          <IconButton aria-label="Close menu" onClick={() => setOpen(false)} sx={{ color: 'inherit' }}><CloseIcon /></IconButton>
        </Box>

        <Box component="nav" aria-label="Main" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', textAlign: 'right', gap: 2.5 }}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} variant="h5" onClick={() => setOpen(false)} aria-current={n.href === here ? 'page' : undefined} sx={{ color: n.href === here ? 'tertiary.main' : undefined }}>{n.label}</Link>
          ))}

          <Link href="/visit" variant="h5" onClick={() => setOpen(false)}>Plan your visit</Link>
          <LangSwitch sx={{ mt: 1 }} />
        </Box>

        <Box aria-hidden sx={{ mt: 'auto', pt: 5, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 1.5, color: 'rgba(242,241,238,0.45)' }}>
          <LogoMark sx={{ width: 52 }} />
          <Box sx={{ lineHeight: 1 }}>
            <Typography variant="subtitle1" component="span" sx={{ display: 'block', fontWeight: 500, lineHeight: 1.15 }}>A Fábrica de Prazeres</Typography>
            <Typography variant="body2" component="span" sx={{ display: 'block', lineHeight: 1.15 }}>Madeira</Typography>
          </Box>
        </Box>
      </Drawer>
    </AppBar>
    </>
  )
}
