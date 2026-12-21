import { CSSProperties, useEffect, useState } from 'react';
import { Lang, ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  project: ProjectItem;
  src?: string;
  variant?: number;
  slideIndex?: number;
  lang: Lang;
  fit?: 'cover' | 'contain';
  className?: string;
}

export function ProjectArtwork({
  project,
  src,
  variant = 0,
  slideIndex,
  lang,
  fit = 'cover',
  className = '',
}: ProjectArtworkProps) {
  const [imgFailed, setImgFailed] = useState(!src);

  useEffect(() => {
    setImgFailed(!src);
  }, [src]);

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={project.title[lang]}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full ${
          fit === 'contain' ? 'object-contain bg-[#0A0A0A]' : 'object-cover'
        } ${className}`}
      />
    );
  }

  const [c1, c2, c3] = project.palette;
  const swap = (variant + (slideIndex ?? 0)) % 2 === 1;
  const style = {
    '--c1': swap ? c2 : c1,
    '--c2': swap ? c1 : c2,
    '--c3': c3,
  } as CSSProperties;

  // Tailored multi-page slide composition for Flipbook case studies
  if (typeof slideIndex === 'number' && project.flipbook) {
    const slideTitle =
      project.flipbook.slideTitles[lang][slideIndex] ??
      `${project.title[lang]} — ${slideIndex + 1}`;
    const pageNum = String(slideIndex + 1).padStart(2, '0');
    const totalNum = String(project.flipbook.pages).padStart(2, '0');

    return (
      <div className={`art-stage ${className}`} style={style}>
        <div className="art__glow" />
        <div className="art__glow b" />
        <div className="art__grid" />

        <div
          dir={lang === 'fa' ? 'rtl' : 'ltr'}
          className="relative z-10 w-full h-full p-6 sm:p-10 md:p-14 flex flex-col justify-between"
        >
          {/* Slide Top Meta */}
          <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-[#F7F7F1]/75">
            <span className="font-mono tracking-wider uppercase">
              {project.client.en} · {project.year}
            </span>
            <span className="font-mono tabular-nums">
              {pageNum} / {totalNum}
            </span>
          </div>

          {/* Slide Visual Centerpiece */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-auto py-4">
            <div className="md:col-span-6 space-y-3">
              <div
                className="text-[12px] font-normal font-mono uppercase tracking-widest"
                style={{ color: c1 }}
              >
                {project.tags.slice(0, 3).join(' · ')}
              </div>
              <h4
                className="font-bold leading-snug text-[#F7F7F1]"
                style={{ fontSize: '24px' }}
              >
                {slideTitle}
              </h4>
              <p className="text-[18px] font-normal leading-relaxed text-[#C9D0D6] max-w-md hidden sm:block">
                {slideIndex % 2 === 0
                  ? project.summary[lang]
                  : project.solution[lang]}
              </p>
            </div>

            <div className="md:col-span-6 hidden sm:block">
              <div className="rounded-2xl border border-[#C9D0D6]/20 bg-[#0A0A0A]/55 p-4 backdrop-blur-md">
                {project.artType === 'web' ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-2.5">
                      <div
                        className="h-12 rounded-lg"
                        style={{
                          background: `linear-gradient(135deg, ${c1}, ${c2})`,
                        }}
                      />
                      <div className="h-12 rounded-lg bg-[#C9D0D6]/10" />
                      <div className="h-12 rounded-lg bg-[#C9D0D6]/10" />
                    </div>
                    <div className="h-24 rounded-lg bg-white/[0.04] relative overflow-hidden">
                      <svg
                        viewBox="0 0 300 100"
                        preserveAspectRatio="none"
                        className="w-full h-full"
                      >
                        <path
                          d={`M0 ${78 - (slideIndex % 4) * 8} C45 ${65 - (slideIndex % 3) * 10} 85 32 130 48 S200 76 245 28 S280 20 300 24 V100 H0 Z`}
                          fill={c1}
                          fillOpacity="0.28"
                        />
                        <path
                          d={`M0 ${78 - (slideIndex % 4) * 8} C45 ${65 - (slideIndex % 3) * 10} 85 32 130 48 S200 76 245 28 S280 20 300 24`}
                          fill="none"
                          stroke={c1}
                          strokeWidth="2.5"
                        />
                      </svg>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-4 py-3 px-2">
                    <div
                      className="w-24 h-24 rounded-full shrink-0"
                      style={{
                        background: `radial-gradient(circle at 35% 30%, #F7F7F1 0%, ${c1} 26%, ${c2} 66%, ${c3} 100%)`,
                        boxShadow: `0 24px 48px -16px ${c1}`,
                      }}
                    />
                    <div className="flex-1 space-y-2.5">
                      <div className="h-3 rounded bg-[#F7F7F1]/25 w-3/4" />
                      <div className="h-2.5 rounded bg-[#C9D0D6]/15 w-full" />
                      <div className="h-2.5 rounded bg-[#C9D0D6]/15 w-5/6" />
                      <div className="flex gap-2 pt-2">
                        <span
                          className="w-6 h-6 rounded-md"
                          style={{ background: c1 }}
                        />
                        <span
                          className="w-6 h-6 rounded-md"
                          style={{ background: c2 }}
                        />
                        <span className="w-6 h-6 rounded-md bg-[#F7F7F1]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Slide Bottom Bar */}
          <div className="flex items-center justify-between text-[11px] sm:text-xs text-[#C9D0D6]/65 border-t border-[#6F7780]/30 pt-3">
            <span>{project.role[lang]}</span>
            <span className="font-mono">
              {project.liveUrl?.replace('https://', '') ?? project.id}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`art-stage ${className}`} style={style}>
      <div className="art__glow" />
      <div className="art__glow b" />
      <div className="art__grid" />

      {project.artType === 'brand' && (
        <>
          <div
            className="absolute top-1/2 left-1/2 w-[38%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full grid place-items-center font-bold select-none"
            style={{
              background: `linear-gradient(135deg, ${c1}, ${c2})`,
              color: c3,
              fontFamily: '"Clash Display", sans-serif',
              fontSize: 'clamp(40px, 7vw, 118px)',
              lineHeight: 1,
              boxShadow: `0 30px 80px -20px ${c1}, inset 0 -10px 30px rgba(0,0,0,0.25)`,
            }}
          >
            <span
              aria-hidden="true"
              className="art-spin absolute -inset-[14%] rounded-full border border-dashed border-white/25 pointer-events-none"
            />
            {project.glyph}
          </div>
          <i
            className="absolute bottom-[12%] left-[8%] w-[13%] aspect-square rounded-[14px]"
            style={{ background: c1 }}
          />
          <i
            className="absolute bottom-[12%] left-[23%] w-[13%] aspect-square rounded-[14px]"
            style={{ background: c2 }}
          />
          <i className="absolute bottom-[12%] left-[38%] w-[13%] aspect-square rounded-[14px] bg-[#F7F7F1]" />
        </>
      )}

      {project.artType === 'poster' && (
        <>
          <div
            className="absolute top-1/2 left-1/2 w-[42%] aspect-[3/4.2] rounded-md shadow-2xl overflow-hidden opacity-90"
            style={{
              transform: 'translate(-30%, -54%) rotate(8deg)',
              background: c2,
            }}
          >
            <i
              className="absolute w-[70%] aspect-square rounded-full -top-[15%] -right-[20%] mix-blend-multiply"
              style={{ background: c1 }}
            />
          </div>
          <div
            className="absolute top-1/2 left-1/2 w-[42%] aspect-[3/4.2] rounded-md shadow-2xl overflow-hidden"
            style={{
              transform: 'translate(-50%, -50%) rotate(-6deg)',
              background: c1,
            }}
          >
            <i
              className="absolute w-[70%] aspect-square rounded-full -top-[15%] -right-[20%] mix-blend-multiply"
              style={{ background: c2 }}
            />
            <b
              className="absolute left-[8%] bottom-[4%] font-bold tracking-tighter select-none"
              style={{
                fontFamily: '"Clash Display", sans-serif',
                fontSize: 'clamp(52px, 10vw, 168px)',
                lineHeight: 0.8,
                color: c3,
              }}
            >
              {project.glyph}
            </b>
          </div>
        </>
      )}

      {project.artType === 'app' && (
        <>
          {[0, 1].map((phoneIdx) => (
            <div
              key={phoneIdx}
              className="absolute w-[26%] aspect-[9/19] rounded-[26px] p-2 bg-[#0A0A0D] border border-white/15 shadow-2xl"
              style={{
                top: phoneIdx === 0 ? '12%' : '20%',
                left: phoneIdx === 0 ? '22%' : '52%',
                transform: phoneIdx === 0 ? 'rotate(-4deg)' : 'rotate(5deg)',
              }}
            >
              <div className="h-full rounded-[18px] bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-[11%] flex flex-col gap-[8%]">
                <div
                  className="w-[62%] aspect-square mx-auto mt-[8%] rounded-full"
                  style={{
                    background: `conic-gradient(${c1} 0 70%, rgba(255,255,255,0.08) 0)`,
                    WebkitMask:
                      'radial-gradient(circle, transparent 56%, #000 57%)',
                    mask: 'radial-gradient(circle, transparent 56%, #000 57%)',
                  }}
                />
                <div
                  className="h-[7%] rounded-lg w-[60%]"
                  style={{ background: c2 }}
                />
                <div className="h-[7%] rounded-lg bg-white/10" />
                <div className="h-[7%] rounded-lg bg-white/10" />
                <div className="h-[7%] rounded-lg bg-white/10 w-[80%]" />
              </div>
            </div>
          ))}
        </>
      )}

      {project.artType === 'web' && (
        <div
          className="absolute top-[14%] left-[11%] right-[11%] -bottom-[6%] rounded-t-2xl bg-[#0A0A0E]/90 border border-white/12 p-[3%] grid grid-cols-[22%_1fr] gap-[3%]"
          style={{ boxShadow: `0 -20px 80px -30px ${c1}` }}
        >
          <div className="rounded-xl bg-white/[0.04]" />
          <div className="grid grid-rows-[auto_1fr] gap-[6%]">
            <div className="grid grid-cols-3 gap-[5%]">
              <div
                className="aspect-[2.2/1] rounded-xl"
                style={{
                  background: `linear-gradient(135deg, ${c1}, ${c2})`,
                }}
              />
              <div className="aspect-[2.2/1] rounded-xl bg-white/[0.06]" />
              <div className="aspect-[2.2/1] rounded-xl bg-white/[0.06]" />
            </div>
            <div className="rounded-xl bg-white/[0.03] relative overflow-hidden">
              <svg
                viewBox="0 0 300 120"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
              >
                <defs>
                  <linearGradient
                    id={`grad-${project.id}-${variant}`}
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={c1} stopOpacity="0.52" />
                    <stop offset="100%" stopColor={c1} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 90 C40 80 60 40 100 50 S160 90 200 40 S260 20 300 30 V120 H0Z"
                  fill={`url(#grad-${project.id}-${variant})`}
                />
                <path
                  d="M0 90 C40 80 60 40 100 50 S160 90 200 40 S260 20 300 30"
                  fill="none"
                  stroke={c1}
                  strokeWidth="2.2"
                />
              </svg>
            </div>
          </div>
        </div>
      )}

      {project.artType === 'product' && (
        <>
          <div className="absolute left-1/2 bottom-[12%] w-[34%] h-[6%] -translate-x-1/2 rounded-full bg-black/60 blur-md" />
          <div
            className="absolute top-1/2 left-1/2 w-[40%] aspect-square -translate-x-1/2 -translate-y-[46%] rounded-full"
            style={{
              background: `radial-gradient(circle at 35% 30%, #fff 0%, ${c1} 22%, ${c2} 60%, ${c3} 100%)`,
              boxShadow: `inset -20px -30px 60px rgba(0,0,0,0.5), 0 50px 80px -30px ${c1}`,
            }}
          >
            <div
              className="absolute left-[12%] right-[12%] top-[58%] h-[6%] rounded-full border-2 border-white/75"
              style={{ filter: `drop-shadow(0 0 10px ${c1})` }}
            />
          </div>
        </>
      )}
    </div>
  );
}
