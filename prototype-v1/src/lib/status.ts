/**
 * "Is it open now?": the live state the flows put on Home (F1, F5).
 * Uses Madeira time and the prototype clock (nowDate in data/site: "Open now" by default, ?now= to change).
 */
import { nowDate, openDaysFor, place, shows, type Show } from '../data/site'

export type Status =
  | { kind: 'open'; show: Show; closes: string; free: boolean }
  | { kind: 'closed-today'; show: Show; nextOpen: Date }
  | { kind: 'between-shows'; next?: Show; reopens?: Date }

const TZ = 'Atlantic/Madeira'

/** Current time as Madeira wall-clock parts. */
function madeiraParts(d: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false,
    }).formatToParts(d).map((x) => [x.type, x.value]),
  )
  const iso = `${p.year}-${p.month}-${p.day}`
  const dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday)
  return { iso, dow, minutes: Number(p.hour) * 60 + Number(p.minute) }
}

const toMin = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5))
const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}
const dateAt = (iso: string, hhmm: string) => new Date(`${iso}T${hhmm}:00`)

export const nowFromUrl = nowDate

export function getStatus(now: Date = nowFromUrl()): Status {
  const { iso, dow, minutes } = madeiraParts(now)
  const current = shows.find((s) => s.start <= iso && iso <= s.end)
  const upcoming = [...shows].reverse().find((s) => s.start > iso)

  if (!current) {
    return { kind: 'between-shows', next: upcoming, reopens: upcoming ? dateAt(upcoming.start, place.opens) : undefined }
  }
  const days = openDaysFor(current)
  const openDay = days.includes(dow) || iso === current.start
  if (openDay && minutes >= toMin(place.opens) && minutes < toMin(place.closes)) {
    return { kind: 'open', show: current, closes: place.closes, free: iso === current.start }
  }
  // find the next opening day within the show
  for (let i = minutes < toMin(place.opens) ? 0 : 1; i < 8; i++) {
    const day = addDays(iso, i)
    const d = new Date(`${day}T12:00:00Z`).getUTCDay()
    if (day > current.end) break
    if (days.includes(d)) return { kind: 'closed-today', show: current, nextOpen: dateAt(day, place.opens) }
  }
  return { kind: 'between-shows', next: upcoming, reopens: upcoming ? dateAt(upcoming.start, place.opens) : undefined }
}

export const fmtDay = (d: Date) =>
  d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

export const fmtRange = (s: Show) => {
  const a = new Date(`${s.start}T12:00:00Z`)
  const b = new Date(`${s.end}T12:00:00Z`)
  const sameYear = a.getUTCFullYear() === b.getUTCFullYear()
  const o: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', timeZone: 'UTC' }
  return `${a.toLocaleDateString('en-GB', sameYear ? o : { ...o, year: 'numeric' })} – ${b.toLocaleDateString('en-GB', { ...o, year: 'numeric' })}`
}

/** One short line for the header chip and hero. */
export function statusLine(s: Status): { label: string; tone: 'open' | 'closed' } {
  switch (s.kind) {
    case 'open':
      return { label: s.free ? `Open now · free today · until ${s.closes}` : `Open now · until ${s.closes}`, tone: 'open' }
    case 'closed-today':
      return { label: `Closed now · opens ${fmtDay(s.nextOpen)}, ${place.opens}`, tone: 'closed' }
    case 'between-shows':
      return s.reopens
        ? { label: `On holiday · reopens ${fmtDay(s.reopens)}`, tone: 'closed' }
        : { label: 'Between shows', tone: 'closed' }
  }
}
