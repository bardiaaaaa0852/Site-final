import { useMemo, useState } from 'react';
import {
  Camera,
  Check,
  Copy,
  Layers,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  DAXO_PROMPT_FEATURES,
  PROMPT_COMPOSITIONS,
  PROMPT_LENSES,
  PROMPT_LIGHTING,
  PROMPT_STYLES,
} from '../data/studioData';
import { useRevealOnScroll } from '../hooks/useScrollMotion';

interface DaxoPromptSectionProps {
  onOpenPurchase: () => void;
}

export default function DaxoPromptSection({
  onOpenPurchase,
}: DaxoPromptSectionProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.12);
  const [introOpen, setIntroOpen] = useState(false);

  // Interactive preview state inside the realistic Android smartphone mockup
  const [styleId, setStyleId] = useState(PROMPT_STYLES[0].id);
  const [lensId, setLensId] = useState(PROMPT_LENSES[0].id);
  const [lightId, setLightId] = useState(PROMPT_LIGHTING[0].id);
  const [compId, setCompId] = useState(PROMPT_COMPOSITIONS[0].id);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const generatedPrompt = useMemo(() => {
    const s = PROMPT_STYLES.find((x) => x.id === styleId) ?? PROMPT_STYLES[0];
    const l = PROMPT_LENSES.find((x) => x.id === lensId) ?? PROMPT_LENSES[0];
    const g = PROMPT_LIGHTING.find((x) => x.id === lightId) ?? PROMPT_LIGHTING[0];
    const c =
      PROMPT_COMPOSITIONS.find((x) => x.id === compId) ?? PROMPT_COMPOSITIONS[0];
    return `Luxury obsidian product centerpiece, ${s.promptFragment}, ${l.promptFragment}, ${g.promptFragment}, ${c.promptFragment}, crisp studio detail, zero text.`;
  }, [styleId, lensId, lightId, compId]);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      setCopiedPrompt(false);
    }
  };

  return (
    <section
      id="daxo-prompt"
      className="relative overflow-hidden bg-[#0a0a0d] py-24 md:py-32"
    >
      {/* Dramatic Orange Product Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[18%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff5c00]/16 blur-[145px]"
      />

      <div
        ref={ref}
        className={`reveal relative z-10 mx-auto max-w-7xl px-5 md:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Content Column (Right in RTL) */}
          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-4">
              <p dir="ltr" className="font-display inline-block text-sm font-semibold tracking-[0.2em] text-[#ff8c38] uppercase">
                Android Application · DAXO Prompt
              </p>

              <h2 className="text-3xl font-black leading-[1.28] text-[#f5efe8] sm:text-4xl lg:text-5xl">
                اپلیکیشن <span dir="ltr" className="font-display text-[#ff5c00]">DAXO Prompt</span>
                <br />
                ساخت حرفه‌ای پرامپت تصویرسازی
              </h2>

              <p className="max-w-xl text-base leading-[1.9] text-[#c9bfb4]">
                <span dir="ltr" className="font-display font-semibold text-[#f5efe8]">
                  DAXO Prompt
                </span>{' '}
                یک اپلیکیشن اندرویدی مبتنی بر هوش مصنوعی است که به شما کمک می‌کند ایده‌های خام را با انتخاب دقیق سبک، دوربین، لنز، نورپردازی و ترکیب‌بندی به پرامپت‌های حرفه‌ای تولید تصویر تبدیل کنید.
              </p>
            </div>

            {/* 6 Clean Unboxed Feature Items */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-5 border-y border-white/10 py-7 sm:grid-cols-2">
              {DAXO_PROMPT_FEATURES.map((feat, i) => (
                <div key={feat.title} className="space-y-1">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[#f5efe8]">
                    <span className="font-display tabular-nums text-xs text-[#ff8c38]">
                      0{i + 1}.
                    </span>
                    <span>{feat.title}</span>
                  </h3>
                  <p className="text-xs leading-[1.75] text-[#a79e95]">
                    {feat.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Exact two requested buttons */}
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onOpenPurchase}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-lg bg-[#ff5c00] px-7 py-3 text-base font-bold text-[#070708] whitespace-nowrap transition-all duration-200 hover:bg-[#ff782b] active:scale-[0.98]"
              >
                درخواست خرید
              </button>

              <button
                type="button"
                onClick={() => setIntroOpen(true)}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-lg border border-white/18 bg-[#121216] px-7 py-3 text-base font-semibold text-[#f5efe8] whitespace-nowrap transition-all duration-200 hover:border-[#ff5c00] hover:text-[#ff8c38] active:scale-[0.98]"
              >
                معرفی DAXO Prompt
              </button>
            </div>
          </div>

          {/* 3D Interactive Smartphone Mockup Column (Left in RTL) */}
          <div className="flex justify-center [perspective:1400px] lg:col-span-6 lg:justify-end">
            <div className="phone-float-3d relative w-full max-w-[340px]">
              {/* Subtle metallic side glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-[3rem] bg-gradient-to-tr from-[#ff5c00]/28 via-transparent to-[#ff8c38]/18 blur-2xl"
              />

              {/* Android Phone Outer Chassis */}
              <div className="relative rounded-[2.6rem] border border-white/18 bg-gradient-to-b from-[#23232a] via-[#121216] to-[#0a0a0d] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
                {/* Inner Screen */}
                <div className="relative overflow-hidden rounded-[2.1rem] border border-white/8 bg-[#0b0b0f] p-4">
                  {/* Minimal Android punch-hole camera */}
                  <div className="mb-4 flex items-center justify-between px-1">
                    <span dir="ltr" className="font-display text-xs font-bold tracking-[0.12em] text-[#f5efe8]">
                      DAXO <span className="text-[#ff5c00]">Prompt</span>
                    </span>
                    <div
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full border border-white/15 bg-[#050506]"
                    />
                    <span className="text-[11px] text-[#9a9188]">پیش‌نمایش تعاملی</span>
                  </div>

                  {/* Interactive Prompt Builder Controls inside the Phone Screen */}
                  <div className="space-y-3.5 text-right">
                    {/* Style */}
                    <div>
                      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#d9cfc4]">
                        <Sparkles size={12} className="text-[#ff8c38]" />
                        <span>سبک بصری</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {PROMPT_STYLES.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setStyleId(opt.id)}
                            className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                              styleId === opt.id
                                ? 'bg-[#ff5c00] text-[#070708]'
                                : 'bg-[#17171e] text-[#c9bfb4] hover:bg-[#20202a]'
                            }`}
                          >
                            {opt.labelFa}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Camera & Lens */}
                    <div>
                      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#d9cfc4]">
                        <Camera size={12} className="text-[#ff8c38]" />
                        <span>دوربین و لنز</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {PROMPT_LENSES.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            dir="ltr"
                            onClick={() => setLensId(opt.id)}
                            className={`font-display cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                              lensId === opt.id
                                ? 'bg-[#f5efe8] text-[#070708]'
                                : 'bg-[#17171e] text-[#c9bfb4] hover:bg-[#20202a]'
                            }`}
                          >
                            {opt.labelFa}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Lighting */}
                    <div>
                      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#d9cfc4]">
                        <Sun size={12} className="text-[#ff8c38]" />
                        <span>نورپردازی</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {PROMPT_LIGHTING.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setLightId(opt.id)}
                            className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                              lightId === opt.id
                                ? 'border border-[#ff5c00] bg-[#ff5c00]/18 text-[#ff8c38]'
                                : 'border border-white/8 bg-[#17171e] text-[#c9bfb4] hover:bg-[#20202a]'
                            }`}
                          >
                            {opt.labelFa}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Composition */}
                    <div>
                      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#d9cfc4]">
                        <Layers size={12} className="text-[#ff8c38]" />
                        <span>ترکیب‌بندی</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {PROMPT_COMPOSITIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setCompId(opt.id)}
                            className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                              compId === opt.id
                                ? 'border border-[#ff5c00] bg-[#ff5c00]/18 text-[#ff8c38]'
                                : 'border border-white/8 bg-[#17171e] text-[#c9bfb4] hover:bg-[#20202a]'
                            }`}
                          >
                            {opt.labelFa}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Live Prompt Output Panel */}
                    <div className="rounded-xl border border-[#ff5c00]/30 bg-[#121218] p-3">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#ff8c38]">
                          <SlidersHorizontal size={12} />
                          خروجی پرامپت
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyPrompt}
                          className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-[#f5efe8] transition-colors hover:bg-white/10"
                        >
                          {copiedPrompt ? (
                            <>
                              <Check size={12} className="text-[#ff8c38]" />
                              <span>کپی شد</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} />
                              <span>کپی</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p
                        dir="ltr"
                        className="font-mono-tech text-left text-[11px] leading-[1.6] text-[#e8dfd6]"
                      >
                        {generatedPrompt}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Overview Modal («معرفی DAXO Prompt») */}
      {introOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="معرفی اپلیکیشن DAXO Prompt"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070708]/92 p-4 md:p-6"
          onClick={() => setIntroOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/14 bg-[#101014] p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div className="space-y-1">
                <p dir="ltr" className="font-display text-xs font-semibold tracking-[0.18em] text-[#ff8c38] uppercase">
                  DAXO Prompt · Overview
                </p>
                <h3 className="text-2xl font-extrabold text-[#f5efe8]">
                  معرفی کامل <span dir="ltr" className="font-display">DAXO Prompt</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIntroOpen(false)}
                aria-label="بستن"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#f5efe8] transition-colors hover:border-[#ff5c00] hover:text-[#ff8c38]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 text-sm leading-[1.9] text-[#c9bfb4] md:text-[15px]">
              <p>
                بسیاری از کاربران در تبدیل تصویر ذهنی خود به متن دقیق انگلیسی برای موتورهای تولید تصویر با چالش روبه‌رو هستند. <span dir="ltr" className="font-display font-semibold text-[#f5efe8]">DAXO Prompt</span> برای ساده‌سازی همین مسیر در محیط اندروید طراحی شده است.
              </p>

              <p>
                در این اپلیکیشن، به‌جای آزمون و خطای طولانی با عبارت‌های پراکنده، عناصر کلیدی تصویرسازی شامل سبک هنری، نوع دوربین و لنز، نورپردازی استودیویی و زاویه ترکیب‌بندی را گام‌به‌گام انتخاب می‌کنید و ساختاری دقیق و قابل استفاده دریافت می‌کنید.
              </p>

              <div className="space-y-3 border-t border-white/10 pt-5">
                <h4 className="font-bold text-[#f5efe8]">مسیر کار در اپلیکیشن</h4>
                <ol className="space-y-2.5 text-sm text-[#c9bfb4]">
                  <li>۱. تعریف سوژه اصلی و انتخاب سبک بصری مورد نظر</li>
                  <li>۲. تنظیم دقیق لنز، عمق میدان و پرسپکتیو دوربین</li>
                  <li>۳. تعیین نورپردازی، اتمسفر و ترکیب‌بندی صحنه</li>
                  <li>۴. دریافت پرامپت نهایی آماده برای استفاده در ابزارهای تصویرسازی</li>
                </ol>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setIntroOpen(false)}
                className="min-h-11 cursor-pointer rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-[#f5efe8] transition-colors hover:border-white/35"
              >
                بستن
              </button>
              <button
                type="button"
                onClick={() => {
                  setIntroOpen(false);
                  onOpenPurchase();
                }}
                className="min-h-11 cursor-pointer rounded-lg bg-[#ff5c00] px-6 py-2.5 text-sm font-bold text-[#070708] transition-colors hover:bg-[#ff782b]"
              >
                ثبت درخواست خرید
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
