import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Typography from '@mui/material/Typography'
import { phaseOf, showHref, type Phase, type Show } from '../data/site'
import { fmtRange } from '../lib/status'
import { Img } from './Bits'
import { cardArea, clamp, imgCorner } from '../lib/layout'

const phaseLabel: Record<Phase, string> = { upcoming: 'Coming up', on: 'On now', past: 'Past show' }

/** Small dark label: "On now" in yellow, others quiet. */
export function PhaseTag({ phase, sx }: { phase: Phase; sx?: object }) {
  const on = phase === 'on'
  return (
    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, height: 24, px: 1.25, borderRadius: 999, bgcolor: on || phase === 'upcoming' ? 'tertiary.main' : 'm3.inversePaper', color: on || phase === 'upcoming' ? 'm3.onTertiary' : 'm3.inverseOnPaper', ...sx }}>
      <Typography variant="caption" component="span">{phaseLabel[phase]}</Typography>
    </Box>
  )
}

/**
 * Poster card for a show, the same everywhere: square cover with
 * all corners rounded, 24px text padding, date, h6 title, and the blurb in grey, 3 lines at most.
 */
export function ShowCard({ show, showPhase, sx }: { show: Show; showPhase?: boolean; sx?: object }) {
  return (
    <Card sx={{ height: '100%', ...sx }}>
      <CardActionArea href={showHref(show)} sx={cardArea}>
        <Box sx={{ position: 'relative', ...imgCorner }}>
          <Img src={show.poster} alt={`Cover artwork for ${show.title}`} ratio="1 / 1" />
          {showPhase && <PhaseTag phase={phaseOf(show)} sx={{ position: 'absolute', top: 12, left: 12 }} />}
        </Box>
        <Box sx={{ p: 3 }}>
          <Typography variant="caption" component="p" sx={{ color: 'text.secondary' }}>{fmtRange(show)}</Typography>
          <Typography variant="h5" sx={{ mt: 0.5 }}>{show.title}</Typography>
          <Typography variant="body1" sx={{ mt: 1, color: 'text.secondary', ...clamp(3) }}>{show.blurb}</Typography>
        </Box>
      </CardActionArea>
    </Card>
  )
}
