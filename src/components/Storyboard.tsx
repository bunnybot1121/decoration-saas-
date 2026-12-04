import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  CRAFT_CALLOUTS,
  SHOWCASE_TABS,
} from '../data/storyboard';

interface StoryboardProps {
  activeStage: number;
  onScrubTo: (progress: number) => void;
  onScrollToSection: (id: string) => void;
  onOpenDrawer: () => void;
}

export function Storyboard({
  activeStage,
  onScrubTo,
  onScrollToSection,
  onOpenDrawer,
}: StoryboardProps) {
  const activeTab =
    SHOWCASE_TABS[Math.min(activeStage, SHOWCASE_TABS.length - 1)] ??
    SHOWCASE_TABS[0];

  return (
    <div className="relative z-10 -mt-[calc(100vh-72px)] min-h-[380vh] px-6 sm:px-10 lg:px-20 xl:px-24">
      <div className="mx-auto max-w-[1440px]">
        {/* Beat 1: Hero (0% - 25%) */}
        <section
          id="top"
          className="flex min-h-[calc(100vh-72px)] w-full flex-col justify-center py-10 md:w-[46%] md:max-w-[560px]"
        >
          {/* Prominent Google Reviews Badge */}
          <a
            href={BUSINESS_INFO.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-3.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-card)] px-5 py-2.5 shadow-sm hover:border-[var(--color-ink)]"
          >
            <span className="text-xl font-bold text-[var(--color-ink)]">
              {BUSINESS_INFO.ratingScore}
            </span>
            <span className="flex items-center gap-0.5 text-[var(--color-gold-deep)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </span>
            <span className="border-l border-[var(--color-border-strong)] pl-3 text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-ink)]">
              {BUSINESS_INFO.ratingCount}
            </span>
          </a>

          <p className="mt-7 text-xs font-bold tracking-[0.24em] uppercase text-[var(--color-gold-deep)] sm:text-sm">
            Celebrations Styled In
          </p>
          <h1 className="mt-2 font-display text-[4.25rem] leading-[0.98] font-normal text-[var(--color-ink)] sm:text-[5.5rem] lg:text-[6.25rem]">
            Light &amp; Bloom
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed font-normal text-[var(--color-ink-muted)] sm:text-lg">
            Bespoke event styling across Navi Mumbai—from intimate home
            birthdays and baby showers to backlit wedding mandaps and grand
            reception stages.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onScrollToSection('celebrations')}
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[var(--color-ink)] px-7 text-sm font-semibold tracking-[0.04em] text-[var(--color-studio-light)] shadow-sm hover:opacity-90 active:scale-[0.98] sm:text-base"
            >
              Explore Event Portfolio
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onScrubTo(0.32)}
              className="min-h-[52px] rounded-full border border-[var(--color-border-strong)] bg-[var(--color-card)] px-6 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-studio-light)] active:scale-[0.98] sm:text-base"
            >
              How We Work
            </button>
          </div>

          {/* Structured Studio Bento Highlights */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-card)] p-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-[var(--color-gold-deep)]">
                <Clock className="h-4 w-4" />
                <span>Fast Turnaround</span>
              </div>
              <p className="mt-1.5 text-lg font-semibold text-[var(--color-ink)]">
                2-Hour On-Site Setup
              </p>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                Clean installation &amp; teardown across Navi Mumbai.
              </p>
            </div>

            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-card)] p-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-[var(--color-gold-deep)]">
                <Sparkles className="h-4 w-4" />
                <span>Full-Service Decor</span>
              </div>
              <p className="mt-1.5 text-lg font-semibold text-[var(--color-ink)]">
                Signature Event Styling
              </p>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                Birthdays, Weddings, Anniversaries &amp; Baby Showers.
              </p>
            </div>
          </div>
        </section>

        {/* Beat 2: Why Clients Book Us (25% - 55%) */}
        <section className="flex min-h-[120vh] w-full flex-col justify-center py-20 md:w-[46%] md:max-w-[560px]">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[var(--color-gold-deep)] sm:text-sm">
            Why Happy Moments
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Designed for{' '}
            <span className="font-display text-5xl font-normal text-[var(--color-gold-deep)] sm:text-6xl">
              Effortless
            </span>{' '}
            Celebrations
          </h2>

          <div className="mt-8 space-y-4">
            {CRAFT_CALLOUTS.map((callout) => (
              <div
                key={callout.number}
                className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-sm font-bold tracking-[0.14em] text-[var(--color-gold-deep)]">
                    {callout.number}
                  </span>
                  <h3 className="text-xl font-semibold text-[var(--color-ink)] sm:text-2xl">
                    {callout.title}
                  </h3>
                </div>
                <p className="mt-2 text-base leading-relaxed text-[var(--color-ink-muted)]">
                  {callout.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Beat 3: Interactive Showcase — Real Service Scales (55% - 80%) */}
        <section className="flex min-h-[100vh] w-full flex-col justify-center py-20 md:w-[46%] md:max-w-[560px]">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[var(--color-gold-deep)] sm:text-sm">
            Tailored to Your Venue
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Explore{' '}
            <span className="font-display text-5xl font-normal text-[var(--color-gold-deep)] sm:text-6xl">
              Every
            </span>{' '}
            Scale
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
            Choose a celebration format below to preview how our styling layers
            scale from intimate home setups to grand banquet stages.
          </p>

          <div
            role="tablist"
            aria-label="Celebration formats"
            className="mt-6 grid grid-cols-2 gap-3"
          >
            {SHOWCASE_TABS.map((tab, index) => {
              const isSelected = activeStage === index;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onScrubTo(tab.progress)}
                  className={`min-h-[50px] rounded-[var(--radius-sm)] border px-4 text-left text-xs font-bold tracking-[0.08em] uppercase transition-colors sm:text-sm ${
                    isSelected
                      ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-studio-light)] shadow-sm'
                      : 'border-[var(--color-border-strong)] bg-[var(--color-card)] text-[var(--color-ink)] hover:bg-[var(--color-studio-light)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-[var(--shadow-card)] sm:p-7">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--color-gold-deep)]">
              Styling Format
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
              {activeTab.headline}
            </h3>
            <p className="mt-2.5 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              {activeTab.detail}
            </p>
          </div>
        </section>

        {/* Beat 4: Direct Studio Contact (80% - 100%) */}
        <section className="flex min-h-[85vh] w-full flex-col justify-center py-20 md:w-[46%] md:max-w-[560px]">
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card)] p-7 shadow-[var(--shadow-card)] sm:p-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-gold-deep)] sm:text-sm">
              <Star className="h-4 w-4 fill-current" />
              <span>{BUSINESS_INFO.rating}</span>
            </div>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
              Style Your{' '}
              <span className="font-display text-5xl font-normal text-[var(--color-gold-deep)] sm:text-6xl">
                Next
              </span>{' '}
              Moment
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              Browse our event categories below or message our Kopar Khairane
              team directly for date availability and custom themes.
            </p>

            <div className="mt-5 flex items-start gap-2.5 border-t border-[var(--color-border)] pt-4 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold-deep)]" />
              <span>{BUSINESS_INFO.address}</span>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onOpenDrawer}
                className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-full bg-[var(--color-ink)] px-6 text-sm font-semibold text-[var(--color-studio-light)] hover:opacity-90 active:scale-[0.99] sm:text-base"
              >
                <MessageCircle className="h-4 w-4" />
                Book Consultation
              </button>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-studio-light)] px-6 text-sm font-semibold text-[var(--color-ink)] hover:bg-white sm:text-base"
              >
                <Phone className="h-4 w-4" />
                Call Studio
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
