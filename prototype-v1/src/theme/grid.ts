/**
 * The layout grid every page sits on, the same one the "Show layout grid" switch draws:
 *   phones  (xs, under 600px)   4 columns, 16px gaps
 *   tablets (sm, 600–899px)     8 columns, 24px gaps
 *   desktop (md, 900px and up) 12 columns, 24px gaps
 * inside the page Container (max 1200px, 16px sides on phones, 24px above).
 *
 * Use `cols()` for any row of columns and `span()` for a block that should be n columns wide.
 * Both work in % of their parent, so a parent must be the full container width (or pass `within`
 * when nesting inside a column that is itself n columns wide).
 */
type Bp = 'xs' | 'sm' | 'md'
const N: Record<Bp, number> = { xs: 4, sm: 8, md: 12 }
const GAP: Record<Bp, number> = { xs: 16, sm: 24, md: 24 }
/** Column gap in theme spacing units (8px): 16px on phones, 24px from tablets up. */
export const gutter = { xs: 2, sm: 3 } as const

/** CSS width of `s` columns in a parent that is `n` columns wide. */
const width = (s: number, n: number, g: number) =>
  s >= n ? '100%' : `calc((100% - ${(n - 1) * g}px) / ${n} * ${s} + ${(s - 1) * g}px)`

type Spans = number[]
type Within = Partial<Record<Bp, number>>

function fill(spec: Partial<Record<Bp, Spans>>, within: Within) {
  const n = { xs: within.xs ?? N.xs, sm: within.sm ?? N.sm, md: within.md ?? N.md }
  const xs = spec.xs ?? [n.xs]
  // A breakpoint left out keeps the same proportions as the one below it.
  const scale = (sp: Spans, from: number, to: number) => sp.map((s) => (s * to) / from)
  const sm = spec.sm ?? scale(xs, n.xs, n.sm)
  const md = spec.md ?? scale(sm, n.sm, n.md)
  return { n, spans: { xs, sm, md } as Record<Bp, Spans> }
}

/**
 * A row of columns on the grid. `cols({ xs: [4], sm: [4, 4], md: [5, 7] })`: full width on phones,
 * two halves on tablets, 5 + 7 columns on desktop. Spans at each breakpoint add up to the column
 * count (4 / 8 / 12, or `within`). Items wrap onto new rows when there are more than tracks.
 */
export function cols(spec: Partial<Record<Bp, Spans>>, within: Within = {}) {
  const { n, spans } = fill(spec, within)
  const track = (bp: Bp) => {
    const sp = spans[bp]
    if (sp.every((s) => s === sp[0])) return `repeat(${sp.length}, minmax(0, 1fr))`
    return sp.map((s, i) => (i === sp.length - 1 ? 'minmax(0, 1fr)' : width(s, n[bp], GAP[bp]))).join(' ')
  }
  return {
    display: 'grid',
    columnGap: gutter,
    gridTemplateColumns: { xs: track('xs'), sm: track('sm'), md: track('md') },
  } as const
}

/** A block `n` columns wide, for headings and intro text that shouldn't run the full width. */
export function span(spec: Partial<Record<Bp, number>>, within: Within = {}) {
  const n = { xs: within.xs ?? N.xs, sm: within.sm ?? N.sm, md: within.md ?? N.md }
  const xs = spec.xs ?? n.xs
  const sm = spec.sm ?? (xs * n.sm) / n.xs
  const md = spec.md ?? (sm * n.md) / n.sm
  return { maxWidth: { xs: width(xs, n.xs, GAP.xs), sm: width(sm, n.sm, GAP.sm), md: width(md, n.md, GAP.md) } }
}

/** Track width of `s` columns, for carousels and other auto-sized columns. */
export const colWidth = (spec: Partial<Record<Bp, number>>) => ({
  xs: width(spec.xs ?? 4, N.xs, GAP.xs),
  sm: width(spec.sm ?? 8, N.sm, GAP.sm),
  md: width(spec.md ?? 12, N.md, GAP.md),
})

/** All 4 / 8 / 12 columns as tracks, for sections that place children with `at()`. */
export const grid12 = {
  display: 'grid',
  columnGap: gutter,
  gridTemplateColumns: { xs: 'repeat(4, minmax(0, 1fr))', sm: 'repeat(8, minmax(0, 1fr))', md: 'repeat(12, minmax(0, 1fr))' },
} as const

/** Place a child of `grid12` on desktop, e.g. at('7 / span 6'); full width on phones and tablets. */
export const at = (md: string) => ({ gridColumn: { xs: '1 / -1', md } })
