'use client'

import React from 'react'
import { RackIllustration } from '../../ups/_RackIllustration'

const mono = 'ui-monospace, "Cascadia Code", "Fira Code", monospace'

export function CardBack() {
  return (
    <div
      className="card"
      style={{
        width: '105mm',
        height: '59mm',
        background: 'white',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'stretch',
        boxSizing: 'border-box',
      }}
    >
      {/* Left: 1U 10" rack PDU stacked on 1U 18650 battery pack */}
      <div style={{ width: '44mm', height: '59mm', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRight: '1.5pt solid #374151', padding: '2mm 1.5mm' }}>
        <RackIllustration style={{ width: '100%' }}/>

        <p style={{ fontSize: '4.5pt', color: '#6b7280', margin: '1.5mm 0 0', fontFamily: mono, textAlign: 'center' }}>
          1U PDU + 1U battery · 10{'″'} rack
        </p>
      </div>

      {/* Right: teaser */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '4mm 4mm 3.5mm 4mm',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2mm' }}>
          <p style={{ fontSize: '5pt', fontWeight: 700, color: '#9ca3af', margin: 0, fontFamily: mono }}>
            {'// next_product_build'}
          </p>
          <p style={{ fontSize: '9.5pt', fontWeight: 700, color: '#111111', margin: 0, fontFamily: mono, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
            10{'″'} 1U Rack PDU<br />+ LiFePO4 battery pack
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55mm', marginTop: '0.5mm' }}>
            {[
              '4× USB-C PD · up to 140W',
              'PoE + USB-A outputs',
              'add-on 1U LiFePO4 battery pack',
              'Prometheus · Home Assistant',
              'NUT server built-in',
              'web UI · per-port power control',
            ].map((f) => (
              <p key={f} style={{ fontSize: '5pt', color: '#374151', margin: 0, fontFamily: mono, display: 'flex', gap: '1.5mm', alignItems: 'baseline' }}>
                <span style={{ color: '#9ca3af', flexShrink: 0 }}>-</span>
                {f}
              </p>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1.5pt solid #374151', paddingTop: '2.5mm' }}>
          <p style={{ fontSize: '5.5pt', color: '#374151', margin: '0 0 0.8mm', fontFamily: mono, lineHeight: 1.4 }}>
            <span style={{ fontWeight: 700, color: '#111111' }}>Sign up for build updates. No spam.</span>{' '}
            Share your feedback.
          </p>
          <p style={{ fontSize: '5.5pt', color: '#6b7280', margin: 0, fontFamily: mono }}>
            deployonfri.day/ups
          </p>
        </div>
      </div>
    </div>
  )
}
