import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownToLine,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  GalleryItem,
  I18N,
  Lang,
  PROJECTS,
  ProjectItem,
} from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface CaseStudyModalProps {
  projectIndex: number | null;
  lang: Lang;
  onClose: () => void;
  onOpenProject: (nextIndex: number) => void;
}

const pad2 = (n: number) => String(n).padStart(2, '0');

function FlipbookCatalog({
  project,
  lang,
}: {
  project: ProjectItem;
  lang: Lang;
}) {
  const fb = project.flipbook!;
  const t = I18N[lang];
  const isFa = lang === 'fa';
  const [curPage, setCurPage] = useState(0);
  const [frontPage, setFrontPage] = useState(0);
  const [backPage, setBackPage] = useState(0);
  const [turnDir, setTurnDir] = useState<'next' | 'prev' | null>(null);
  const busyRef = useRef(false);
  const touchStartX = useRef(0);
  const thumbsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCurPage(0);
    setFrontPage(0);
    setBackPage(0);
    setTurnDir(null);
    busyRef.current = false;
  }, [project.id]);

  const go = useCallback(
    (targetIdx: number) => {
      if (
        busyRef.current ||
        targetIdx === curPage ||
        targetIdx < 0 ||
        targetIdx >= fb.pages
      ) {
        return;
      }
      const dir: 'next' | 'prev' = targetIdx > curPage ? 'next' : 'prev';
      busyRef.current = true;
      setBackPage(targetIdx);
      setTurnDir(dir);
      setCurPage(targetIdx);

      window.setTimeout(() => {
        setFrontPage(targetIdx);
        setTurnDir(null);
        busyRef.current = false;
      }, 600);
    },
    [curPage, fb.pages]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const rtl = document.documentElement.dir === 'rtl';
      const isNext = (e.key === 'ArrowRight') !== rtl;
      go(curPage + (isNext ? 1 : -1));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [curPage, go]);

  useEffect(() => {
    const container = thumbsRef.current;
    if (!container) return;
    const activeThumb = container.querySelector<HTMLButtonElement>(
      `[data-thumb="${curPage}"]`
    );
    activeThumb?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [curPage]);

  const pageSrc = (idx: number) => `${fb.dir}${pad2(idx + 1)}.jpg`;
  const slideTitle = fb.slideTitles[lang][curPage] ?? '';

  return (
    <div className="mt-5 rounded-[var(--radius-lg)] p-4 sm:p-7 bg-[#C9D0D6]/[0.03] border border-[#6F7780]/30">
      {/* Top Info Bar: Counter + Active Slide Title + Direct PDF Download */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <div
            className="text-[12px] font-normal text-[#C9D0D6]/80 tabular-nums"
            style={{ fontFamily: 'var(--f-mono)' }}
          >
            <b className="text-[#C7FF2E] font-semibold">{curPage + 1}</b>{' '}
            {t.caseOf} {fb.pages}
          </div>
          {slideTitle && (
            <>
              <span aria-hidden="true" className="text-[#6F7780] hidden sm:inline">
                ·
              </span>
              <span className="text-[12px] font-normal text-[#C9D0D6] truncate max-w-[420px]">
                {slideTitle}
              </span>
            </>
          )}
        </div>

        <a
          href={fb.pdf}
          download
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[12px] font-normal glass-surface text-[#F7F7F1] hover:bg-[#C7FF2E] hover:text-[#0A0A0A] hover:border-[#C7FF2E] transition-colors whitespace-nowrap shrink-0"
        >
          <span>{t.casePdf}</span>
          <ArrowDownToLine className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Preview Row: External Electric Lime Prev/Next Arrow Buttons OUTSIDE the Image Frame */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* Desktop/Tablet Previous Button (Outside Start Edge) */}
        <button
          type="button"
          disabled={curPage === 0}
          onClick={() => go(curPage - 1)}
          aria-label={t.casePrevPage}
          title={t.casePrevPage}
          className="hidden md:grid place-items-center w-12 h-12 lg:w-14 lg:h-14 rounded-full shrink-0 bg-[#C7FF2E] text-[#0A0A0A] shadow-[0_12px_30px_-10px_rgba(199,255,46,0.65)] hover:bg-[#d6ff66] hover:scale-105 active:scale-95 disabled:opacity-25 disabled:shadow-none disabled:hover:scale-100 disabled:cursor-not-allowed transition-all duration-200"
        >
          {isFa ? (
            <ChevronRight className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
          ) : (
            <ChevronLeft className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
          )}
        </button>

        {/* Unobstructed 3D Flippable Preview Frame */}
        <div
          className="flipbook-stage flex-1 min-w-0"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) < 40) return;
            const rtl = document.documentElement.dir === 'rtl';
            const isNext = (dx < 0) !== rtl;
            go(curPage + (isNext ? 1 : -1));
          }}
        >
          <div className="flipbook-page bg-[#0A0A0A]">
            <ProjectArtwork
              project={project}
              src={pageSrc(backPage)}
              slideIndex={backPage}
              fit="contain"
              lang={lang}
            />
          </div>

          <div
            className={`flipbook-page bg-[#0A0A0A] ${
              turnDir === 'next'
                ? 'is-turning-next'
                : turnDir === 'prev'
                  ? 'is-turning-prev'
                  : ''
            }`}
          >
            <ProjectArtwork
              project={project}
              src={pageSrc(frontPage)}
              slideIndex={frontPage}
              fit="contain"
              lang={lang}
            />
          </div>
        </div>

        {/* Desktop/Tablet Next Button (Outside End Edge) */}
        <button
          type="button"
          disabled={curPage === fb.pages - 1}
          onClick={() => go(curPage + 1)}
          aria-label={t.caseNextPage}
          title={t.caseNextPage}
          className="hidden md:grid place-items-center w-12 h-12 lg:w-14 lg:h-14 rounded-full shrink-0 bg-[#C7FF2E] text-[#0A0A0A] shadow-[0_12px_30px_-10px_rgba(199,255,46,0.65)] hover:bg-[#d6ff66] hover:scale-105 active:scale-95 disabled:opacity-25 disabled:shadow-none disabled:hover:scale-100 disabled:cursor-not-allowed transition-all duration-200"
        >
          {isFa ? (
            <ChevronLeft className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
          ) : (
            <ChevronRight className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Prev/Next Electric Lime Buttons (Strictly Outside Preview Frame Below) */}
      <div className="flex md:hidden items-center justify-center gap-4 mt-4">
        <button
          type="button"
          disabled={curPage === 0}
          onClick={() => go(curPage - 1)}
          aria-label={t.casePrevPage}
          className="inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-4 py-2.5 rounded-full bg-[#C7FF2E] text-[#0A0A0A] font-semibold text-xs disabled:opacity-25 disabled:cursor-not-allowed active:scale-95 transition-all"
        >
          {isFa ? (
            <ChevronRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          ) : (
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          )}
          <span>{t.casePrevPage}</span>
        </button>

        <button
          type="button"
          disabled={curPage === fb.pages - 1}
          onClick={() => go(curPage + 1)}
          aria-label={t.caseNextPage}
          className="inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-4 py-2.5 rounded-full bg-[#C7FF2E] text-[#0A0A0A] font-semibold text-xs disabled:opacity-25 disabled:cursor-not-allowed active:scale-95 transition-all"
        >
          <span>{t.caseNextPage}</span>
          {isFa ? (
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          ) : (
            <ChevronRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Thumbnail Strip */}
      <div
        ref={thumbsRef}
        className="flex gap-2.5 overflow-x-auto pt-4 pb-1"
      >
        {Array.from({ length: fb.pages }, (_, idx) => {
          const isActive = idx === curPage;
          return (
            <button
              key={idx}
              type="button"
              data-thumb={idx}
              onClick={() => go(idx)}
              aria-label={`Page ${idx + 1}`}
              className={`shrink-0 w-24 sm:w-28 aspect-video rounded-lg overflow-hidden border-2 transition-all relative bg-[#0A0A0A] ${
                isActive
                  ? 'opacity-100 border-[#C7FF2E]'
                  : 'opacity-50 border-transparent hover:opacity-85'
              }`}
            >
              <ProjectArtwork
                project={project}
                src={pageSrc(idx)}
                variant={idx}
                fit="contain"
                lang={lang}
              />
              <span className="absolute bottom-1 right-1.5 text-[10px] font-mono text-[#F7F7F1] bg-[#0A0A0A]/75 px-1.5 rounded">
                {pad2(idx + 1)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function GalleryLightbox({
  items,
  activeIndex,
  lang,
  onClose,
  onChangeIndex,
}: {
  items: GalleryItem[];
  activeIndex: number;
  lang: Lang;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}) {
  const t = I18N[lang];
  const isFa = lang === 'fa';
  const item = items[activeIndex];
  const hasMultiple = items.length > 1;

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, hasMultiple, items.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, hasMultiple, items.length, onChangeIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.stopPropagation();
        const rtl = document.documentElement.dir === 'rtl';
        const isNext = (e.key === 'ArrowRight') !== rtl;
        if (isNext) goNext();
        else goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [goNext, goPrev, onClose]);

  if (!item) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.label[lang]}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[180] bg-[#0A0A0A]/94 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="text-[12px] font-semibold text-[#C7FF2E] tabular-nums shrink-0"
            style={{ fontFamily: 'var(--f-mono)' }}
          >
            {pad2(activeIndex + 1)} / {pad2(items.length)}
          </span>
          <span aria-hidden="true" className="text-[#6F7780]">
            ·
          </span>
          <span className="text-[12px] font-normal text-[#F7F7F1] truncate">
            {item.label[lang]}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.caseCloseLightbox}
          className="w-11 h-11 rounded-full glass-surface grid place-items-center text-[#F7F7F1] hover:bg-[#C7FF2E] hover:text-[#0A0A0A] hover:rotate-90 transition-all duration-200 shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Uncropped Image + External Electric Lime Prev/Next Buttons */}
      <div
        className="flex-1 flex items-center justify-center gap-4 sm:gap-6 my-4 min-h-0 max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={goPrev}
            aria-label={t.casePrevPage}
            className="hidden sm:grid place-items-center w-12 h-12 rounded-full shrink-0 bg-[#C7FF2E] text-[#0A0A0A] shadow-[0_12px_30px_-10px_rgba(199,255,46,0.65)] hover:bg-[#d6ff66] hover:scale-105 active:scale-95 transition-all"
          >
            {isFa ? (
              <ChevronRight className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
            ) : (
              <ChevronLeft className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
            )}
          </button>
        )}

        <motion.div
          key={item.src}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 flex items-center justify-center min-w-0 max-h-full"
        >
          <img
            src={item.src}
            alt={item.label[lang]}
            referrerPolicy="no-referrer"
            className="max-h-[76vh] max-w-full w-auto h-auto object-contain rounded-2xl border border-[#C9D0D6]/15 bg-[#121316] shadow-2xl"
          />
        </motion.div>

        {hasMultiple && (
          <button
            type="button"
            onClick={goNext}
            aria-label={t.caseNextPage}
            className="hidden sm:grid place-items-center w-12 h-12 rounded-full shrink-0 bg-[#C7FF2E] text-[#0A0A0A] shadow-[0_12px_30px_-10px_rgba(199,255,46,0.65)] hover:bg-[#d6ff66] hover:scale-105 active:scale-95 transition-all"
          >
            {isFa ? (
              <ChevronLeft className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* Mobile Bottom Nav Controls */}
      {hasMultiple ? (
        <div
          className="flex sm:hidden items-center justify-center gap-4 pb-1"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={goPrev}
            aria-label={t.casePrevPage}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-[#C7FF2E] text-[#0A0A0A] font-semibold text-xs active:scale-95"
          >
            {isFa ? (
              <ChevronRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            ) : (
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            )}
            <span>{t.casePrevPage}</span>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={t.caseNextPage}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-[#C7FF2E] text-[#0A0A0A] font-semibold text-xs active:scale-95"
          >
            <span>{t.caseNextPage}</span>
            {isFa ? (
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            )}
          </button>
        </div>
      ) : (
        <div className="h-2" />
      )}
    </motion.div>
  );
}

export function CaseStudyModal({
  projectIndex,
  lang,
  onClose,
  onOpenProject,
}: CaseStudyModalProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const t = I18N[lang];
  const isFa = lang === 'fa';

  const project =
    projectIndex !== null ? PROJECTS[projectIndex] ?? null : null;
  const prevIndex =
    projectIndex !== null && projectIndex > 0 ? projectIndex - 1 : null;
  const prevProject = prevIndex !== null ? PROJECTS[prevIndex] : null;
  const isLastProject =
    projectIndex !== null && projectIndex >= PROJECTS.length - 1;
  const nextIndex =
    projectIndex !== null && !isLastProject ? projectIndex + 1 : null;
  const nextProject = nextIndex !== null ? PROJECTS[nextIndex] : null;

  // Reset modal scroll and lightbox ONLY when switching projects (never when closing Lightbox)
  useEffect(() => {
    setLightboxIndex(null);
    if (!project) return;
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  // Lock background page scroll while modal is open
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [Boolean(project)]);

  // Escape key closes modal only when Lightbox is not active
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxIndex === null) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, lightboxIndex, onClose]);

  const handleGoToContact = useCallback(() => {
    document.body.style.overflow = '';
    onClose();
    window.setTimeout(() => {
      const contactEl = document.getElementById('contact');
      contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  }, [onClose]);

  const categoryObj = project
    ? CATEGORIES.find((c) => c.id === project.category)
    : null;

  const galleryGridClass = (() => {
    switch (project?.galleryLayout) {
      case 'logos':
        return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
      case 'cards':
        return 'grid-cols-1 md:grid-cols-3';
      case 'wide':
      case 'covers':
      default:
        return 'grid-cols-1 md:grid-cols-2';
    }
  })();

  const galleryAspectClass = (() => {
    switch (project?.galleryLayout) {
      case 'wide':
        return 'aspect-video';
      case 'covers':
        return 'aspect-[3/2]';
      case 'logos':
      case 'cards':
      default:
        return 'aspect-[4/3]';
    }
  })();

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[150]"
        >
          <motion.div
            ref={scrollRef}
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            exit={{ clipPath: 'inset(100% 0 0 0)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 overflow-y-auto bg-[#0A0A0A] overscroll-contain"
          >
            {/* Floating Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="fixed top-5 inset-inline-end-[var(--pad)] z-30 w-13 h-13 rounded-full glass-surface grid place-items-center text-[#F7F7F1] hover:rotate-90 hover:bg-[#C7FF2E] hover:text-[#0A0A0A] transition-all duration-300"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Hero Preview Backdrop Behind Title (Sized so Title & Summary Stay Immediately Visible Above the Fold) */}
            <div className="relative h-[44vh] sm:h-[50vh] min-h-[280px] overflow-hidden bg-[#0A0A0A]">
              <ProjectArtwork
                project={project}
                src={project.cover}
                fit="cover"
                lang={lang}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/25 via-[#0A0A0A]/65 to-[#0A0A0A]"
              />
            </div>

            {/* Content Container */}
            <div className="portfolio-container">
              <div className="relative z-10 -mt-32 sm:-mt-36">
                <span className="mono-label text-[#C7FF2E] inline-block mb-3">
                  {categoryObj ? categoryObj[lang] : project.category} —{' '}
                  {project.year}
                </span>
                <h1
                  id="case-study-title"
                  className={`font-display text-[#F7F7F1] ${
                    isFa
                      ? 'font-extrabold leading-[1.3]'
                      : 'font-semibold leading-[1.2] tracking-[-0.02em]'
                  }`}
                  style={{ fontSize: '40px' }}
                >
                  {project.title[lang]}
                </h1>
                <p className="text-[#C9D0D6] max-w-[760px] mt-4 text-[18px] font-normal leading-[1.85]">
                  {project.summary[lang]}
                </p>

                {(project.liveUrl || project.flipbook) && (
                  <div className="flex flex-wrap gap-3 mt-6">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pill btn-pill--primary btn-pill--sm"
                      >
                        <span>{t.caseLive}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    {project.flipbook && (
                      <a
                        href={project.flipbook.pdf}
                        download
                        className="btn-pill btn-pill--ghost btn-pill--sm"
                      >
                        <span>{t.casePdf}</span>
                        <ArrowDownToLine
                          className="w-4 h-4"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* 4-Column Metadata */}
              <dl className="grid grid-cols-2 md:grid-cols-4 gap-5 my-12 sm:my-14 py-7 border-y border-[#6F7780]/35">
                <div>
                  <dt className="mono-label text-[#6F7780] mb-1.5">
                    {t.caseRole}
                  </dt>
                  <dd className="text-[#F7F7F1] text-[18px] font-normal">
                    {project.role[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="mono-label text-[#6F7780] mb-1.5">
                    {t.caseClient}
                  </dt>
                  <dd className="text-[#F7F7F1] text-[18px] font-normal">
                    {project.client[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="mono-label text-[#6F7780] mb-1.5">
                    {t.caseYear}
                  </dt>
                  <dd className="text-[#F7F7F1] text-[18px] font-normal tabular-nums">
                    {project.year}
                  </dd>
                </div>
                <div>
                  <dt className="mono-label text-[#6F7780] mb-1.5">
                    {t.caseServices}
                  </dt>
                  <dd className="text-[#F7F7F1] text-[18px] font-normal">
                    {project.tags.join(' · ')}
                  </dd>
                </div>
              </dl>

              {/* Challenge & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mb-16">
                <div>
                  <h3
                    className="font-display font-bold text-[#F7F7F1] mb-3.5"
                    style={{ fontSize: '28px', lineHeight: 1.35 }}
                  >
                    {t.caseChallenge}
                  </h3>
                  <p className="text-[#C9D0D6] text-[18px] font-normal leading-[1.85]">
                    {project.challenge[lang]}
                  </p>
                </div>
                <div>
                  <h3
                    className="font-display font-bold text-[#F7F7F1] mb-3.5"
                    style={{ fontSize: '28px', lineHeight: 1.35 }}
                  >
                    {t.caseSolution}
                  </h3>
                  <p className="text-[#C9D0D6] text-[18px] font-normal leading-[1.85]">
                    {project.solution[lang]}
                  </p>
                </div>
              </div>

              {/* Flipbook Catalog OR Full Click-to-Zoom Project Gallery */}
              {project.flipbook ? (
                <div>
                  <span className="mono-label text-[#C9D0D6] inline-block">
                    {t.caseCatalog}
                  </span>
                  <FlipbookCatalog project={project} lang={lang} />
                </div>
              ) : (
                <div>
                  <span className="mono-label text-[#C9D0D6] inline-block mb-6">
                    {t.caseGallery}
                  </span>
                  <div className={`grid gap-5 sm:gap-6 ${galleryGridClass}`}>
                    {project.gallery.map((item, idx) => (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        data-cursor="view"
                        aria-label={`${item.label[lang]} — ${t.caseZoom}`}
                        className="group text-start w-full focus-visible:outline-none"
                      >
                        <div
                          className={`relative rounded-[var(--radius)] overflow-hidden border border-[#6F7780]/30 bg-[#121316] group-hover:border-[#C7FF2E]/50 transition-colors duration-300 ${galleryAspectClass}`}
                        >
                          <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                            <ProjectArtwork
                              project={project}
                              src={item.src}
                              variant={idx + 1}
                              lang={lang}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-3 px-1">
                          <span className="text-[12px] font-normal text-[#C9D0D6] group-hover:text-[#C7FF2E] transition-colors truncate">
                            {item.label[lang]}
                          </span>
                          <Maximize2
                            className="w-3.5 h-3.5 text-[#6F7780] group-hover:text-[#C7FF2E] shrink-0 transition-colors"
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom Project Navigation: Previous Project (Dark + Lime Stroke) + Next Project (Lime) */}
              <div className="mt-20 sm:mt-24 pt-12 pb-16 sm:pt-16 sm:pb-20 border-t border-[#6F7780]/30">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                  {/* Previous Project Button — Always Visible, Dark with Electric Lime Stroke, Centered */}
                  <button
                    type="button"
                    disabled={!prevProject || prevIndex === null}
                    onClick={() => {
                      if (prevIndex === null) return;
                      if (scrollRef.current) {
                        scrollRef.current.scrollTop = 0;
                      }
                      onOpenProject(prevIndex);
                    }}
                    className="group flex flex-col items-center justify-center text-center p-6 sm:p-8 rounded-[var(--radius)] border border-[#C7FF2E] bg-[#0A0A0A] hover:bg-[#141712] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-35 disabled:hover:bg-[#0A0A0A] disabled:hover:scale-100 disabled:cursor-not-allowed transition-all"
                  >
                    <span className="inline-flex items-center justify-center gap-2 mono-label font-semibold text-[#C7FF2E]">
                      {isFa ? (
                        <ChevronRight
                          className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1 group-disabled:translate-x-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <ChevronLeft
                          className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:-translate-x-1 group-disabled:translate-x-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{t.casePrev}</span>
                    </span>
                    <strong
                      className="block font-display font-bold text-[#F7F7F1] mt-3 group-hover:text-[#C7FF2E] group-disabled:text-[#C9D0D6]/70 transition-colors"
                      style={{ fontSize: '24px', lineHeight: 1.4 }}
                    >
                      {prevProject
                        ? prevProject.title[lang]
                        : isFa
                          ? 'اولین پروژه'
                          : 'First project'}
                    </strong>
                  </button>

                  {/* Next Project Button (Electric Lime, Centered) OR End-of-Projects Contact & Collaboration CTA */}
                  {nextProject && nextIndex !== null ? (
                    <button
                      type="button"
                      onClick={() => {
                        if (scrollRef.current) {
                          scrollRef.current.scrollTop = 0;
                        }
                        onOpenProject(nextIndex);
                      }}
                      className="group flex flex-col items-center justify-center text-center p-6 sm:p-8 rounded-[var(--radius)] border border-[#C7FF2E] bg-[#C7FF2E] text-[#0A0A0A] shadow-[0_18px_40px_-16px_rgba(199,255,46,0.55)] hover:bg-[#d6ff66] hover:border-[#d6ff66] hover:scale-[1.01] active:scale-[0.99] transition-all"
                    >
                      <span className="inline-flex items-center justify-center gap-2 mono-label font-semibold text-[#0A0A0A]/80">
                        <span>{t.caseNext}</span>
                        {isFa ? (
                          <ChevronLeft
                            className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:-translate-x-1"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronRight
                            className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <strong
                        className="block font-display font-extrabold text-[#0A0A0A] mt-3"
                        style={{ fontSize: '24px', lineHeight: 1.4 }}
                      >
                        {nextProject.title[lang]}
                      </strong>
                    </button>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6 sm:p-8 rounded-[var(--radius)] border border-[#C7FF2E]/35 bg-[#121316]/80">
                      <div>
                        <span className="mono-label text-[#C7FF2E] inline-block">
                          {t.caseEndEyebrow}
                        </span>
                        <h4
                          className="font-display font-bold text-[#F7F7F1] mt-2"
                          style={{ fontSize: '24px', lineHeight: 1.4 }}
                        >
                          {t.caseEndTitle}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={handleGoToContact}
                        className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C7FF2E] text-[#0A0A0A] font-semibold text-sm shadow-[0_12px_28px_-10px_rgba(199,255,46,0.6)] hover:bg-[#d6ff66] hover:scale-[1.02] active:scale-[0.98] transition-all"
                      >
                        <span>{t.caseEndBtn}</span>
                        <ArrowUpRight
                          className="w-4 h-4 stroke-[2.5]"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Fullscreen Click-to-Zoom Lightbox */}
          <AnimatePresence>
            {lightboxIndex !== null && project.gallery.length > 0 && (
              <GalleryLightbox
                items={project.gallery}
                activeIndex={lightboxIndex}
                lang={lang}
                onClose={() => setLightboxIndex(null)}
                onChangeIndex={setLightboxIndex}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
