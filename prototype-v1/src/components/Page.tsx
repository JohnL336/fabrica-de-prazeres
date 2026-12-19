import Box from '@mui/material/Box'
import type { ReactNode } from 'react'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

/**
 * Every page: full width on a white background. Sections run edge to edge and are set
 * apart only by their own background (white, one bluish-grey tint, or factory black).
 */
export function Page({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ bgcolor: 'background.default', position: 'relative' }}>
      {/* Skip link: hidden until a keyboard user tabs to it, then jumps past the header. */}
      <Box component="a" href="#main" sx={{ position: 'fixed', top: 8, left: 8, zIndex: 1200, px: 2, py: 1.25, borderRadius: 1, bgcolor: 'tertiary.main', color: 'm3.onTertiary', typography: 'button', textDecoration: 'none', transform: 'translateY(-200%)', '&:focus-visible': { transform: 'none' } }}>
        Skip to content
      </Box>
      <SiteHeader />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>{children}</main>
      <SiteFooter />
    </Box>
  )
}
