import { useMemo } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';
import { I18N, Lang, SITE } from '../data/portfolioData';

interface HeroSectionProps {
  lang: Lang;
  ready: boolean;
}

export function HeroSection({ lang, ready }: HeroSectionProps) {
  const t = I18N[lang];
  const isFa = lang === 'fa';

  const lines = [
    { text: t.heroL1, variant: 'solid' as const },
    { text: t.heroL2, variant: 'outline' as const },
  ];

  // Repeat 4x per group (28 items = even count, >2600px wide) so 2 identical groups loop with zero seam
  const marqueeGroupItems = useMemo(
    () => [...t.marquee, ...t.marquee, ...t.marquee, ...t.marquee],
    [t.marquee]
  );

  const heroSpecs = isFa
    ? [
        { code: '01', label: 'طراحی رابط و تجربه کاربری' },
        { code: '02', label: 'پروداکت و دیزاین سیستم' },
        { code: '03', label: 'هویت بصری و گرافیک' },
      ]
    : [
        { code: '01', label: 'UI/UX Design' },
        { code: '02', label: 'Product & Systems' },
        { code: '03', label: 'Brand & Visuals' },
      ];

  return (
    <>
      <section
        id="hero"
        className="relative min-h-[82svh] sm:min-h-[86svh] flex flex-col justify-center pt-24 pb-16 sm:pt-28 lg:pt-36 sm:pb-20 overflow-hidden"
      >
        {/* Subtle Precision Design-Canvas Grid Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(201, 208, 214, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 208, 214, 0.045) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage:
              'radial-gradient(ellipse 80% 70% at 50% 48%, #000 30%, transparent 82%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 70% at 50% 48%, #000 30%, transparent 82%)',
          }}
        />

        <div className="portfolio-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Text Column (Below portrait on mobile, Right side on desktop RTL) */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              {/* Meta row */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6"
              >
                <span className="inline-flex items-center gap-2.5 text-[12px] font-normal text-[#F7F7F1]">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span
                      aria-hidden="true"
                      className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C7FF2E] opacity-55"
                    />
                    <span
                      aria-hidden="true"
                      className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C7FF2E]"
                    />
                  </span>
                  <span>{t.heroAvailable}</span>
                </span>
              </motion.div>

              {/* Hero Display Headline — Line 1: 56px Solid Clash Display, Line 2: Smaller Crisp Hollow Satoshi */}
              <h1 className="max-w-[780px] leading-[1.2]">
                {lines.map((line, index) => {
                  const isOutline = line.variant === 'outline';
                  return (
                    <span
                      key={`${lang}-${index}`}
                      className={`block overflow-hidden pb-[0.08em] ${
                        isOutline ? 'mt-1.5' : ''
                      }`}
                    >
                      <motion.span
                        dir="ltr"
                        initial={{ y: '115%', opacity: 0 }}
                        animate={
                          ready
                            ? { y: '0%', opacity: 1 }
                            : { y: '115%', opacity: 0 }
                        }
                        transition={{
                          duration: 0.85,
                          delay: 0.06 + index * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`inline-block font-semibold tracking-[0.045em] ${
                          isOutline
                            ? 'text-transparent text-[26px] sm:text-[34px] md:text-[42px]'
                            : 'text-[#F7F7F1] text-[36px] sm:text-[48px] md:text-[56px]'
                        }`}
                        style={{
                          fontFamily: '"Clash Display", sans-serif',
                          wordSpacing: '0.08em',
                          ...(isOutline
                            ? {
                                WebkitTextStroke: '0.5px #F7F7F1',
                                paintOrder: 'stroke fill',
                              }
                            : {}),
                        }}
                      >
                        {line.text}
                      </motion.span>
                    </span>
                  );
                })}
              </h1>

              {/* Description + Primary Electric Lime CTA stacked beneath */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{
                  duration: 0.75,
                  delay: 0.26,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-7 sm:mt-8 flex flex-col items-start gap-7"
              >
                <p className="max-w-[540px] text-[#C9D0D6] text-[18px] font-normal leading-[1.85]">
                  {t.heroLead}
                </p>

                <a
                  href="#work"
                  className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#C7FF2E] text-[#0A0A0A] font-bold text-[15px] shadow-[0_18px_42px_-14px_rgba(199,255,46,0.6)] hover:bg-[#d6ff66] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  <span>{t.heroCta1}</span>
                  <ArrowDown
                    className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>

              {/* Editorial Discipline Hairline Strip */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{
                  duration: 0.75,
                  delay: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-10 sm:mt-12 pt-6 border-t border-[#6F7780]/25 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[600px]"
              >
                {heroSpecs.map((spec) => (
                  <div
                    key={spec.code}
                    className="flex items-center gap-2.5 text-[12px] font-normal"
                  >
                    <span
                      className="text-[#C7FF2E] font-semibold tabular-nums"
                      style={{ fontFamily: 'var(--f-mono)' }}
                    >
                      {spec.code}
                    </span>
                    <span className="text-[#C9D0D6]/85">{spec.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Portrait Column (Above headline on mobile, Left side on desktop RTL — Horizontally Mirrored) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={
                ready
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.95, y: 20 }
              }
              transition={{
                duration: 1,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-5 order-1 lg:order-2 relative flex items-center justify-center pointer-events-none select-none"
            >
              {/* Soft Breathing Ambient Electric Lime Glow */}
              <motion.div
                aria-hidden="true"
                animate={{
                  scale: [0.96, 1.05, 0.96],
                  opacity: [0.22, 0.34, 0.22],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute inset-6 rounded-full blur-[76px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(199, 255, 46, 0.32) 0%, rgba(201, 208, 214, 0.1) 48%, transparent 72%)',
                }}
              />

              {/* Horizontally Flipped Portrait with Subtle Smooth Breathing Motion */}
              <motion.div
                animate={{
                  y: [0, -7, 0],
                }}
                transition={{
                  duration: 7.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative z-10 w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[430px] will-change-transform"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, #000 84%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, #000 84%, transparent 100%)',
                }}
              >
                <img
                  src={SITE.portrait}
                  alt={SITE.name[lang]}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-full h-auto object-contain -scale-x-100 drop-shadow-[0_28px_60px_rgba(0,0,0,0.75)]"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Vertical Scroll Cue (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden xl:flex flex-col items-center gap-3 absolute bottom-8 inset-inline-end-[var(--pad)] z-10 text-[#C9D0D6]"
          style={{ writingMode: 'vertical-rl' }}
        >
          <span className="mono-label">{t.heroScroll}</span>
          <i className="scroll-cue-line block" />
        </div>
      </section>

      {/* Truly Seamless Infinite Marquee Loop (Two Identical Full-Width Groups) */}
      <section className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((groupIdx) => (
            <div key={`${lang}-group-${groupIdx}`} className="marquee-group">
              {marqueeGroupItems.map((item, idx) => (
                <span
                  key={`${lang}-${groupIdx}-${idx}`}
                  className="marquee-item"
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
