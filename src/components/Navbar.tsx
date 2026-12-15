import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 80) {
        setActiveId('home');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observedMap: Record<string, string> = {
      home: 'home',
      work: 'work',
      'mini-works': 'work',
      about: 'about',
      skills: 'skills',
      certifications: 'skills',
      contact: 'contact',
    };
    const elements = Object.keys(observedMap)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          const mapped = observedMap[visible[0].target.id];
          if (mapped) setActiveId(mapped);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/10 bg-[#101114]/90 backdrop-blur-md'
          : 'border-b border-white/10 bg-[#101114]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Brand & Availability Indicator */}
        <div className="flex items-center gap-4">
          <a
            href="#home"
            className="font-display text-base font-bold tracking-[0.14em] text-[#F4F3EF] transition-colors hover:text-[#8C9CFF]"
          >
            {PORTFOLIO_DATA.profile.brandName}
          </a>

          <span
            className="hidden items-center gap-2 border-l border-white/10 pl-4 font-mono text-[11px] tracking-wider text-[#A5A7B0] sm:inline-flex"
            title={PORTFOLIO_DATA.profile.availability}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#8C9CFF]" aria-hidden="true" />
            <span>AVAILABLE</span>
          </span>
        </div>

        {/* Right: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {PORTFOLIO_DATA.navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 font-display text-sm font-medium tracking-wide transition-colors ${
                  isActive ? 'text-[#F4F3EF]' : 'text-[#A5A7B0] hover:text-[#F4F3EF]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#8C9CFF]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/10 bg-[#17191F] text-[#F4F3EF] transition-colors hover:border-[#8C9CFF]/60 md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#17191F] px-5 py-5 md:hidden"
        >
          <div className="mb-4 flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#A5A7B0]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#8C9CFF]" aria-hidden="true" />
            <span>{PORTFOLIO_DATA.profile.availability.toUpperCase()}</span>
          </div>
          <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {PORTFOLIO_DATA.navigation.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex min-h-[48px] items-center justify-between py-3 font-display text-base transition-colors ${
                      isActive ? 'text-[#8C9CFF]' : 'text-[#F4F3EF] hover:text-[#8C9CFF]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#A5A7B0]">0{idx + 1}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
