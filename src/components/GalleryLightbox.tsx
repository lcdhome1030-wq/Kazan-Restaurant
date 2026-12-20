import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { GalleryPhoto } from '../data/menuData';
import { EASE_LUXE } from './MotionPrimitives';

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function GalleryLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onClose, onNavigate, photos.length]);

  const photo = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {photo && activeIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-charcoal/95 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery viewer"
            className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl items-center justify-center gap-3 sm:gap-6"
          >
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photo"
              className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: EASE_LUXE }}
                className="flex flex-col items-center"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto rounded-xl object-contain shadow-2xl"
                />
                <figcaption className="mt-4 text-center">
                  <p className="text-xs tracking-[0.2em] uppercase text-gold">{photo.category}</p>
                  <p className="mt-1 font-serif text-2xl text-ivory">{photo.caption}</p>
                  <p className="mt-1 text-xs text-ivory/60 tabular-nums">
                    {activeIndex + 1} / {photos.length}
                  </p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % photos.length)}
              aria-label="Next photo"
              className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
