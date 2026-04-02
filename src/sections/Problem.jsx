import { TrendingDown, IndianRupee, Layers, Store } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { AnimatedCounter } from '../components/AnimatedCounter'
import { SectionHeader } from '../components/SectionHeader'

const STATS = [
  {
    icon: TrendingDown,
    counter: { target: 48, suffix: '%' },
    pill: 'Profit Pressure',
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
    title: 'More money gets stuck in buying stock',
    desc: 'High minimum orders and unclear buying terms make it harder for small stores to manage working capital.',
  },
  {
    icon: Layers,
    counter: { target: 3, suffix: '+ steps' },
    pill: 'Too Many Steps',
    title: 'Products pass through multiple hands',
    desc: 'Brand -> C&F -> Distributor -> Store means more delay, more confusion, and more extra cost.',
  },
  {
    icon: Store,
    counter: { target: 67, suffix: '%' },
    pill: 'Store Demand',
    title: 'Stores want a simpler way to buy',
    desc: 'Store owners need one place to check products, price, delivery, and order status without guessing.',
  },
]

function StatCard({ stat, delay, visible }) {
  const Icon = stat.icon

  return (
    <div
      className={`relative rounded-2xl border border-[#d5dfec] bg-white/88 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue/30 hover:shadow-[0_18px_50px_rgba(17,45,78,0.06)] fade-up ${delay} ${
        visible ? 'visible' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative grid h-12 w-12 place-items-center rounded-xl border border-[#c8d4e5] bg-[#eef2f8] text-navy shadow-[0_12px_28px_rgba(17,45,78,0.08)]">
            <Icon size={22} />
          </div>
          <div className="inline-flex items-center rounded-full border border-[#d5dfec] bg-mist/55 px-3 py-1 text-[0.75rem] font-semibold text-[#526784]">
            {stat.pill}
          </div>
        </div>
        <div className="grid h-9 w-9 place-items-center rounded-full border border-[#d5dfec] text-xs text-[#7e91ac]">
          {delay.replace('delay-', '')}
        </div>
      </div>

      <p className="mb-3 break-words font-syne text-4xl font-extrabold leading-[1.05] text-navy md:text-5xl">
        <AnimatedCounter {...stat.counter} />
      </p>

      <p className="mb-2 text-[1.05rem] font-semibold text-navy">{stat.title}</p>
      <p className="text-sm leading-relaxed text-[#5a708d]">{stat.desc}</p>

      {stat.bar && (
        <div className="mt-5 space-y-3">
          <div>
            <div className="mb-1 flex items-center justify-between text-[0.72rem] font-semibold text-[#5f7693]">
              <span>Extra layers take</span>
              <span>{stat.barBad}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#e8eef7]">
              <div className="bar-fill bg-[#6f8fb7]" style={{ width: `${stat.barBad}%` }} />
            </div>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-[0.72rem] font-semibold text-navy">
              <span>Store keeps</span>
              <span>{stat.barGood}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#e8eef7]">
              <div className="bar-fill bg-[#b8c7db]" style={{ width: `${stat.barGood}%` }} />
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
      className="relative overflow-hidden bg-[#f2f6fb] px-[5%] py-28"
      ref={ref}
    >
      <div
        className="orb"
        style={{
          width: 520,
          height: 520,
          right: '-120px',
          top: '40px',
          background: 'radial-gradient(circle, rgba(63,114,175,0.10) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto">
        <div className={`fade-up ${visible ? 'visible' : ''}`}>
          <SectionHeader
            tag="Why Stores Need This"
            title={
              <>
                Many Indian Stores Still Buy Through <span className="text-navy">Too Many Middlemen</span>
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
