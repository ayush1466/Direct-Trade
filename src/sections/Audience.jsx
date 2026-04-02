import { useState } from 'react'
import { CheckCircle2, Crown, Sparkles } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { SectionHeader } from '../components/SectionHeader'

const CONTENT = {
  retailer: {
    label: 'For Retail Stores',
    accent: 'from-blue-500 to-indigo-600',
    title: 'Made for Kirana Stores and Independent Retailers',
    subtitle:
      'If you run a store, DirectTrade helps you buy daily-use products with clearer rates, better visibility, and less back-and-forth.',
    bigText: 'Store Dashboard',
    items: [
      'Browse products from verified brands in one place.',
      'Compare price, minimum order, and delivery timeline before buying.',
      'Track open orders and delivery progress without confusion.',
      'See where your profit improves on each order.',
    ],
  },
  brand: {
    label: 'For Brands',
    accent: 'from-violet-400 to-fuchsia-500',
    title: 'Made for Brands That Want Direct Retail Reach',
    subtitle:
      'If you sell products, DirectTrade helps you reach stores more directly and manage demand, pricing, and approvals from one place.',
    bigText: 'Brand Dashboard',
    items: [
      'List products for stores without depending only on traditional distributor chains.',
      'Set price, minimum order, and stock availability clearly.',
      'Review store demand and approve orders faster.',
      'Track which products and locations are performing best.',
    ],
  },
}

function Pill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-250 ${
        active
          ? 'border-blue/20 bg-mist/70 text-blue shadow-[0_14px_34px_rgba(63,114,175,0.14)]'
          : 'border-[#d5dfec] bg-white text-[#607593] hover:border-blue/25 hover:text-navy'
      }`}
    >
      {label}
    </button>
  )
}

export function Audience() {
  const [tab, setTab] = useState('retailer')
  const [ref, visible] = useInView()
  const c = CONTENT[tab]

  return (
    <section
      id="audience"
      className="relative overflow-hidden px-[5%] py-28"
      ref={ref}
    >
      <div
        className="orb"
        style={{
          width: 640,
          height: 640,
          right: '-160px',
          top: '-80px',
          background: 'radial-gradient(circle, rgba(63,114,175,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        <div className={`fade-up ${visible ? 'visible' : ''}`}>
          <SectionHeader
            tag="Who It Is For"
            title={
              <>
                One Platform for <span className="text-blue">Stores and Brands</span>
              </>
            }
            subtitle="DirectTrade explains itself clearly: stores use it to buy better, and brands use it to sell to stores with more control."
          />
        </div>

        <div className={`mb-12 mt-10 inline-flex gap-2 rounded-full border border-[#d5dfec] bg-paper/90 p-1 fade-up delay-1 ${visible ? 'visible' : ''}`}>
          <Pill label={CONTENT.retailer.label} active={tab === 'retailer'} onClick={() => setTab('retailer')} />
          <Pill label={CONTENT.brand.label} active={tab === 'brand'} onClick={() => setTab('brand')} />
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2">
          <div className={`space-y-5 fade-up delay-2 ${visible ? 'visible' : ''}`}>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue/20 bg-blue-50 px-3 py-1 text-[0.75rem] uppercase tracking-[0.16em] text-blue-700">
              <Sparkles size={14} />
              {c.label}
            </div>
            <h3 className="font-syne text-3xl font-extrabold leading-tight text-navy md:text-4xl">{c.title}</h3>
            <p className="text-[0.98rem] leading-8 text-[#5a708d]">{c.subtitle}</p>
            <div className="grid gap-3">
              {c.items.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#d5dfec] bg-white px-4 py-3.5 shadow-[0_14px_32px_rgba(17,45,78,0.05)] transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_18px_36px_rgba(17,45,78,0.08)]"
                >
                  <CheckCircle2 className="mt-0.5 text-emerald-500" size={18} />
                  <span className="text-sm leading-7 text-[#294567]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`relative min-h-[360px] overflow-hidden rounded-[32px] border border-[#c8d4e5] bg-gradient-to-br ${c.accent} shadow-[0_28px_70px_rgba(17,45,78,0.16)] fade-up delay-3 ${
              visible ? 'visible' : ''
            }`}
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  tab === 'retailer'
                    ? "url('https://images.unsplash.com/photo-1579113800032-c38bd7635818?auto=format&fit=crop&w=1600&q=80')"
                    : "url('https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1600&q=80')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.24,
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,255,255,0.38),transparent_28%),radial-gradient(circle_at_80%_24%,rgba(255,255,255,0.22),transparent_32%),radial-gradient(circle_at_60%_80%,rgba(255,255,255,0.16),transparent_34%)]" />
            <div className="relative grid h-full w-full place-items-center px-10 text-center">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.2em] text-white/80">{c.label}</p>
                <p className="font-syne text-5xl font-black text-white drop-shadow-[0_10px_30px_rgba(15,23,42,0.25)]">
                  {c.bigText}
                </p>
                <p className="mx-auto max-w-[360px] text-sm leading-7 text-white/90">
                  Each side sees a dashboard built for its job, so users understand quickly what to do next.
                </p>
              </div>
            </div>
            <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-xs text-white/90 backdrop-blur">
              <Crown size={14} className="text-amber-200" /> Easy Role-Based View
            </div>
            <div className="absolute right-4 top-4 h-10 w-10 rounded-full border border-white/25 bg-white/10 backdrop-blur" />
            <div className="absolute bottom-5 left-5 h-16 w-16 rounded-full border border-white/20 bg-white/10 backdrop-blur" />
          </div>
        </div>
      </div>
    </section>
  )
}
