import { TrendingUp, PackageCheck, Store, BarChart3, Clock3 } from 'lucide-react'

const METRICS = [
  { label: 'Extra Profit Seen', value: 'Rs 1,24,800', delta: '+42%', color: 'from-emerald-400 to-teal-500', icon: TrendingUp, deltaTone: 'border-emerald-100 bg-emerald-50 text-emerald-700' },
  { label: 'Orders This Month', value: '247', delta: '+18%', color: 'from-blue-500 to-indigo-600', icon: PackageCheck, deltaTone: 'border-blue-100 bg-blue-50 text-blue-700' },
  { label: 'Brands Connected', value: '38', delta: '+6', color: 'from-violet-400 to-fuchsia-500', icon: Store, deltaTone: 'border-violet-100 bg-violet-50 text-violet-700' },
]

const ORDERS = [
  { id: '#DT-1048', item: 'Olive Oil 5L x 24', brand: 'Figaro Foods', status: 'Delivered', eta: 'Today', badge: 'border-emerald-100 bg-emerald-50 text-emerald-700' },
  { id: '#DT-1047', item: 'Shampoo Bulk Pack', brand: 'Dove Direct', status: 'In Transit', eta: '4h', badge: 'border-blue-100 bg-blue-50 text-blue-700' },
  { id: '#DT-1046', item: 'Basmati Rice 25 kg', brand: 'India Gate', status: 'Picking', eta: '6h', badge: 'border-amber-100 bg-amber-50 text-amber-700' },
  { id: '#DT-1045', item: 'Floor Cleaner 5L', brand: 'Lizol', status: 'Delivered', eta: 'Yesterday', badge: 'border-emerald-100 bg-emerald-50 text-emerald-700' },
]

const INSIGHTS = [
  { title: 'Fastest Confirmation', value: '26 min', detail: 'Average brand response time shown in this sample demo', icon: Clock3 },
  { title: 'Top Savings', value: 'Rs 9,200', detail: 'Illustrative savings shown in the sample store data', icon: BarChart3 },
]

export function DemoDashboard() {
  return (
    <section
      id="demo-dashboard"
      className="relative overflow-hidden px-[5%] py-28"
    >
      <div
        className="orb"
        style={{
          width: 640,
          height: 640,
          right: '-140px',
          top: '-120px',
          background: 'radial-gradient(circle, rgba(63,114,175,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        <div className="mb-14 text-center">
          <p className="section-tag mx-auto mb-4 w-fit">Prototype Demo</p>
          <h2 className="mb-3 font-syne text-4xl font-extrabold text-navy md:text-5xl">See the Dashboard in Action</h2>
          <p className="mx-auto max-w-2xl text-[#5a708d]">
            This sample screen shows what a store owner can understand quickly inside DirectTrade: orders, delivery updates, connected brands, and estimated savings.
          </p>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {METRICS.map((m) => {
            const Icon = m.icon
            return (
              <div
                key={m.label}
                className="rounded-[26px] border border-[#d5dfec] bg-white p-6 shadow-[0_22px_55px_rgba(17,45,78,0.06)]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${m.color} text-white shadow-[0_14px_30px_rgba(59,130,246,0.18)]`}>
                    <Icon size={20} />
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${m.deltaTone}`}>
                    {m.delta}
                  </span>
                </div>
                <p className="mb-2 text-xs uppercase tracking-[0.18em] text-[#607593]">{m.label}</p>
                <p className="font-syne text-3xl font-extrabold text-navy">{m.value}</p>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-[28px] border border-[#d5dfec] bg-white p-6 shadow-[0_22px_55px_rgba(17,45,78,0.06)]">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#607593]">Orders</p>
                <h3 className="text-lg font-semibold text-navy">Recent Activity</h3>
              </div>
              <a href="#cta" className="text-sm font-semibold text-blue hover:underline">Request Access</a>
            </div>
            <div className="divide-y divide-[#edf2f8]">
              {ORDERS.map((o) => (
                <div key={o.id} className="flex items-center justify-between py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-navy">{o.item}</p>
                    <p className="text-xs text-[#607593]">{o.brand}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${o.badge}`}>
                      {o.status}
                    </span>
                    <span className="text-xs text-[#607593]">ETA {o.eta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {INSIGHTS.map((ins) => {
              const Icon = ins.icon
              return (
                <div
                  key={ins.title}
                  className="rounded-[24px] border border-[#d5dfec] bg-white p-5 shadow-[0_20px_50px_rgba(17,45,78,0.06)]"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-600">
                      <Icon size={18} />
                    </div>
                    <p className="font-semibold text-navy">{ins.title}</p>
                  </div>
                  <p className="mb-1 font-syne text-2xl font-extrabold text-navy">{ins.value}</p>
                  <p className="text-sm leading-7 text-[#5a708d]">{ins.detail}</p>
                </div>
              )
            })}

            <div className="rounded-[24px] border border-blue-100 bg-blue-50/70 p-5 text-left shadow-[0_18px_40px_rgba(59,130,246,0.08)]">
              <p className="mb-2 font-semibold text-navy">Want your own data here?</p>
              <p className="mb-4 text-sm leading-7 text-[#5a708d]">
                Join early access and we will share a private sandbox link so you can explore a dashboard experience built for your business.
              </p>
              <a href="#cta" className="inline-flex items-center gap-2 text-sm font-semibold text-blue hover:underline">
                Get Early Access
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
