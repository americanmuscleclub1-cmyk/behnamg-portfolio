import { MouseEvent } from 'react';
import { motion } from 'motion/react';
import { I18N, Lang, PROCESS, SERVICES } from '../data/portfolioData';

interface ServicesAndProcessProps {
  lang: Lang;
}

export function ServicesAndProcess({ lang }: ServicesAndProcessProps) {
  const t = I18N[lang];
  const isFa = lang === 'fa';

  const handleSpotlightMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <>
      {/* 02 — SERVICES */}
      <section
        id="services"
        className="pt-6 sm:pt-10 pb-10 sm:pb-14 relative scroll-mt-16"
      >
        <div className="portfolio-container">
          <div className="border-t border-[#6F7780]/25 pt-14 sm:pt-18">
          <div className="flex flex-wrap items-end justify-between gap-8 mb-10 sm:mb-12">
            <div>
              <span className="mono-label text-[#C7FF2E] inline-block mb-4">
                02 — {t.servicesEyebrow}
              </span>
              <h2
                className={`font-display text-[#F7F7F1] ${
                  isFa
                    ? 'font-extrabold leading-[1.3] tracking-[-0.01em]'
                    : 'font-semibold leading-[1.2] tracking-[-0.02em]'
                }`}
                style={{ fontSize: '32px' }}
              >
                {t.servicesTitle}
              </h2>
            </div>
            <p className="max-w-[440px] text-[#C9D0D6] text-[18px] font-normal leading-relaxed">
              {t.servicesLead}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {SERVICES.map((service, idx) => {
              const content = service[lang];
              return (
                <motion.article
                  key={idx}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseMove={handleSpotlightMove}
                  className="service-card glass-surface p-7 sm:p-10 min-h-[380px] lg:min-h-[440px] flex flex-col"
                >
                  <div className="relative z-10 flex items-start mb-auto">
                    <span className="text-[#C7FF2E] select-none" aria-hidden="true">
                      {service.icon === 'circle' && (
                        <svg
                          viewBox="0 0 36 36"
                          className="w-9 h-9"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                        >
                          <circle cx="18" cy="18" r="13.5" />
                        </svg>
                      )}
                      {service.icon === 'square' && (
                        <svg
                          viewBox="0 0 36 36"
                          className="w-9 h-9"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                        >
                          <rect x="5" y="5" width="26" height="26" rx="2" />
                        </svg>
                      )}
                      {service.icon === 'triangle' && (
                        <svg
                          viewBox="0 0 36 36"
                          className="w-9 h-9"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinejoin="round"
                        >
                          <polygon points="18,4.5 32,30.5 4,30.5" />
                        </svg>
                      )}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3
                      className={`font-display text-[#C7FF2E] mt-10 mb-3 ${
                        isFa
                          ? 'font-extrabold'
                          : 'font-semibold tracking-[-0.02em]'
                      }`}
                      style={{
                        fontSize: '28px',
                        lineHeight: 1.35,
                      }}
                    >
                      {content.title}
                    </h3>
                    <p className="text-[#C9D0D6]/85 text-[18px] font-normal leading-relaxed">
                      {content.text}
                    </p>

                    <ul className="mt-7 border-t border-[#6F7780]/30">
                      {content.items.map((item) => (
                        <li
                          key={item}
                          className="group/item flex items-center justify-between py-3 border-b border-[#6F7780]/30 text-[15px] text-[#F7F7F1]/90"
                        >
                          <span>{item}</span>
                          <span
                            aria-hidden="true"
                            className="text-[#6F7780] group-hover/item:text-[#C7FF2E] transition-transform duration-200 group-hover/item:-translate-y-0.5"
                          >
                            {isFa ? '↖' : '↗'}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
        </div>
      </section>

      {/* 03 — PROCESS */}
      <section
        id="process"
        className="pt-6 sm:pt-10 pb-10 sm:pb-14 relative scroll-mt-16"
      >
        <div className="portfolio-container">
          <div className="border-t border-[#6F7780]/25 pt-14 sm:pt-18">
          <div className="mb-10 sm:mb-12">
            <span className="mono-label text-[#C7FF2E] inline-block mb-4">
              03 — {t.processEyebrow}
            </span>
            <h2
              className={`font-display text-[#F7F7F1] ${
                isFa
                  ? 'font-extrabold leading-[1.3] tracking-[-0.01em]'
                  : 'font-semibold leading-[1.2] tracking-[-0.02em]'
              }`}
              style={{ fontSize: '32px' }}
            >
              {t.processTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#6F7780]/35 gap-y-10">
            {PROCESS.map((step, idx) => {
              const [stepTitle, stepDesc] = step[lang];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative pt-9 pe-7"
                >
                  {/* Animated Electric Lime Top Accent Line */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.1 + idx * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`absolute -top-[1px] inset-x-0 h-[1px] ${
                      isFa ? 'origin-right' : 'origin-left'
                    }`}
                    style={{ background: 'var(--grad)' }}
                  />

                  <div
                    className="font-semibold leading-none tracking-[-0.04em] tabular-nums select-none text-[#C7FF2E]"
                    style={{
                      fontFamily: '"Clash Display", sans-serif',
                      fontSize: 'clamp(52px, 5.5vw, 90px)',
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <h3
                    className={`font-display text-[#F7F7F1] mt-6 mb-2.5 ${
                      isFa ? 'font-extrabold' : 'font-semibold'
                    }`}
                    style={{ fontSize: '28px', lineHeight: 1.35 }}
                  >
                    {stepTitle}
                  </h3>
                  <p className="text-[#C9D0D6]/85 text-[18px] font-normal leading-relaxed max-w-[290px]">
                    {stepDesc}
                  </p>
                </motion.div>
              );
            })}
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
