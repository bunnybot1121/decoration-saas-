import { useState } from 'react';
import { ArrowUpRight, Images, Star } from 'lucide-react';
import {
  CLIENT_REVIEWS,
  EVENT_CATEGORIES,
  type EventCategory,
} from '../data/events';
import { BUSINESS_INFO } from '../data/storyboard';
import { EventGalleryModal } from './EventGalleryModal';

interface CelebrationsSectionProps {
  onBookCategory: (categoryTitle: string) => void;
}

export function CelebrationsSection({
  onBookCategory,
}: CelebrationsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<EventCategory | null>(
    null,
  );

  return (
    <section
      id="celebrations"
      className="relative z-20 bg-[var(--color-studio-light)] px-6 py-20 sm:px-10 sm:py-28 lg:px-20 xl:px-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header + Quick Category Pills */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-border)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[var(--color-gold-deep)] sm:text-sm">
              Event Portfolio
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
              Celebrations{' '}
              <span className="font-display text-5xl font-normal text-[var(--color-gold-deep)] sm:text-6xl">
                We Style
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              Select any event type below to browse setup photos, floral &amp;
              balloon details, and guest capacities.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {EVENT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className="min-h-[46px] rounded-full border border-[var(--color-border-strong)] bg-[var(--color-card-solid)] px-5 text-xs font-bold tracking-[0.08em] uppercase text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-studio-light)] sm:text-sm"
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* 5 Event Category Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {EVENT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category)}
              className="group flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-card-solid)] text-left shadow-[var(--shadow-card)] hover:border-[var(--color-border-strong)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-studio)]">
                <img
                  src={category.cover}
                  alt={category.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#2B2420]/85 px-3 py-1 text-xs font-medium text-[#FCF7F1]">
                  <Images className="h-3.5 w-3.5" />
                  {category.photos.length} Photos
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-gold-deep)]">
                    {category.guestRange}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[var(--color-ink)] sm:text-[1.75rem]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                    {category.subtitle}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-ink)] group-hover:text-[var(--color-gold-deep)]">
                  View Photos
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Enhanced Google Reviews Strip */}
        <div className="mt-20 border-t border-[var(--color-border)] pt-14">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-card-solid)] px-4 py-2">
                <span className="text-xl font-bold text-[var(--color-ink)]">
                  {BUSINESS_INFO.ratingScore} / 5.0
                </span>
                <span className="flex gap-0.5 text-[var(--color-gold-deep)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                <span className="text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-ink-muted)]">
                  {BUSINESS_INFO.ratingCount}
                </span>
              </div>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
                Trusted Across{' '}
                <span className="font-display text-5xl font-normal text-[var(--color-gold-deep)] sm:text-6xl">
                  Navi Mumbai
                </span>
              </h3>
            </div>
            <a
              href={BUSINESS_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-card-solid)] px-6 text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-studio-light)]"
            >
              Read Google Reviews
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLIENT_REVIEWS.map((review) => (
              <blockquote
                key={review.author}
                className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-card-solid)] p-7 shadow-[var(--shadow-card)]"
              >
                <div>
                  <div className="flex gap-1 text-[var(--color-gold-deep)]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-[var(--color-ink)] sm:text-lg">
                    “{review.quote}”
                  </p>
                </div>
                <footer className="mt-6 border-t border-[var(--color-border)] pt-4">
                  <p className="text-base font-semibold text-[var(--color-ink)]">
                    {review.author}
                  </p>
                  <p className="mt-0.5 text-sm text-[var(--color-ink-muted)]">
                    {review.eventType}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>

      <EventGalleryModal
        category={activeCategory}
        onClose={() => setActiveCategory(null)}
        onBookCategory={(title) => {
          setActiveCategory(null);
          onBookCategory(title);
        }}
      />
    </section>
  );
}
