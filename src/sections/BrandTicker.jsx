const BRANDS = [
  'Figaro Foods', 'Himalaya Wellness', 'Patanjali', 'Amul Direct',
  'Paper Boat', 'Mamaearth', 'Wow Skin Science', 'Dettol Direct',
  'Lifebuoy', 'Dabur Naturals', 'ITC Foods', 'Bikaji Snacks',
]

export function BrandTicker() {
  const items = [...BRANDS, ...BRANDS]

  return (
    <div className="relative overflow-hidden border-y border-[#d7dfeb] bg-paper/80 py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-paper to-transparent" />

      <div className="ticker-track px-10">
        {items.map((brand, i) => (
          <div
            key={i}
            className="inline-flex shrink-0 items-center gap-3 text-sm font-semibold tracking-tight text-[#4b607d]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue to-navy shadow-[0_0_0_4px_rgba(63,114,175,0.08)]" />
            {brand}
          </div>
        ))}
      </div>
    </div>
  )
}
