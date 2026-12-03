import { BUSINESS_INFO } from '../data/storyboard';

interface PreloaderProps {
  progress: number;
  isReady: boolean;
}

export function Preloader({ progress, isReady }: PreloaderProps) {
  return (
    <div
      aria-hidden={isReady}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-studio)] px-6 transition-opacity duration-700 ${
        isReady ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-xs text-center">
        <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[var(--color-gold-deep)]">
          {BUSINESS_INFO.subtitle}
        </p>
        <h2 className="mt-2 font-display text-5xl font-normal text-[var(--color-ink)] sm:text-6xl">
          {BUSINESS_INFO.name}
        </h2>

        <div className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-[var(--color-border)]">
          <div
            className="h-full bg-[var(--color-gold-deep)] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 text-xs font-medium tracking-[0.18em] text-[var(--color-ink-muted)]">
          PREPARING STUDIO SCENE — {progress}%
        </p>
      </div>
    </div>
  );
}
