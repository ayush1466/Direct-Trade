import { BadgeCheck, Building2, IndianRupee, Store } from 'lucide-react'
import { Button } from '../components/Button'

function HeroDashboard() {
  const orders = [
    { name: 'Olive Oil 5L x 24', brand: 'Figaro Foods', status: 'Delivered', color: 'text-emerald-700 bg-emerald-50 border border-emerald-100' },
    { name: 'Basmati Rice 25 kg', brand: 'India Gate', status: 'In Transit', color: 'text-blue-700 bg-blue-50 border border-blue-100' },
    { name: 'Shampoo Bulk Pack', brand: 'Dove Direct', status: 'Pending', color: 'text-amber-700 bg-amber-50 border border-amber-100' },
  ]

  return (
    <div className="w-full max-w-[470px] overflow-hidden rounded-[24px] border border-[#d2dceb] bg-white shadow-[0_24px_60px_rgba(17,45,78,0.08)]">
      <div className="flex items-center gap-2 border-b border-[#d7dfeb] bg-[#f3f6fb] px-5 py-3">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 text-xs text-[#5d7291] font-dm">DirectTrade - Retail store dashboard</span>
      </div>

      <div className="p-6 space-y-5">
        <div>
          <p className="mb-1.5 text-[0.7rem] uppercase tracking-widest text-[#5d7291]">Extra savings vs usual distributor buying</p>
          <p className="font-syne text-3xl font-extrabold text-navy">Rs. 1,24,800</p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#c9d5e5] bg-mist/70 px-2.5 py-0.5 text-[0.7rem] font-bold text-navy">
            Better margin this month
          </span>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[#e6edf7]">
            <div className="bar-fill w-[68%] bg-gradient-to-r from-blue to-cyan" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Orders', value: '247', color: 'text-blue-700' },
            { label: 'Brands', value: '38', color: 'text-violet-700' },
            { label: 'Savings', value: '34%', color: 'text-amber-700' },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-[#d7dfeb] bg-[#f3f6fb] p-3">
              <p className="mb-1 text-[0.65rem] text-[#5d7291]">{s.label}</p>
              <p className={`font-syne font-bold text-xl ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-semibold text-[#526784]">Recent orders</span>
            <span className="cursor-pointer text-xs text-[#5f7693] hover:text-navy hover:underline">View all</span>
          </div>
          <div className="space-y-1">
            {orders.map((o, i) => (
              <div key={i} className="flex items-center justify-between border-b border-[#edf2f8] py-2.5 last:border-0">
                <div>
                  <p className="text-[0.82rem] font-medium text-navy">{o.name}</p>
                  <p className="text-[0.72rem] text-[#607593]">{o.brand}</p>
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

function FloatingBadge({ label, value, valueColor = 'text-navy', accent = 'bg-blue', style, slow }) {
  return (
    <div
      className={`
        absolute flex items-center gap-3 rounded-xl border border-[#d5dfec] bg-white/95 px-4 py-3 backdrop-blur-xl shadow-[0_16px_40px_rgba(17,45,78,0.08)]
        ${slow ? 'floating-badge-slow' : 'floating-badge'}
      `}
      style={style}
    >
      <span className={`w-2 h-2 rounded-full ${accent}`} />
      <div>
        <p className="mb-0.5 text-[0.68rem] leading-none text-[#617795]">{label}</p>
        <p className={`text-sm font-bold ${valueColor}`}>{value}</p>
      </div>
    </div>
  )
}

export function Hero() {
  const avatars = [
    { initials: 'SR', from: '#60a5fa', to: '#2563eb', text: '#ffffff' },
    { initials: 'MT', from: '#a78bfa', to: '#7c3aed', text: '#ffffff' },
    { initials: 'PK', from: '#22d3ee', to: '#0891b2', text: '#ffffff' },
    { initials: 'LN', from: '#fbbf24', to: '#d97706', text: '#ffffff' },
    { initials: 'AJ', from: '#34d399', to: '#059669', text: '#ffffff' },
  ]

  const valueProps = [
    {
      icon: Store,
      title: 'For retail shop owners',
      desc: 'Buy shop stock directly from brands with easier pricing, smaller order sizes, and fewer middlemen.',
    },
    {
      icon: Building2,
      title: 'For brands',
      desc: 'Sell directly to verified stores and manage orders, pricing, and store demand from one place.',
    },
    {
      icon: IndianRupee,
      title: 'For better profit',
      desc: 'Reduce extra markups, restock faster, and understand which orders save the most money.',
    },
  ]

  const benefits = [
    'See products, price, minimum order, and delivery details clearly',
    'Place orders and track them without relying only on distributor calls',
    'Use separate dashboards for shop owners and brands',
  ]

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-32 pb-20 px-[5%] overflow-hidden"
    >
      <div className="grid-bg" />
      <div className="orb bg-blue/10" style={{ width: 760, height: 760, top: '-180px', left: '-140px' }} />
      <div className="orb bg-mist/70" style={{ width: 520, height: 520, top: '80px', right: '-90px' }} />

      <div className="relative z-10 max-w-[1180px] mx-auto w-full flex flex-col lg:flex-row items-center gap-14 lg:gap-20">
        <div className="flex-1">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#cfd9e8] bg-mist/75 px-4 py-1.5 fade-up visible">
            <span className="pulse-dot h-2 w-2 rounded-full bg-blue" />
            <span className="text-xs font-semibold text-navy">Made for Indian retail stores and brands</span>
          </div>

          <h1 className="mb-6 font-syne text-[clamp(3rem,7vw,5.4rem)] font-extrabold leading-[1.0] tracking-[-2px] text-navy fade-up visible delay-1">
            Help Stores Buy
            <br />
            <span className="gradient-text">Directly From Brands.</span>
          </h1>

          <p className="mb-4 max-w-[660px] text-[1.14rem] font-medium leading-[1.8] text-[#294567] fade-up visible delay-2">
            DirectTrade is a business platform where Indian shop owners can buy products directly from brands,
            and brands can manage direct orders from stores.
          </p>

          <p className="mb-9 max-w-[640px] text-[1.02rem] leading-[1.8] text-[#5a708d] fade-up visible delay-2">
            Instead of depending only on distributor calls and unclear pricing, users can compare products,
            check order details, and track buying activity in one simple place.
          </p>

          <div className="flex gap-4 flex-wrap mb-8 fade-up visible delay-3">
            <Button variant="primary" as="a" href="#cta">
              Get Early Access
            </Button>
            <Button variant="secondary" as="a" href="#howitworks">
              See How It Works
            </Button>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mb-8 fade-up visible delay-3">
            {valueProps.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#d5dfec] bg-white/90 p-4 shadow-[0_14px_40px_rgba(17,45,78,0.06)]"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-blue">
                      <Icon size={18} />
                    </div>
                    <p className="font-semibold text-navy">{item.title}</p>
                  </div>
                  <p className="text-sm leading-6 text-[#5a708d]">{item.desc}</p>
                </div>
              )
            })}
          </div>

          <div className="grid gap-3 mb-10 fade-up visible delay-4">
            {benefits.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <BadgeCheck className="mt-0.5 text-emerald-500" size={18} />
                <p className="text-sm leading-6 text-[#294567]">{item}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 fade-up visible delay-5">
            <div className="flex">
              {avatars.map((a, i) => (
                <div
                  key={i}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#f9f7f7] text-xs font-bold"
                  style={{
                    background: `linear-gradient(135deg, ${a.from}, ${a.to})`,
                    color: a.text,
                    marginLeft: i === 0 ? 0 : '-10px',
                    zIndex: avatars.length - i,
                    position: 'relative',
                  }}
                >
                  {a.initials}
                </div>
              ))}
            </div>
            <span className="text-sm text-[#5a708d]">
              Built for <strong className="text-navy">Indian shop owners and product brands</strong>
            </span>
          </div>
        </div>

        <div className="relative flex-shrink-0 hidden md:block fade-up visible delay-2">
          <HeroDashboard />
          <FloatingBadge
            label="New brand available"
            value="Himalaya Wellness"
            accent="bg-emerald"
            style={{ top: '-18px', right: '-36px', animationDelay: '0s' }}
          />
          <FloatingBadge
            label="Savings shown today"
            value="+Rs. 8,400"
            valueColor="text-emerald-700"
            accent="bg-blue"
            style={{ bottom: '24px', left: '-36px' }}
            slow
          />
        </div>
      </div>
    </section>
  )
}
