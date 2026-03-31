import { ClipboardSignature, PackageCheck, Search } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { SectionHeader } from '../components/SectionHeader'

const STEPS = [
  {
    icon: ClipboardSignature,
    title: 'Create Your Business Account',
    desc: 'Choose whether you are a retail store owner or a brand, then open the dashboard made for your side of the trade.',
    accent: 'from-blue to-indigo-500',
  },
  {
    icon: Search,
    title: 'Find Products or Retail Demand',
    desc: 'Stores browse daily-use products from verified brands, while brands see which stores are ready to buy.',
    accent: 'from-cyan to-sky-500',
  },
  {
    icon: PackageCheck,
    title: 'Order, Confirm, and Track',
    desc: 'Place orders, approve requests, follow delivery progress, and keep everything visible in one place.',
    accent: 'from-emerald to-teal-500',
  },
]

function StepCard({ step, index, visible }) {
  const Icon = step.icon

  return (
    <div
      className={`rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_22px_60px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(15,23,42,0.12)] fade-up delay-${index + 1} ${
        visible ? 'visible' : ''
      }`}
    >
      <div className="mb-6 flex items-center justify-between">
        <div
          className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${step.accent} text-white shadow-[0_16px_36px_rgba(59,130,246,0.22)]`}
        >
          <Icon size={22} />
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-semibold text-slate-500">
          Step {index + 1}
        </span>
      </div>
      <h3 className="mb-3 font-syne text-xl font-bold text-slate-900">{step.title}</h3>
      <p className="text-sm leading-7 text-slate-600">{step.desc}</p>

      <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full bg-gradient-to-r ${step.accent}`} style={{ width: `${(index + 1) * 33.33}%` }} />
      </div>
    </div>
  )
}

export function HowItWorks() {
  const [ref, visible] = useInView()

  return (
    <section
      id="howitworks"
      className="relative overflow-hidden px-[5%] py-28"
      ref={ref}
    >
      <div
        className="orb"
        style={{
          width: 620,
          height: 620,
          left: '-160px',
          bottom: '-180px',
          background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        <div className={`text-center fade-up ${visible ? 'visible' : ''}`}>
          <SectionHeader
            tag="How It Works"
            title={
              <>
                A Simple Flow for <span className="text-blue">Stores and Brands</span>
              </>
            }
            subtitle="DirectTrade makes it easy to understand: sign up, find the right products or buyers, then manage orders from one dashboard."
            center
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <StepCard key={step.title} step={step} index={i} visible={visible} />
          ))}
        </div>

        <div className={`mt-10 flex justify-center fade-up delay-4 ${visible ? 'visible' : ''}`}>
          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-sm font-medium text-emerald-700 shadow-[0_16px_36px_rgba(16,185,129,0.12)]">
            <span className="pulse-dot h-2 w-2 rounded-full bg-emerald" />
            Stores buy with more clarity, and brands sell with more control.
          </div>
        </div>
      </div>
    </section>
  )
}
