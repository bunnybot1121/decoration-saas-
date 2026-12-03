import { MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/storyboard';

export function Footer() {
  return (
    <footer className="relative z-20 rounded-t-[var(--radius-footer)] bg-[var(--color-footer-sage)] px-6 py-14 text-[var(--color-ink)] sm:px-10 lg:px-20 xl:px-24">
      <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-3">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--color-ink-muted)]">
            {BUSINESS_INFO.subtitle}
          </p>
          <h2 className="mt-2 font-display text-4xl font-medium tracking-tight">
            {BUSINESS_INFO.name}
          </h2>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink)]">
            <Star className="h-4 w-4 fill-current text-[var(--color-gold-deep)]" />
            {BUSINESS_INFO.rating}
          </p>
        </div>

        <div className="space-y-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[var(--color-ink)]">
            Studio Location
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-ink)]" />
            <span>{BUSINESS_INFO.address}</span>
          </p>
          <a
            href={BUSINESS_INFO.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.12em] uppercase text-[var(--color-ink)] underline underline-offset-4 hover:opacity-75"
          >
            Open in Google Maps
          </a>
        </div>

        <div className="space-y-3 text-sm">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[var(--color-ink)]">
            Direct Bookings
          </p>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex min-h-[44px] items-center gap-2 font-medium text-[var(--color-ink)] hover:opacity-75"
          >
            <Phone className="h-4 w-4" />
            {BUSINESS_INFO.phoneDisplay}
          </a>
          <a
            href={BUSINESS_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-ink)] px-5 text-xs font-medium tracking-[0.1em] uppercase text-[var(--color-studio-light)] hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Inquiry
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1440px] flex-col justify-between gap-2 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-ink-muted)] sm:flex-row">
        <span>© {new Date().getFullYear()} {BUSINESS_INFO.name} {BUSINESS_INFO.subtitle}</span>
        <span>Kopar Khairane, Navi Mumbai</span>
      </div>
    </footer>
  );
}
