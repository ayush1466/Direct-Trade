import { useState, useEffect } from 'react';
import { Button } from '../components/Button';

/**
 * Navbar — glassy top navigation with crisp hover/focus states.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Problem', href: '#problem' },
    { label: 'How It Works', href: '#howitworks' },
    { label: 'Features', href: '#features' },
    { label: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 px-[5%] h-[72px]
        flex items-center justify-between
        border-b border-white/[0.06]
        transition-all duration-300
        ${scrolled ? 'bg-[#060912]/95 backdrop-blur-2xl shadow-[0_8px_40px_rgba(0,0,0,0.35)]' : 'bg-[#060912]/70 backdrop-blur-xl'}
      `}
    >
      <a href="#" className="font-syne font-extrabold text-[1.3rem] tracking-tight text-white">
        Direct<span className="text-blue">Trade</span>
      </a>

      <div className="hidden md:flex items-center gap-6">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="relative text-white/55 hover:text-white text-sm font-semibold tracking-tight transition-colors duration-200 group"
          >
            {l.label}
            <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-gradient-to-r from-blue to-cyan rounded-full transition-transform duration-200 group-hover:scale-x-100" />
          </a>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-3">
        <Button variant="ghost" onClick={() => alert('Supabase Auth coming soon!')}>
          Sign In
        </Button>
        <Button variant="primary" as="a" href="#cta" className="text-sm !px-5 !py-2.5">
          Get Early Access
        </Button>
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-0.5 bg-white/80 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`block w-6 h-0.5 bg-white/80 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-6 h-0.5 bg-white/80 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0d1220]/98 backdrop-blur-2xl border-b border-white/08 py-6 px-[5%] flex flex-col gap-4 md:hidden">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/70 hover:text-white font-medium py-1"
            >
              {l.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" className="flex-1 justify-center">
              Sign In
            </Button>
            <Button variant="primary" as="a" href="#cta" className="flex-1 justify-center text-sm">
              Early Access
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
