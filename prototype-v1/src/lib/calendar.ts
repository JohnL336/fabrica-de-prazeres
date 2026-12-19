import { hoursFor, place, type Show } from '../data/site'

/** "Add to calendar": a data URL for an .ics file with the show's opening day. */
export function icsHref(s: Show) {
  const d = s.start.replaceAll('-', '')
  const [a, b] = hoursFor(s).map((t) => t.replace(':', '') + '00')
  const body = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Fabrica de Prazeres//prototype//EN', 'BEGIN:VEVENT',
    `UID:${s.id}@fabrica-de-prazeres`, `DTSTART;TZID=Atlantic/Madeira:${d}T${a}`, `DTEND;TZID=Atlantic/Madeira:${d}T${b}`,
    `SUMMARY:${s.title} – opening at A Fábrica de Prazeres`, `LOCATION:${place.address.join(', ')}`,
    'DESCRIPTION:Free entry on opening day.', 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`
}
