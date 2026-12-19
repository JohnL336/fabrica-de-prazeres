import Box from '@mui/material/Box'
import Container from '@mui/material/Container'

/**
 * Prototype only: draws the layout grid over the page in 1px red lines. 4 columns on phones, 8 on tablets, 12 on desktop.
 * It sits inside the same Container the pages use,
 * with 16px gaps on phones and 24px above, the gap most card rows here use. Clicks pass through.
 */
export function GridOverlay() {
  return (
    <Box aria-hidden sx={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 'tooltip' }}>
      <Container
        maxWidth="lg"
        sx={{
          height: '100%',
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(4, minmax(0, 1fr))', sm: 'repeat(8, minmax(0, 1fr))', md: 'repeat(12, minmax(0, 1fr))' },
          columnGap: { xs: 2, sm: 3 },
        }}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <Box key={i} sx={{ border: '1px solid red', display: { xs: i < 4 ? 'block' : 'none', sm: i < 8 ? 'block' : 'none', md: 'block' } }} />
        ))}
      </Container>
    </Box>
  )
}
