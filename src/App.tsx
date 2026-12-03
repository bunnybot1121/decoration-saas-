import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { BookingDrawer } from './components/BookingDrawer';
import { CelebrationsSection } from './components/CelebrationsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Preloader } from './components/Preloader';
import { ScrollCanvas } from './components/ScrollCanvas';
import { Storyboard } from './components/Storyboard';
import { useFramePreloader } from './hooks/useFramePreloader';

gsap.registerPlugin(ScrollTrigger);

function getStageFromProgress(progress: number): number {
  if (progress < 0.25) return 0;
  if (progress < 0.55) return 1;
  if (progress < 0.8) return 2;
  return 3;
}

export default function App() {
  const { framesRef, progress, isReady } = useFramePreloader();
  const mainRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [activeStage, setActiveStage] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedEventStyle, setSelectedEventStyle] = useState<string | null>(
    null,
  );

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const mainEl = mainRef.current;
    let trigger: ScrollTrigger | null = null;

    if (mainEl) {
      trigger = ScrollTrigger.create({
        trigger: mainEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;

          if (progressBarRef.current) {
            progressBarRef.current.style.width = `${(p * 100).toFixed(2)}%`;
          }

          const nextStage = getStageFromProgress(p);
          setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
        },
      });
    }

    return () => {
      trigger?.kill();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleScrubTo = useCallback((targetProgress: number) => {
    const mainEl = mainRef.current;
    const lenis = lenisRef.current;
    if (!mainEl) return;

    const maxScroll = mainEl.offsetHeight - window.innerHeight;
    const targetY = Math.max(0, Math.min(maxScroll, maxScroll * targetProgress));

    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const handleScrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBookCategory = useCallback((categoryTitle: string) => {
    setSelectedEventStyle(categoryTitle);
    setDrawerOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-studio)] text-[var(--color-ink)]">
      <Preloader progress={progress} isReady={isReady} />
      <Header
        progressBarRef={progressBarRef}
        onNavigate={handleScrubTo}
        onScrollToSection={handleScrollToSection}
      />

      <main ref={mainRef} className="relative pt-[72px]">
        <ScrollCanvas
          framesRef={framesRef}
          progressRef={progressRef}
          isReady={isReady}
        />
        <Storyboard
          activeStage={activeStage}
          onScrubTo={handleScrubTo}
          onScrollToSection={handleScrollToSection}
          onOpenDrawer={() => {
            setSelectedEventStyle(null);
            setDrawerOpen(true);
          }}
        />
      </main>

      <CelebrationsSection onBookCategory={handleBookCategory} />

      <Footer />

      <BookingDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        eventStyle={selectedEventStyle}
      />
    </div>
  );
}
