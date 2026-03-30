import {
  Handshake,
  ShieldCheck,
  Package,
  BadgeDollarSign,
  Truck,
  LineChart,
  MessagesSquare,
  BellRing,
} from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionHeader } from '../components/SectionHeader';

const FEATURES = [
  {
    icon: Handshake,
    title: 'Direct Brand Access',
    desc: 'Skip every middleman. Order straight from manufacturers at factory pricing.',
    accent: 'from-blue to-indigo-500',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Sellers',
    desc: 'KYC, GST, and community-rated brands keep every listing trustworthy.',
    accent: 'from-emerald to-green-400',
  },
  {
    icon: Package,
    title: 'Low Minimum Orders',
    desc: 'MOQs designed for small retailers — start lean without blocked cashflow.',
    accent: 'from-violet to-fuchsia-500',
  },
  {
    icon: BadgeDollarSign,
    title: 'Live Wholesale Pricing',
    desc: 'Real-time price updates with no surprise markups or hidden fees.',
    accent: 'from-amber-400 to-orange-500',
  },
  {
    icon: Truck,
    title: 'Integrated Delivery',
    desc: 'Track last-mile delivery partners from warehouse to doorstep.',
    accent: 'from-cyan to-sky-400',
  },
  {
    icon: LineChart,
    title: 'Margin Analytics',
    desc: 'See exactly what you save versus distributors, month over month.',
    accent: 'from-rose-400 to-crimson',
  },
  {
    icon: MessagesSquare,
    title: 'Direct Brand Chat',
    desc: 'Talk to brand managers, negotiate terms, and build long-term relationships.',
    accent: 'from-blue to-cyan',
  },
  {
    icon: BellRing,
    title: 'Smart Restock Alerts',
    desc: 'Forecasting that pings you before your bestsellers run low.',
    accent: 'from-violet to-indigo-500',
  },
];

function FeatureCard({ feature, index, visible }) {
  const Icon = feature.icon;
  return (
    <div
      className={`relative rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.14] hover:shadow-[0_18px_50px_rgba(0,0,0,0.35)] fade-up delay-${(index % 4) + 1} ${
        visible ? 'visible' : ''
      }`}
    >
      <div
        className={`mb-5 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.accent} text-white shadow-[0_15px_40px_rgba(0,0,0,0.25)]`}
      >
        <Icon size={22} />
      </div>
      <h3 className="font-syne font-bold text-[1.05rem] text-white mb-2">{feature.title}</h3>
      <p className="text-white/55 text-sm leading-[1.75]">{feature.desc}</p>
    </div>
  );
}

export function Features() {
  const [ref, visible] = useInView();

  return (
    <section
      id="features"
      className="relative py-28 px-[5%] overflow-hidden bg-[#080c14]"
      ref={ref}
    >
      <div
        className="orb"
        style={{
          width: 720,
          height: 720,
          right: '-200px',
          top: '-80px',
          background: 'radial-gradient(circle, rgba(59,140,248,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto">
        <div className={`fade-up ${visible ? 'visible' : ''}`}>
          <SectionHeader
            tag="Features"
            title={
              <>
                Everything You Need to <span className="text-blue">Source Smarter</span>
              </>
            }
            subtitle="Built for the realities of running a small retail shop — not enterprise procurement."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
