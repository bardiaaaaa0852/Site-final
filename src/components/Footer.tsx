import { STUDIO_CONTACT } from '../data/studioData';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070708] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 md:flex-row md:px-10">
        <div className="text-center md:text-right">
          <a
            href="#top"
            dir="ltr"
            className="font-display text-xl font-black tracking-[0.14em] text-[#f5efe8]"
          >
            DAXO <span className="text-[#ff5c00]">Studio</span>
          </a>
          <p className="mt-2 text-xs text-[#9a9188]">
            استودیو خلاقیت، هوش مصنوعی، تبلیغات سه‌بعدی و موشن گرافیک
          </p>
        </div>

        <nav
          aria-label="لینک‌های فوتر"
          className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#b4aaa0]"
        >
          <a href="#services" className="transition-colors hover:text-[#f5efe8]">
            خدمات
          </a>
          <a href="#portfolio" className="transition-colors hover:text-[#f5efe8]">
            نمونه‌کارها
          </a>
          <a
            href="#daxo-prompt"
            dir="ltr"
            className="font-display transition-colors hover:text-[#f5efe8]"
          >
            DAXO Prompt
          </a>
          <a href="#about" className="transition-colors hover:text-[#f5efe8]">
            درباره ما
          </a>
          <a href="#contact" className="transition-colors hover:text-[#f5efe8]">
            تماس
          </a>
        </nav>

        <div className="flex flex-col items-center gap-1.5 text-xs text-[#9a9188] md:items-end">
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              dir="ltr"
              className="font-display transition-colors hover:text-[#ff8c38]"
            >
              {STUDIO_CONTACT.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-display transition-colors hover:text-[#ff8c38]"
            >
              {STUDIO_CONTACT.instagramHandle}
            </a>
          </div>
          <p dir="ltr" className="font-display tabular-nums text-[#7c746c]">
            © {new Date().getFullYear()} DAXO Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
