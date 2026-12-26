import { useState } from 'react';
import { ArrowUpLeft } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategoryId,
  type PortfolioProject,
} from '../data/studioData';
import { useRevealOnScroll } from '../hooks/useScrollMotion';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: PortfolioProject;
  index: number;
  onSelect: (project: PortfolioProject) => void;
}) {
  const { ref, isVisible } = useRevealOnScroll<HTMLButtonElement>(0.12);
  const [imgError, setImgError] = useState(false);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onSelect(project)}
      style={{ transitionDelay: `${(index % 2) * 80}ms` }}
      className={`reveal-scale cinema-sheen group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101014] text-right transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ff5c00]/55 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* 4:3 Media Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#16161c]">
        {!imgError ? (
          <img
            src={project.image}
            alt={project.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1b1410] via-[#121216] to-[#0a0a0d] p-6 text-center">
            <span className="font-display text-lg font-bold text-[#ff8c38]">
              {project.titleEn}
            </span>
            <span className="mt-2 text-xs text-[#9a9188]">
              {project.aspectLabel}
            </span>
          </div>
        )}

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070708]/88 via-[#070708]/25 to-transparent transition-opacity duration-300 group-hover:from-[#070708]/92"
        />

        {/* Minimal Hover Action Indicator */}
        <div className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#070708]/75 text-[#f5efe8] transition-all duration-300 group-hover:border-[#ff5c00] group-hover:bg-[#ff5c00] group-hover:text-[#070708]">
          <ArrowUpLeft size={18} />
        </div>
      </div>

      {/* Unboxed Zero-Pill Metadata & Title */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-6 md:p-7">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9a9188]">
            <span dir="ltr" className="font-display font-medium text-[#ff8c38]">
              {project.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.aspectLabel}</span>
          </div>

          <h3 className="text-xl font-bold text-[#f5efe8] transition-colors group-hover:text-[#ff8c38] md:text-2xl">
            {project.titleFa}
          </h3>

          <p className="line-clamp-2 text-sm leading-[1.8] text-[#b4aaa0]">
            {project.summary}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/8 pt-4 text-xs">
          <span className="font-medium text-[#d9cfc4] transition-colors group-hover:text-[#ff8c38]">
            مشاهده جزئیات کانسپت
          </span>
          <span dir="ltr" className="font-display text-[#9a9188]">
            {project.titleEn}
          </span>
        </div>
      </div>
    </button>
  );
}

export default function PortfolioSection({
  onSelectProject,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategoryId>('all');
  const { ref: headRef, isVisible: headVisible } = useRevealOnScroll<HTMLDivElement>(0.2);

  const filtered =
    activeCategory === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="relative bg-[#070708] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div
          ref={headRef}
          className={`reveal mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end ${
            headVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#ff8c38]">
              نمونه‌های مفهومی و نمایشی
            </p>
            <h2 className="text-3xl font-extrabold leading-tight text-[#f5efe8] md:text-4xl lg:text-5xl">
              ویترین آثار کانسپت و تبلیغات سه‌بعدی
            </h2>
          </div>

          <p className="max-w-md text-sm leading-[1.85] text-[#b4aaa0]">
            تمامی این آثار <strong className="font-semibold text-[#f5efe8]">پروژه‌های مفهومی نمایشی</strong> هستند و برای معرفی زبان بصری، کیفیت نورپردازی و رویکرد طراحی در <span className="font-display">DAXO Studio</span> تولید شده‌اند.
          </p>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="فیلتر دسته‌بندی نمونه‌کارها"
          className="mb-10 flex flex-wrap items-center gap-2"
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-10 cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                  active
                    ? 'bg-[#ff5c00] text-[#070708]'
                    : 'border border-white/12 bg-[#121216] text-[#d9cfc4] hover:border-[#ff5c00]/50 hover:text-[#f5efe8]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
