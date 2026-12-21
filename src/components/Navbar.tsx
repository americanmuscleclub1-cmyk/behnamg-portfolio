import { useEffect, useState } from 'react';
import { I18N, Lang, SITE } from '../data/portfolioData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  activeSection: string;
}

export function Navbar({ lang, onToggleLang, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const t = I18N[lang];

  const navLinks = [
    { id: 'work', label: t.navWork, href: '#work' },
    { id: 'services', label: t.navServices, href: '#services' },
    { id: 'process', label: t.navProcess, href: '#process' },
    { id: 'about', label: t.navAbout, href: '#about' },
  ];

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const shouldHide = y > lastY && y > 280 && !mobileOpen;
      setHidden(shouldHide);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 header-glass flex items-center justify-between gap-4 px-[var(--pad)] py-3.5 transition-transform duration-400 ease-out ${
          hidden ? '-translate-y-[115%]' : 'translate-y-0'
        }`}
      >
        {/* Brand Monogram + Name */}
        <a
          href="#top"
          aria-label={SITE.name[lang]}
          className="flex items-center gap-3 font-semibold whitespace-nowrap shrink-0"
        >
          <span
            className="w-10 h-10 rounded-[12px] grid place-items-center text-[#0A0A0A] font-bold text-[15px] tracking-[-0.02em]"
            style={{
              background: '#C7FF2E',
              fontFamily: '"Clash Display", sans-serif',
            }}
          >
            {SITE.mono}
          </span>
          <span className="hidden sm:inline text-[15px] text-[#F7F7F1]">
            {SITE.name[lang]}
          </span>
        </a>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 p-1.5 rounded-full hero-surface"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-[18px] py-2 rounded-full text-sm transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#0A0A0A] bg-[#C7FF2E] font-semibold'
                    : 'text-[#C9D0D6] hover:text-[#F7F7F1] hover:bg-[#C9D0D6]/10'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions: Language Toggle + CTA + Mobile Burger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="flex items-center p-1 rounded-full hero-surface text-xs font-medium"
            style={{ fontFamily: 'var(--f-mono)' }}
          >
            <span
              className={`px-2.5 py-1.5 rounded-full transition-colors duration-200 ${
                lang === 'fa' ? 'bg-[#F7F7F1] text-[#0A0A0A] font-semibold' : 'text-[#6F7780]'
              }`}
            >
              FA
            </span>
            <span
              className={`px-2.5 py-1.5 rounded-full transition-colors duration-200 ${
                lang === 'en' ? 'bg-[#F7F7F1] text-[#0A0A0A] font-semibold' : 'text-[#6F7780]'
              }`}
            >
              EN
            </span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex btn-pill btn-pill--primary btn-pill--sm"
          >
            <span>{t.navCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Menu"
            aria-expanded={mobileOpen}
            className="lg:hidden relative w-11 h-11 rounded-full hero-surface shrink-0"
          >
            <span
              className={`absolute left-[13px] right-[13px] h-[1.5px] bg-[#F7F7F1] transition-all duration-300 ${
                mobileOpen ? 'top-[21px] rotate-45' : 'top-[17px]'
              }`}
            />
            <span
              className={`absolute left-[13px] right-[13px] h-[1.5px] bg-[#F7F7F1] transition-all duration-300 ${
                mobileOpen ? 'top-[21px] -rotate-45' : 'top-[25px]'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#0A0A0A]/96 flex flex-col justify-center gap-3 px-[var(--pad)] transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {[...navLinks, { id: 'contact', label: t.navCta, href: '#contact' }].map(
          (link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={handleLinkClick}
              className="font-display font-bold tracking-tight text-[#F7F7F1] hover:text-[#C7FF2E] transition-colors py-1"
              style={{ fontSize: 'clamp(34px, 9.5vw, 60px)', lineHeight: 1.18 }}
            >
              {link.label}
            </a>
          )
        )}
      </div>
    </>
  );
}
