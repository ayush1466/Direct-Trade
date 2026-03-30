import { useState } from 'react';
import { CheckCircle2, Sparkles, Crown } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionHeader } from '../components/SectionHeader';

const CONTENT = {
  retailer: {
    label: 'For Retailers',
    accent: 'from-blue to-indigo-500',
    title: 'Recover Your Margin',
    subtitle: 'Designed for shop owners who need better prices, lower MOQs, and reliable supply.',
    bigText: 'Retailers',
    items: [
      'Recover 40–50% lost margins by bypassing distributors.',
      'Order only what you need — starting near ₹2,000 per brand.',
      'GST-compliant invoicing and credits built in.',
      'Grow trust to unlock better pricing and credit lines.',
    ],
  },
  brand: {
    label: 'For Brands',
    accent: 'from-violet to-fuchsia-500',
    title: 'Own Your Distribution',
    subtitle: 'Built for manufacturers who want direct, data-rich retailer relationships.',
    bigText: 'Brands',
    items: [
      'Reach 10,000+ verified retailers instantly.',
      'Set your own pricing tiers, MOQs, and credit terms.',
      'Live analytics on sell-through by city and SKU.',
      'Talk directly with retail buyers — no intermediaries.',
    ],
  },
};

function Pill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-250 backdrop-blur ${
        active
          ? 'bg-white/[0.12] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] border border-white/[0.15]'
          : 'text-white/60 hover:text-white/85 border border-transparent'
      }`}
    >
      {label}
    </button>
  );
}

export function Audience() {
  const [tab, setTab] = useState('retailer');
  const [ref, visible] = useInView();
  const c = CONTENT[tab];

  return (
    <section
      id="audience"
      className="relative py-28 px-[5%] overflow-hidden bg-[#0d1220]"
      ref={ref}
    >
      <div
        className="orb"
        style={{
          width: 640,
          height: 640,
          right: '-160px',
          top: '-80px',
          background: `radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto">
        <div className={`fade-up ${visible ? 'visible' : ''}`}>
          <SectionHeader
            tag="Who It's For"
            title={
              <>
                A Platform Built for <span className="text-blue">Both Sides of Trade</span>
              </>
            }
            subtitle="Switch between views to see how DirectTrade works for retailers and brands."
          />
        </div>

        <div className={`inline-flex gap-2 mt-10 mb-12 fade-up delay-1 ${visible ? 'visible' : ''}`}>
          <Pill label={CONTENT.retailer.label} active={tab === 'retailer'} onClick={() => setTab('retailer')} />
          <Pill label={CONTENT.brand.label} active={tab === 'brand'} onClick={() => setTab('brand')} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* Text list */}
          <div className={`space-y-5 fade-up delay-2 ${visible ? 'visible' : ''}`}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-[0.75rem] uppercase tracking-[0.16em] text-white/70">
              <Sparkles size={14} className="text-blue" />
              {c.label}
            </div>
            <h3 className="font-syne text-3xl md:text-4xl font-extrabold text-white leading-tight">{c.title}</h3>
            <p className="text-white/65 leading-relaxed text-[0.98rem]">{c.subtitle}</p>
            <div className="grid gap-3">
              {c.items.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 bg-white/[0.04] border border-white/[0.08] rounded-2xl px-4 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:border-white/[0.14] hover:-translate-y-[2px] transition-all duration-200"
                >
                  <CheckCircle2 className="text-emerald mt-0.5" size={18} />
                  <span className="text-white/75 text-sm leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual card */}
          <div
            className={`relative rounded-3xl border border-white/[0.1] bg-gradient-to-br ${c.accent} overflow-hidden min-h-[360px] fade-up delay-3 ${
              visible ? 'visible' : ''
            } shadow-[0_25px_60px_rgba(0,0,0,0.35)]`}
          >
            {/* Background photography layer */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  tab === 'retailer'
                    ? "url('https://images.unsplash.com/photo-1506617420156-8e4536971650?auto=format&fit=crop&w=1600&q=80')"
                    : "url('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.35,
                filter: 'saturate(1.05)',
              }}
            />
            {/* Gradient + light bloom */}
            <div className="absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_30%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.18),transparent_32%),radial-gradient(circle_at_60%_80%,rgba(255,255,255,0.12),transparent_35%)] mix-blend-screen" />
            <div className="relative h-full w-full grid place-items-center px-10 text-center">
              <div className="space-y-3">
                <p className="text-white/70 text-sm uppercase tracking-[0.2em]">{c.label}</p>
                <p className="font-syne font-black text-5xl text-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
                  {c.bigText}
                </p>
                <p className="text-white/80 text-sm leading-relaxed max-w-[360px] mx-auto">
                  Built to feel premium and intentional — the same experience for both sides of the marketplace.
                </p>
              </div>
            </div>
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/[0.14] backdrop-blur" />
            <div className="absolute bottom-5 left-5 w-16 h-16 rounded-full border border-white/[0.12] backdrop-blur" />
            <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/85 text-xs">
              <Crown size={14} /> Premium Experience
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
