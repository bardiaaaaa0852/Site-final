import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Instagram, Mail, Send, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

interface PurchaseRequestModalProps {
  open: boolean;
  defaultProduct?: string;
  initialMessage?: string;
  onClose: () => void;
}

export default function PurchaseRequestModal({
  open,
  defaultProduct = 'DAXO Prompt',
  initialMessage = '',
  onClose,
}: PurchaseRequestModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [productName, setProductName] = useState(defaultProduct);
  const [message, setMessage] = useState(initialMessage);
  const [error, setError] = useState('');
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (open) {
      setProductName(defaultProduct);
      setMessage(initialMessage);
      setError('');
      setMailtoUrl(null);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, defaultProduct, initialMessage]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedProduct = productName.trim() || 'DAXO Prompt';
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('لطفاً نام و نام خانوادگی خود را وارد کنید.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('لطفاً یک نشانی ایمیل معتبر وارد کنید.');
      return;
    }

    setError('');

    const bodyLines = [
      `Full Name: ${trimmedName}`,
      `Email Address: ${trimmedEmail}`,
      `Product Name: ${trimmedProduct}`,
      '',
      'Message:',
      trimmedMessage || 'Requesting information and purchase details for DAXO Prompt.',
    ];

    const url = `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
      STUDIO_CONTACT.purchaseSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    setMailtoUrl(url);

    // Trigger user's email application cleanly via anchor navigation
    const a = document.createElement('a');
    a.href = url;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="فرم درخواست خرید DAXO Prompt"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070708]/92 p-4 md:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/14 bg-[#101014] p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div className="space-y-1">
            <p dir="ltr" className="font-display text-xs font-semibold tracking-[0.18em] text-[#ff8c38] uppercase">
              DAXO Prompt · Purchase Request
            </p>
            <h2 className="text-2xl font-extrabold text-[#f5efe8]">
              فرم درخواست خرید
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن فرم"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/12 text-[#f5efe8] transition-colors hover:border-[#ff5c00] hover:text-[#ff8c38]"
          >
            <X size={18} />
          </button>
        </div>

        {mailtoUrl ? (
          <div className="space-y-6 py-2">
            <div className="rounded-xl border border-[#ff5c00]/40 bg-[#ff5c00]/10 p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-[#ff8c38]" />
                <div className="space-y-2 text-sm leading-[1.85] text-[#f5efe8]">
                  <p className="font-bold">
                    درخواست شما آماده ارسال است.
                  </p>
                  <p className="text-[#d9cfc4]">
                    برنامه ایمیل دستگاه شما برای ارسال درخواست خرید به نشانی{' '}
                    <span dir="ltr" className="font-display font-semibold text-[#ff8c38]">
                      {STUDIO_CONTACT.email}
                    </span>{' '}
                    باز خواهد شد تا پیام را ارسال کنید.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={mailtoUrl}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#ff5c00] px-5 py-2.5 text-sm font-bold text-[#070708] transition-colors hover:bg-[#ff782b]"
              >
                <Mail size={16} />
                <span>باز کردن دوباره برنامه ایمیل</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#16161c] px-5 py-2.5 text-sm font-semibold text-[#f5efe8] transition-colors hover:border-[#ff5c00]"
              >
                <Copy size={16} />
                <span>{copiedEmail ? 'ایمیل کپی شد' : 'کپی ایمیل'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm">
              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#d9cfc4] transition-colors hover:text-[#ff8c38]"
              >
                <Instagram size={16} className="text-[#ff8c38]" />
                <span>ارتباط در اینستاگرام:</span>
                <span dir="ltr" className="font-display font-semibold text-[#f5efe8]">
                  {STUDIO_CONTACT.instagramHandle}
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMailtoUrl(null)}
                className="cursor-pointer text-xs font-medium text-[#9a9188] underline underline-offset-4 hover:text-[#f5efe8]"
              >
                ویرایش فرم
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label
                htmlFor="req-fullname"
                className="block text-sm font-medium text-[#f5efe8]"
              >
                نام و نام خانوادگی
              </label>
              <input
                id="req-fullname"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="مثال: علی رضایی"
                className="min-h-11 w-full rounded-lg border border-white/14 bg-[#16161c] px-4 py-2.5 text-sm text-[#f5efe8] placeholder:text-[#7a726a] transition-colors focus:border-[#ff5c00] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="req-email"
                className="block text-sm font-medium text-[#f5efe8]"
              >
                نشانی ایمیل
              </label>
              <input
                id="req-email"
                type="email"
                dir="ltr"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="font-display min-h-11 w-full rounded-lg border border-white/14 bg-[#16161c] px-4 py-2.5 text-left text-sm text-[#f5efe8] placeholder:text-[#7a726a] transition-colors focus:border-[#ff5c00] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="req-product"
                className="block text-sm font-medium text-[#f5efe8]"
              >
                نام محصول
              </label>
              <input
                id="req-product"
                type="text"
                dir="ltr"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="font-display min-h-11 w-full rounded-lg border border-white/14 bg-[#16161c] px-4 py-2.5 text-left text-sm font-semibold text-[#ff8c38] transition-colors focus:border-[#ff5c00] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="req-message"
                className="block text-sm font-medium text-[#f5efe8]"
              >
                پیام و توضیحات
              </label>
              <textarea
                id="req-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="هر پرسش یا توضیحی درباره درخواست خود دارید اینجا بنویسید..."
                className="w-full resize-none rounded-lg border border-white/14 bg-[#16161c] px-4 py-3 text-sm leading-[1.7] text-[#f5efe8] placeholder:text-[#7a726a] transition-colors focus:border-[#ff5c00] focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-[#ff5c00]/40 bg-[#ff5c00]/12 px-4 py-2.5 text-xs font-medium text-[#ff9f5a]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#ff5c00] px-6 py-3 text-base font-bold text-[#070708] transition-colors hover:bg-[#ff782b]"
            >
              <Send size={17} />
              <span>ارسال درخواست از طریق ایمیل</span>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-[#9a9188]">
              <span>ارسال مستقیم به {STUDIO_CONTACT.email}</span>
              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#d9cfc4] transition-colors hover:text-[#ff8c38]"
              >
                <Instagram size={14} className="text-[#ff8c38]" />
                <span dir="ltr" className="font-display font-semibold">
                  {STUDIO_CONTACT.instagramHandle}
                </span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
