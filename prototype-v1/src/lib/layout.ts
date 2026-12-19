/** Load every image at once when the page is captured. */
export const EAGER = window.location.hash.includes('figmacapture')

/** Vertical padding of a page section. */
export const sectionY = { py: { xs: 8, md: 12 } }

/**
 * The tinted section background (paperLow). Light sections alternate white / tint one by one;
 * a dark section is a break and the next light one is white. Cards inside a tinted section stay white.
 */
export const tintPanel = { bgcolor: 'm3.paperLow', '--fp-card': '#FFFFFF' } as const
/** Dark panel: factory black. */
export const darkPanel = { bgcolor: 'm3.inversePaper', color: 'm3.inverseOnPaper' } as const

/** Rounded corners for an image wrapper: 1 = the shared corner (theme.shape.borderRadius). */
export const imgCorner = { borderRadius: 1, overflow: 'hidden' } as const
/** The shared corner for panels that aren't MUI Cards (dark panels, info boxes, the Home feature sheet). */
export const corner = 1

/** A CardActionArea that fills its card top to bottom. */
export const cardArea = { height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' } as const
/** Cut text to `n` lines with an ellipsis. */
export const clamp = (n: number) => ({ display: '-webkit-box', WebkitLineClamp: n, WebkitBoxOrient: 'vertical', overflow: 'hidden' }) as const
