import { useState } from 'react';
import { Check, Copy, Instagram, Mail, ArrowLeft } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { useRevealOnScroll } from '../hooks/useScrollMotion';

interface ContactSectionProps {
  onStartProject: () => void;
}

export default function ContactSection({ onStartProject }: ContactSectionProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(0.15);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#0a0a0d] py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/2 bottom-[-10rem] h-[28rem] w-[42rem] translate-x-1/2 rounded-full bg-[#ff5c00]/14 blur-[140px]"
      />

      <div
        ref={ref}
        className={`reveal relative z-10 mx-auto max-w-5xl px-5 text-center md:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <p className="mb-4 text-sm font-semibold text-[#ff8c38]">
          شروع یک همکاری خلاقانه
        </p>

        <h2 className="mx-auto mb-6 max-w-3xl text-3xl font-black leading-[1.28] text-[#f5efe8] sm:text-4xl lg:text-5xl">
          ایده بعدی خود را با <span className="text-[#ff5c00]">DAXO Studio</span> بسازید
        </h2>

        <p className="mx-auto mb-12 max-w-xl text-base leading-[1.85] text-[#c9bfb4]">
          برای ثبت درخواست پروژه، مشاوره درباره تولیدات سه‌بعدی و هوش مصنوعی یا درخواست خرید <span dir="ltr" className="font-display font-semibold text-[#f5efe8]">DAXO Prompt</span> می‌توانید مستقیم از طریق ایمیل یا اینستاگرام با ما در ارتباط باشید.
        </p>

        {/* Clean Contact Details Grid */}
        <div className="mx-auto mb-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#111116] p-6">
            <Mail size={22} className="text-[#ff8c38]" />
            <span className="text-xs text-[#9a9188]">ایمیل مستقیم</span>
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              dir="ltr"
              className="font-display text-sm font-semibold text-[#f5efe8] transition-colors hover:text-[#ff8c38] md:text-base"
            >
              {STUDIO_CONTACT.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#b4aaa0] transition-colors hover:text-[#f5efe8]"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-[#ff8c38]" />
                  <span>نشانی کپی شد</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>کپی نشانی ایمیل</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#111116] p-6 transition-colors hover:border-[#ff5c00]/55">
            <Instagram size={22} className="text-[#ff8c38]" />
            <span className="text-xs text-[#9a9188]">آدرس پیج اینستاگرام</span>
            <a
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-display text-base font-semibold text-[#f5efe8] transition-colors hover:text-[#ff8c38]"
            >
              {STUDIO_CONTACT.instagramHandle}
            </a>
            <a
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-display text-xs text-[#b4aaa0] transition-colors hover:text-[#f5efe8]"
            >
              instagram.com/daxo_studio
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <button
            type="button"
            onClick={onStartProject}
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#ff5c00] px-7 py-3 text-base font-bold text-[#070708] transition-colors hover:bg-[#ff782b] sm:w-auto"
          >
            <span>ارسال پیام و درخواست</span>
            <ArrowLeft size={18} />
          </button>

          <a
            href={STUDIO_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-white/18 bg-[#121216] px-7 py-3 text-base font-semibold text-[#f5efe8] transition-colors hover:border-[#ff5c00] hover:text-[#ff8c38] sm:w-auto"
          >
            <Instagram size={18} />
            <span>دنبال کردن در اینستاگرام</span>
          </a>
        </div>
      </div>
    </section>
  );
}
