import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useRef } from 'react';
import { IMAGES, RESTAURANT } from '../data/menuData';
import { EASE_LUXE } from './MotionPrimitives';

interface HeroProps {
  ready: boolean;
  onOrderOnline: () => void;
}

export function Hero({ ready, onOrderOnline }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Smooth GPU-only scroll parallax
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-charcoal text-ivory"
    >
      {/* Background photograph with slow cinematic zoom + scroll parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.img
          src={IMAGES.plov}
          alt="Authentic Uzbek Plov served steaming on a handcrafted Samarkand ceramic platter beside charcoal shashlik skewers"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          initial={{ scale: 1.09, opacity: 0.7 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 12, ease: 'easeOut' }}
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-charcoal/78 via-charcoal/52 to-forest-deep/92"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-radial from-transparent via-charcoal/18 to-charcoal/60"
        />
      </motion.div>

      {/* Subtle floating geometric accent */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -55]) }}
        animate={{ rotate: [0, 4, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-24 bottom-16 h-64 w-64 text-gold/12 hidden sm:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
      >
        <rect x="44" y="44" width="132" height="132" />
        <rect x="44" y="44" width="132" height="132" transform="rotate(45 110 110)" />
      </motion.svg>

      {/* Hero Foreground Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-[min(960px,92%)] pt-28 pb-20 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.7, delay: 0.05, ease: EASE_LUXE }}
          className="text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-gold"
        >
          {RESTAURANT.tagline} <span className="mx-2 text-ivory/45">·</span> Joliet, Illinois
        </motion.p>

        {/* Ornamental geometric diamond hairline */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0.25 }}
          animate={ready ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.25 }}
          transition={{ duration: 0.75, delay: 0.16, ease: EASE_LUXE }}
          className="mx-auto my-5 flex items-center justify-center gap-3"
        >
          <span className="h-px w-12 sm:w-20 bg-gold/65" />
          <span className="h-2 w-2 rotate-45 border border-gold bg-transparent" />
          <span className="h-px w-12 sm:w-20 bg-gold/65" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.65, delay: 0.22, ease: EASE_LUXE }}
          className="font-serif text-xl sm:text-2xl font-medium italic tracking-wide text-ivory/92"
        >
          {RESTAURANT.name}
        </motion.p>

        {/* Staggered line-by-line main headline */}
        <h1 className="mx-auto mt-4 max-w-4xl font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.35rem] font-semibold leading-[1.08] tracking-tight text-ivory">
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              initial={{ y: '108%', opacity: 0 }}
              animate={ready ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: EASE_LUXE }}
            >
              Experience the Authentic
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block text-gold-light"
              initial={{ y: '108%', opacity: 0 }}
              animate={ready ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE_LUXE }}
            >
              Taste of Central Asia.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.75, delay: 0.54, ease: EASE_LUXE }}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-ivory/88"
        >
          Traditional flavors, authentic recipes, and unforgettable dining experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.75, delay: 0.68, ease: EASE_LUXE }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="inline-flex min-w-[196px] items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-medium tracking-wide text-charcoal transition-all duration-200 hover:bg-gold-light hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
          >
            Explore Our Menu
          </a>
          <button
            type="button"
            onClick={onOrderOnline}
            className="inline-flex min-w-[196px] items-center justify-center rounded-full border border-ivory/65 bg-charcoal/30 px-7 py-3.5 text-sm font-medium tracking-wide text-ivory backdrop-blur-xs transition-all duration-200 hover:border-gold hover:bg-ivory hover:text-charcoal hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Order Online
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About Us"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1.5 text-ivory/72 transition-colors hover:text-gold"
      >
        <span className="text-[11px] tracking-[0.22em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
