import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Lang, SITE } from '../data/portfolioData';

interface IntroLoaderProps {
  lang: Lang;
  onComplete: () => void;
}

export function IntroLoader({ lang, onComplete }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduced) {
      setVisible(false);
      onComplete();
      return;
    }

    document.body.classList.add('is-loading');
    const start = performance.now();
    const duration = 1100;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease in-out cubic
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          document.body.classList.remove('is-loading');
          onComplete();
        }, 120);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.classList.remove('is-loading');
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[300] bg-[#0A0A0A] flex flex-col justify-end p-[var(--pad)]"
        >
          <div
            dir="ltr"
            className="text-left font-semibold leading-[0.85] tracking-[-0.04em] tabular-nums text-[#F7F7F1]"
            style={{
              fontFamily: '"Clash Display", sans-serif',
              fontSize: 'clamp(80px, 18vw, 240px)',
            }}
          >
            {progress}%
          </div>
          <div className="h-[1px] bg-[#6F7780]/30 mt-6 overflow-hidden">
            <div
              className="h-full transition-[width] duration-75"
              style={{
                width: `${progress}%`,
                background: 'var(--grad)',
              }}
            />
          </div>
          <div className="mt-4 mono-label text-[#C9D0D6]">
            {SITE.name[lang]}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
