import { MouseEvent, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  CATEGORIES,
  CategoryId,
  I18N,
  Lang,
  PROJECTS,
  ProjectItem,
} from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface PortfolioGalleryProps {
  lang: Lang;
  filter: CategoryId;
  onFilterChange: (category: CategoryId) => void;
  onOpenProject: (projectIndex: number) => void;
}

const ASYMMETRIC_SPANS = [
  'md:col-span-7',
  'md:col-span-5',
  'md:col-span-5',
  'md:col-span-7',
];

export function PortfolioGallery({
  lang,
  filter,
  onFilterChange,
  onOpenProject,
}: PortfolioGalleryProps) {
  const t = I18N[lang];
  const isFa = lang === 'fa';

  const visibleProjects = useMemo(() => {
    return PROJECTS.map((project, originalIndex) => ({
      project,
      originalIndex,
    })).filter(({ project }) => filter === 'all' || project.category === filter);
  }, [filter]);

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    el.style.transform = `rotateY(${(x - 0.5) * 8}deg) rotateX(${(0.5 - y) * 8}deg)`;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
  };

  const handleCardMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section
      id="work"
      className="pt-14 sm:pt-18 pb-10 sm:pb-14 relative scroll-mt-16"
    >
      <div className="portfolio-container">
        {/* Section Header + Category Filter Tabs */}
        <div className="flex flex-wrap items-end justify-between gap-8 mb-10 sm:mb-12">
          <div>
            <span className="mono-label text-[#C7FF2E] inline-block mb-4">
              01 — {t.workEyebrow}
            </span>
            <h2
              className={`font-display text-[#F7F7F1] ${
                isFa
                  ? 'font-extrabold leading-[1.3] tracking-[-0.01em]'
                  : 'font-semibold leading-[1.2] tracking-[-0.02em]'
              }`}
              style={{ fontSize: '32px' }}
            >
              {t.workTitle}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={t.workEyebrow}
            className="flex flex-nowrap items-center gap-1 p-1.5 rounded-full glass-surface max-w-full overflow-x-auto no-scrollbar"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(category.id)}
                  className={`px-4 py-2 rounded-full text-sm transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#C7FF2E] text-[#0A0A0A] font-semibold'
                      : 'text-[#C9D0D6] hover:text-[#F7F7F1]'
                  }`}
                >
                  {category[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7">
          {visibleProjects.map(({ project, originalIndex }, idx) => {
            const spanClass = ASYMMETRIC_SPANS[idx % 4];
            const isPdfPreview = Boolean(project.flipbook);
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`work-card col-span-1 ${spanClass} [perspective:1200px]`}
              >
                <button
                  type="button"
                  onClick={() => onOpenProject(originalIndex)}
                  data-cursor="view"
                  aria-label={project.title[lang]}
                  className="group block text-start w-full"
                >
                  <div
                    onMouseMove={handleCardMouseMove}
                    onMouseLeave={handleCardMouseLeave}
                    className="card-media"
                  >
                    <div
                      className={`absolute inset-0 ${
                        isPdfPreview
                          ? ''
                          : 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                      }`}
                    >
                      <ProjectArtwork
                        project={project}
                        src={project.cover}
                        fit="cover"
                        lang={lang}
                      />
                    </div>
                  </div>

                  {/* Clean Editorial Metadata Row (Title + Year Only) */}
                  <div className="flex items-baseline justify-between gap-4 pt-5 px-1.5">
                    <div className="min-w-0">
                      <h3
                        className={`font-display text-[#F7F7F1] group-hover:text-[#C7FF2E] transition-colors duration-200 ${
                          isFa ? 'font-bold' : 'font-semibold tracking-[-0.01em]'
                        }`}
                        style={{
                          fontSize: '28px',
                          lineHeight: 1.35,
                        }}
                      >
                        {project.title[lang]}
                      </h3>
                      <p className="text-[#9AA2AB] text-[18px] font-normal mt-2 leading-relaxed line-clamp-2">
                        {project.summary[lang]}
                      </p>
                    </div>
                    <span className="mono-label text-[#C9D0D6]/80 shrink-0 tabular-nums">
                      {project.year}
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export type { ProjectItem };
