import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CategoryId, I18N, Lang, SITE } from './data/portfolioData';
import { IntroLoader } from './components/IntroLoader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioGallery } from './components/PortfolioGallery';
import { ServicesAndProcess } from './components/ServicesAndProcess';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { CaseStudyModal } from './components/CaseStudyModal';

const OBSERVED_SECTIONS = ['work', 'services', 'process', 'about'];

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('lang');
      return saved === 'en' ? 'en' : 'fa';
    } catch {
      return 'fa';
    }
  });
  const [filter, setFilter] = useState<CategoryId>('all');
  const [openProjectIndex, setOpenProjectIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>('work');
  const [loaderDone, setLoaderDone] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Sync document language, direction, and page title
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title = `${SITE.name[lang]} — ${I18N[lang].heroEyebrow}`;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // ignore storage quota/privacy mode errors
    }
  }, [lang]);

  // Active nav link highlight via IntersectionObserver
  useEffect(() => {
    const els = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const copyText = useCallback(
    async (value: string, successMsg: string) => {
      try {
        await navigator.clipboard.writeText(value);
        showToast(successMsg);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(successMsg);
      }
    },
    [showToast]
  );

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'fa' ? 'en' : 'fa'));
  }, []);

  const handleCopyEmail = useCallback(() => {
    copyText(SITE.email, I18N[lang].contactCopied);
  }, [copyText, lang]);

  const handleCopyPhone = useCallback(() => {
    copyText(SITE.phone, I18N[lang].contactPhoneCopied);
  }, [copyText, lang]);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative">
        <IntroLoader lang={lang} onComplete={handleLoaderComplete} />

        {/* Ambient Aurora & Subtle Grain */}
        <div className="aurora" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="grain-overlay" aria-hidden="true" />

        <CustomCursor lang={lang} />

        <Navbar
          lang={lang}
          onToggleLang={handleToggleLang}
          activeSection={activeSection}
        />

        <main id="top" className="relative z-10">
          <HeroSection lang={lang} ready={loaderDone} />

          <PortfolioGallery
            lang={lang}
            filter={filter}
            onFilterChange={setFilter}
            onOpenProject={setOpenProjectIndex}
          />

          <ServicesAndProcess lang={lang} />

          <AboutSection lang={lang} />

          <ContactFooter
            lang={lang}
            onCopyEmail={handleCopyEmail}
            onCopyPhone={handleCopyPhone}
          />
        </main>

        <CaseStudyModal
          projectIndex={openProjectIndex}
          lang={lang}
          onClose={() => setOpenProjectIndex(null)}
          onOpenProject={setOpenProjectIndex}
        />

        {/* Toast Notification */}
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-7 left-1/2 -translate-x-1/2 z-[250] px-6 py-3.5 rounded-full glass-surface border-[#C7FF2E]/40 mono-label text-[#F7F7F1] shadow-2xl"
            >
              {toastMsg}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
