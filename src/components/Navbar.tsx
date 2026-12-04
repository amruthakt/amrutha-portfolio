import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#070B16]/90 backdrop-blur-md border-b border-slate-800/80'
          : 'bg-[#070B16]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="font-display text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-md px-1 -ml-1"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-violet-400 after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA on desktop + Mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#resume"
            className="hidden md:inline-flex items-center justify-center rounded-lg btn-primary-gradient px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B16]"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 text-slate-200 hover:border-violet-400/40 hover:text-white transition-colors min-h-[44px] min-w-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-800/80 bg-[#0A1020]/95 backdrop-blur-md px-4 py-4"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#home"
              onClick={handleNavClick}
              className="rounded-lg px-3 py-3 text-base font-medium text-slate-200 hover:bg-slate-800/60 hover:text-white transition-colors min-h-[44px] flex items-center"
            >
              Home
            </a>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="rounded-lg px-3 py-3 text-base font-medium text-slate-200 hover:bg-slate-800/60 hover:text-white transition-colors min-h-[44px] flex items-center"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#certifications"
              onClick={handleNavClick}
              className="rounded-lg px-3 py-3 text-base font-medium text-slate-200 hover:bg-slate-800/60 hover:text-white transition-colors min-h-[44px] flex items-center"
            >
              Certifications
            </a>
            <div className="pt-2 mt-2 border-t border-slate-800/80">
              <a
                href="#resume"
                onClick={handleNavClick}
                className="flex w-full items-center justify-center rounded-lg btn-primary-gradient px-4 py-3 text-base font-semibold text-white min-h-[44px]"
              >
                Resume
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
