import Button from '@mui/material/Button'
import DialogActions from '@mui/material/DialogActions'
import Slide from '@mui/material/Slide'
import type { TransitionProps } from '@mui/material/transitions'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { usePickerActionsContext } from '@mui/x-date-pickers/hooks'
import type { SxProps, Theme } from '@mui/material/styles'
import dayjs, { type Dayjs } from 'dayjs'
import type { ReactElement, Ref } from 'react'
import { cornerRadius } from '../theme/tokens'

/**
 * MUI date pickers everywhere, so the calendar looks the same on every browser and phone.
 * - Mouse or trackpad (desktop): the calendar drops down under the field (a "popover").
 * - Touch screen (phones, tablets): a modal bottom sheet. The calendar sits on a sheet that slides
 *   up from the bottom edge, over a dimmed layer that covers the page (Material calls it the "scrim";
 *   tapping it closes the sheet). Material Design 3 shape: 28 px top corners and a drag handle.
 *   MUI decides which one with the same test: a precise pointer (mouse) means desktop.
 * Values stay plain strings: "2027-01-16"; "" = none.
 */
type Common = {
  label: string
  value: string
  onChange: (value: string) => void
  id?: string
  required?: boolean
  error?: boolean
  helperText?: string
  size?: 'small' | 'medium'
  sx?: SxProps<Theme>
}

const toDayjs = (v: string) => (v ? dayjs(v) : null)

function SlideUp({ ref, children, ...props }: TransitionProps & { ref?: Ref<unknown> }) {
  return <Slide direction="up" ref={ref} {...props}>{children as ReactElement}</Slide>
}

/** The calendar's buttons, a row split in thirds: OK (filled), Cancel (outlined), Clear (text).
 * Small (32px; 40px on the touch sheet); side padding dropped so all three fit the 320px desktop calendar. */
function ActionBar() {
  const { acceptValueChanges, cancelValueChanges, clearValue } = usePickerActionsContext()
  const b = { size: 'small', sx: { px: 0, minWidth: 0, whiteSpace: 'nowrap' } } as const
  return (
    <DialogActions className="MuiPickersLayout-actionBar" sx={{ gridColumn: '1 / -1', gridRow: 3, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 1, px: { xs: 2, sm: 1.5 }, pt: 0, pb: 2, '& > :not(style) ~ :not(style)': { ml: 0 } }}>
      <Button {...b} variant="contained" onClick={acceptValueChanges} sx={b.sx}>OK</Button>
      <Button {...b} variant="outlined" onClick={cancelValueChanges}>Cancel</Button>
      <Button {...b} variant="text" onClick={clearValue}>Clear</Button>
    </DialogActions>
  )
}

/** Bottom-sheet look for the phone version, shared by both pickers. */
const sheet = {
  slots: { mobileTransition: SlideUp, actionBar: ActionBar },
  slotProps: {
    dialog: {
      sx: {
        '& .MuiDialog-container': { alignItems: 'flex-end' },
        '& .MuiBackdrop-root': { backgroundColor: 'rgba(22,22,26,0.32)' }, // M3 scrim: 32 % of the scrim colour
      },
    },
    // Text one step up from MUI's: month h6, weekdays and days 14px (were 16 / 12 / 12)
    desktopPaper: {
      sx: {
        '& .MuiPickersCalendarHeader-label': { typography: 'h6' },
        '& .MuiDayCalendar-weekDayLabel, & .MuiPickerDay-root, & .MuiPickersDay-root': { typography: 'body2' },
      },
    },
    mobilePaper: {
      sx: {
        m: 0, width: '100%', maxWidth: 'none', maxHeight: '90dvh',
        borderRadius: `${cornerRadius}px ${cornerRadius}px 0 0`,
        pt: 3, pb: 'env(safe-area-inset-bottom)', // clear the iPhone home bar
        position: 'relative',
        // drag handle (visual cue that this is a sheet)
        '&::before': { content: '""', position: 'absolute', top: 10, left: '50%', width: 32, height: 4, ml: '-16px', borderRadius: 2, bgcolor: 'text.disabled' },
        // Fill the sheet: MUI's calendar is fixed at 320 px with 36 px days. Here each day is a
        // seventh of the sheet (minus 16 px side padding), capped at 52 px on wide phones/tablets.
        '--day': 'min(52px, calc((100vw - 32px) / 7))',
        '& .MuiPickersLayout-root': { width: '100%', minWidth: 0, gridTemplateColumns: 'minmax(0, 1fr)' },
        '& .MuiPickersLayout-root.MuiPickersLayout-root > *': { minWidth: 0, gridColumn: '1 / -1' }, // one full-width column: toolbar, calendar, buttons
        '& .MuiDateCalendar-root': { width: '100%', maxWidth: 'none', height: 'auto', maxHeight: 'none', px: 2, boxSizing: 'border-box' },
        '& .MuiPickersCalendarHeader-root': { px: 1, mt: 1 },
        '& .MuiPickersCalendarHeader-label': { typography: 'h6' },
        '& .MuiDayCalendar-header, & .MuiDayCalendar-weekContainer': { justifyContent: 'space-between' },
        '& .MuiDayCalendar-weekDayLabel': { width: 'var(--day)', typography: 'body1' },
        '& .MuiDayCalendar-weekContainer': { my: '2px' },
        '& .MuiPickerDay-root, & .MuiPickersDay-root': { width: 'var(--day)', height: 'var(--day)', m: 0, typography: 'body1' },
        '& .MuiPickersSlideTransition-root': { minHeight: 'calc(var(--day) * 6 + 24px)' },
        '& .MuiYearCalendar-root, & .MuiMonthCalendar-root': { width: '100%', maxHeight: 'none' },
        '& .MuiPickersLayout-actionBar .MuiButton-root': { minHeight: 40 }, // easier to tap than the desktop 32px
      },
    },
  },
} as const

export function DatePick({ label, value, onChange, id, required, error, helperText, size, sx, min }: Common & { min?: string }) {
  return (
    <DatePicker
      label={label}
      value={toDayjs(value)}
      onChange={(d: Dayjs | null) => onChange(d && d.isValid() ? d.format('YYYY-MM-DD') : '')}
      minDate={min ? dayjs(min) : undefined}
      format="DD/MM/YYYY"
      slots={sheet.slots}
      slotProps={{ ...sheet.slotProps, textField: { id, required, error, helperText, size, fullWidth: true, slotProps: { inputLabel: { shrink: true } } } }}
      sx={sx}
    />
  )
}
