import Box from '@mui/material/Box'
import 'material-symbols/outlined.css'

/**
 * A Material Symbols (outlined) icon with a thin stroke. Unlike @mui/icons-material, the symbols font has
 * a weight axis, so `weight` 200 gives the light line style. `name` is the symbol's ligature, e.g. "celebration".
 */
export function Symbol({ name, size = 32, weight = 200, sx }: { name: string; size?: number; weight?: number; sx?: object }) {
  return (
    <Box component="span" aria-hidden className="material-symbols-outlined"
      sx={{ fontSize: size, lineHeight: 1, fontVariationSettings: `'FILL' 0, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${Math.min(48, Math.max(20, size))}`, userSelect: 'none', ...sx }}>
      {name}
    </Box>
  )
}
