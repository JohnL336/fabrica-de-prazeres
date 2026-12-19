import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import Box from '@mui/material/Box'
import FormHelperText from '@mui/material/FormHelperText'
import InputLabel from '@mui/material/InputLabel'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import {
  AsYouType, getCountries, getCountryCallingCode, isValidPhoneNumber, parsePhoneNumberFromString, type CountryCode,
} from 'libphonenumber-js'
import { useId, useMemo, useState } from 'react'

/**
 * Phone number in two parts, like most booking sites:
 * - Country: a searchable list (type "port", "PT" or "351"). Shows the 2-letter country code and the
 *   dialling code, e.g. "PT +351". Most likely countries for Madeira visitors are listed first.
 * - Number: formatted as you type for that country ("912 345 678"). Pasting or autofilling a full
 *   international number ("+44 7700 900123") switches the country by itself.
 * Checked when you leave the field: a number that can't exist for the country shows an error,
 * which clears as soon as you start correcting it.
 * value / onChange carry the full international number, e.g. "+351 912 345 678" ("" = empty).
 * Country codes are letters, not flag emoji, because Windows shows flag emoji as plain letters anyway.
 */
type Country = { iso: CountryCode; name: string; code: string; group: string }

// ⚠ GUESS: the most likely visitors to a Madeira venue (locals, UK, German, French, Dutch, Spanish, Irish, US, Brazil).
const COMMON: CountryCode[] = ['PT', 'GB', 'DE', 'FR', 'NL', 'ES', 'IE', 'US', 'BR']
const DEFAULT: CountryCode = 'PT'

const names = new Intl.DisplayNames(['en'], { type: 'region' })
const all: Country[] = getCountries()
  .map((iso) => ({ iso, name: names.of(iso) ?? iso, code: getCountryCallingCode(iso), group: 'All countries' }))
  .sort((a, b) => a.name.localeCompare(b.name))
const options: Country[] = [
  ...COMMON.map((iso) => ({ ...all.find((c) => c.iso === iso)!, group: 'Most common' })),
  ...all,
]
const match = createFilterOptions<Country>({ stringify: (o) => `${o.name} ${o.iso} +${o.code} ${o.code}` })
// While searching, a common country would show twice (in both groups): keep the first only.
const filter: typeof match = (opts, state) => {
  const found = match(opts, state)
  if (!state.inputValue) return found
  const seen = new Set<string>()
  return found.filter((o) => !seen.has(o.iso) && !!seen.add(o.iso))
}

function split(value: string): { country: CountryCode; national: string } {
  const p = value ? parsePhoneNumberFromString(value) : undefined
  return p?.country ? { country: p.country, national: p.formatNational() } : { country: DEFAULT, national: '' }
}

type Props = { label: string; value: string; onChange: (value: string) => void; helperText?: string; id?: string }

export function PhoneField({ label, value, onChange, helperText, id }: Props) {
  const autoId = useId()
  const numberId = id ?? `${autoId}-number`
  const initial = useMemo(() => split(value), []) // eslint-disable-line react-hooks/exhaustive-deps
  const [country, setCountry] = useState<CountryCode>(initial.country)
  const [national, setNational] = useState(initial.national)
  const [touched, setTouched] = useState(false)

  // International form drops the national "0" ("07700 900123" in GB → "+44 7700 900123")
  const emit = (c: CountryCode, n: string) => {
    if (!n.trim()) return onChange('')
    const p = parsePhoneNumberFromString(n, c)
    onChange(p ? p.formatInternational() : `+${getCountryCallingCode(c)} ${n.trim()}`)
  }

  const typeNumber = (raw: string) => {
    // a full international number (paste / browser autofill): take its country from it
    if (raw.trim().startsWith('+')) {
      const p = parsePhoneNumberFromString(raw)
      if (p?.country) {
        setCountry(p.country)
        const n = p.formatNational()
        setNational(n)
        return emit(p.country, n)
      }
    }
    const n = new AsYouType(country).input(raw)
    setNational(n)
    emit(country, n)
  }

  const pickCountry = (c: CountryCode) => {
    setCountry(c)
    const n = national ? new AsYouType(c).input(national.replace(/\D/g, '')) : ''
    setNational(n)
    emit(c, n)
  }

  const invalid = touched && national.trim() !== '' && !isValidPhoneNumber(national, country)
  const selected = options.find((o) => o.iso === country)!

  return (
    <Box>
      <InputLabel htmlFor={numberId}>{label}</InputLabel>
      <Box sx={{ display: 'grid', gridTemplateColumns: '132px 1fr', gap: 1 }}>
        <Autocomplete
          options={options}
          value={selected}
          onChange={(_, o) => o && pickCountry(o.iso)}
          groupBy={(o) => o.group}
          getOptionLabel={(o) => `${o.iso} +${o.code}`}
          getOptionKey={(o) => `${o.group}-${o.iso}`}
          isOptionEqualToValue={(a, b) => a.iso === b.iso}
          filterOptions={filter}
          disableClearable
          autoHighlight
          selectOnFocus
          handleHomeEndKeys
          renderOption={({ key, ...props }, o) => (
            <Box component="li" key={key} {...props} sx={{ display: 'flex', gap: 1.5 }}>
              <Typography variant="button" sx={{ width: 24, color: 'text.secondary' }}>{o.iso}</Typography>
              <Typography variant="body2" sx={{ flex: 1 }}>{o.name}</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>+{o.code}</Typography>
            </Box>
          )}
          renderInput={(params) => (
            <TextField {...params} slotProps={{ ...params.slotProps, htmlInput: { ...params.slotProps.htmlInput, 'aria-label': `${label}: country code` } }} />
          )}
          slotProps={{ popper: { placement: 'bottom-start', sx: { width: 'min(320px, calc(100vw - 32px)) !important' } } }}
        />
        <TextField
          id={numberId}
          type="tel"
          autoComplete="tel"
          value={national}
          onChange={(e) => { setTouched(false); typeNumber(e.target.value) }} // error clears while correcting, re-checked on leaving
          onBlur={() => setTouched(true)}
          error={invalid}
          placeholder={exampleFor(country)}
          slotProps={{ htmlInput: { inputMode: 'tel' } }}
        />
      </Box>
      <FormHelperText error={invalid}>{invalid ? `That doesn’t look like a ${selected.name} number` : helperText ?? ' '}</FormHelperText>
    </Box>
  )
}

// A plausible example per country for the placeholder, in that country's own format ("01512 3456789").
function exampleFor(c: CountryCode): string {
  const digits = examples[c]
  return digits ? parsePhoneNumberFromString(digits, c)?.formatNational() ?? '' : ''
}
const examples: Partial<Record<CountryCode, string>> = {
  PT: '912345678', GB: '7700900123', DE: '15123456789', FR: '612345678', NL: '612345678',
  ES: '612345678', IE: '851234567', US: '2015550123', BR: '11961234567',
}
