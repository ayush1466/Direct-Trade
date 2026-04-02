import { Quote } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { SectionHeader } from '../components/SectionHeader'

const TESTIMONIALS = [
  {
    text: 'A neighborhood store owner can understand pricing faster and avoid buying at unclear distributor rates.',
    highlight: 'understand pricing faster',
    name: 'Store Owner Use Case',
    role: 'Sample outcome for a kirana or general store',
    grad: 'from-blue-500 to-indigo-600',
  },
  {
    text: 'Lower order quantities make it easier for a smaller retailer to test new products without blocking too much cash.',
    highlight: 'test new products',
    name: 'Retail Buying Flexibility',
    role: 'Sample outcome for an independent retailer',
    grad: 'from-violet-400 to-fuchsia-500',
  },
  {
    text: 'A brand can reach more stores directly instead of depending only on offline distributor relationships.',
    highlight: 'reach more stores directly',
    name: 'Brand Growth Use Case',
    role: 'Sample outcome for a consumer goods brand',
    grad: 'from-emerald-400 to-teal-500',
  },
  {
    text: 'Real-time order visibility helps store teams restock faster and reduces confusion around delivery timing.',
    highlight: 'restock faster',
    name: 'Faster Restocking',
    role: 'Sample outcome for a pharmacy or grocery store',
    grad: 'from-amber-300 to-orange-500',
  },
  {
    text: 'Simple savings insights can show where profit is being lost and where direct buying improves the business.',
    highlight: 'where direct buying improves the business',
    name: 'Profit Visibility',
    role: 'Sample outcome for a store manager',
    grad: 'from-blue-500 to-cyan-500',
  },
  {
    text: 'Brands get a clearer view of which products are moving well by store and by area.',
    highlight: 'clearer view of which products are moving well',
    name: 'Demand Insights',
    role: 'Sample outcome for a brand team',
    grad: 'from-cyan-400 to-sky-500',
  },
]

function TestimonialCard({ t, index, visible }) {
  const [first, ...rest] = t.text.split(t.highlight)

  return (
    <div
      className={`relative rounded-[26px] border border-[#d5dfec] bg-white p-7 shadow-[0_20px_55px_rgba(17,45,78,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_65px_rgba(17,45,78,0.1)] fade-up delay-${(index % 3) + 1} ${
        visible ? 'visible' : ''
      }`}
    >
      <div className={`absolute -left-px top-7 h-10 w-0.5 bg-gradient-to-b ${t.grad}`} />
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
          <Quote size={18} />
        </div>
        <div className="text-xs uppercase tracking-[0.15em] text-[#607593]">Sample outcome</div>
      </div>

      <p className="mb-5 text-sm leading-8 text-[#5a708d]">
        {first}
        <span className="font-semibold text-navy"> {t.highlight} </span>
        {rest.join(t.highlight)}
      </p>

      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-navy">{t.name}</p>
          <p className="text-xs text-[#607593]">{t.role}</p>
        </div>
        <div
          className={`rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold text-white ${t.grad} shadow-[0_10px_26px_rgba(59,130,246,0.2)]`}
        >
          Use case
        </div>
      </div>
    </div>
  )
}

export function Testimonials() {
  const [ref, visible] = useInView()

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden px-[5%] py-28"
      ref={ref}
    >
      <div
        className="orb"
        style={{
          width: 620,
          height: 620,
          left: '-150px',
          bottom: '-120px',
          background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        <div className={`text-center fade-up ${visible ? 'visible' : ''}`}>
          <SectionHeader
            tag="What It Helps With"
            title={
              <>
                Clear Benefits for <span className="text-blue">Stores and Brands</span>
              </>
            }
            subtitle="These simple examples show what users can actually gain from using DirectTrade in everyday business."
            center
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}
