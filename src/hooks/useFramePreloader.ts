import { useEffect, useRef, useState } from 'react';
import { TOTAL_FRAMES } from '../data/storyboard';

const WORKER_COUNT = 10;

function getFrameUrl(index: number): string {
  const padded = String(index + 1).padStart(3, '0');
  return `/frames_webp/frame_${padded}.webp`;
}

export function useFramePreloader() {
  const framesRef = useRef<(ImageBitmap | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null),
  );
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let nextIndex = 0;
    let loadedCount = 0;

    async function loadFrame(index: number) {
      const response = await fetch(getFrameUrl(index));
      if (!response.ok) {
        throw new Error(`Failed to fetch frame ${index + 1}`);
      }
      const blob = await response.blob();
      const bitmap = await createImageBitmap(blob);
      if (cancelled) {
        bitmap.close();
        return;
      }
      framesRef.current[index] = bitmap;
      loadedCount += 1;
      const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100);
      setProgress(pct);
      if (loadedCount === TOTAL_FRAMES) {
        setIsReady(true);
      }
    }

    async function worker() {
      while (!cancelled) {
        const current = nextIndex;
        nextIndex += 1;
        if (current >= TOTAL_FRAMES) return;
        try {
          await loadFrame(current);
        } catch {
          // Count failed frames so preloader never stalls indefinitely
          loadedCount += 1;
          if (!cancelled) {
            setProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
            if (loadedCount === TOTAL_FRAMES) {
              setIsReady(true);
            }
          }
        }
      }
    }

    const workers = Array.from({ length: WORKER_COUNT }, () => worker());
    void Promise.all(workers);

    return () => {
      cancelled = true;
      for (const bmp of framesRef.current) {
        bmp?.close();
      }
      framesRef.current.fill(null);
    };
  }, []);

  return { framesRef, progress, isReady };
}
