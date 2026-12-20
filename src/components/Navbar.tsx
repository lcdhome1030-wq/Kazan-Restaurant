import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { RESTAURANT } from '../data/menuData';
import { EASE_LUXE } from './MotionPrimitives';

interface NavbarProps {
  ready: boolean;
  cartCount: number;
  cartPulse: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#story', label: 'Our Story' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ ready, cartCount, cartPulse, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
      const sectionIds = ['home', 'story', 'menu', 'gallery', 'contact'];
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop - 160 <= window.scrollY) {
          current = `#${id}`;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -28, opacity: 0 }}
      transition={{ duration: 0.7, ease: EASE_LUXE }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-forest/96 backdrop-blur-md border-b border-gold/25 py-3 shadow-lg shadow-black/15'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex w-[min(1200px,92%)] items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <motion.a
          href="#home"
          initial={{ opacity: 0, x: -12 }}
          animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE_LUXE }}
          className="font-serif text-2xl font-semibold tracking-wide text-ivory whitespace-nowrap shrink-0 transition-colors hover:text-gold"
        >
          {RESTAURANT.shortName}
        </motion.a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`group relative py-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-gold' : 'text-ivory/90 hover:text-ivory'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-gold transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Cart button + primary CTA + mobile hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            key={cartPulse}
            type="button"
            onClick={onOpenCart}
            animate={cartPulse > 0 ? { scale: [1, 1.18, 0.96, 1] } : undefined}
            transition={{ duration: 0.38, ease: EASE_LUXE }}
            aria-label={`Open order bag (${cartCount} items)`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                  className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-burgundy px-1 text-[11px] font-bold leading-none text-ivory tabular-nums ring-2 ring-forest"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <a
            href="#menu"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-charcoal whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-gold-light hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
          >
            Order Online
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/35 text-ivory md:hidden cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_LUXE }}
            className="md:hidden overflow-hidden border-t border-gold/20 mt-3"
          >
            <div className="mx-auto flex w-[min(1200px,92%)] flex-col gap-1 py-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.28, delay: idx * 0.045, ease: EASE_LUXE }}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2.5 text-base font-medium border-b border-ivory/10 transition-colors ${
                    activeId === link.href ? 'text-gold' : 'text-ivory/90 hover:text-gold'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#menu"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.3, delay: 0.22, ease: EASE_LUXE }}
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-medium text-charcoal"
              >
                Order Online
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
