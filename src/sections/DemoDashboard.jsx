import { TrendingUp, PackageCheck, Store, BarChart3, Clock3 } from 'lucide-react';

const METRICS = [
  { label: 'Margin Recovered', value: '₹1,24,800', delta: '+42%', color: 'from-emerald to-cyan', icon: TrendingUp },
  { label: 'Orders This Month', value: '247', delta: '+18%', color: 'from-blue to-indigo-500', icon: PackageCheck },
  { label: 'Brands Connected', value: '38', delta: '+6', color: 'from-violet to-fuchsia-500', icon: Store },
];

const ORDERS = [
  { id: '#DT-1048', item: 'Olive Oil 5L x 24', brand: 'Figaro Foods', status: 'Delivered', eta: 'Today', badge: 'bg-emerald/15 text-emerald' },
  { id: '#DT-1047', item: 'Shampoo Bulk Pack', brand: 'Dove Direct', status: 'In Transit', eta: '4h', badge: 'bg-blue/15 text-blue' },
  { id: '#DT-1046', item: 'Basmati Rice 25 kg', brand: 'India Gate', status: 'Picking', eta: '6h', badge: 'bg-gold/15 text-gold' },
  { id: '#DT-1045', item: 'Floor Cleaner 5L', brand: 'Lizol', status: 'Delivered', eta: 'Yesterday', badge: 'bg-emerald/15 text-emerald' },
];

const INSIGHTS = [
  { title: 'Fastest SLA', value: '26 min', detail: 'Avg brand confirmation time this week', icon: Clock3 },
  { title: 'Top Savings', value: '₹9,200', detail: 'Saved on hygiene category this month', icon: BarChart3 },
];

export function DemoDashboard() {
  return (
    <section
      id="demo-dashboard"
      className="relative py-28 px-[5%] bg-gradient-to-b from-[#080c14] via-[#0a101c] to-[#080c14] overflow-hidden"
    >
      <div
        className="orb"
        style={{
          width: 640,
          height: 640,
          right: '-140px',
          top: '-120px',
          background: 'radial-gradient(circle, rgba(59,140,248,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto">
        <div className="text-center mb-14">
          <p className="section-tag mx-auto w-fit mb-4">Live Demo</p>
          <h2 className="font-syne font-extrabold text-4xl md:text-5xl text-white mb-3">Retailer Dashboard Preview</h2>
          <p className="text-white/55 max-w-2xl mx-auto">
            Explore how orders, margin recovery, and brand performance look once you're inside DirectTrade.
            This demo uses sample data â€” no login required.
          </p>
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {METRICS.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.label}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.35)]"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className={`h-11 w-11 grid place-items-center rounded-xl bg-gradient-to-br ${m.color} text-white`}>
                    <Icon size={20} />
                  </div>
                  <span className="text-xs font-semibold text-emerald px-3 py-1 rounded-full bg-emerald/10 border border-emerald/20">
                    {m.delta}
                  </span>
                </div>
                <p className="text-white/50 text-xs uppercase tracking-[0.18em] mb-2">{m.label}</p>
                <p className="text-white font-syne text-3xl font-extrabold">{m.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Orders table */}
          <div className="lg:col-span-2 rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-white/40 uppercase tracking-[0.18em]">Pipeline</p>
                <h3 className="text-white font-semibold text-lg">Recent Orders</h3>
              </div>
              <a href="#cta" className="text-blue text-sm font-semibold hover:underline">Request Access</a>
            </div>
            <div className="divide-y divide-white/5">
              {ORDERS.map((o) => (
                <div key={o.id} className="flex items-center justify-between py-3">
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm">{o.item}</p>
                    <p className="text-white/40 text-xs">{o.brand}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border border-white/[0.08] ${o.badge}`}>
                      {o.status}
                    </span>
                    <span className="text-white/35 text-xs">ETA {o.eta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insights */}
          <div className="space-y-4">
            {INSIGHTS.map((ins) => {
              const Icon = ins.icon;
              return (
                <div
                  key={ins.title}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.35)]"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-9 w-9 rounded-lg bg-white/[0.06] grid place-items-center text-white/70">
                      <Icon size={18} />
                    </div>
                    <p className="text-white font-semibold">{ins.title}</p>
                  </div>
                  <p className="text-2xl font-syne font-extrabold text-white mb-1">{ins.value}</p>
                  <p className="text-white/50 text-sm leading-relaxed">{ins.detail}</p>
                </div>
              );
            })}

            <div className="rounded-2xl border border-blue/20 bg-blue/5 p-5 text-left">
              <p className="text-white font-semibold mb-2">Want your own data here?</p>
              <p className="text-white/55 text-sm mb-4">
                Submit your Gmail in Early Access and we'll activate a private sandbox link for your store.
              </p>
              <a href="#cta" className="inline-flex items-center gap-2 text-sm font-semibold text-blue hover:underline">
                Submit Gmail & Get Link
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
