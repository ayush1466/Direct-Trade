const LINKS = {
  Platform: ['Brand Catalog', 'Retailer Dashboard', 'Pricing', 'Integrations'],
  Company:  ['About Us', 'Blog', 'Press Kit', 'Careers'],
  Support:  ['Help Center', 'Terms of Service', 'Privacy Policy', 'Contact'],
}

export function Footer() {
  return (
    <footer className="relative bg-[#080c14] border-t border-white/[0.06] px-[5%] pt-16 pb-8">
      <div className="max-w-[1180px] mx-auto">

        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="font-syne font-extrabold text-[1.4rem] tracking-tight text-white block mb-3">
              Direct<span className="text-blue">Trade</span>
            </a>
            <p className="text-white/35 text-sm leading-relaxed max-w-[240px]">
              The direct commerce platform connecting small retailers with brands — eliminating the distributor tax on India's retail economy.
            </p>

            {/* Status pill */}
            <div className="inline-flex items-center gap-2 mt-5 px-3 py-1.5 rounded-full bg-emerald/[0.08] border border-emerald/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald pulse-dot" />
              <span className="text-emerald text-[0.7rem] font-semibold">All Systems Operational</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-syne font-bold text-[0.78rem] text-white/60 uppercase tracking-[1px] mb-4">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/35 hover:text-white/80 text-sm transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} DirectTrade Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Twitter', 'LinkedIn', 'Instagram'].map(s => (
              <a
                key={s}
                href="#"
                className="text-white/25 hover:text-white/60 text-xs transition-colors duration-200"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
