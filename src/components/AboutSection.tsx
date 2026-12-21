import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { I18N, Lang, SITE } from '../data/portfolioData';

interface AboutSectionProps {
  lang: Lang;
}

function ToolLogo({ tool }: { tool: string }) {
  if (tool === 'Figma') {
    return (
      <svg
        viewBox="0 0 28 28"
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10.5 3.5h3.5v7h-3.5a3.5 3.5 0 0 1 0-7Z" />
        <path d="M14 3.5h3.5a3.5 3.5 0 0 1 0 7H14v-7Z" />
        <path d="M10.5 10.5H14v7h-3.5a3.5 3.5 0 0 1 0-7Z" />
        <circle cx="17.5" cy="14" r="3.5" />
        <path d="M10.5 17.5H14V21a3.5 3.5 0 1 1-3.5-3.5Z" />
      </svg>
    );
  }

  const monogram =
    tool === 'Photoshop'
      ? 'Ps'
      : tool === 'Illustrator'
        ? 'Ai'
        : tool === 'Premiere Pro'
          ? 'Pr'
          : tool.slice(0, 2);

  return (
    <svg
      viewBox="0 0 28 28"
      className="w-7 h-7"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2.25"
        y="2.25"
        width="23.5"
        height="23.5"
        rx="5.5"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <text
        x="14"
        y="18.2"
        textAnchor="middle"
        fill="currentColor"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="Satoshi, system-ui, sans-serif"
        letterSpacing="-0.02em"
      >
        {monogram}
      </text>
    </svg>
  );
}

function AnimatedStat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduced) {
      setDisplayValue(value);
      return;
    }

    const start = performance.now();
    const duration = 1200;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(Math.round(eased * value));
      if (t < 1) rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="py-5 first:pt-0 last:pb-0 flex flex-col items-center text-center"
    >
      <b
        dir="ltr"
        className="block font-semibold leading-none tracking-[-0.04em] text-[#C7FF2E] tabular-nums text-center"
        style={{
          fontFamily: '"Clash Display", sans-serif',
          fontSize: 'clamp(40px, 4.6vw, 68px)',
        }}
      >
        {displayValue}
        {suffix}
      </b>
      <span className="block mt-2 text-[14px] font-normal text-[#C9D0D6]/85 text-center">
        {label}
      </span>
    </div>
  );
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = I18N[lang];
  const isFa = lang === 'fa';

  return (
    <section
      id="about"
      className="pt-6 sm:pt-10 pb-10 sm:pb-14 relative scroll-mt-16"
    >
      <div className="portfolio-container">
        <div className="border-t border-[#6F7780]/25 pt-14 sm:pt-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* About Narrative & Core Toolkit */}
            <div className="lg:col-span-7">
              <span className="mono-label text-[#C7FF2E] inline-block mb-4">
                04 — {t.aboutEyebrow}
              </span>
              <h2
                className={`font-display text-[#F7F7F1] ${
                  isFa
                    ? 'font-extrabold leading-[1.3] tracking-[-0.01em]'
                    : 'font-semibold leading-[1.2] tracking-[-0.02em]'
                }`}
                style={{ fontSize: '32px' }}
              >
                {t.aboutTitle}
              </h2>

              <p className="text-[#C9D0D6] mt-6 mb-8 max-w-[640px] text-[18px] font-normal leading-[1.9]">
                {t.aboutText}
              </p>

              {/* Location Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full glass-surface text-[12px] font-normal text-[#F7F7F1] mb-8">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#C7FF2E] shrink-0"
                />
                <span>{t.aboutBadge}</span>
              </div>

              {/* Core Toolkit with Monochrome Logos Above Tool Names */}
              <div className="pt-7 border-t border-[#6F7780]/30">
                <span className="mono-label text-[#6F7780] block mb-5">
                  {t.aboutTools}
                </span>
                <div className="flex flex-wrap items-center gap-6 sm:gap-9">
                  {SITE.tools.map((tool) => (
                    <div
                      key={tool}
                      className="group flex flex-col items-center gap-2.5 text-[#C9D0D6] hover:text-[#C7FF2E] transition-colors"
                    >
                      <ToolLogo tool={tool} />
                      <span className="text-[13px] font-normal text-[#F7F7F1]/90 group-hover:text-[#C7FF2E] transition-colors">
                        {tool}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Highlights & Electric Lime Stats Column (Centered Content) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-[var(--radius-lg)] glass-surface p-7 sm:p-10 divide-y divide-[#6F7780]/30">
                {SITE.stats.map((stat, idx) => (
                  <AnimatedStat
                    key={idx}
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat[lang]}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
