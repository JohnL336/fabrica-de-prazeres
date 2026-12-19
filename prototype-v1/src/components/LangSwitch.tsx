import Box, { type BoxProps } from '@mui/material/Box'
import Link from '@mui/material/Link'
import { languages } from '../data/site'

/** Language switch for the header, the menu and the footer. English is the only built language;
 * the others are links to nothing yet (prototype). */
export function LangSwitch({ sx, ...rest }: BoxProps) {
  const current = 'en'
  return (
    <Box component="nav" aria-label="Language" sx={{ display: 'flex', alignItems: 'center', gap: 0.75, ...sx }} {...rest}>
      {languages.map((l, i) => (
        <Box key={l.code} component="span" sx={{ display: 'contents' }}>
          {i > 0 && <Box component="span" aria-hidden sx={{ opacity: 0.4 }}>/</Box>}
          <Link href={l.code === current ? undefined : '#'} lang={l.code} hrefLang={l.code} aria-label={l.name} variant="button"
            aria-current={l.code === current ? 'true' : undefined} underline={l.code === current ? 'none' : 'hover'} onClick={(e) => { if (l.code !== current) e.preventDefault() }}
            sx={{ py: 0.5, borderBottom: 2, borderColor: l.code === current ? 'tertiary.main' : 'transparent', opacity: l.code === current ? 1 : 0.7, '&:hover': { opacity: 1 } }}>
            {l.code.toUpperCase()}
          </Link>
        </Box>
      ))}
    </Box>
  )
}
