import { useRevealOnScroll } from '../hooks/useScrollMotion';

const PILLARS = [
  {
    index: '01',
    title: 'هوش مصنوعی با نگاه کارگردانی',
    text: 'فناوری هوش مصنوعی برای ما صرفاً یک ابزار تولید سریع نیست؛ بلکه بوم جدیدی است که با کارگردانی هنری دقیق، نورپردازی کنترل‌شده و زیبایی‌شناسی اصیل هدایت می‌شود.',
  },
  {
    index: '02',
    title: 'دقت در متریال، نور و فرم سه‌بعدی',
    text: 'در دنیای تولیدات سه‌بعدی و CGI، باورپذیری در جزئیات است. از انعکاس ظریف فلز برس‌خورده تا شکست نور درون شیشه، هر فریم با وسواس طراحی می‌شود.',
  },
  {
    index: '03',
    title: 'موشن گرافیک و ریتم سینمایی',
    text: 'حرکت زمانی قدرتمند است که معنا داشته باشد. ریتم، دوربین و تایپوگرافی متحرک در کنار هم تجربه‌ای به یاد ماندنی و مدرن برای مخاطب خلق می‌کنند.',
  },
];

export default function AboutSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.15);

  return (
    <section
      id="about"
      className="relative bg-[#070708] py-24 md:py-32"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 md:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Headline & Philosophy */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#ff8c38]">
                درباره <span dir="ltr" className="font-display">DAXO Studio</span>
              </p>
              <h2 className="text-3xl font-black leading-[1.3] text-[#f5efe8] sm:text-4xl lg:text-[2.9rem]">
                یک استودیو فناوری‌محور برای خلق{' '}
                <span className="text-[#ff5c00]">تجربه‌های بصری ماندگار</span>
              </h2>
            </div>

            <p className="max-w-2xl text-base leading-[1.95] text-[#c9bfb4] md:text-lg">
              <span dir="ltr" className="font-display font-semibold text-[#f5efe8]">
                DAXO Studio
              </span>{' '}
              یک استودیو خلاقیت و فناوری بصری است که هوش مصنوعی، طراحی گرافیک، تولید سه‌بعدی و موشن گرافیک را با یکدیگر ترکیب می‌کند تا آثاری جسورانه، سینمایی و متفاوت بسازد. هدف ما تبدیل ایده‌های خلاقانه به تصاویری است که در میان شلوغی دنیای دیجیتال، فوراً توجه را جلب و در ذهن مخاطب ماندگار می‌شوند.
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {PILLARS.map((pillar) => (
                <div key={pillar.index} className="space-y-2">
                  <span className="font-display tabular-nums text-xs font-semibold text-[#ff8c38]">
                    {pillar.index}.
                  </span>
                  <h3 className="text-base font-bold text-[#f5efe8]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-[1.8] text-[#a79e95]">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Abstract Architectural Graphic Visual */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#141419] via-[#0d0d11] to-[#070708] p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[#ff5c00]/20 blur-3xl"
              />
              <svg
                viewBox="0 0 360 360"
                fill="none"
                className="relative z-10 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="daxo-ring" x1="0" y1="0" x2="360" y2="360">
                    <stop offset="0%" stopColor="#ff8c38" />
                    <stop offset="50%" stopColor="#ff5c00" />
                    <stop offset="100%" stopColor="#3a1604" />
                  </linearGradient>
                </defs>
                <circle
                  cx="180"
                  cy="180"
                  r="138"
                  stroke="rgba(245,239,232,0.12)"
                  strokeWidth="1"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="112"
                  stroke="url(#daxo-ring)"
                  strokeWidth="2.5"
                  strokeDasharray="160 36 80 28"
                />
                <polygon
                  points="180,62 282,121 282,239 180,298 78,239 78,121"
                  stroke="rgba(245,239,232,0.22)"
                  strokeWidth="1.2"
                />
                <polygon
                  points="180,96 254,180 180,264 106,180"
                  stroke="#ff5c00"
                  strokeWidth="1.6"
                  fill="rgba(255,92,0,0.09)"
                />
                <circle cx="180" cy="180" r="34" fill="#ff5c00" fillOpacity="0.92" />
                <circle cx="180" cy="180" r="14" fill="#070708" />
                <line x1="36" y1="180" x2="324" y2="180" stroke="rgba(245,239,232,0.1)" strokeWidth="1" />
                <line x1="180" y1="36" x2="180" y2="324" stroke="rgba(245,239,232,0.1)" strokeWidth="1" />
              </svg>
              <div className="pointer-events-none absolute inset-x-0 bottom-6 text-center">
                <p dir="ltr" className="font-display text-xs tracking-[0.26em] text-[#9a9188] uppercase">
                  AI · 3D · Motion
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
