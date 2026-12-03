import { useEffect, useState, type FormEvent } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/storyboard';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  eventStyle?: string | null;
}

export function BookingDrawer({
  isOpen,
  onClose,
  eventStyle,
}: BookingDrawerProps) {
  const [name, setName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hi ${BUSINESS_INFO.name}! I'd like to inquire about ${
      eventStyle ? `${eventStyle} decor` : 'an event decoration setup'
    }${eventDate ? ` on ${eventDate}` : ''}.`,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2B2420]/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col justify-between bg-[var(--color-card-solid)] p-6 shadow-[var(--shadow-drawer)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-gold-deep)]">
                Consultation Request
              </p>
              <h3
                id="drawer-title"
                className="mt-1 font-display text-3xl font-medium text-[var(--color-ink)]"
              >
                Reserve Your Date
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close inquiry drawer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink)] hover:bg-[var(--color-studio)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {eventStyle && (
            <div className="mt-6 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-studio-light)] p-4 text-sm">
              <p className="font-semibold text-[var(--color-ink)]">
                Selected Category: {eventStyle}
              </p>
            </div>
          )}

          {submitted ? (
            <div className="mt-8 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-studio-light)] p-6 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-footer-sage)] text-[var(--color-ink)]">
                <Check className="h-5 w-5" />
              </div>
              <h4 className="mt-4 font-display text-2xl font-medium text-[var(--color-ink)]">
                Inquiry Ready
              </h4>
              <p className="mt-2 text-base text-[var(--color-ink-muted)]">
                Thank you{name ? `, ${name}` : ''}. Send your details directly
                on WhatsApp for immediate availability in Navi Mumbai.
              </p>
              <a
                href={`${BUSINESS_INFO.whatsappHref}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--color-ink)] px-5 text-sm font-medium text-[var(--color-studio-light)] hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-ink-muted)]"
                >
                  Your Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  className="mt-1.5 min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-white px-3.5 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink-subtle)]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-date"
                  className="block text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-ink-muted)]"
                >
                  Event Date
                </label>
                <input
                  id="inquiry-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="mt-1.5 min-h-[48px] w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-white px-3.5 text-base text-[var(--color-ink)]"
                />
              </div>

              <button
                type="submit"
                className="mt-2 min-h-[48px] w-full rounded-full bg-[var(--color-ink)] px-6 text-sm font-medium text-[var(--color-studio-light)] hover:opacity-90 active:scale-[0.99]"
              >
                Confirm Inquiry Details
              </button>
            </form>
          )}
        </div>

        <p className="border-t border-[var(--color-border)] pt-4 text-sm text-[var(--color-ink-muted)]">
          {BUSINESS_INFO.name} · {BUSINESS_INFO.phoneDisplay}
        </p>
      </div>
    </div>
  );
}
