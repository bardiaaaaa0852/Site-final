import { ArrowDownLeft, ArrowLeft } from 'lucide-react';
import HeroSculpture3D from './HeroSculpture3D';

interface HeroSectionProps {
  onStartProject: () => void;
}

export default function HeroSection({ onStartProject }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#070708] pt-24 pb-20 md:pt-28 md:pb-24"
    >
      {/* Ambient cinematic lighting washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studio-grid-bg opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-[14%] h-[34rem] w-[34rem] rounded-full bg-[#ff5c00]/16 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] bottom-[-12%] h-[28rem] w-[28rem] rounded-full bg-[#ff8c38]/10 blur-[120px]"
      />

      {/* Interactive WebGL 3D geometric sculpture & orange ember particles */}
      <HeroSculpture3D />

      {/* Subtle directional scrim ensuring crisp WCAG contrast over 3D canvas on all screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#070708]/90 via-[#070708]/45 to-transparent lg:from-[#070708]/88 lg:via-[#070708]/30 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070708] to-transparent"
      />

      {/* Hero Foreground Content (aligned right in RTL, leaving left canvas open for the 3D sculpture) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10">
        <div className="max-w-2xl">
          {/* Clean unboxed studio identity */}
          <p
            dir="ltr"
            className="font-display mb-5 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.28em] text-[#ff8c38] uppercase md:text-base"
          >
            <span>DAXO Studio</span>
          </p>

          <h1 className="mb-6 text-4xl font-black leading-[1.22] text-[#f5efe8] sm:text-5xl lg:text-[3.75rem]">
            جایی که خلاقیت،
            <br />
            <span className="text-[#ff5c00]">هوش مصنوعی</span> و هنر سه‌بعدی
            به‌هم می‌رسند
          </h1>

          <p className="mb-10 max-w-xl text-base leading-[1.85] text-[#d9cfc4] md:text-lg">
            در <span className="font-display font-semibold text-[#f5efe8]">DAXO Studio</span>،
            تصاویر تبلیغاتی سینمایی، رندرهای سه‌بعدی <span className="font-display">CGI</span>،
            موشن گرافیک و ابزارهای تخصصی خلق تصویر را با استاندارد جهانی طراحی می‌کنیم.
          </p>

          {/* Exact two requested CTAs */}
          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#portfolio"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-[#ff5c00] px-7 py-3 text-base font-bold text-[#070708] whitespace-nowrap transition-all duration-200 hover:bg-[#ff7a2e] active:scale-[0.98]"
            >
              <span>مشاهده نمونه‌کارها</span>
              <ArrowDownLeft
                size={18}
                className="transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>

            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-white/18 bg-[#121216]/85 px-7 py-3 text-base font-semibold text-[#f5efe8] whitespace-nowrap transition-all duration-200 hover:border-[#ff5c00] hover:text-[#ff8c38] active:scale-[0.98]"
            >
              <span>شروع همکاری</span>
              <ArrowLeft
                size={18}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom discipline ribbon — clean unboxed typography */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 hidden px-10 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-xs text-[#9a9188]">
          <div dir="ltr" className="font-display flex items-center gap-4 tracking-[0.12em]">
            <span>AI Visual Production</span>
            <span aria-hidden="true">·</span>
            <span>3D &amp; CGI Advertising</span>
            <span aria-hidden="true">·</span>
            <span>Motion Graphics</span>
          </div>
          <span className="text-[#d9cfc4]">برای کشف جزئیات به پایین اسکرول کنید ↓</span>
        </div>
      </div>
    </section>
  );
}
