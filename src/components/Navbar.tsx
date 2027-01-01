import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#metodologi', label: 'Metodologi' },
  { href: '#tentang', label: 'Tentang' },
];

export function Navbar({ onRequestQuote }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleQuoteClick = () => {
    setMobileOpen(false);
    onRequestQuote();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 border-b ${
        isScrolled || mobileOpen
          ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-slate-200 text-[#0F172A]'
          : 'bg-[#09101D]/65 backdrop-blur-sm border-white/10 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#beranda"
          onClick={handleLinkClick}
          className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:rounded"
        >
          Nusantara Konstruksi
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 ${
                isScrolled
                  ? 'text-slate-600 hover:text-[#0F172A] hover:border-[#0F172A]'
                  : 'text-slate-200 hover:text-white hover:border-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleQuoteClick}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
              isScrolled
                ? 'bg-[#0F172A] text-white hover:bg-[#B45309]'
                : 'bg-[#B45309] text-white hover:bg-[#92400E]'
            }`}
          >
            Ajukan Penawaran
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm cursor-pointer transition-colors ${
              isScrolled || mobileOpen
                ? 'text-[#0F172A] hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden bg-white border-t border-slate-200 px-5 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="flex items-center min-h-[44px] text-base font-medium text-slate-700 hover:text-[#0F172A] border-b border-slate-100 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={handleQuoteClick}
              className="w-full min-h-[44px] bg-[#0F172A] text-white text-sm font-semibold rounded-sm hover:bg-[#B45309] transition-colors cursor-pointer"
            >
              Ajukan Penawaran
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
