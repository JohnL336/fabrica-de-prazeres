import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { colWidth, gutter } from '../theme/grid'

/**
 * A row of cards, each 4 grid columns wide (3 visible on desktop, 2 on tablets,
 * 1 on phones). The row runs off the right edge of the screen; arrows under it, on the right, move one card.
 * On phones, dots under the row instead of the arrows: one per card, the current one long and dark; tap one to go there.
 */
// Arrows: black (primary) icon while they can move, grey at the end; the outline stays grey
const arrow = { border: 1, borderColor: 'divider' }

export function CardCarousel({ label, prevLabel, nextLabel, children }: { label: string; prevLabel: string; nextLabel: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const [active, setActive] = useState(0)
  const count = Children.count(children)
  const stepOf = (el: HTMLElement) => {
    const card = el.firstElementChild as HTMLElement | null
    return card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0') : 0
  }
  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1
    setEdge({ start: el.scrollLeft <= 1, end })
    const step = stepOf(el)
    if (step) setActive(end ? count - 1 : Math.round(el.scrollLeft / step))
  }, [count])
  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])
  const move = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * stepOf(el), behavior: 'smooth' })
  }
  const goTo = (i: number) => {
    const el = track.current
    if (!el) return
    el.scrollTo({ left: i * stepOf(el), behavior: 'smooth' })
  }
  return (
    <>
      <Box sx={{ containerType: 'inline-size' }}>
        <Box
          ref={track}
          onScroll={update}
          role="region"
          aria-label={label}
          sx={{
            display: 'grid', columnGap: gutter, gridAutoFlow: 'column', gridAutoColumns: cqCols(4),
            // The row runs to both screen edges. The side padding equals the space beside the container, so at rest the first card lines up with the page and, at the end, the last card with its right edge. Scrolled cards slide off the screen edge instead of being cut at the container.
            mx: 'calc((100% - 100vw) / 2)', px: 'calc((100vw - 100%) / 2)', scrollPaddingInline: 'calc((100vw - 100cqw) / 2)',
            overflowX: 'auto', scrollSnapType: 'x mandatory', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {children}
        </Box>
      </Box>

      <Box sx={{ display: { xs: 'flex', sm: 'none' }, justifyContent: 'center', alignItems: 'center', mt: 2 }}>
        {Array.from({ length: count }, (_, i) => (
          <Box key={i} component="button" type="button" aria-label={`${label}: item ${i + 1} of ${count}`} aria-current={i === active ? 'true' : undefined} onClick={() => goTo(i)}
            sx={{ border: 0, p: 0, bgcolor: 'transparent', cursor: 'pointer', width: 24, height: 24, display: 'grid', placeItems: 'center',
              '&::after': { content: '""', display: 'block', height: 8, borderRadius: 999, width: i === active ? 20 : 8, bgcolor: i === active ? 'text.primary' : 'divider', transition: 'width .2s, background-color .2s' } }} />
        ))}
      </Box>
      <Box sx={{ display: { xs: 'none', sm: 'flex' }, justifyContent: 'flex-end', gap: 1, mt: 3 }}>
        <IconButton aria-label={prevLabel} onClick={() => move(-1)} disabled={edge.start} color="primary" sx={arrow}><ArrowBackIcon /></IconButton>
        <IconButton aria-label={nextLabel} onClick={() => move(1)} disabled={edge.end} color="primary" sx={arrow}><ArrowForwardIcon /></IconButton>
      </Box>
    </>
  )
}

/** `s` grid columns as a width measured against the nearest size container (the page container). */
const cqCols = (s: number) => {
  const w = colWidth({ xs: s, sm: s, md: s })
  return { xs: w.xs.replace('100%', '100cqw'), sm: w.sm.replace('100%', '100cqw'), md: w.md.replace('100%', '100cqw') }
}
