import Box, { type BoxProps } from '@mui/material/Box'
import logoSvg from '../assets/fp-logo.svg?raw'

/** The FP mark (factory + palm). Takes the text colour, so it works on dark and light. */
const markup = logoSvg
  .replace(/<\?xml[^>]*>/, '')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace('<svg ', '<svg fill="currentColor" width="100%" height="100%" role="img" aria-label="A Fábrica de Prazeres" ')

export function LogoMark({ sx, ...rest }: BoxProps) {
  return (
    <Box
      {...rest}
      sx={[{ display: 'inline-block', width: 72, aspectRatio: '72 / 37.2', lineHeight: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  )
}
