import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Copy, Mail, Phone } from 'lucide-react';
import { I18N, Lang, SITE } from '../data/portfolioData';

interface ContactFooterProps {
  lang: Lang;
  onCopyEmail: () => void;
  onCopyPhone: () => void;
}

export function ContactFooter({
  lang,
  onCopyEmail,
  onCopyPhone,
}: ContactFooterProps) {
  const t = I18N[lang];
  const isFa = lang === 'fa';
  const [clock, setClock] = useState('');
  const year = new Date().getFullYear();

  useEffect(() => {
    const updateClock = () => {
      try {
        setClock(
          new Date().toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Asia/Tehran',
          })
        );
      } catch {
        setClock(
          new Date().toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
          })
        );
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      {/* Section 05 — Attached seamlessly as continuation of Section 04 */}
      <section
        id="contact"
        className="pt-6 sm:pt-10 pb-16 sm:pb-24 overflow-hidden relative scroll-mt-24"
      >
        <div className="portfolio-container">
          <div className="border-t border-[#6F7780]/25 pt-14 sm:pt-18">
            <span className="mono-label text-[#C7FF2E] inline-block mb-6">
              05 — {t.contactEyebrow}
            </span>

            {/* Inverted Dark Architectural Statement Card with Electric Lime Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[#0A0A0A] border border-[#C7FF2E]/25 text-[#F7F7F1] p-5 sm:p-11 lg:p-14 shadow-[0_32px_90px_-34px_rgba(0,0,0,0.85)]"
            >
              {/* Subtle Architectural Grid Pattern inside Dark Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    'linear-gradient(#C7FF2E 1px, transparent 1px), linear-gradient(90deg, #C7FF2E 1px, transparent 1px)',
                  backgroundSize: '44px 44px',
                  maskImage:
                    'radial-gradient(ellipse 90% 85% at 25% 50%, #000 25%, transparent 85%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 90% 85% at 25% 50%, #000 25%, transparent 85%)',
                }}
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Editorial Statement Column */}
                <div className="lg:col-span-6 text-start">
                  <h2
                    className={`font-display text-[#F7F7F1] ${
                      isFa
                        ? 'font-black leading-[1.35] tracking-[-0.01em]'
                        : 'font-bold leading-[1.2] tracking-[-0.025em]'
                    }`}
                    style={{ fontSize: '32px' }}
                  >
                    {t.contactL1}
                  </h2>

                  <p className="mt-4 text-[#C9D0D6] text-[18px] font-normal leading-[1.8] max-w-[520px]">
                    {t.contactLead}
                  </p>

                  {/* Social Links (Electric Lime Buttons) */}
                  <div className="mt-7 pt-6 border-t border-[#6F7780]/25 flex flex-wrap items-center gap-2.5">
                    {SITE.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#C7FF2E] text-[14px] font-semibold text-[#0A0A0A] hover:bg-[#d6ff66] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>

                {/* High-Contrast Electric Lime Direct Contact Buttons Column (Mobile-Optimized Full Display) */}
                <div className="lg:col-span-6 flex flex-col gap-3.5 sm:gap-4">
                  {/* Email Action Card */}
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    data-cursor="copy"
                    className="group w-full rounded-[20px] sm:rounded-[22px] bg-[#C7FF2E] text-[#0A0A0A] border border-[#C7FF2E] hover:bg-[#d6ff66] hover:scale-[1.01] active:scale-[0.99] transition-all p-4 sm:p-6 text-start shadow-[0_18px_36px_-18px_rgba(199,255,46,0.45)]"
                  >
                    {/* Mobile Compact Top Row: Icon + Label + Copy Pill */}
                    <div className="flex sm:hidden items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-9 h-9 rounded-xl bg-[#0A0A0A] grid place-items-center text-[#C7FF2E] shrink-0">
                          <Mail className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="text-[12px] font-semibold text-[#0A0A0A]/80">
                          {t.contactEmailLabel}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A0A0A] text-[#C7FF2E] text-[11px] font-semibold shrink-0">
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>{t.contactCopy}</span>
                      </span>
                    </div>

                    {/* Mobile Full-Width Unclipped Email */}
                    <span
                      dir="ltr"
                      className="block sm:hidden w-full text-[13px] min-[390px]:text-[14.5px] font-semibold text-[#0A0A0A] tracking-[-0.01em] break-all text-left"
                      style={{ fontFamily: 'var(--f-mono)' }}
                    >
                      {SITE.email}
                    </span>

                    {/* Desktop/Tablet Row */}
                    <div className="hidden sm:flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="w-11 h-11 rounded-2xl bg-[#0A0A0A] grid place-items-center text-[#C7FF2E] shrink-0">
                          <Mail className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[12px] font-medium text-[#0A0A0A]/75 mb-0.5">
                            {t.contactEmailLabel}
                          </span>
                          <span
                            dir="ltr"
                            className="block text-[16px] md:text-[17px] font-semibold text-[#0A0A0A] break-all"
                            style={{ fontFamily: 'var(--f-mono)' }}
                          >
                            {SITE.email}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0A0A0A] text-[#C7FF2E] transition-colors text-[12px] font-semibold shrink-0">
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.contactCopy}</span>
                      </span>
                    </div>
                  </button>

                  {/* Phone Action Card */}
                  <button
                    type="button"
                    onClick={onCopyPhone}
                    data-cursor="copy-phone"
                    className="group w-full rounded-[20px] sm:rounded-[22px] bg-[#C7FF2E] text-[#0A0A0A] border border-[#C7FF2E] hover:bg-[#d6ff66] hover:scale-[1.01] active:scale-[0.99] transition-all p-4 sm:p-6 text-start shadow-[0_18px_36px_-18px_rgba(199,255,46,0.45)]"
                  >
                    {/* Mobile Compact Top Row: Icon + Label + Copy Pill */}
                    <div className="flex sm:hidden items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-9 h-9 rounded-xl bg-[#0A0A0A] grid place-items-center text-[#C7FF2E] shrink-0">
                          <Phone className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="text-[12px] font-semibold text-[#0A0A0A]/80">
                          {t.contactPhoneLabel}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A0A0A] text-[#C7FF2E] text-[11px] font-semibold shrink-0">
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>{t.contactCopyPhone}</span>
                      </span>
                    </div>

                    {/* Mobile Full-Width Phone Number */}
                    <span
                      dir="ltr"
                      className="block sm:hidden w-full text-[16px] font-semibold text-[#0A0A0A] tabular-nums text-left"
                      style={{ fontFamily: 'var(--f-mono)' }}
                    >
                      {SITE.phone}
                    </span>

                    {/* Desktop/Tablet Row */}
                    <div className="hidden sm:flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="w-11 h-11 rounded-2xl bg-[#0A0A0A] grid place-items-center text-[#C7FF2E] shrink-0">
                          <Phone className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[12px] font-medium text-[#0A0A0A]/75 mb-0.5">
                            {t.contactPhoneLabel}
                          </span>
                          <span
                            dir="ltr"
                            className="block text-[17px] md:text-[18px] font-semibold text-[#0A0A0A] tabular-nums"
                            style={{ fontFamily: 'var(--f-mono)' }}
                          >
                            {SITE.phone}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0A0A0A] text-[#C7FF2E] transition-colors text-[12px] font-semibold shrink-0">
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.contactCopyPhone}</span>
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer with Live Tehran Clock */}
      <footer className="portfolio-container mono-label flex flex-wrap items-center justify-between gap-4 py-8 pb-10 text-[#C9D0D6]/75 border-t border-[#6F7780]/30">
        <span>
          © {year} {SITE.name[lang]}
        </span>
        <span>{t.footerMade}</span>
        <span className="tabular-nums">
          {t.footerLocal}{' '}
          <span dir="ltr" className="text-[#F7F7F1]">
            {clock}
          </span>
        </span>
      </footer>
    </>
  );
}
