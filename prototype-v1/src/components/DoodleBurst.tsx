import Box from '@mui/material/Box'

/**
 * Doodles around the monkey on the Factory page ("Why a monkey?").
 * Hand-drawn pen doodles thrown radially around the top of the monkey's head: a wonky crown,
 * stars, a spiral, zigzags, a lightning bolt, little "action" dashes, loops and dots.
 * Strokes only, round caps, slightly wobbled with a displacement filter so they read as
 * drawn by hand. Seeded, so it renders the same every time.
 */
function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
const rand = rng(17)
const deg = (d: number) => (d * Math.PI) / 180

/** Short "action" dashes radiating from the head, uneven lengths */
const dashes = Array.from({ length: 16 }, (_, k) => {
  const a = deg(178 + (k / 15) * 184 + (rand() - 0.5) * 6)
  const r0 = 58 + rand() * 6
  const r1 = r0 + 5 + rand() * (k % 3 === 0 ? 16 : 7)
  return `M${(Math.cos(a) * r0).toFixed(1)},${(Math.sin(a) * r0).toFixed(1)} L${(Math.cos(a) * r1).toFixed(1)},${(Math.sin(a) * r1).toFixed(1)}`
})

/** A 5-point star, drawn as one stroke */
const star = (cx: number, cy: number, r: number, rot = 0) =>
  Array.from({ length: 6 }, (_, k) => {
    const a = deg(rot - 90 + k * 144)
    return `${k ? 'L' : 'M'}${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`
  }).join(' ')

/** A loose spiral */
const spiral = (cx: number, cy: number, turns: number, r: number) =>
  Array.from({ length: turns * 24 + 1 }, (_, k) => {
    const t = k / 24
    const a = t * Math.PI * 2
    const rr = (r * k) / (turns * 24)
    return `${k ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`
  }).join(' ')

const dots = Array.from({ length: 26 }, () => {
  const a = deg(170 + rand() * 200)
  const r = 70 + rand() * 42
  return { x: Math.cos(a) * r, y: Math.sin(a) * r, s: 0.8 + rand() * 1.4 }
})

export function DoodleBurst({ sx }: { sx?: object }) {
  return (
    <Box component="svg" aria-hidden viewBox="-100 -100 200 200" sx={{ display: 'block', overflow: 'visible', ...sx }}>
      <defs>
        <filter id="doodle-wobble" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="2" result="w" />
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.5" />
        </filter>
      </defs>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" filter="url(#doodle-wobble)">
        {/* action dashes */}
        <g strokeWidth="1.6">{dashes.map((d, k) => <path key={k} d={d} />)}</g>
        {/* wonky crown floating above the head */}
        <path strokeWidth="2.2" d="M-16,-74 L-18,-92 L-8,-82 L0,-96 L8,-82 L18,-93 L16,-74 Z" />
        <path strokeWidth="1.4" d="M-14,-78 L14,-78" />
        {/* big star top left, small stars right */}
        <path strokeWidth="2" d={star(-62, -68, 11, -8)} />
        <path strokeWidth="1.4" d={star(70, -58, 5, 12)} />
        <path strokeWidth="1.2" d={star(84, -22, 3.5)} />
        {/* spiral, right */}
        <path strokeWidth="1.6" d={spiral(54, -84, 3, 10)} />
        {/* zigzag, left */}
        <path strokeWidth="1.8" d="M-96,-22 L-88,-34 L-82,-20 L-74,-34 L-68,-20 L-60,-32" />
        {/* lightning bolt, upper right */}
        <path strokeWidth="2" d="M36,-98 L26,-80 L36,-80 L24,-60" />
        {/* loop-de-loop, far left */}
        <path strokeWidth="1.4" d="M-98,-56 C-92,-66 -82,-64 -86,-56 C-90,-48 -80,-46 -76,-54 C-72,-62 -62,-60 -66,-52" />
        {/* little circles */}
        <circle strokeWidth="1.4" cx="-36" cy="-92" r="4" />
        <circle strokeWidth="1.2" cx="92" cy="-46" r="2.5" />

        <path strokeWidth="1.8" d="M-40,-62 C-30,-50 -14,-50 -6,-60 C-16,-54 -30,-54 -40,-62 Z M-40,-62 L-43,-65" />
        <path strokeWidth="1.6" d="M74,-82 C74,-88 82,-88 82,-82 C82,-88 90,-88 90,-82 C90,-76 82,-72 82,-68 C82,-72 74,-76 74,-82 Z" />
        <path strokeWidth="1.5" d="M-72,-94 C-62,-100 -52,-94 -46,-100 C-40,-106 -30,-98 -24,-104" />
        <path strokeWidth="1.5" d="M62,-36 C70,-44 80,-36 88,-44 C94,-50 100,-44 104,-50" />
        <path strokeWidth="1.6" d="M-30,-104 L-24,-112 M-26,-104 L-24,-112 L-20,-106" />
        <path strokeWidth="1.6" d="M98,-74 L106,-80 M100,-80 L106,-80 L104,-74" />
        <path strokeWidth="1.6" d="M-104,-40 L-96,-40 M-100,-44 L-100,-36" />
        <path strokeWidth="1.6" d="M40,-110 L46,-110 M43,-113 L43,-107" />
        <path strokeWidth="1.4" d="M-84,-80 L-76,-92 L-68,-80 Z" />
        <path strokeWidth="1" d="M14,-112 L22,-104 M18,-112 L26,-104 M22,-112 L30,-104 M26,-112 L34,-104" />
        <path strokeWidth="1.4" d={star(-4, -112, 4, 20)} />
        <path strokeWidth="1.6" d={star(102, -6, 6, -10)} />
        <path strokeWidth="1.2" d={star(-106, -12, 4)} />
        <path strokeWidth="1.4" d={spiral(-52, -104, 2, 6)} />
        <circle strokeWidth="1.2" cx="66" cy="-104" r="3" />
        <circle strokeWidth="1.2" cx="-98" cy="-86" r="2.5" />
        {/* exclamation */}
        <path strokeWidth="2.2" d="M-84,4 L-80,-12" />
      </g>
      <g fill="currentColor" filter="url(#doodle-wobble)">
        <circle cx="-85" cy="10" r="1.6" />
        {dots.map((d, k) => <circle key={k} cx={d.x} cy={d.y} r={d.s} />)}
      </g>
    </Box>
  )
}
