import { ClipboardSignature, Search, PackageCheck } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionHeader } from '../components/SectionHeader';

const STEPS = [
  {
    icon: ClipboardSignature,
    title: 'Create Your Profile',
    desc: 'Verify your GST and store details in under 5 minutes. No paperwork loops.',
    accent: 'from-blue to-indigo-500',
  },
  {
    icon: Search,
    title: 'Browse Verified Brands',
    desc: 'Search 1,000+ manufacturers with live pricing, MOQs, and delivery SLAs.',
    accent: 'from-violet to-fuchsia-500',
  },
  {
    icon: PackageCheck,
    title: 'Order Direct & Track',
    desc: 'Place orders straight to the source, track delivery, and watch margins grow.',
    accent: 'from-emerald to-cyan',
  },
];

function StepCard({ step, index, visible }) {
  const Icon = step.icon;
  return (
    <div
      className={`relative rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.14] hover:shadow-[0_18px_50px_rgba(0,0,0,0.35)] fade-up delay-${index + 1} ${
        visible ? 'visible' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-6">
        <div
          className={`grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br ${step.accent} text-white shadow-[0_15px_40px_rgba(0,0,0,0.25)]`}
        >
          <Icon size={22} />
        </div>
        <span className="text-white/50 text-sm font-semibold px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12]">
          Step {index + 1}
        </span>
      </div>
      <h3 className="font-syne font-bold text-xl text-white mb-2">{step.title}</h3>
      <p className="text-white/55 text-sm leading-relaxed">{step.desc}</p>

      {/* Progress bar */}
      <div className="mt-6 h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${step.accent}`}
          style={{ width: `${(index + 1) * 33.33}%` }}
        />
      </div>
    </div>
  );
}

export function HowItWorks() {
  const [ref, visible] = useInView();

  return (
    <section
      id="howitworks"
      className="relative py-28 px-[5%] overflow-hidden bg-[#0b101d]"
      ref={ref}
    >
      <div
        className="orb"
        style={{
          width: 620,
          height: 620,
          left: '-160px',
          bottom: '-180px',
          background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto">
        <div className={`text-center fade-up ${visible ? 'visible' : ''}`}>
          <SectionHeader
            tag="How It Works"
            title={
              <>
                Three Steps to <span className="text-blue">Buying Direct</span>
              </>
            }
            subtitle="No complexity. No hidden hoops. A clear, modern flow your team will actually finish."
            center
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          {STEPS.map((step, i) => (
            <StepCard key={step.title} step={step} index={i} visible={visible} />
          ))}
        </div>

        <div className={`flex justify-center mt-10 fade-up delay-4 ${visible ? 'visible' : ''}`}>
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-emerald/[0.08] border border-emerald/20 text-emerald text-sm font-medium shadow-[0_10px_30px_rgba(16,185,129,0.15)]">
            <span className="w-2 h-2 rounded-full bg-emerald pulse-dot" />
            Average retailer saves ₹8,400/month after their first order.
          </div>
        </div>
      </div>
    </section>
  );
}
