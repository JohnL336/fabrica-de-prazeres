import Box, { type BoxProps } from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { getStatus, statusLine } from '../lib/status'

/** Live open/closed state. Yellow dot when open, gray when closed. */
export function StatusChip({ sx, ...rest }: BoxProps) {
  const { label, tone } = statusLine(getStatus())
  const open = tone === 'open'
  return (
    <Box
      role="status"
      {...rest}
      sx={[
        {
          display: 'inline-flex', alignItems: 'center', gap: 1, height: 32, px: 1.5, borderRadius: 999,
          bgcolor: open ? 'tertiary.main' : 'rgba(242,241,238,0.12)',
          color: open ? 'm3.onTertiary' : 'inherit',
          border: open ? 0 : '1px solid rgba(242,241,238,0.35)',
          whiteSpace: 'nowrap',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: open ? 'm3.onTertiary' : 'tertiary.main' }} />
      <Typography variant="button" component="span">{label}</Typography>
    </Box>
  )
}
