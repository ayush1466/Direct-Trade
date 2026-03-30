import { Button } from '../components/Button'

// Mini Dashboard component rendered inside Hero
function HeroDashboard() {
  const orders = [
    { name: 'Olive Oil 5L x 24', brand: 'Figaro Foods', status: 'Delivered', color: 'text-emerald bg-emerald/10' },
    { name: 'Basmati Rice 25 kg', brand: 'India Gate', status: 'In Transit', color: 'text-blue bg-blue/10' },
    { name: 'Shampoo Bulk Pack', brand: 'Dove Direct', status: 'Pending', color: 'text-gold bg-gold/10' },
  ]

  return (
    <div className="bg-[#0d1220] border border-white/[0.08] rounded-[20px] overflow-hidden shadow-dashboard w-full max-w-[460px]">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-5 py-3 bg-white/[0.03] border-b border-white/[0.06]">
        <span className="w-2.5 h-2.5 rounded-full bg-crimson" />
        <span className="w-2.5 h-2.5 rounded-full bg-gold" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald" />
        <span className="ml-3 text-xs text-white/30 font-dm">DirectTrade - Retailer Dashboard</span>
      </div>

      <div className="p-6 space-y-5">
        {/* Top metric */}
        <div>
          <p className="text-[0.7rem] text-white/40 uppercase tracking-widest mb-1.5">Monthly Savings vs Distributor</p>
          <p className="font-syne font-extrabold text-3xl text-emerald">₹1,24,800</p>
          <span className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-0.5 rounded-full bg-emerald/10 border border-emerald/25 text-emerald text-[0.7rem] font-bold">
            Up 42% margin recovered
          </span>
          <div className="mt-2.5 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div className="bar-fill w-[68%] bg-gradient-to-r from-emerald to-cyan" />
          </div>
        </div>

        {/* Stat row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Orders', value: '247', color: 'text-blue' },
            { label: 'Brands Connected', value: '38', color: 'text-violet' },
            { label: 'Avg Discount', value: '34%', color: 'text-gold' },
          ].map(s => (
            <div key={s.label} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
              <p className="text-[0.65rem] text-white/35 mb-1">{s.label}</p>
              <p className={`font-syne font-bold text-xl ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Orders table */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-semibold text-white/60">Recent Orders</span>
            <span className="text-xs text-blue cursor-pointer hover:underline">View All</span>
          </div>
          <div className="space-y-1">
            {orders.map((o, i) => (
              <div key={i} className="flex items-center justify-between py-2.5 border-b border-white/[0.04] last:border-0">
                <div>
                  <p className="text-[0.82rem] font-medium text-white">{o.name}</p>
                  <p className="text-[0.72rem] text-white/35">{o.brand}</p>
                </div>
                <span className={`text-[0.68rem] font-bold px-2 py-0.5 rounded-md ${o.color}`}>
                  {o.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Floating badge with subtle dot (no emoji)
function FloatingBadge({ label, value, valueColor = 'text-white', accent = 'bg-blue', style, slow }) {
  return (
    <div
      className={`
        absolute bg-[#0d1220]/90 backdrop-blur-xl border border-blue/25
        rounded-xl px-4 py-3 flex items-center gap-3 shadow-xl
        ${slow ? 'floating-badge-slow' : 'floating-badge'}
      `}
      style={style}
    >
      <span className={`w-2 h-2 rounded-full ${accent}`} />
      <div>
        <p className="text-[0.68rem] text-white/40 leading-none mb-0.5">{label}</p>
        <p className={`text-sm font-bold ${valueColor}`}>{value}</p>
      </div>
    </div>
  )
}

// Hero
export function Hero() {
  const avatars = [
    { initials: 'SR', from: '#3b8cf8', to: '#2563eb' },
    { initials: 'MT', from: '#8b5cf6', to: '#6d28d9' },
    { initials: 'PK', from: '#06b6d4', to: '#0891b2' },
    { initials: 'LN', from: '#f59e0b', to: '#d97706' },
    { initials: 'AJ', from: '#10b981', to: '#059669' },
  ]

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-32 pb-20 px-[5%] overflow-hidden"
    >
      {/* Background elements */}
      <div className="grid-bg" />
      <div className="orb bg-blue/[0.18]" style={{ width: 700, height: 700, top: '-200px', left: '-150px' }} />
      <div className="orb bg-violet/[0.14]" style={{ width: 500, height: 500, top: '100px', right: '-100px' }} />

      <div className="relative z-10 max-w-[1180px] mx-auto w-full flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

        {/* Left: text */}
        <div className="flex-1">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald/[0.08] border border-emerald/25 mb-7 fade-up visible">
            <span className="w-2 h-2 rounded-full bg-emerald pulse-dot" />
            <span className="text-emerald text-xs font-semibold">Now in Private Beta - Join 400+ Retailers</span>
          </div>

          <h1 className="font-syne font-extrabold text-[clamp(3rem,7vw,5.5rem)] leading-[1.0] tracking-[-2px] mb-6 fade-up visible delay-1">
            Buy Direct.<br />
            <span className="gradient-text">Profit More.</span>
          </h1>

          <p className="text-white/50 text-[1.1rem] leading-[1.85] max-w-[520px] mb-9 fade-up visible delay-2 font-light">
            DirectTrade connects small retailers{' '}
            <strong className="text-white/80 font-medium">directly with brands and manufacturers</strong>
            {' '} - cutting out distributors who silently capture 40-50% of your margins.
          </p>

          <div className="flex gap-4 flex-wrap mb-10 fade-up visible delay-3">
            <Button variant="primary" as="a" href="#cta">
              Request Early Access
            </Button>
            <Button variant="secondary" as="a" href="#howitworks">
              See How It Works
            </Button>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-4 fade-up visible delay-4">
            <div className="flex">
              {avatars.map((a, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-[#080c14] flex items-center justify-center text-xs font-bold text-white"
                  style={{
                    background: `linear-gradient(135deg, ${a.from}, ${a.to})`,
                    marginLeft: i === 0 ? 0 : '-10px',
                    zIndex: avatars.length - i,
                    position: 'relative',
                  }}
                >
                  {a.initials}
                </div>
              ))}
            </div>
            <span className="text-sm text-white/40">
              Trusted by <strong className="text-white/70">400+ retailers</strong> across India
            </span>
          </div>
        </div>

        {/* Right: dashboard */}
        <div className="relative flex-shrink-0 hidden md:block fade-up visible delay-2">
          <HeroDashboard />
          <FloatingBadge
            label="New Brand Verified"
            value="Himalaya Wellness"
            accent="bg-emerald"
            style={{ top: '-18px', right: '-36px', animationDelay: '0s' }}
          />
          <FloatingBadge
            label="Margin Saved Today"
            value="+₹8,400"
            valueColor="text-emerald"
            accent="bg-blue"
            style={{ bottom: '24px', left: '-36px' }}
            slow
          />
        </div>
      </div>
    </section>
  )
}
