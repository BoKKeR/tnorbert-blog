import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Battery,
  Activity,
  Sliders,
  ShieldCheck,
  Gauge,
  Power,
  BarChart2,
  Home,
  Server,
  Cable,
  Radio,
  Wifi,
} from 'lucide-react'
import { SignupForm } from './_SignupForm'
import { RackIllustration } from './_RackIllustration'

export const metadata: Metadata = {
  title: '10″ 1U Rack PDU + LiFePO4 battery pack - deployonfri.day',
  description:
    'A 1U 10" rackmount PDU with 4x USB-C PD up to 140W, PoE and USB-A outputs, an add-on 1U LiFePO4 battery pack, Prometheus metrics, Home Assistant, and a built-in NUT server.',
}

const OUTPUTS = [
  {
    label: '4x USB-C PD',
    detail: 'Up to 140W per port (USB PD 3.1 EPR), with PPS so the voltage is programmable per port.',
  },
  {
    label: 'PoE+++ output',
    detail: '802.3bt PoE output for switches, APs, and other PoE-capable devices.',
  },
  {
    label: 'USB-A output',
    detail: 'For low-power gear that still ships with a USB-A cable.',
  },
]

const FEATURES = [
  { icon: Battery,     label: 'Add-on 1U LiFePO4 battery pack',   detail: 'A second 1U unit stacks under the PDU and adds more cells for longer runtime.' },
  { icon: Battery,     label: 'User-supplied LiFePO4 batteries', detail: '26650 round cells. Source your own, choose your capacity, replace them yourself. No proprietary battery packs.' },
  { icon: Activity,    label: 'Per-cell monitoring',              detail: 'Voltage tracked per individual cell. Spot a weak cell before it becomes a problem.' },
  { icon: Sliders,     label: 'Active cell balancing',            detail: 'Keeps cells in balance during charge and discharge cycles.' },
  { icon: ShieldCheck, label: 'Overcharge protection',            detail: 'Per-cell cutoff. The BMS will not let you cook your cells.' },
  { icon: Gauge,       label: 'Per-port output monitoring',       detail: 'Current and voltage measured on each USB-C output port individually, logged and queryable in real time.' },
  { icon: Power,       label: 'Remote per-port on/off',           detail: 'Switch any output port on or off remotely from the web UI or API. Useful for hard-rebooting a device without touching the rack.' },
  { icon: BarChart2,   label: 'Prometheus metrics',               detail: 'Scrape directly from the UPS. No exporter, no sidecar.' },
  { icon: Home,        label: 'Home Assistant integration',        detail: 'Native integration via local API. See every port and every cell in your dashboard.' },
  { icon: Radio,       label: 'MQTT integration',                 detail: 'Publish power data and control ports via your existing MQTT broker.' },
  { icon: Server,      label: 'NUT server built-in',              detail: 'Point your NUT clients directly at the UPS IP. No middleman host needed.' },
  { icon: Wifi,        label: 'WiFi + Ethernet',                  detail: 'Connects over wired Ethernet or WiFi — whichever suits your rack.' },
  { icon: Cable,       label: 'USB-C to barrel jack support',     detail: 'Adapter support for gear that still uses barrel connectors.' },
]

export default function UpsPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 pt-10 pb-24">
      <div className="mb-8">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
        >
          ← Home
        </Link>
      </div>

      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">
          Next product build
        </p>
        <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-4">
          10&#8243; 1U Rack PDU<br />+ LiFePO4 battery pack
        </h1>
        <p className="text-base text-foreground/80 leading-relaxed">
          A rackmount PDU with battery backup, designed for minilab racks. 1U, 10&#8243; wide,
          4x USB-C PD up to 140W plus PoE and USB-A, an add-on 1U pack for LiFePO4 batteries you
          supply yourself, and the monitoring integrations homelabbers actually want: Prometheus,
          Home Assistant, and a built-in NUT server. Assembled in Sweden.
        </p>
      </div>

      {/* Illustration */}
      <div className="mb-10 flex flex-col items-center">
        <div className="w-full max-w-sm rounded-sm border border-border bg-white p-4">
          <RackIllustration className="w-full"/>
        </div>
        <p className="mt-2 text-xs font-mono text-muted-foreground">1U base unit + 1U battery pack · 10&#8243; rack</p>
      </div>

      {/* Sign-up form */}
      <div className="mb-12 rounded-sm border border-primary/40 bg-primary/[0.03] p-5">
        <p className="font-serif font-bold text-sm text-foreground mb-1">
          Interested? Sign up for build updates.
        </p>
        <p className="text-xs text-muted-foreground font-mono mb-4">
          Share feedback, get notified when it&apos;s ready. We don&apos;t spam.
        </p>
        <SignupForm />
      </div>

      {/* Outputs */}
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold mb-6 pb-2 border-b border-border">
          Outputs
        </h2>
        <dl className="flex flex-col">
          {OUTPUTS.map((o) => (
            <div key={o.label} className="flex gap-4 py-3 border-b border-border/50 last:border-0">
              <dt className="font-mono text-sm font-semibold text-foreground shrink-0 w-40">{o.label}</dt>
              <dd className="text-sm text-foreground/70 leading-relaxed">{o.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Features */}
      <section>
        <h2 className="font-serif text-xl font-bold mb-6 pb-2 border-b border-border">
          Features
        </h2>
        <dl className="flex flex-col">
          {FEATURES.map((f) => (
            <div key={f.label} className="flex gap-3 py-3 border-b border-border/50 last:border-0">
              <f.icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-sm font-semibold text-foreground">{f.label}</dt>
                <dd className="text-sm text-foreground/70 leading-relaxed">{f.detail}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      {/* Footer links */}
      <div className="mt-12 pt-6 border-t border-border flex flex-col gap-2">
        <Link
          href="/tinyriser"
          className="text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
        >
          TinyRiser - PCIe expansion for ThinkCentre Tiny →
        </Link>
        <Link
          href="/homelab"
          className="text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
        >
          See the homelab this is built for →
        </Link>
      </div>
    </main>
  )
}
