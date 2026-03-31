import { useEffect, useState } from 'react'
import { Button } from '../components/Button'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Why Stores Need This', href: '#problem' },
    { label: 'How It Works', href: '#howitworks' },
    { label: 'What You Get', href: '#features' },
    { label: 'For Retailers & Brands', href: '#audience' },
  ]

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 px-[5%] h-[72px]
        flex items-center justify-between
        border-b border-slate-200/80
        transition-all duration-300
        ${scrolled ? 'bg-white/92 backdrop-blur-2xl shadow-[0_8px_40px_rgba(15,23,42,0.08)]' : 'bg-white/78 backdrop-blur-xl'}
      `}
    >
      <a href="#" className="font-syne font-extrabold text-[1.3rem] tracking-tight text-slate-900">
        Direct<span className="text-blue">Trade</span>
      </a>

      <div className="hidden md:flex items-center gap-6">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="relative text-slate-500 hover:text-slate-900 text-sm font-semibold tracking-tight transition-colors duration-200 group"
          >
            {link.label}
            <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-gradient-to-r from-blue to-cyan rounded-full transition-transform duration-200 group-hover:scale-x-100" />
          </a>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-3">
        <Button variant="ghost" as="a" href="/dashboard">
          Sign In
        </Button>
        <Button variant="primary" as="a" href="#cta" className="text-sm !px-5 !py-2.5">
          Get Early Access
        </Button>
      </div>

      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-0.5 bg-slate-700 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`block w-6 h-0.5 bg-slate-700 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-6 h-0.5 bg-slate-700 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white/98 backdrop-blur-2xl border-b border-slate-200 py-6 px-[5%] flex flex-col gap-4 md:hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-slate-600 hover:text-slate-900 font-medium py-1"
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" as="a" href="/dashboard" className="flex-1 justify-center">
              Sign In
            </Button>
            <Button variant="primary" as="a" href="#cta" className="flex-1 justify-center text-sm">
              Early Access
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
