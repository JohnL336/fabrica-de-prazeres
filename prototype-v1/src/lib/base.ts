/**
 * The site can live under a sub-path (GitHub Pages serves it at /fabrica-de-prazeres/).
 * Pages and data link with plain root paths ("/visit"), so these helpers strip and add the sub-path.
 */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

/** The current path without the sub-path, e.g. "/visit". */
export const appPath = () => window.location.pathname.slice(BASE.length) || '/'

/**
 * On a sub-path, rewrite every root link ("/visit" → "/fabrica-de-prazeres/visit") as React renders it,
 * so links work, open in new tabs and show the right address. Does nothing in development.
 */
export function prefixRootLinks() {
  if (!BASE) return
  const fix = (a: Element) => {
    const href = a.getAttribute('href')
    if (href && href.startsWith('/') && !href.startsWith('//') && !href.startsWith(BASE + '/') && href !== BASE) a.setAttribute('href', BASE + href)
  }
  const scan = (root: ParentNode) => root.querySelectorAll('a[href^="/"]').forEach(fix)
  scan(document)
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'attributes') fix(r.target as Element)
      else r.addedNodes.forEach((n) => { if (n instanceof Element) { if (n.matches('a[href^="/"]')) fix(n); scan(n) } })
    }
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] })
}
