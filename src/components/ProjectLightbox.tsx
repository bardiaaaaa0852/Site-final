import { useEffect, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioProject } from '../data/studioData';

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onStartSimilar: (projectTitle: string) => void;
}

export default function ProjectLightbox({
  project,
  onClose,
  onPrev,
  onNext,
  onStartSimilar,
}: ProjectLightboxProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNext();
      if (e.key === 'ArrowRight') onPrev();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNext, onPrev]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`جزئیات پروژه ${project.titleFa}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070708]/92 p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/14 bg-[#0f0f13] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0f0f13]/96 px-5 py-4 md:px-7">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9a9188]">
            <span dir="ltr" className="font-display font-semibold text-[#ff8c38]">
              {project.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.aspectLabel}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="پروژه قبلی"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#f5efe8] transition-colors hover:border-[#ff5c00] hover:text-[#ff8c38]"
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="پروژه بعدی"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#f5efe8] transition-colors hover:border-[#ff5c00] hover:text-[#ff8c38]"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن پنجره"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#f5efe8] transition-colors hover:border-[#ff5c00] hover:bg-[#ff5c00] hover:text-[#070708]"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="grid grid-cols-1 gap-8 p-5 md:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#15151b]">
              {!imgError ? (
                <img
                  src={project.image}
                  alt={project.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#15151b] p-6 text-center text-[#ff8c38]">
                  {project.titleEn}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-5">
              <div className="space-y-2">
                <p dir="ltr" className="font-display text-xs tracking-[0.12em] text-[#9a9188]">
                  {project.titleEn}
                </p>
                <h3 className="text-2xl font-extrabold text-[#f5efe8] md:text-3xl">
                  {project.titleFa}
                </h3>
              </div>

              <p className="text-sm leading-[1.9] text-[#c9bfb4] md:text-[15px]">
                {project.summary}
              </p>

              <div className="divide-y divide-white/10 border-y border-white/10 text-sm">
                <div className="py-3.5">
                  <span className="block text-xs text-[#ff8c38]">نورپردازی</span>
                  <span className="mt-1 block text-[#f5efe8]">
                    {project.direction.lighting}
                  </span>
                </div>
                <div className="py-3.5">
                  <span className="block text-xs text-[#ff8c38]">دوربین و قاب‌بندی</span>
                  <span className="mt-1 block text-[#f5efe8]">
                    {project.direction.camera}
                  </span>
                </div>
                <div className="py-3.5">
                  <span className="block text-xs text-[#ff8c38]">متریال و بافت</span>
                  <span className="mt-1 block text-[#f5efe8]">
                    {project.direction.material}
                  </span>
                </div>
              </div>

              <div className="text-xs text-[#9a9188]">
                {project.tags.join(' · ')}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-[#9a9188]">
                یادداشت: این اثر یک پروژه مفهومی نمایشی است و به‌عنوان سفارش مشتری اجرا نشده است.
              </p>
              <button
                type="button"
                onClick={() => onStartSimilar(project.titleFa)}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#ff5c00] px-6 py-3 text-sm font-bold text-[#070708] transition-colors hover:bg-[#ff782b]"
              >
                <span>درخواست پروژه با این سبک</span>
                <ArrowLeft size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
