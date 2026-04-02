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
        border-b border-[#d7dfeb]
        transition-all duration-300
        ${scrolled ? 'bg-paper/92 backdrop-blur-2xl shadow-[0_8px_40px_rgba(17,45,78,0.08)]' : 'bg-paper/80 backdrop-blur-xl'}
      `}
    >
      <a href="#" className="font-syne text-[1.3rem] font-extrabold tracking-tight text-navy">
        Direct<span className="text-blue">Trade</span>
      </a>

      <div className="hidden md:flex items-center gap-6">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="group relative text-sm font-semibold tracking-tight text-[#607593] transition-colors duration-200 hover:text-navy"
          >
            {link.label}
            <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 rounded-full bg-gradient-to-r from-blue to-navy transition-transform duration-200 group-hover:scale-x-100" />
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
        <span className={`block h-0.5 w-6 bg-navy transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`block h-0.5 w-6 bg-navy transition-all ${menuOpen ? 'opacity-0' : ''}`} />
        <span className={`block h-0.5 w-6 bg-navy transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {menuOpen && (
        <div className="absolute top-full left-0 right-0 flex flex-col gap-4 border-b border-[#d7dfeb] bg-paper/98 px-[5%] py-6 backdrop-blur-2xl md:hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-1 font-medium text-[#607593] hover:text-navy"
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
