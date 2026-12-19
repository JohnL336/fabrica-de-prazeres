import Box from '@mui/material/Box'
import { imgCorner } from '../lib/layout'
import { gutter } from '../theme/grid'
import { Img } from './Bits'

export type GalleryItem = { src: string; alt: string; position?: string }

/**
 * Every photo square. From tablets up, a 3-column grid where
 * the first photo is a big square over 2 columns and 2 rows and the rest are small squares beside and below it.
 * On phones, a swipe row of 80%-wide squares that runs to the screen edges.
 */
export function SquareGallery({ items, label }: { items: GalleryItem[]; label: string }) {
  return (
    <Box role="region" aria-label={label} sx={{
      display: { xs: 'flex', sm: 'grid' }, gap: gutter, alignSelf: 'start', alignContent: 'start',
      gridTemplateColumns: { sm: 'repeat(3, minmax(0, 1fr))' },
      overflowX: { xs: 'auto', sm: 'visible' }, scrollSnapType: { xs: 'x mandatory', sm: 'none' },
      scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' },
      mx: { xs: -3, sm: 0 }, px: { xs: 3, sm: 0 }, scrollPaddingInline: { xs: 24, sm: 0 },
    }}>
      {items.map((g, i) => (
        <Box key={g.alt} sx={{
          ...imgCorner, flex: { xs: '0 0 80%' }, scrollSnapAlign: 'start', aspectRatio: '1 / 1',
          gridColumn: { sm: i === 0 ? 'span 2' : 'auto' }, gridRow: { sm: i === 0 ? 'span 2' : 'auto' },
        }}>
          <Img src={g.src} alt={g.alt} sx={{ height: '100%', objectPosition: g.position }} />
        </Box>
      ))}
    </Box>
  )
}
