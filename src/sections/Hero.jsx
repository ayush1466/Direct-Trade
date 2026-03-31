import { BadgeCheck, Building2, IndianRupee, Store } from 'lucide-react'
import { Button } from '../components/Button'

function HeroDashboard() {
  const orders = [
    { name: 'Olive Oil 5L x 24', brand: 'Figaro Foods', status: 'Delivered', color: 'text-emerald-700 bg-emerald-50' },
    { name: 'Basmati Rice 25 kg', brand: 'India Gate', status: 'In Transit', color: 'text-blue-700 bg-blue-50' },
    { name: 'Shampoo Bulk Pack', brand: 'Dove Direct', status: 'Pending', color: 'text-amber-700 bg-amber-50' },
  ]

  return (
    <div className="bg-white border border-slate-200 rounded-[24px] overflow-hidden shadow-[0_24px_60px_rgba(15,23,42,0.08)] w-full max-w-[470px]">
      <div className="flex items-center gap-2 px-5 py-3 bg-slate-50 border-b border-slate-200">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 text-xs text-slate-500 font-dm">DirectTrade - Retail store dashboard</span>
      </div>

      <div className="p-6 space-y-5">
        <div>
          <p className="text-[0.7rem] text-slate-500 uppercase tracking-widest mb-1.5">Extra savings vs usual distributor buying</p>
          <p className="font-syne font-extrabold text-3xl text-emerald-700">Rs. 1,24,800</p>
          <span className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[0.7rem] font-bold">
            Better margin this month
          </span>
          <div className="mt-2.5 h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <div className="bar-fill w-[68%] bg-gradient-to-r from-emerald-500 to-cyan-500" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Orders', value: '247', color: 'text-blue-700' },
            { label: 'Brands', value: '38', color: 'text-violet-700' },
            { label: 'Savings', value: '34%', color: 'text-amber-700' },
          ].map((s) => (
            <div key={s.label} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
              <p className="text-[0.65rem] text-slate-500 mb-1">{s.label}</p>
              <p className={`font-syne font-bold text-xl ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-semibold text-slate-600">Recent orders</span>
            <span className="text-xs text-blue cursor-pointer hover:underline">View all</span>
          </div>
          <div className="space-y-1">
            {orders.map((o, i) => (
              <div key={i} className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0">
                <div>
                  <p className="text-[0.82rem] font-medium text-slate-900">{o.name}</p>
                  <p className="text-[0.72rem] text-slate-500">{o.brand}</p>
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

function FloatingBadge({ label, value, valueColor = 'text-slate-900', accent = 'bg-blue', style, slow }) {
  return (
    <div
      className={`
        absolute bg-white/95 backdrop-blur-xl border border-slate-200
        rounded-xl px-4 py-3 flex items-center gap-3 shadow-[0_16px_40px_rgba(15,23,42,0.08)]
        ${slow ? 'floating-badge-slow' : 'floating-badge'}
      `}
      style={style}
    >
      <span className={`w-2 h-2 rounded-full ${accent}`} />
      <div>
        <p className="text-[0.68rem] text-slate-500 leading-none mb-0.5">{label}</p>
        <p className={`text-sm font-bold ${valueColor}`}>{value}</p>
      </div>
    </div>
  )
}

export function Hero() {
  const avatars = [
    { initials: 'SR', from: '#3b8cf8', to: '#2563eb' },
    { initials: 'MT', from: '#8b5cf6', to: '#6d28d9' },
    { initials: 'PK', from: '#06b6d4', to: '#0891b2' },
    { initials: 'LN', from: '#f59e0b', to: '#d97706' },
    { initials: 'AJ', from: '#10b981', to: '#059669' },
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
      <div className="orb bg-blue/[0.09]" style={{ width: 760, height: 760, top: '-180px', left: '-140px' }} />
      <div className="orb bg-emerald/[0.08]" style={{ width: 520, height: 520, top: '80px', right: '-90px' }} />

      <div className="relative z-10 max-w-[1180px] mx-auto w-full flex flex-col lg:flex-row items-center gap-14 lg:gap-20">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 mb-7 fade-up visible">
            <span className="w-2 h-2 rounded-full bg-emerald pulse-dot" />
            <span className="text-emerald-700 text-xs font-semibold">Made for Indian retail stores and brands</span>
          </div>

          <h1 className="font-syne font-extrabold text-[clamp(3rem,7vw,5.4rem)] leading-[1.0] tracking-[-2px] mb-6 text-slate-900 fade-up visible delay-1">
            Help Stores Buy
            <br />
            <span className="gradient-text">Directly From Brands.</span>
          </h1>

          <p className="text-slate-700 text-[1.14rem] leading-[1.8] max-w-[660px] mb-4 fade-up visible delay-2 font-medium">
            DirectTrade is a business platform where Indian shop owners can buy products directly from brands,
            and brands can manage direct orders from stores.
          </p>

          <p className="text-slate-600 text-[1.02rem] leading-[1.8] max-w-[640px] mb-9 fade-up visible delay-2">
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
                  className="rounded-2xl border border-slate-200 bg-white/85 p-4 shadow-[0_14px_40px_rgba(15,23,42,0.06)]"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-xl grid place-items-center bg-blue-50 border border-blue-100 text-blue">
                      <Icon size={18} />
                    </div>
                    <p className="text-slate-900 font-semibold">{item.title}</p>
                  </div>
                  <p className="text-sm text-slate-600 leading-6">{item.desc}</p>
                </div>
              )
            })}
          </div>

          <div className="grid gap-3 mb-10 fade-up visible delay-4">
            {benefits.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <BadgeCheck className="text-emerald mt-0.5" size={18} />
                <p className="text-slate-700 text-sm leading-6">{item}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 fade-up visible delay-5">
            <div className="flex">
              {avatars.map((a, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-[#fffdf9] flex items-center justify-center text-xs font-bold text-white"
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
            <span className="text-sm text-slate-500">
              Built for <strong className="text-slate-800">Indian shop owners and product brands</strong>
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
