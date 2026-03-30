/**
 * BrandTicker — infinitely scrolling strip of verified brand names.
 * Uses CSS animation for buttery-smooth performance.
 */
const BRANDS = [
  'Figaro Foods', 'Himalaya Wellness', 'Patanjali', 'Amul Direct',
  'Paper Boat', 'Mamaearth', 'Wow Skin Science', 'Dettol Direct',
  'Lifebuoy', 'Dabur Naturals', 'ITC Foods', 'Bikaji Snacks',
]

export function BrandTicker() {
  // Double the array so the animation loops seamlessly
  const items = [...BRANDS, ...BRANDS]

  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-[#0b101d] py-4">
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0b101d] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0b101d] to-transparent z-10" />

      <div className="ticker-track px-10">
        {items.map((brand, i) => (
          <div
            key={i}
            className="inline-flex items-center gap-3 text-white/40 text-sm font-semibold tracking-tight shrink-0"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue to-cyan shrink-0 shadow-[0_0_0_4px_rgba(59,140,248,0.08)]" />
            {brand}
          </div>
        ))}
      </div>
    </div>
  )
}
