/**
 * Material UI theme with a Material Design 3 look, built from tokens.ts.
 * cssVariables: true → every token is also a CSS variable (--mui-palette-…).
 */
import { createTheme, responsiveFontSizes, type CSSProperties } from '@mui/material/styles'
import type {} from '@mui/x-date-pickers/themeAugmentation'
import { secondary, breakpoints, fontFamily, cornerRadius, roles } from './tokens'

/**
 * Type: MUI's default typography (line heights, body sizes), set in DM Sans.
 * Changes: h1–h4 sizes (60/48/40/32), h1–h6 at Semibold (600) with our letter spacing, buttons in sentence case, plus three site styles below
 * The Material Design 3 scale was removed.
 */
const muiBase = createTheme().typography
type MuiVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'subtitle1' | 'subtitle2' | 'body1' | 'body2' | 'caption' | 'button' | 'overline'
const type = (v: MuiVariant): CSSProperties => {
  const { fontSize, fontWeight, lineHeight, letterSpacing } = muiBase[v] as CSSProperties
  return { fontFamily, fontSize, fontWeight: v.startsWith('h') ? 600 : fontWeight, lineHeight, letterSpacing: v.startsWith('h') ? letterSpacing : undefined }
}
/** Heading sizes in px at full (desktop) size: ours for h1–h4, MUI's for h5 and h6 (MUI: 96, 60, 48, 34). */
const headingSize = { h1: 60, h2: 48, h3: 40, h4: 32, h5: 24, h6: 20 } as const
/** Heading letter spacing in px at those sizes. */
const headingTracking = { h1: -3, h2: -2, h3: -1.5, h4: -1, h5: -0.5, h6: -0.25 } as const

// ---- Type augmentation: M3 colour roles and the site's own type styles become first-class in MUI ----
type M3Roles = typeof roles
declare module '@mui/material/styles' {
  interface Palette {
    tertiary: Palette['primary']
    m3: M3Roles
  }
  interface PaletteOptions {
    tertiary?: PaletteOptions['primary']
    m3?: M3Roles
  }
  interface TypographyVariants {
  }
  interface TypographyVariantsOptions {
  }
}
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    tertiary: true
  }
  interface ButtonPropsVariantOverrides {
    tonal: true
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    tertiary: true
  }
}
declare module '@mui/material/Switch' {
  interface SwitchPropsColorOverrides {
    tertiary: true
  }
}

// MUI's responsiveFontSizes shrinks h1–h6 (and other variants) on smaller screens; the sizes below are the desktop ones
export const theme = responsiveFontSizes(createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  breakpoints: { values: breakpoints },
  shape: { borderRadius: cornerRadius },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: roles.primary, contrastText: roles.onPrimary },
        tertiary: {
          main: roles.tertiary,
          dark: roles.tertiaryText,
          light: roles.tertiaryContainer,
          contrastText: roles.onTertiary,
        },
        secondary: { main: secondary[500], light: secondary[75], dark: secondary[900], contrastText: roles.paper },
        error: { main: roles.error, contrastText: roles.onError },
        background: { default: roles.paper, paper: roles.paper },
        text: { primary: roles.onPaper, secondary: roles.onPaperVariant },
        divider: roles.outlineVariant,
        m3: roles,
      },
    },
  },
  typography: {
    fontFamily,
    // h1–h6 at Semibold, our sizes. Letter spacing tightens as they grow (px, kept in em so it scales with the size)
    ...Object.fromEntries((['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const).map((h) => [h, {
      fontWeight: 600,
      fontSize: `${headingSize[h] / 16}rem`,
      letterSpacing: `${headingTracking[h] / headingSize[h]}em`,
    }])),
    // Buttons and menu links (header nav, language switch): sentence case, Semibold
    button: { textTransform: 'none', fontWeight: 600 },
    // Eyebrows above section titles: spaced capitals, as on the business card
    overline: { fontSize: '0.875rem', lineHeight: 20 / 14, fontWeight: 400, letterSpacing: `${3 / 14}em`, textTransform: 'uppercase' }, // 3px at 14px
  },
  components: {
    // 24px page margin on phones too (MUI's default is 16px below 600px)
    MuiContainer: { styleOverrides: { root: { paddingLeft: 24, paddingRight: 24 } } },
    MuiCssBaseline: {
      styleOverrides: {
        body: { WebkitFontSmoothing: 'antialiased' },
        // Links to a section glide there instead of jumping. People who ask their device for less motion keep the instant jump.
        '@media (prefers-reduced-motion: no-preference)': { html: { scrollBehavior: 'smooth' } },
        // Every heading level is Semibold, including ones MUI adds itself (the Accordion's <h3>).
        'h1, h2, h3, h4, h5, h6': { fontWeight: 600 },
        // Leave a little air above a section when a link lands on it.
        '[id]': { scrollMarginTop: 24 },
      },
    },
    // MUI resets the Accordion's own <h3> wrapper (all: unset), so give it the heading weight back.
    MuiAccordion: { styleOverrides: { heading: { fontWeight: 600 } } },
    // Buttons: 40px high, no shadow, the shared corner. Adds a "tonal" variant.
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { minHeight: 40, paddingInline: 24 },
        // A 56px button uses subtitle1 (16px)
        sizeLarge: { minHeight: 56, paddingInline: 32, ...type('subtitle1'), fontWeight: 600 },
        sizeSmall: { minHeight: 32, paddingInline: 16, ...type('button'), fontWeight: 600 },
        outlined: { borderColor: roles.outline },
      },
      variants: [
        {
          props: { variant: 'tonal' },
          style: {
            backgroundColor: roles.paperHigh,
            color: roles.onPaperHigh,
            '&:hover': { backgroundColor: secondary[100] },
          },
        },
        {
          props: { variant: 'contained', color: 'tertiary' },
          style: { '&:hover': { backgroundColor: roles.tertiary } }, // plain yellow on hover, not MUI's dark tertiary
        },
      ],
    },
    // Cards: flat and white (a panel can set --fp-card), the shared corner
    MuiCard: {
      defaultProps: { elevation: 0 },
      // White by default everywhere; hover fills bluish-grey
      styleOverrides: { root: { backgroundColor: `var(--fp-card, ${roles.paper})` } },
    },
    MuiPaper: { defaultProps: { elevation: 0 } },
    // Clickable cards fill with a bluish-grey a clear step darker than both the white page and tinted panels (#F1F3F4), instead of MUI's 4% grey overlay, which on a white card matched the tinted panel. A panel can set --fp-card-hover.
    MuiCardActionArea: {
      styleOverrides: {
        root: {
          transition: 'background-color 150ms',
          '&:hover': { backgroundColor: `var(--fp-card-hover, ${roles.paperHigh})` },
          '&:hover .MuiCardActionArea-focusHighlight': { opacity: 0 },
        },
      },
    },
    // Date pickers: the calendar pop-up gets a soft shadow so it lifts off the page.
    MuiPickerPopper: { styleOverrides: { paper: { boxShadow: '0 12px 32px -8px rgba(22,22,26,0.28)' } } },
    // Chips: 32px high, button type
    MuiChip: {
      styleOverrides: {
        root: { height: 32, ...type('button') },
        outlined: { borderColor: roles.outlineVariant },
      },
      // A picked yellow chip keeps plain tertiary on hover and keyboard focus,
      // not MUI's tertiary.dark (#7A5700), which looked muddy and stuck after a tap on phones.
      variants: [
        {
          props: { color: 'tertiary', variant: 'filled' },
          style: { '&.MuiChip-clickable:hover, &.Mui-focusVisible': { backgroundColor: roles.tertiary } },
        },
      ],
    },
    // Field text is body1; padding trimmed so the box stays 56px
    MuiInputBase: { styleOverrides: { root: type('body1'), input: { height: '1.5em' } } },
    MuiSelect: { styleOverrides: { select: { minHeight: '1.5em' } } },
    // the phone country picker (Autocomplete) pads its input 7.5px: 7px keeps it at 56 with the 24px line
    MuiAutocomplete: { styleOverrides: { root: { '& .MuiOutlinedInput-root .MuiAutocomplete-input': { paddingTop: 7, paddingBottom: 7 } } } },
    // Calendar days: the shared 8px corner instead of MUI's full circle (selected, today, hover)
    MuiPickerDay: { styleOverrides: { root: { borderRadius: cornerRadius } } },
    MuiPickersInputBase: { styleOverrides: { root: type('body1') } },
    MuiPickersOutlinedInput: {
      styleOverrides: {
        sectionsContainer: { paddingTop: 16, paddingBottom: 16, lineHeight: '1.5em', '& .MuiPickersSectionList-section, & .MuiPickersSectionList-sectionContent': { lineHeight: '1.5em' } },
        notchedOutline: { top: 0, '& legend': { display: 'none' } },
      },
    },
        MuiOutlinedInput: {
      styleOverrides: {
        input: { paddingTop: 16, paddingBottom: 16 },
        // A multiline field already pads its box 16px; the textarea itself adds none (the text and placeholder sat ~32px down)
        multiline: { paddingTop: 16, paddingBottom: 16, '& textarea.MuiInputBase-input': { paddingTop: 0, paddingBottom: 0 } },
        // labels sit above the box (see MuiInputLabel), so the outline has no gap ("notch") for them
        notchedOutline: { borderColor: roles.outline, top: 0, '& legend': { display: 'none' } },
      },
    },
    // Field labels above the field, not floating inside the border: always visible, never shrinking or moving, and long labels wrap instead of being cut off. Departs from M3's floating label on purpose.
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: {
          position: 'relative', transform: 'none', maxWidth: '100%', whiteSpace: 'normal',
          marginBottom: 6, ...type('button'),
          color: roles.onPaper,
          '&.Mui-focused': { color: roles.onPaper },
        },
        // The required-field asterisk in red
        asterisk: { color: roles.error },
      },
    },
    // helper and error text line up with the label and the box edge (MUI indents it 14 px)
    MuiFormHelperText: { styleOverrides: { root: { marginLeft: 0, marginRight: 0, ...type('caption') } } },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'inherit' },
      styleOverrides: { root: { backgroundColor: roles.paper } },
    },
    MuiDivider: { styleOverrides: { root: { borderColor: roles.outlineVariant } } },
    MuiLink: { defaultProps: { underline: 'hover', color: 'inherit' } },
    // 12px is the smallest text anywhere (MUI's tooltip default is 11px)
    MuiTooltip: { styleOverrides: { tooltip: type('caption') } },
  },
}))
