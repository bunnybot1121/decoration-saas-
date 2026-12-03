import type { RefObject } from 'react';
import { BUSINESS_INFO } from '../data/storyboard';

interface HeaderProps {
  progressBarRef: RefObject<HTMLDivElement | null>;
  onNavigate: (progress: number) => void;
  onScrollToSection: (id: string) => void;
}

const NAV_ITEMS = [
  { label: 'Story', type: 'progress' as const, progress: 0 },
  { label: 'Craft', type: 'progress' as const, progress: 0.32 },
  { label: 'Stages', type: 'progress' as const, progress: 0.62 },
  { label: 'Portfolio', type: 'section' as const, id: 'celebrations' },
  { label: 'Book', type: 'progress' as const, progress: 0.92 },
];

export function Header({
  progressBarRef,
  onNavigate,
  onScrollToSection,
}: HeaderProps) {
  return (
    <header className="fixed top-0 right-0 left-0 z-40 h-[72px] border-b border-[var(--color-border)] bg-[var(--color-studio)]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-20 xl:px-24">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate(0);
          }}
          className="group flex min-h-[44px] items-center gap-3 text-[var(--color-ink)]"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-card)] font-display text-xl leading-none text-[var(--color-gold-deep)] transition-colors group-hover:border-[var(--color-ink)] group-hover:text-[var(--color-ink)]"
          >
            H
          </span>
          <span className="flex flex-col">
            <span className="font-display text-[1.95rem] leading-[0.88] font-normal text-[var(--color-ink)] sm:text-[2.25rem]">
              {BUSINESS_INFO.name}
            </span>
            <span className="mt-0.5 text-[9px] font-semibold tracking-[0.28em] uppercase text-[var(--color-gold-deep)] sm:text-[10px]">
              {BUSINESS_INFO.subtitle}
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-0.5 sm:gap-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() =>
                item.type === 'section'
                  ? onScrollToSection(item.id)
                  : onNavigate(item.progress)
              }
              className="min-h-[44px] rounded-full px-2.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--color-ink-muted)] hover:bg-[var(--color-studio-light)] hover:text-[var(--color-ink)] active:scale-[0.98] sm:px-4 sm:text-xs"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Direct DOM ref progress bar (no 60fps React re-renders) */}
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 left-0 h-[2px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-0 bg-[var(--color-gold-deep)]"
        />
      </div>
    </header>
  );
}
