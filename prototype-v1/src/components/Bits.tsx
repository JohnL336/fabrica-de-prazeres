import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined'
import Typography from '@mui/material/Typography'
import type { ReactNode } from 'react'
import { EAGER } from '../lib/layout'
import { place } from '../data/site'

/** Small spaced caps label above a heading (from the business card). */
export function Eyebrow({ children, onDark, sx }: { children: ReactNode; onDark?: boolean; sx?: object }) {
  return (
    <Typography variant="overline" sx={{ display: 'block', mb: 1.5, color: onDark ? 'tertiary.main' : 'tertiary.dark', ...sx }}>
      {children}
    </Typography>
  )
}

export function Img({ src, alt, ratio, sx }: { src: string; alt: string; ratio?: string; sx?: object }) {
  return <Box component="img" src={src} alt={alt} loading={EAGER ? 'eager' : 'lazy'} sx={{ display: 'block', width: '100%', objectFit: 'cover', aspectRatio: ratio, ...sx }} />
}

/** "Not announced yet" note: the same grey ⚠ caption as SectionGuessCaption, no top margin. */
export function GuessNote({ children }: { children: ReactNode }) {
  return <SectionGuessCaption sx={{ mt: 0 }}>{children}</SectionGuessCaption>
}

/** Grey ⚠ caption at the top or bottom of a section saying which details are still guesses, never on
 * headings or inside cards; the one exception is the "Not announced yet" note (GuessNote).
 * Caption size with a 16px warning icon. */
export function SectionGuessCaption({ children, sx }: { children: ReactNode; sx?: object }) {
  return (
    <Box sx={{ mt: 3, display: 'flex', gap: 1, alignItems: 'flex-start', color: 'text.secondary', ...sx }}>
      <WarningAmberOutlinedIcon sx={{ fontSize: 16, mt: '1px', flexShrink: 0 }} />
      <Typography variant="caption" component="p">{children}</Typography>
    </Box>
  )
}

/** A form's send button with the prototype note on its own line under it. Full width on phones. */
export function FormSubmit({ label }: { label: string }) {
  return (
    <Box sx={{ gridColumn: '1 / -1', mt: 1 }}>
      <Button type="submit" variant="contained" size="large" sx={{ width: { xs: '100%', sm: 'auto' } }}>{label}</Button>
      <Typography variant="caption" component="p" sx={{ color: 'text.secondary', mt: 1 }}>Prototype: nothing is sent.</Typography>
    </Box>
  )
}

/** Email and phone for "talk to us". Both are placeholders. */
export function ContactLinks({ onDark }: { onDark?: boolean }) {
  return (
    <>
      <Box component="a" href={`mailto:${place.contact.email}`} sx={{ color: onDark ? 'inherit' : 'primary.main', textDecoration: 'underline', overflowWrap: 'anywhere' }}>{place.contact.email}</Box>
      {' · phone: '}
      {place.contact.phone ? `${place.contact.phone}` : 'to come'}
    </>
  )
}
