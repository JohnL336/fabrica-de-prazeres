import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { ReactNode } from 'react'

/**
 * Each press name drawn to echo the outlet's own logo, all in black.
 * Fonts: DM Sans (already loaded) and faces that ship with Windows/macOS, so nothing is downloaded.
 * JM Madeira keeps its serif.
 */
const pressMark: Record<string, ReactNode> = {
  // geometric rounded sans: bold caps "RTP", regular lowercase "madeira", trailing underscore
  'RTP Madeira': (
    <Box component="span" aria-hidden sx={{ fontFamily: '"DM Sans", sans-serif', fontSize: 22, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
      <Box component="span" sx={{ fontWeight: 800 }}>RTP</Box> <Box component="span" sx={{ fontWeight: 500 }}>madeira_</Box>
    </Box>
  ),
  'JM Madeira': <Box component="span" aria-hidden sx={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 700, fontSize: 20 }}>JM Madeira</Box>,
  // humanist flared caps (Optima-like), widely spaced
  'Rádio Calheta': (
    <Box component="span" aria-hidden sx={{ fontFamily: 'Optima, Candara, "Segoe UI", sans-serif', fontWeight: 400, fontSize: 18, letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
      Rádio Calheta
    </Box>
  ),
  // two tiers: small spaced bold "FUNCHAL" over tall condensed "NOTICI@S"
  'Funchal Notícias': (
    <Box component="span" aria-hidden sx={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', fontFamily: '"Bahnschrift Condensed", "Arial Narrow", "Roboto Condensed", Impact, sans-serif', fontStretch: 'condensed', lineHeight: 0.95, whiteSpace: 'nowrap' }}>
      <Box component="span" sx={{ fontWeight: 700, fontSize: 11, letterSpacing: '0.32em', mr: '-0.32em' }}>FUNCHAL</Box>
      <Box component="span" sx={{ fontWeight: 700, fontSize: 22, letterSpacing: '0.12em', mr: '-0.12em' }}>NOTICI@S</Box>
    </Box>
  ),
  // high-contrast condensed serif caps with a boxed NEWS tag
  'Madeira Island News': (
    <Box component="span" aria-hidden sx={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '3px', whiteSpace: 'nowrap' }}>
      <Box component="span" sx={{ fontFamily: '"Bodoni MT", Didot, "Bodoni 72", "Times New Roman", serif', fontSize: 18, letterSpacing: '0.04em', lineHeight: 1, transform: 'scaleX(0.85)' }}>MADEIRA ISLAND</Box>
      <Box component="span" sx={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 700, fontSize: 9, letterSpacing: '0.08em', px: '4px', py: '1px', bgcolor: 'text.primary', color: 'background.default', lineHeight: 1.3 }}>NEWS</Box>
    </Box>
  ),
}

/** An outlet's name drawn like its logo (falls back to plain text); read out as the plain name. */
export function PressMark({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <Box component="span" role="img" aria-label={name} sx={{ color: 'text.primary', display: 'inline-flex', alignItems: 'center', lineHeight: 1 }}>
      {pressMark[name] ?? <Typography component="span" sx={{ fontSize: size }}>{name}</Typography>}
    </Box>
  )
}
