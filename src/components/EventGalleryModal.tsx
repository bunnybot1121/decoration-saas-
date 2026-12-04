import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Users,
  X,
} from 'lucide-react';
import type { EventCategory } from '../data/events';

interface EventGalleryModalProps {
  category: EventCategory | null;
  onClose: () => void;
  onBookCategory: (categoryTitle: string) => void;
}

export function EventGalleryModal({
  category,
  onClose,
  onBookCategory,
}: EventGalleryModalProps) {
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    setPhotoIndex(0);
  }, [category?.id]);

  useEffect(() => {
    if (!category) return;
    const total = category.photos.length;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setPhotoIndex((i) => (i + 1) % total);
      if (e.key === 'ArrowLeft') setPhotoIndex((i) => (i - 1 + total) % total);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [category, onClose]);

  if (!category) return null;

  const photos = category.photos;
  const activePhoto = photos[photoIndex] ?? photos[0];

  const handlePrev = () =>
    setPhotoIndex((i) => (i - 1 + photos.length) % photos.length);
  const handleNext = () =>
    setPhotoIndex((i) => (i + 1) % photos.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2420]/65 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[var(--radius-lg)] bg-[var(--color-card-solid)] shadow-[var(--shadow-card)] lg:grid-cols-[1.45fr_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Multi-photo viewer */}
        <div className="flex flex-col bg-[var(--color-studio)] p-4 sm:p-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-studio-light)]">
            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              className="h-full w-full object-cover"
            />

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-card-solid)] text-[var(--color-ink)] shadow-md hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-card-solid)] text-[var(--color-ink)] shadow-md hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <span className="absolute right-3 bottom-3 rounded-full bg-[#2B2420]/80 px-3 py-1 text-xs font-medium text-[#FCF7F1]">
              {photoIndex + 1} / {photos.length}
            </span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[var(--color-ink-muted)]">
            {activePhoto.caption}
          </p>

          {/* Thumbnail strip */}
          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
            {photos.map((photo, idx) => {
              const selected = idx === photoIndex;
              return (
                <button
                  key={photo.src + idx}
                  type="button"
                  onClick={() => setPhotoIndex(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  className={`relative aspect-[16/10] overflow-hidden rounded-[var(--radius-sm)] border-2 ${
                    selected
                      ? 'border-[var(--color-ink)]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Category details & booking CTA */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--color-gold-deep)]">
                  Portfolio Gallery
                </p>
                <h3
                  id="gallery-modal-title"
                  className="mt-1 font-display text-3xl font-medium text-[var(--color-ink)] sm:text-4xl"
                >
                  {category.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink)] hover:bg-[var(--color-studio)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {category.subtitle}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-studio-light)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-ink)]">
              <Users className="h-3.5 w-3.5 text-[var(--color-gold-deep)]" />
              <span>Typical Scale: {category.guestRange}</span>
            </div>

            <div className="mt-6 border-t border-[var(--color-border)] pt-5">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[var(--color-ink-muted)]">
                Signature Elements
              </p>
              <ul className="mt-3 space-y-2.5">
                {category.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--color-ink)]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-gold-deep)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-[var(--color-border)] pt-5">
            <button
              type="button"
              onClick={() => onBookCategory(category.title)}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--color-ink)] px-6 text-sm font-medium text-[var(--color-studio-light)] hover:opacity-90 active:scale-[0.99]"
            >
              Inquire for {category.title}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
