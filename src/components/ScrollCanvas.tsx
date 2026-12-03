import { useEffect, useRef, type MutableRefObject } from 'react';
import { TOTAL_FRAMES } from '../data/storyboard';

interface ScrollCanvasProps {
  framesRef: MutableRefObject<(ImageBitmap | null)[]>;
  progressRef: MutableRefObject<number>;
  isReady: boolean;
}

const STUDIO_BG = '#EAE1D5';

export function ScrollCanvas({
  framesRef,
  progressRef,
  isReady,
}: ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const currentFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || Math.max(320, window.innerHeight - 72);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      lastDrawnFrameRef.current = -1;
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;

    const drawFrame = (frameIndex: number) => {
      const bitmap = framesRef.current[frameIndex];
      if (!bitmap || width === 0 || height === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = bitmap.width;
      const ih = bitmap.height;

      // Fill studio backdrop so uncropped contain-fit never shows seams
      ctx.fillStyle = STUDIO_BG;
      ctx.fillRect(0, 0, cw, ch);

      const isDesktop = width >= 768;
      // Fit the entire 3D installation cleanly without cropping top balloons or sides.
      // On narrow mobile viewports, fit the right ~64% subject width inside the screen.
      const scale = isDesktop
        ? Math.min(cw / iw, ch / ih)
        : Math.min(ch / ih, cw / (iw * 0.64));

      const drawW = iw * scale;
      const drawH = ih * scale;

      // Anchor right so the left negative-space lane stays open for editorial copy
      const offsetX = cw - drawW;
      const offsetY = (ch - drawH) * 0.5;

      ctx.drawImage(bitmap, offsetX, offsetY, drawW, drawH);

      // Softly feather the left edge of the frame into the studio backdrop if narrower than canvas
      if (offsetX > 0) {
        const featherW = Math.min(90 * dpr, drawW * 0.15);
        const grad = ctx.createLinearGradient(offsetX, 0, offsetX + featherW, 0);
        grad.addColorStop(0, STUDIO_BG);
        grad.addColorStop(1, 'rgba(234, 225, 213, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(offsetX, offsetY, featherW, drawH);
      }
    };

    const tick = () => {
      const targetFrame =
        Math.max(0, Math.min(1, progressRef.current)) * (TOTAL_FRAMES - 1);
      currentFrameRef.current +=
        (targetFrame - currentFrameRef.current) * 0.18;

      const rounded = Math.round(currentFrameRef.current);
      if (rounded !== lastDrawnFrameRef.current && framesRef.current[rounded]) {
        drawFrame(rounded);
        lastDrawnFrameRef.current = rounded;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [framesRef, progressRef, isReady]);

  return (
    <div className="sticky top-[72px] h-[calc(100vh-72px)] w-full overflow-hidden bg-[var(--color-studio)]">
      <canvas
        ref={canvasRef}
        aria-label="3D celebration cake and floral arch installation"
        className="block h-full w-full"
      />
      {/* Subtle mobile-only left scrim so editorial copy remains readable at 375px */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EAE1D5]/90 via-[#EAE1D5]/60 to-transparent md:hidden"
      />
    </div>
  );
}
