import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import TextField, { type TextFieldProps } from '@mui/material/TextField'

/** A proper number field for guest counts: digits only, a numeric keypad on phones,
 * and − / + buttons instead of the browser's tiny spinner arrows. */
export function NumberField({ value, onValue, min = 1, max = 999, step = 1, label, slotProps, ...rest }:
  Omit<TextFieldProps, 'value' | 'onChange' | 'type'> & { value: string; onValue: (v: string) => void; min?: number; max?: number; step?: number }) {
  const n = Number(value) || 0
  const clamp = (x: number) => String(Math.min(max, Math.max(min, x)))
  const name = typeof label === 'string' && !label.includes('?') ? label.toLowerCase() : 'people'
  return (
    <TextField {...rest} label={label} value={value}
      onChange={(e) => onValue(e.target.value.replace(/\D/g, '').slice(0, String(max).length))}
      slotProps={{
        ...slotProps,
        htmlInput: { inputMode: 'numeric', pattern: '[0-9]*', 'aria-valuemin': min, 'aria-valuemax': max, sx: { textAlign: 'center' } },
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <IconButton edge="start" aria-label={`Fewer ${name}`} disabled={n <= min} onClick={() => onValue(clamp(n - step))}><RemoveIcon /></IconButton>
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton edge="end" aria-label={`More ${name}`} disabled={n >= max} onClick={() => onValue(clamp(n + step))}><AddIcon /></IconButton>
            </InputAdornment>
          ),
        },
      }} />
  )
}
