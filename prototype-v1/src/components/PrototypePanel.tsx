import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Chip from '@mui/material/Chip'
import Collapse from '@mui/material/Collapse'
import Container from '@mui/material/Container'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import Typography from '@mui/material/Typography'
import TuneIcon from '@mui/icons-material/Tune'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { useState } from 'react'
import { CLOCK_KEY, DEMO_NOW, clockSetting, nowDate } from '../data/site'
import { getStatus, statusLine } from '../lib/status'
import { GridOverlay } from './GridOverlay'

/**
 * Prototype-only panel under the footer: set the site's clock to see each "open now" state.
 * The choice is kept for this browser tab, so it follows you from page to page.
 * Not part of the real site.
 */
// Three states only. Open = an open day (Wed–Sun) during a show; Closed = a closed day (Mon–Tue); Current = today's real date, which right now falls between shows, so the site says it's on holiday.
const presets = [
  { value: DEMO_NOW, label: 'Open now', hint: 'An open day, Wed–Sun, during a show (Sat 16 Jan 2027, 15:00)' },
  { value: '2027-01-18T12:00', label: 'Closed', hint: 'A closed day, Mon–Tue (Mon 18 Jan 2027)' },
  { value: 'live', label: 'Current', hint: 'Today, as it is: between shows, on holiday' },
]

const OPEN_KEY = 'fp-prototype-panel-open'
const GRID_KEY = 'fp-prototype-grid'
/** The layout grid switch is hidden. Set to true to bring it back. */
const SHOW_GRID_CONTROL: boolean = false

function setClock(value: string) {
  if (value === DEMO_NOW) sessionStorage.removeItem(CLOCK_KEY)
  else sessionStorage.setItem(CLOCK_KEY, value)
  // Pages read the clock when they load, so reload without any ?now= that would override the panel.
  const url = new URL(window.location.href)
  url.searchParams.delete('now')
  window.location.assign(url.toString())
}

const fmt = (d: Date) =>
  d.toLocaleString('en-GB', { timeZone: 'Atlantic/Madeira', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

export function PrototypePanel() {
  const current = clockSetting()
  const fromAddress = new URLSearchParams(window.location.search).has('now')
  const status = statusLine(getStatus())
  // Folded by default; stays open for this tab once opened, so it's still open after a clock change reloads the page.
  const [open, setOpen] = useState(() => sessionStorage.getItem(OPEN_KEY) === '1')
  const toggle = () => setOpen((o) => { sessionStorage.setItem(OPEN_KEY, o ? '0' : '1'); return !o })
  const nowText = current === 'live' ? 'real clock' : fmt(nowDate())
  // Layout grid overlay: kept for this tab, like the clock, so it stays on as you move between pages.
  const [grid, setGrid] = useState(() => SHOW_GRID_CONTROL && sessionStorage.getItem(GRID_KEY) === '1')
  const switchGrid = (on: boolean) => { sessionStorage.setItem(GRID_KEY, on ? '1' : '0'); setGrid(on) }

  return (
    <Box component="aside" aria-label="Prototype controls" sx={{ bgcolor: '#0B0B0D', color: 'm3.inverseOnPaper', borderTop: '1px dashed rgba(242,241,238,0.25)' }}>
      <Container maxWidth="lg">
        <ButtonBase
          onClick={toggle}
          aria-expanded={open}
          aria-controls="prototype-controls-body"
          sx={{ width: '100%', py: 1.5, gap: 1, justifyContent: 'flex-start', textAlign: 'left', borderRadius: 1, '&:focus-visible': { outline: '2px solid', outlineColor: 'tertiary.main' } }}
        >
          <TuneIcon fontSize="small" sx={{ color: 'tertiary.main' }} />
          <Typography variant="subtitle1" component="p">Prototype controls</Typography>
          <Typography variant="caption" component="p" sx={{ opacity: 0.6, flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {open ? 'Not part of the site · pick a state to see how the site shows it' : `${nowText} → ${status.label}${grid ? ' · grid on' : ''}`}
          </Typography>
          <ExpandMoreIcon sx={{ transition: 'transform 200ms', transform: open ? 'rotate(180deg)' : 'none', opacity: 0.8 }} />
        </ButtonBase>
      </Container>
      <Collapse in={open} id="prototype-controls-body">
      <Container maxWidth="lg" sx={{ pb: 3, pt: 0.5, display: 'grid', gap: 2 }}>
        {SHOW_GRID_CONTROL && (
          <FormControlLabel
            control={<Switch checked={grid} onChange={(e) => switchGrid(e.target.checked)} color="tertiary" />}
            label="Show layout grid"
            slotProps={{ typography: { variant: 'button' } }}
            sx={{ justifySelf: 'start', m: 0, gap: 1 }}
          />
        )}

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }} role="group" aria-label="Site clock">
          {presets.map((p) => {
            const on = current === p.value
            return (
              <Chip
                key={p.value}
                label={p.label}
                title={p.hint}
                aria-pressed={on}
                onClick={() => setClock(p.value)}
                color={on ? 'tertiary' : 'default'}
                variant={on ? 'filled' : 'outlined'}
                sx={on ? undefined : { color: 'inherit', borderColor: 'rgba(242,241,238,0.35)' }}
              />
            )
          })}
        </Box>

        <Typography variant="caption" component="p" role="status" sx={{ opacity: 0.75 }}>
          Now: {nowText} → “{status.label}”
          {fromAddress ? ' · set by ?now= in the address, which is lost when you click a link. Pick a state here to keep it.' : ''}
        </Typography>
      </Container>
      </Collapse>
      {grid && <GridOverlay />}
    </Box>
  )
}
