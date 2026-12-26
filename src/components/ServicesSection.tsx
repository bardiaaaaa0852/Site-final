import { useState, type MouseEvent } from 'react';
import { SERVICES, type ServiceItem } from '../data/studioData';
import { useRevealOnScroll } from '../hooks/useScrollMotion';

function ServiceVisual({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  switch (iconKey) {
    case 'ai':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="h-16 w-28" aria-hidden="true">
          <circle cx="60" cy="36" r="26" stroke="#ff5c00" strokeWidth="1.2" strokeOpacity="0.45" />
          <circle cx="60" cy="36" r="16" stroke="#f5efe8" strokeWidth="1.2" strokeOpacity="0.7" />
          <path d="M60 4V16M60 56V68M28 36H40M80 36H92" stroke="#ff8c38" strokeWidth="1.5" />
          <polygon points="60,24 72,36 60,48 48,36" fill="#ff5c00" fillOpacity="0.88" />
        </svg>
      );
    case 'cgi':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="h-16 w-28" aria-hidden="true">
          <polygon points="60,10 92,26 92,48 60,64 28,48 28,26" stroke="#f5efe8" strokeWidth="1.2" strokeOpacity="0.7" />
          <path d="M60 10V36M92 26L60 36M28 26L60 36M60 36V64" stroke="#ff5c00" strokeWidth="1.4" />
          <polygon points="60,26 78,35 60,44 42,35" fill="#ff5c00" fillOpacity="0.28" stroke="#ff8c38" strokeWidth="1" />
        </svg>
      );
    case 'motion':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="h-16 w-28" aria-hidden="true">
          <ellipse cx="60" cy="36" rx="40" ry="16" transform="rotate(-14 60 36)" stroke="#ff5c00" strokeWidth="1.4" />
          <ellipse cx="60" cy="36" rx="34" ry="12" transform="rotate(18 60 36)" stroke="#f5efe8" strokeWidth="1.1" strokeOpacity="0.6" />
          <circle cx="96" cy="27" r="4" fill="#ff8c38" />
          <circle cx="26" cy="44" r="3" fill="#f5efe8" fillOpacity="0.85" />
        </svg>
      );
    case 'video':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="h-16 w-28" aria-hidden="true">
          <rect x="20" y="14" width="80" height="44" rx="6" stroke="#f5efe8" strokeWidth="1.2" strokeOpacity="0.65" />
          <rect x="28" y="21" width="64" height="30" rx="2" stroke="#ff5c00" strokeWidth="1" strokeOpacity="0.5" />
          <polygon points="53,27 72,36 53,45" fill="#ff5c00" />
        </svg>
      );
    case 'poster':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="h-16 w-28" aria-hidden="true">
          <rect x="34" y="8" width="52" height="56" rx="3" stroke="#f5efe8" strokeWidth="1.2" strokeOpacity="0.7" />
          <rect x="42" y="16" width="36" height="24" fill="#ff5c00" fillOpacity="0.22" stroke="#ff5c00" strokeWidth="1.2" />
          <line x1="42" y1="48" x2="78" y2="48" stroke="#f5efe8" strokeWidth="1.5" strokeOpacity="0.8" />
          <line x1="42" y1="54" x2="64" y2="54" stroke="#9a9188" strokeWidth="1.2" />
        </svg>
      );
    case 'product':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="h-16 w-28" aria-hidden="true">
          <ellipse cx="60" cy="54" rx="34" ry="8" stroke="#ff5c00" strokeWidth="1.2" strokeOpacity="0.6" />
          <rect x="44" y="16" width="32" height="36" rx="5" fill="#18181f" stroke="#f5efe8" strokeWidth="1.3" strokeOpacity="0.8" />
          <rect x="52" y="10" width="16" height="6" rx="2" fill="#ff5c00" />
          <line x1="48" y1="24" x2="48" y2="44" stroke="#ff8c38" strokeWidth="1.5" strokeOpacity="0.85" />
        </svg>
      );
    case 'social':
      return (
        <svg viewBox="0 0 120 72" fill="none" className="h-16 w-28" aria-hidden="true">
          <rect x="26" y="14" width="24" height="44" rx="4" stroke="#f5efe8" strokeWidth="1.1" strokeOpacity="0.55" />
          <rect x="48" y="8" width="28" height="56" rx="5" fill="#18181f" stroke="#ff5c00" strokeWidth="1.4" />
          <rect x="74" y="18" width="22" height="36" rx="4" stroke="#f5efe8" strokeWidth="1.1" strokeOpacity="0.45" />
          <circle cx="62" cy="36" r="6" fill="#ff5c00" fillOpacity="0.85" />
        </svg>
      );
  }
}

function ServiceCard({
  service,
  delayMs,
}: {
  service: ServiceItem;
  delayMs: number;
}) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.12);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  return (
    <article
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-[#101014] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ff5c00]/45 md:p-8 ${
        service.featured ? 'md:col-span-2 lg:col-span-3' : 'md:col-span-1 lg:col-span-2'
      } ${isVisible ? 'is-visible' : ''}`}
    >
      {/* Interactive pointer-tracking warm orange glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(255,92,0,0.14), transparent 65%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-7">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="font-display tabular-nums text-xs font-semibold text-[#ff8c38]">
              {service.index}.
            </span>
            <p dir="ltr" className="font-display text-xs font-medium tracking-[0.08em] text-[#9a9188]">
              {service.titleEn}
            </p>
          </div>
          <div className="transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2">
            <ServiceVisual iconKey={service.iconKey} />
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#f5efe8] transition-colors group-hover:text-white md:text-2xl">
            {service.titleFa}
          </h3>
          <p className="text-sm leading-[1.85] text-[#c9bfb4] md:text-[15px]">
            {service.description}
          </p>
        </div>

        <div className="border-t border-white/8 pt-4 text-xs font-medium text-[#9a9188]">
          {service.focus}
        </div>
      </div>
    </article>
  );
}

export default function ServicesSection() {
  const { ref: headRef, isVisible: headVisible } = useRevealOnScroll<HTMLDivElement>(0.2);

  return (
    <section
      id="services"
      className="relative bg-[#0a0a0d] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div
          ref={headRef}
          className={`reveal mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end ${
            headVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#ff8c38]">خدمات تخصصی استودیو</p>
            <h2 className="text-3xl font-extrabold leading-tight text-[#f5efe8] md:text-4xl lg:text-5xl">
              ترکیب هنر بصری و فناوری برای خلق آثار متمایز
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.85] text-[#b4aaa0] md:text-base">
            از ایده‌پردازی مفهومی تا رندر نهایی، هر سرویس با تمرکز بر کیفیت نور، بافت و هویت برند طراحی می‌شود.
          </p>
        </div>

        {/* Asymmetric Bento Grid: 2 featured cards on top (3+3), 5 balanced cards below */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              delayMs={(idx % 3) * 70}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
