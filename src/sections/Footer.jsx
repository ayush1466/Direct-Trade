const LINKS = {
  Platform: ['Direct buying', 'Store dashboard', 'Brand dashboard', 'Pricing visibility'],
  Company: ['About DirectTrade', 'Use cases', 'Prototype demo', 'Early access'],
  Support: ['Help center', 'Terms of service', 'Privacy policy', 'Contact'],
}

export function Footer() {
  return (
    <footer className="relative border-t border-[#d5dfec] bg-[#f4f7fb] px-[5%] pb-8 pt-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-14 grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="mb-3 block font-syne text-[1.4rem] font-extrabold tracking-tight text-navy">
              Direct<span className="text-blue">Trade</span>
            </a>
            <p className="max-w-[260px] text-sm leading-7 text-[#5a708d]">
              DirectTrade helps Indian retail stores buy more directly from brands and helps brands manage store demand with less confusion.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#c9d5e5] bg-mist/70 px-3 py-1.5">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-blue" />
              <span className="text-[0.7rem] font-semibold text-navy">Prototype Demo Active</span>
            </div>
          </div>

          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="mb-4 font-syne text-[0.78rem] font-bold uppercase tracking-[1px] text-[#607593]">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[#5a708d] transition-colors duration-200 hover:text-navy"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mb-8 h-px bg-gradient-to-r from-transparent via-[#d5dfec] to-transparent" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-[#607593]">
            (c) {new Date().getFullYear()} DirectTrade Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Twitter', 'LinkedIn', 'Instagram'].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-[#607593] transition-colors duration-200 hover:text-navy"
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
