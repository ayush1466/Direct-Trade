import { TrendingDown, IndianRupee, Layers, Store } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { SectionHeader } from '../components/SectionHeader';

const STATS = [
  {
    icon: TrendingDown,
    counter: { target: 48, suffix: '%' },
    pill: 'Margin Lost',
    color: 'from-crimson to-rose-500',
    title: 'Margin Lost to Distributors',
    desc: 'Nearly half of every sale disappears before it reaches you.',
    bar: true,
    barBad: 48,
    barGood: 52,
  },
  {
    icon: IndianRupee,
    counter: { target: 240000, prefix: '₹', suffix: '+' },
    pill: 'Annual Loss',
    color: 'from-blue to-cyan',
    title: 'Avg Annual Loss per Retailer',
    desc: 'Small retailers collectively lose lakhs per year to unnecessary middlemen.',
  },
  {
    icon: Layers,
    counter: { target: 3, suffix: '+ layers' },
    pill: 'Extra Steps',
    color: 'from-gold to-amber-400',
    title: 'Middlemen in a Typical Chain',
    desc: 'Manufacturer → C&F Agent → Distributor → Retailer — that is three margin cuts.',
  },
  {
    icon: Store,
    counter: { target: 67, suffix: '%' },
    pill: 'Ready to Switch',
    color: 'from-emerald to-green-400',
    title: 'Retailers Open to Direct Buying',
    desc: 'But 91% said they lacked the right platform or brand connections to act on it.',
  },
];

function StatCard({ stat, delay, visible }) {
  const Icon = stat.icon;
  return (
    <div
      className={`relative rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.14] hover:shadow-[0_18px_50px_rgba(0,0,0,0.35)] fade-up ${delay} ${
        visible ? 'visible' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div
            className={`relative grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-[0_15px_40px_rgba(0,0,0,0.25)]`}
          >
            <Icon size={22} />
          </div>
          <div className="inline-flex items-center px-3 py-1 rounded-full text-[0.75rem] font-semibold bg-white/[0.08] border border-white/[0.12] text-white/70">
            {stat.pill}
          </div>
        </div>
        <div className="h-9 w-9 rounded-full border border-white/[0.1] grid place-items-center text-white/50 text-xs">
          {delay.replace('delay-', '')}
        </div>
      </div>

      <p className="font-syne font-extrabold text-4xl md:text-5xl leading-[1.05] mb-3 text-white drop-shadow-[0_5px_25px_rgba(0,0,0,0.3)] break-words">
        <AnimatedCounter {...stat.counter} />
      </p>

      <p className="font-semibold text-white text-[1.05rem] mb-2">{stat.title}</p>
      <p className="text-white/55 text-sm leading-relaxed">{stat.desc}</p>

      {stat.bar && (
        <div className="mt-5 space-y-3">
          <div>
            <div className="flex items-center justify-between text-[0.72rem] font-semibold text-crimson mb-1">
              <span>Distributor takes</span>
              <span>{stat.barBad}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
              <div className="bar-fill bg-gradient-to-r from-rose-500 to-crimson" style={{ width: `${stat.barBad}%` }} />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[0.72rem] font-semibold text-emerald mb-1">
              <span>Retailer keeps</span>
              <span>{stat.barGood}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
              <div className="bar-fill bg-gradient-to-r from-emerald to-green-400" style={{ width: `${stat.barGood}%` }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Problem() {
  const [ref, visible] = useInView();

  return (
    <section
      id="problem"
      className="relative py-28 px-[5%] overflow-hidden bg-gradient-to-b from-[#080c14] via-[#0b1221] to-[#0d1220]"
      ref={ref}
    >
      {/* Ambient orb */}
      <div
        className="orb"
        style={{
          width: 520,
          height: 520,
          right: '-120px',
          top: '40px',
          background: 'radial-gradient(circle, rgba(239,68,68,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto">
        <div className={`fade-up ${visible ? 'visible' : ''}`}>
          <SectionHeader
            tag="The Problem"
            title={
              <>
                Distributors Are <span className="text-crimson">Silently Robbing You</span>
              </>
            }
            subtitle="Every rupee passing through a distributor costs you. Here's what the traditional supply chain looks like for small retailers."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-14">
          {STATS.map((stat, i) => (
            <StatCard key={i} stat={stat} delay={`delay-${i + 1}`} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
