import { TrendingDown, IndianRupee, Layers, Store } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { AnimatedCounter } from '../components/AnimatedCounter'
import { SectionHeader } from '../components/SectionHeader'

const STATS = [
  {
    icon: TrendingDown,
    counter: { target: 48, suffix: '%' },
    pill: 'Profit Pressure',
    color: 'from-rose-500 to-orange-400',
    title: 'Extra margin goes to middlemen',
    desc: 'When stores buy through too many layers, a big part of profit is lost before products even reach the shelf.',
    bar: true,
    barBad: 48,
    barGood: 52,
  },
  {
    icon: IndianRupee,
    counter: { target: 240000, prefix: 'INR ', suffix: '+' },
    pill: 'Cash Blocked',
    color: 'from-blue to-cyan',
    title: 'More money gets stuck in buying stock',
    desc: 'High minimum orders and unclear buying terms make it harder for small stores to manage working capital.',
  },
  {
    icon: Layers,
    counter: { target: 3, suffix: '+ steps' },
    pill: 'Too Many Steps',
    color: 'from-amber-400 to-yellow-500',
    title: 'Products pass through multiple hands',
    desc: 'Brand -> C&F -> Distributor -> Store means more delay, more confusion, and more extra cost.',
  },
  {
    icon: Store,
    counter: { target: 67, suffix: '%' },
    pill: 'Store Demand',
    color: 'from-emerald-500 to-teal-500',
    title: 'Stores want a simpler way to buy',
    desc: 'Store owners need one place to check products, price, delivery, and order status without guessing.',
  },
]

function StatCard({ stat, delay, visible }) {
  const Icon = stat.icon

  return (
    <div
      className={`relative rounded-2xl border border-slate-200 bg-white/88 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_50px_rgba(15,23,42,0.06)] fade-up ${delay} ${
        visible ? 'visible' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div
            className={`relative grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-[0_15px_40px_rgba(15,23,42,0.12)]`}
          >
            <Icon size={22} />
          </div>
          <div className="inline-flex items-center px-3 py-1 rounded-full text-[0.75rem] font-semibold bg-slate-50 border border-slate-200 text-slate-600">
            {stat.pill}
          </div>
        </div>
        <div className="h-9 w-9 rounded-full border border-slate-200 grid place-items-center text-slate-400 text-xs">
          {delay.replace('delay-', '')}
        </div>
      </div>

      <p className="font-syne font-extrabold text-4xl md:text-5xl leading-[1.05] mb-3 text-slate-900 break-words">
        <AnimatedCounter {...stat.counter} />
      </p>

      <p className="font-semibold text-slate-900 text-[1.05rem] mb-2">{stat.title}</p>
      <p className="text-slate-600 text-sm leading-relaxed">{stat.desc}</p>

      {stat.bar && (
        <div className="mt-5 space-y-3">
          <div>
            <div className="flex items-center justify-between text-[0.72rem] font-semibold text-rose-600 mb-1">
              <span>Extra layers take</span>
              <span>{stat.barBad}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className="bar-fill bg-gradient-to-r from-rose-500 to-orange-500" style={{ width: `${stat.barBad}%` }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[0.72rem] font-semibold text-emerald-600 mb-1">
              <span>Store keeps</span>
              <span>{stat.barGood}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className="bar-fill bg-gradient-to-r from-emerald-500 to-teal-500" style={{ width: `${stat.barGood}%` }} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function Problem() {
  const [ref, visible] = useInView()

  return (
    <section
      id="problem"
      className="relative py-28 px-[5%] overflow-hidden bg-[#f9f5ee]"
      ref={ref}
    >
      <div
        className="orb"
        style={{
          width: 520,
          height: 520,
          right: '-120px',
          top: '40px',
          background: 'radial-gradient(circle, rgba(251,146,60,0.10) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto">
        <div className={`fade-up ${visible ? 'visible' : ''}`}>
          <SectionHeader
            tag="Why Stores Need This"
            title={
              <>
                Many Indian Stores Still Buy Through <span className="text-rose-600">Too Many Middlemen</span>
              </>
            }
            subtitle="That usually means confusing buying terms, higher rates, slower restocking, and less profit for the shop owner."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-14">
          {STATS.map((stat, i) => (
            <StatCard key={stat.title} stat={stat} delay={`delay-${i + 1}`} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}
