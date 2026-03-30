import { Quote } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionHeader } from '../components/SectionHeader';

const TESTIMONIALS = [
  {
    text: 'After switching to DirectTrade, my margins jumped from 18% to 31% on FMCG products.',
    highlight: 'margins jumped from 18% to 31%',
    name: 'Suresh Mehta',
    role: 'General Store Owner, Pune',
    grad: 'from-blue to-indigo-500',
  },
  {
    text: "The low MOQ is a game changer. I can now carry 8 brands I couldn't afford before.",
    highlight: "8 brands I couldn't afford before",
    name: 'Priya Nair',
    role: 'Kirana Store Owner, Kochi',
    grad: 'from-violet to-fuchsia-500',
  },
  {
    text: 'As a brand we onboarded 340 new retailers in our first month with zero distributors.',
    highlight: '340 new retailers in our first month',
    name: 'Vikram Gupta',
    role: 'Head of Sales, NutriBlast Foods',
    grad: 'from-emerald to-cyan',
  },
  {
    text: 'Real-time pricing means I decide in seconds — not days waiting for callbacks.',
    highlight: 'decide in seconds',
    name: 'Anita Sharma',
    role: 'Pharmacy Owner, Delhi',
    grad: 'from-amber-400 to-orange-500',
  },
  {
    text: 'Margin analytics showed I was losing ₹9,200/month. That number made the switch easy.',
    highlight: 'losing ₹9,200/month',
    name: 'Rajesh Iyer',
    role: 'Supermart Owner, Hyderabad',
    grad: 'from-rose-400 to-crimson',
  },
  {
    text: 'We finally have direct data on sell-through. It changed how we plan our SKUs.',
    highlight: 'direct data on sell-through',
    name: 'Divya Kapoor',
    role: 'Marketing Director, Earthy Snacks',
    grad: 'from-cyan to-sky-400',
  },
];

function TestimonialCard({ t, index, visible }) {
  const [first, ...rest] = t.text.split(t.highlight);

  return (
    <div
      className={`relative rounded-2xl border border-white/[0.08] bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.14] hover:shadow-[0_18px_50px_rgba(0,0,0,0.35)] fade-up delay-${(index % 3) + 1} ${
        visible ? 'visible' : ''
      }`}
    >
      <div
        className={`absolute -left-px top-7 h-10 w-0.5 bg-gradient-to-b ${t.grad}`}
      />
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/[0.12] grid place-items-center text-white/60">
          <Quote size={18} />
        </div>
        <div className="text-xs text-white/50 uppercase tracking-[0.15em]">Verified Customer</div>
      </div>

      <p className="text-white/60 text-sm leading-[1.9] mb-5">
        {first}
        <span className="text-white font-semibold"> {t.highlight} </span>
        {rest.join(t.highlight)}
      </p>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-white font-semibold text-sm">{t.name}</p>
          <p className="text-white/40 text-xs">{t.role}</p>
        </div>
        <div
          className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${t.grad} shadow-[0_10px_30px_rgba(0,0,0,0.25)]`}
        >
          5.0 rating
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const [ref, visible] = useInView();

  return (
    <section
      id="testimonials"
      className="relative py-28 px-[5%] overflow-hidden bg-[#080c14]"
      ref={ref}
    >
      <div
        className="orb"
        style={{
          width: 620,
          height: 620,
          left: '-150px',
          bottom: '-120px',
          background: 'radial-gradient(circle, rgba(59,140,248,0.1) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto">
        <div className={`text-center fade-up ${visible ? 'visible' : ''}`}>
          <SectionHeader
            tag="Social Proof"
            title={
              <>
                Retailers & Brands <span className="text-blue">Love DirectTrade</span>
              </>
            }
            subtitle="Real results from people who switched to buying and selling direct."
            center
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
