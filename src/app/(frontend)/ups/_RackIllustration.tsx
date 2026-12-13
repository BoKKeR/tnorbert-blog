import React from 'react'

/*
  Cabinet oblique — 30°, 50% foreshortening. Depth recedes UP-LEFT
  (matches the CAD render: front panels lower-right, chassis behind).
    Δx_per_depth ≈ −0.433   Δy_per_depth ≈ −0.250

  Two stacked 1U units. Front panel W=90 (incl. 7-wide ears) H=19,
  chassis body W=76, D=28 → Δx = −12, Δy = −7.

  Top unit (PDU, open top):  panel (14,24)–(104,43)  body x 21..97
  Bottom unit (battery):     panel (14,44)–(104,63)

  ViewBox "5 14 102 52"
*/

const DEPTH_DX = -12
const DEPTH_DY = -7

// Hex-offset perforation grid, returns hole centres inside [x0, x1].
function holes(x0: number, x1: number, y0: number, rows: number) {
  const out: [number, number][] = []
  for (let r = 0; r < rows; r++) {
    for (let x = x0 + (r % 2 ? 1.3 : 0); x <= x1; x += 2.6) {
      out.push([x, y0 + r * 2.45])
    }
  }
  return out
}

function SideFace({ y }: { y: number }) {
  return (
    <polygon
      points={`21,${y} ${21 + DEPTH_DX},${y + DEPTH_DY} ${21 + DEPTH_DX},${y + DEPTH_DY + 19} 21,${y + 19}`}
      fill="#c8c8c8" stroke="#111" strokeWidth="1.1" strokeLinejoin="round"/>
  )
}

function FrontPanel({ y, children }: { y: number; children?: React.ReactNode }) {
  return (
    <>
      <rect x="14" y={y} width="90" height="19" rx="0.8" fill="#e4e4e4" stroke="#111" strokeWidth="1.3"/>
      {/* ear slots + screws */}
      {[17.5, 100.5].map((cx) =>
        [y + 3.2, y + 15.8].map((cy) => (
          <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="2" ry="1" fill="white" stroke="#444" strokeWidth="0.5"/>
        )),
      )}
      <circle cx="22" cy={y + 6} r="0.55" fill="#555"/>
      <circle cx="22" cy={y + 13} r="0.55" fill="#555"/>
      {children}
    </>
  )
}

const BUTTONS: [number, string][] = [
  [26, '#3b82f6'], [28.6, '#eab308'], [31.2, '#f59e0b'], [33.8, '#ef4444'],
]

// 1U 10" rack PDU (open top) stacked on the 1U battery pack.
export function RackIllustration({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const pduHoles = holes(26, 72, 27.2, 6).filter(
    ([x, y]) => !(y < 28 && x < 35.5), // room for the coloured buttons
  )
  const packHoles = holes(25, 95, 47.2, 6)

  return (
    <svg viewBox="5 14 102 52" className={className} style={style} aria-hidden="true">
      {/* ── BATTERY PACK (bottom unit) ── */}
      <SideFace y={44}/>
      <FrontPanel y={44}>
        {packHoles.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="0.95"
            fill={cx > 36 && cx < 84 && cy < 55 ? '#3f8f55' : '#4b5563'}
            stroke="#222" strokeWidth="0.25"/>
        ))}
      </FrontPanel>

      {/* ── PDU (top unit, open top showing internals) ── */}
      <SideFace y={24}/>
      <polygon
        points={`21,24 97,24 ${97 + DEPTH_DX},${24 + DEPTH_DY} ${21 + DEPTH_DX},${24 + DEPTH_DY}`}
        fill="#f2f2f2" stroke="#111" strokeWidth="1.1" strokeLinejoin="round"/>
      {/* PSU */}
      <polygon points="23,23.3 42,23.3 32.6,17.9 13.6,17.9" fill="#cfcfcf" stroke="#555" strokeWidth="0.45"/>
      {/* air divider */}
      <line x1="45" y1="23.6" x2="35" y2="17.8" stroke="#c2410c" strokeWidth="0.9"/>
      {/* main PCB */}
      <polygon points="48,23.3 95,23.3 85.6,17.9 38.6,17.9" fill="#2f6b3f" stroke="#1f4d2b" strokeWidth="0.45"/>
      {/* XT60 + GX20 BMS connector */}
      <rect x="60" y="19" width="2.6" height="1.6" fill="#eab308" stroke="#111" strokeWidth="0.25"/>
      <circle cx="76" cy="19.4" r="1.2" fill="#9ca3af" stroke="#333" strokeWidth="0.3"/>

      <FrontPanel y={24}>
        {BUTTONS.map(([cx, color]) => (
          <circle key={cx} cx={cx} cy="27.2" r="1.05" fill={color} stroke="#222" strokeWidth="0.3"/>
        ))}
        {pduHoles.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="0.95"
            fill={cx > 46 ? '#3f8f55' : '#4b5563'}
            stroke="#222" strokeWidth="0.25"/>
        ))}
        {/* OLED */}
        <rect x="75" y="26.5" width="21" height="14" rx="0.6" fill="#111"/>
        <rect x="76.4" y="27.9" width="18.2" height="11.2" fill="#1e3a8a"/>
        <line x1="78" y1="30.5" x2="88" y2="30.5" stroke="#93c5fd" strokeWidth="0.6"/>
        <line x1="78" y1="33" x2="85" y2="33" stroke="#93c5fd" strokeWidth="0.6"/>
        <line x1="78" y1="35.5" x2="90" y2="35.5" stroke="#93c5fd" strokeWidth="0.6"/>
      </FrontPanel>
    </svg>
  )
}
