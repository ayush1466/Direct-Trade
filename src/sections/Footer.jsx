const LINKS = {
  Platform: ['Direct buying', 'Store dashboard', 'Brand dashboard', 'Pricing visibility'],
  Company: ['About DirectTrade', 'Use cases', 'Prototype demo', 'Early access'],
  Support: ['Help center', 'Terms of service', 'Privacy policy', 'Contact'],
}

export function Footer() {
  return (
    <footer className="relative border-t border-slate-200 bg-white px-[5%] pb-8 pt-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-14 grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="mb-3 block font-syne text-[1.4rem] font-extrabold tracking-tight text-slate-900">
              Direct<span className="text-blue">Trade</span>
            </a>
            <p className="max-w-[260px] text-sm leading-7 text-slate-600">
              DirectTrade helps Indian retail stores buy more directly from brands and helps brands manage store demand with less confusion.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald" />
              <span className="text-[0.7rem] font-semibold text-emerald-700">Prototype Demo Active</span>
            </div>
          </div>

          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="mb-4 font-syne text-[0.78rem] font-bold uppercase tracking-[1px] text-slate-500">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-600 transition-colors duration-200 hover:text-slate-900"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mb-8 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-slate-500">
            (c) {new Date().getFullYear()} DirectTrade Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Twitter', 'LinkedIn', 'Instagram'].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-slate-500 transition-colors duration-200 hover:text-slate-900"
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
