import {
  BadgeDollarSign,
  BellRing,
  Handshake,
  LineChart,
  MessagesSquare,
  Package,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { SectionHeader } from '../components/SectionHeader'

const FEATURES = [
  {
    icon: Handshake,
    title: 'Buy Direct From Brands',
    desc: 'Retail stores can place orders without depending on too many middlemen.',
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Businesses',
    desc: 'Business verification helps stores and brands trade with more trust.',
    accent: 'from-emerald-400 to-emerald-600',
  },
  {
    icon: Package,
    title: 'Lower Order Lock-In',
    desc: 'Stores can test products in smaller quantities instead of tying up too much cash.',
    accent: 'from-violet-400 to-violet-600',
  },
  {
    icon: BadgeDollarSign,
    title: 'Clear Pricing',
    desc: 'See price, minimum order quantity, and order value before you confirm.',
    accent: 'from-amber-300 to-orange-500',
  },
  {
    icon: Truck,
    title: 'Track Every Order',
    desc: 'Follow approvals, dispatch, and delivery status from one screen.',
    accent: 'from-cyan-400 to-sky-500',
  },
  {
    icon: LineChart,
    title: 'Know Your Margins',
    desc: 'Stores see savings while brands see product demand and account performance.',
    accent: 'from-emerald-400 to-teal-500',
  },
  {
    icon: MessagesSquare,
    title: 'Talk Directly',
    desc: 'Stores and brands can coordinate faster instead of relying only on offline calls.',
    accent: 'from-blue-500 to-cyan-500',
  },
  {
    icon: BellRing,
    title: 'Restock and Manage Catalogs',
    desc: 'Stores get reorder support while brands manage listings, pricing, and availability.',
    accent: 'from-fuchsia-400 to-indigo-600',
  },
]

function FeatureCard({ feature, index, visible }) {
  const Icon = feature.icon

  return (
    <div
      className={`rounded-[26px] border border-[#d5dfec] bg-white p-6 shadow-[0_20px_55px_rgba(17,45,78,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_65px_rgba(17,45,78,0.1)] fade-up delay-${(index % 4) + 1} ${
        visible ? 'visible' : ''
      }`}
    >
      <div
        className={`mb-5 inline-flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-gradient-to-br ${feature.accent} text-white shadow-[0_16px_36px_rgba(59,130,246,0.22)]`}
      >
        <Icon size={23} />
      </div>
      <h3 className="mb-2 font-syne text-[1.05rem] font-bold text-navy">{feature.title}</h3>
      <p className="text-sm leading-7 text-[#5a708d]">{feature.desc}</p>
    </div>
  )
}

export function Features() {
  const [ref, visible] = useInView()

  return (
    <section
      id="features"
      className="relative overflow-hidden px-[5%] py-28"
      ref={ref}
    >
      <div
        className="orb"
        style={{
          width: 720,
          height: 720,
          right: '-200px',
          top: '-80px',
          background: 'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        <div className={`fade-up ${visible ? 'visible' : ''}`}>
          <SectionHeader
            tag="What You Get"
            title={
              <>
                Useful Tools for <span className="text-blue">Daily Buying and Selling</span>
              </>
            }
            subtitle="DirectTrade is built to help Indian stores buy better and help brands manage direct store demand without confusion."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}
