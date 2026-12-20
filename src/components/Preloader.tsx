import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { RESTAURANT } from '../data/menuData';
import { EASE_LUXE } from './MotionPrimitives';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Full-screen brand preloader.
 * Intentionally plays on EVERY full page reload / refresh (no sessionStorage/localStorage bypass).
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1650);

    // Failsafe guarantee so loader can never get stuck
    const hardSafety = window.setTimeout(() => {
      document.body.style.overflow = '';
      onComplete();
    }, 2600);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(hardSafety);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = '';
        onComplete();
      }}
    >
      {visible && (
        <motion.div
          key="kazan-preloader"
          aria-label="Loading Kazan Kebab Restaurant"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.65, ease: EASE_LUXE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest-deep text-ivory overflow-hidden"
        >
          {/* Subtle Uzbek eight-pointed motif */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="pointer-events-none absolute h-[380px] w-[380px] text-gold/10"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            initial={{ opacity: 0, rotate: -12, scale: 0.9 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE_LUXE }}
          >
            <rect x="40" y="40" width="140" height="140" />
            <rect x="40" y="40" width="140" height="140" transform="rotate(45 110 110)" />
            <circle cx="110" cy="110" r="54" />
          </motion.svg>

          <div className="relative z-10 flex flex-col items-center text-center px-6">
            {/* Emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: EASE_LUXE }}
              className="mb-5 flex h-12 w-12 items-center justify-center"
            >
              <span className="h-7 w-7 rotate-45 border-[1.5px] border-gold flex items-center justify-center">
                <span className="h-2.5 w-2.5 bg-gold/85" />
              </span>
            </motion.div>

            {/* Restaurant Name Text Reveal */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.12, ease: EASE_LUXE }}
                className="font-serif text-4xl sm:text-6xl font-semibold tracking-wide text-ivory"
              >
                {RESTAURANT.shortName}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.82, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: EASE_LUXE }}
              className="mt-2.5 text-xs tracking-[0.3em] uppercase text-gold"
            >
              {RESTAURANT.tagline}
            </motion.p>

            {/* Gold hairline loading bar */}
            <div className="mt-8 h-[1.5px] w-48 overflow-hidden rounded-full bg-ivory/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.35, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
                className="h-full w-full origin-left bg-gold"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-3 text-[11px] tracking-[0.22em] uppercase text-ivory"
            >
              Joliet, Illinois
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
