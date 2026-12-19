import { StrictMode, type JSX } from 'react'
import { createRoot } from 'react-dom/client'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import 'dayjs/locale/en-gb' // day before month, weeks start on Monday (Portugal)
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/600.css'
import '@fontsource/dm-sans/700.css'
import { theme } from './theme/theme'
import { appPath, prefixRootLinks } from './lib/base'
import { shows } from './data/site'
import BookVenue from './pages/BookVenue'
import Home from './pages/Home'
import ShowPage from './pages/ShowPage'
import WhatsOn from './pages/WhatsOn'
import ThemePreview from './ThemePreview'
import Visit from './pages/Visit'
import Factory from './pages/Factory'
import Exhibit from './pages/Exhibit'

/** Tiny router: one component per path. Links are plain <a> tags (full page loads). */
const routes: Record<string, () => JSX.Element> = { '/book': BookVenue, '/whats-on': WhatsOn, '/visit': Visit, '/factory': Factory, '/exhibit': Exhibit, ...(import.meta.env.DEV ? { '/theme': ThemePreview } : {}) }
const path = appPath().replace(/\/$/, '')
const showId = path.match(/^\/shows\/([\w-]+)$/)?.[1]
const Page = showId ? () => <ShowPage id={showId} /> : routes[path] ?? Home

/** A different browser-tab title per page, so tabs, history and screen readers can tell them apart. */
const titles: Record<string, string> = { '/book': 'Book the venue', '/whats-on': "What's on", '/visit': 'Visit', '/factory': 'The Factory', '/exhibit': 'Exhibit with us', '/theme': 'Theme' }
const pageTitle = showId ? shows.find((s) => s.id === showId)?.title : titles[path]
document.title = pageTitle ? `${pageTitle} · A Fábrica de Prazeres` : 'A Fábrica de Prazeres · Art lab in Madeira'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
        <Page />
      </LocalizationProvider>
    </ThemeProvider>
  </StrictMode>,
)

prefixRootLinks()

// The page renders after the browser tries to jump to #anchor, so jump again once it exists.
const anchor = window.location.hash.slice(1)
if (anchor && !anchor.startsWith('figma')) setTimeout(() => document.getElementById(anchor)?.scrollIntoView(), 100)
