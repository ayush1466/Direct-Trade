const BRANDS = [
  'Figaro Foods', 'Himalaya Wellness', 'Patanjali', 'Amul Direct',
  'Paper Boat', 'Mamaearth', 'Wow Skin Science', 'Dettol Direct',
  'Lifebuoy', 'Dabur Naturals', 'ITC Foods', 'Bikaji Snacks',
]

export function BrandTicker() {
  const items = [...BRANDS, ...BRANDS]

  return (
    <div className="relative overflow-hidden border-y border-slate-200 bg-[#f8f5ef] py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#f8f5ef] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#f8f5ef] to-transparent z-10" />

      <div className="ticker-track px-10">
        {items.map((brand, i) => (
          <div
            key={i}
            className="inline-flex items-center gap-3 text-slate-500 text-sm font-semibold tracking-tight shrink-0"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue to-cyan shrink-0 shadow-[0_0_0_4px_rgba(59,140,248,0.08)]" />
            {brand}
          </div>
        ))}
      </div>
    </div>
  )
}
