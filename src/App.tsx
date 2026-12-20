import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChefHat,
  Clock,
  Flame,
  HeartHandshake,
  MapPin,
  Minus,
  Phone,
  Plus,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import { type FormEvent, useCallback, useEffect, useState } from 'react';
import { GalleryLightbox } from './components/GalleryLightbox';
import { Hero } from './components/Hero';
import { EASE_LUXE, ImageReveal, Reveal, SectionDivider } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { type CartEntry, OrderDrawer } from './components/OrderDrawer';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import {
  GALLERY_PHOTOS,
  GUEST_REVIEWS,
  IMAGES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  type MenuItem,
  RESTAURANT,
  SIGNATURES,
  SPECIAL_OFFERS,
  WHY_CHOOSE_US,
} from './data/menuData';

const CART_STORAGE_KEY = 'kazan_kebab_cart_v2';

function loadInitialCart(): CartEntry[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ id: string; qty: number }>;
    return parsed
      .map((row) => {
        const item = MENU_ITEMS.find((m) => m.id === row.id);
        if (!item || !Number.isFinite(row.qty) || row.qty <= 0) return null;
        return { item, qty: Math.min(99, Math.floor(row.qty)) };
      })
      .filter((entry): entry is CartEntry => entry !== null);
  } catch {
    return [];
  }
}

const WHY_ICONS = [Flame, UtensilsCrossed, ChefHat, HeartHandshake];

export default function App() {
  // Always starts false -> Preloader plays on EVERY full page reload/refresh
  const [heroReady, setHeroReady] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [cart, setCart] = useState<CartEntry[]>(loadInitialCart);
  const [cartPulse, setCartPulse] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [itemQuantities, setItemQuantities] = useState<Record<string, number>>({});
  const [addedFlashId, setAddedFlashId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Contact / Reservation Inquiry form
  const [inquiry, setInquiry] = useState({
    name: '',
    phone: '',
    guests: '4',
    date: '',
    message: '',
  });
  const [inquiryStatus, setInquiryStatus] = useState<{
    type: 'idle' | 'error' | 'success';
    text: string;
  }>({ type: 'idle', text: '' });

  const handleLoaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  useEffect(() => {
    try {
      const compact = cart.map((c) => ({ id: c.item.id, qty: c.qty }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!addedFlashId) return;
    const t = window.setTimeout(() => setAddedFlashId(null), 1100);
    return () => window.clearTimeout(t);
  }, [addedFlashId]);

  const totalCartCount = cart.reduce((sum, entry) => sum + entry.qty, 0);

  const visibleItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const getDraftQty = (id: string) => itemQuantities[id] ?? 1;

  const setDraftQty = (id: string, delta: number) => {
    setItemQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, Math.min(20, (prev[id] ?? 1) + delta)),
    }));
  };

  const addToCart = (item: MenuItem) => {
    const qtyToAdd = getDraftQty(item.id);
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id ? { ...c, qty: Math.min(99, c.qty + qtyToAdd) } : c
        );
      }
      return [...prev, { item, qty: qtyToAdd }];
    });
    setItemQuantities((prev) => ({ ...prev, [item.id]: 1 }));
    setCartPulse((p) => p + 1);
    setAddedFlashId(item.id);
    setToast(`Added ${qtyToAdd} × ${item.name}`);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.item.id === id ? { ...c, qty: Math.min(99, c.qty + delta) } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((c) => c.item.id !== id));
  };

  const clearCart = () => setCart([]);

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inquiry.name.trim()) {
      setInquiryStatus({ type: 'error', text: 'Please enter your name.' });
      return;
    }
    if (inquiry.phone.replace(/\D/g, '').length < 10) {
      setInquiryStatus({ type: 'error', text: 'Please enter a valid 10-digit phone number.' });
      return;
    }
    setInquiryStatus({
      type: 'success',
      text: `Thank you, ${inquiry.name.trim()}. Your message was validated locally — please call ${RESTAURANT.phoneDisplay} to confirm your table or catering order directly.`,
    });
    setInquiry({ name: '', phone: '', guests: '4', date: '', message: '' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-charcoal selection:bg-gold/30 selection:text-charcoal">
        {/* Always-replaying Preloader (no sessionStorage/localStorage bypass) */}
        <Preloader onComplete={handleLoaderComplete} />

        {/* Scroll Progress Hairline */}
        <ScrollProgress />

        {/* Sticky Animated Navbar */}
        <Navbar
          ready={heroReady}
          cartCount={totalCartCount}
          cartPulse={cartPulse}
          onOpenCart={() => setDrawerOpen(true)}
        />

        <main>
          {/* 1. HERO SECTION */}
          <Hero ready={heroReady} onOrderOnline={() => setDrawerOpen(true)} />

          {/* 2. ABOUT US (Interior, Preparation & Atmosphere) */}
          <section id="about" className="py-20 sm:py-28 bg-ivory">
            <div className="mx-auto w-[min(1200px,92%)]">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <Reveal direction="right">
                    <p className="text-xs font-medium tracking-[0.24em] uppercase text-burgundy">
                      About Us
                    </p>
                    <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold leading-tight text-charcoal">
                      Rooted in Central Asian Tradition.
                    </h2>
                    <div aria-hidden="true" className="my-5 h-px w-16 bg-gold" />
                    <p className="text-base leading-relaxed text-charcoal/78">
                      Kazan Kebab Restaurant brings the welcoming warmth of Uzbek dining rooms to Joliet, Illinois. Our kitchen cooks over real hardwood flame and heavy cast-iron kazans so every bite carries unmistakable Silk Road aroma.
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-charcoal/78">
                      Whether you gather around a steaming platter of plov, sip fragrant green tea from a patterned choynak teapot, or share warm samsa with family, you are treated as an honored guest.
                    </p>
                  </Reveal>
                </div>

                {/* 3-Photo Editorial Collage: Interior, Preparation, Atmosphere */}
                <div className="lg:col-span-7 grid grid-cols-2 gap-4">
                  <ImageReveal delay={0.05} className="col-span-2 rounded-xl aspect-[16/9] bg-ivory-soft">
                    <img
                      src={IMAGES.interiorTea}
                      alt="Warm Uzbek dining room atmosphere with traditional ceramic teapot pouring tea and suzani runner"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </ImageReveal>
                  <ImageReveal delay={0.14} className="rounded-xl aspect-[4/3] bg-ivory-soft">
                    <img
                      src={IMAGES.kazanKebab}
                      alt="Traditional cast-iron kazan preparation of tender lamb and golden potatoes"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </ImageReveal>
                  <ImageReveal delay={0.22} className="rounded-xl aspect-[4/3] bg-ivory-soft">
                    <img
                      src={IMAGES.shashlik}
                      alt="Fresh charcoal-grilled lamb and beef skewers beside glowing embers"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </ImageReveal>
                </div>
              </div>
            </div>
          </section>

          {/* 3. RESTAURANT STORY (Deep Forest Green) */}
          <section
            id="story"
            className="relative overflow-hidden bg-forest py-20 sm:py-28 text-ivory"
          >
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 260 260"
              animate={{ rotate: 360 }}
              transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 text-gold/10"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
            >
              <rect x="48" y="48" width="164" height="164" />
              <rect x="48" y="48" width="164" height="164" transform="rotate(45 130 130)" />
              <circle cx="130" cy="130" r="64" />
            </motion.svg>

            <div className="relative mx-auto w-[min(1200px,92%)]">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-6">
                  <ImageReveal className="rounded-xl border border-gold/25 bg-forest-deep aspect-[4/3]">
                    <img
                      src={IMAGES.plov}
                      alt="Traditional Samarkand ceramic platter overflowing with steaming Uzbek Plov"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </ImageReveal>
                </div>

                <div className="lg:col-span-6">
                  <Reveal direction="left">
                    <p className="text-xs font-medium tracking-[0.24em] uppercase text-gold">
                      Restaurant Story
                    </p>
                    <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold leading-tight text-ivory">
                      Named for the Cauldron That Unites Every Table.
                    </h2>
                    <div aria-hidden="true" className="my-6 h-px w-20 bg-gold/70" />
                    <div className="space-y-4 text-base leading-relaxed text-ivory/86 max-w-xl">
                      <p>
                        In Central Asia, the <em>kazan</em> is far more than cookware — it is the hearth where generations gather for holidays, weddings, and Sunday dinners. Every grain of plov and every simmered bowl of shurpa holds patience, spice, and care.
                      </p>
                      <p>
                        At Kazan Kebab Restaurant in Joliet, we honor those time-tested traditions daily: hand-folding manti dumplings, pulling lagman noodles fresh, baking golden flaky samsa, and slicing layered Napoleon and Medovik cakes to pair with hot tea.
                      </p>
                    </div>

                    <div className="mt-9 grid grid-cols-1 gap-5 border-t border-gold/25 pt-7 sm:grid-cols-3">
                      <Reveal delay={0.08} distance={16}>
                        <p className="font-serif text-2xl font-medium text-gold">100%</p>
                        <p className="mt-0.5 text-xs text-ivory/75">
                          Halal meats &amp; whole toasted spices
                        </p>
                      </Reveal>
                      <Reveal delay={0.16} distance={16}>
                        <p className="font-serif text-2xl font-medium text-gold">11+ Classics</p>
                        <p className="mt-0.5 text-xs text-ivory/75">
                          Authentic dishes &amp; layered cakes
                        </p>
                      </Reveal>
                      <Reveal delay={0.24} distance={16}>
                        <p className="font-serif text-2xl font-medium text-gold tabular-nums">
                          9 AM – 11 PM
                        </p>
                        <p className="mt-0.5 text-xs text-ivory/75">
                          Open daily in Joliet, IL
                        </p>
                      </Reveal>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>

          {/* 4. SIGNATURE DISHES */}
          <section id="signatures" className="py-20 sm:py-28 bg-ivory-soft">
            <div className="mx-auto w-[min(1200px,92%)]">
              <Reveal className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-medium tracking-[0.24em] uppercase text-burgundy">
                  Signature Highlights
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-charcoal">
                  Most-Loved Central Asian Classics
                </h2>
                <SectionDivider className="my-5" />
                <p className="text-base text-charcoal/75 leading-relaxed">
                  Slow-braised meats, fragrant saffron-tinted rice, and open-fire kebabs crafted fresh for every service.
                </p>
              </Reveal>

              <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
                {SIGNATURES.map((sig, idx) => (
                  <Reveal
                    key={sig.title}
                    delay={idx * 0.1}
                    distance={32}
                    className="h-full"
                  >
                    <motion.article
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.3, ease: EASE_LUXE }}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-charcoal/10 bg-white shadow-xs transition-shadow duration-300 hover:shadow-xl hover:shadow-charcoal/10 hover:border-gold/55"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal/10">
                        <img
                          src={sig.image}
                          alt={sig.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-xs font-medium tracking-[0.16em] uppercase text-burgundy">
                          {sig.subtitle}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl font-semibold text-charcoal">
                          {sig.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                          {sig.description}
                        </p>
                      </div>
                    </motion.article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 5. FULL MENU (All 11 Dishes — 11 Completely Unique Photos) */}
          <section id="menu" className="bg-ivory py-20 sm:py-28">
            <div className="mx-auto w-[min(1200px,92%)]">
              <Reveal className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-medium tracking-[0.24em] uppercase text-burgundy">
                  Full Menu
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-charcoal">
                  Authentic Uzbek Dishes &amp; Desserts
                </h2>
                <SectionDivider className="my-5" />
                <p className="text-base text-charcoal/72">
                  Every dish is paired with its own photography. Estimated prices reflect regional delivery listings; confirm exact in-house prices at{' '}
                  <a href={`tel:${RESTAURANT.phoneHref}`} className="underline underline-offset-4 text-forest font-medium tabular-nums">
                    {RESTAURANT.phoneDisplay}
                  </a>
                  .
                </p>
              </Reveal>

              {/* Animated Category Tabs with shared layoutId indicator */}
              <div
                role="tablist"
                aria-label="Menu categories"
                className="mt-10 flex flex-wrap items-center justify-center gap-2 border-b border-charcoal/12 pb-6"
              >
                {MENU_CATEGORIES.map((cat) => {
                  const selected = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`relative rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                        selected
                          ? 'text-ivory'
                          : 'text-charcoal/78 hover:text-charcoal border border-charcoal/15'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="activeMenuTab"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-forest"
                        />
                      )}
                      <span className="relative z-10">{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Menu Grid */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: EASE_LUXE }}
                  className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {visibleItems.map((item, idx) => {
                    const qty = getDraftQty(item.id);
                    const isAdded = addedFlashId === item.id;
                    return (
                      <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 'some' }}
                        transition={{ duration: 0.55, delay: (idx % 3) * 0.06, ease: EASE_LUXE }}
                        whileHover={{ y: -5 }}
                        className="group flex flex-col overflow-hidden rounded-xl border border-charcoal/10 bg-white shadow-xs transition-shadow duration-300 hover:border-gold/60 hover:shadow-lg hover:shadow-charcoal/8"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-soft">
                          <img
                            src={item.image}
                            alt={item.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            style={{ objectPosition: item.objectPosition || 'center' }}
                            onError={(e) => {
                              e.currentTarget.src = IMAGES.plov;
                            }}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                          />
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-serif text-2xl font-semibold leading-snug text-charcoal">
                              {item.name}
                            </h3>
                            <div className="shrink-0 text-right tabular-nums">
                              {item.price !== null ? (
                                <>
                                  <span className="text-base font-semibold text-burgundy">
                                    ${item.price.toFixed(2)}
                                  </span>
                                  {item.priceNote && (
                                    <span className="block text-[10px] uppercase tracking-wider text-charcoal/55">
                                      {item.priceNote}
                                    </span>
                                  )}
                                </>
                              ) : (
                                <span className="text-xs font-medium text-charcoal/60">
                                  Call for price
                                </span>
                              )}
                            </div>
                          </div>

                          {item.dietary && (
                            <p className="mt-1 text-xs font-medium text-forest/85">
                              {item.dietary}
                            </p>
                          )}

                          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal/72">
                            {item.description}
                          </p>

                          <div className="mt-5 flex items-center justify-between gap-3 border-t border-charcoal/10 pt-4">
                            <div className="inline-flex items-center rounded-full border border-charcoal/18 bg-ivory/70">
                              <button
                                type="button"
                                onClick={() => setDraftQty(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-charcoal/80 transition-colors hover:bg-ivory-soft cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-7 text-center text-xs font-semibold tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setDraftQty(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-charcoal/80 transition-colors hover:bg-ivory-soft cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.94 }}
                              onClick={() => addToCart(item)}
                              className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap transition-colors cursor-pointer ${
                                isAdded
                                  ? 'bg-gold text-charcoal'
                                  : 'bg-forest text-ivory hover:bg-burgundy'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  Added
                                </>
                              ) : (
                                'Add to Order'
                              )}
                            </motion.button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* 6. SPECIAL OFFERS (Burgundy Accent Section) */}
          <section id="offers" className="bg-burgundy py-20 sm:py-24 text-ivory">
            <div className="mx-auto w-[min(1200px,92%)]">
              <Reveal className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-medium tracking-[0.24em] uppercase text-gold-light">
                  Special Offerings
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-ivory">
                  Sharing Platters, Cakes &amp; Catering
                </h2>
                <SectionDivider tone="dark" className="my-5" />
              </Reveal>

              <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
                {SPECIAL_OFFERS.map((offer, idx) => (
                  <Reveal key={offer.title} delay={idx * 0.1} distance={28}>
                    <div className="flex h-full flex-col justify-between rounded-xl border border-gold/30 bg-burgundy-dark/70 p-7 transition-transform duration-300 hover:-translate-y-1">
                      <div>
                        <p className="text-xs font-medium tracking-[0.2em] uppercase text-gold-light">
                          {offer.label}
                        </p>
                        <h3 className="mt-2.5 font-serif text-2xl font-semibold text-ivory">
                          {offer.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-ivory/82">
                          {offer.description}
                        </p>
                      </div>
                      <a
                        href="#contact"
                        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold-light transition-colors hover:text-ivory"
                      >
                        {offer.cta}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 7. WHY CHOOSE US */}
          <section id="why-us" className="bg-ivory py-20 sm:py-28">
            <div className="mx-auto w-[min(1200px,92%)]">
              <Reveal className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-medium tracking-[0.24em] uppercase text-burgundy">
                  Why Choose Us
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-charcoal">
                  The Kazan Kebab Standard
                </h2>
                <SectionDivider className="my-5" />
              </Reveal>

              <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {WHY_CHOOSE_US.map((item, idx) => {
                  const Icon = WHY_ICONS[idx % WHY_ICONS.length];
                  return (
                    <Reveal key={item.title} delay={idx * 0.08} distance={24}>
                      <div className="flex flex-col items-start border-t border-gold/55 pt-6">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-gold">
                          <Icon className="h-5 w-5" strokeWidth={1.6} />
                        </div>
                        <h3 className="mt-5 font-serif text-2xl font-semibold text-charcoal">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-charcoal/74">
                          {item.description}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 8. FOOD GALLERY (All 13 Unique Photographs) */}
          <section
            id="gallery"
            className="bg-ivory-soft py-20 sm:py-28 border-t border-charcoal/8"
          >
            <div className="mx-auto w-[min(1200px,92%)]">
              <Reveal className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-medium tracking-[0.24em] uppercase text-burgundy">
                  Food Gallery
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-charcoal">
                  A Feast for the Eyes
                </h2>
                <SectionDivider className="my-5" />
                <p className="text-base text-charcoal/72">
                  Main dishes, traditional soups, layered cakes, charcoal skewers, and dining atmosphere. Select any photo to inspect full screen.
                </p>
              </Reveal>

              <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {GALLERY_PHOTOS.map((photo, index) => (
                  <Reveal
                    key={photo.id}
                    delay={(index % 3) * 0.07}
                    distance={22}
                    className={index === 0 ? 'sm:col-span-2' : ''}
                  >
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.01 }}
                      transition={{ duration: 0.25 }}
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`Open full view of ${photo.caption}`}
                      className={`group relative block w-full overflow-hidden rounded-xl bg-charcoal cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy ${
                        index === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 flex flex-col justify-end p-5">
                        <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-gold">
                          {photo.category}
                        </span>
                        <span className="mt-0.5 font-serif text-xl sm:text-2xl text-ivory">
                          {photo.caption}
                        </span>
                      </div>
                    </motion.button>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 9. CUSTOMER REVIEWS */}
          <section id="reviews" className="bg-forest py-20 sm:py-28 text-ivory">
            <div className="mx-auto w-[min(1200px,92%)]">
              <Reveal className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-medium tracking-[0.24em] uppercase text-gold">
                  Customer Reviews
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-ivory">
                  Words Around Our Table
                </h2>
                <SectionDivider tone="dark" className="my-5" />
              </Reveal>

              <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
                {GUEST_REVIEWS.map((rev, idx) => (
                  <Reveal key={rev.author} delay={idx * 0.1} distance={26}>
                    <blockquote className="flex h-full flex-col justify-between rounded-xl border border-gold/25 bg-forest-deep/75 p-7">
                      <div>
                        <div className="flex items-center gap-1 text-gold" aria-label="5 out of 5 stars">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                          ))}
                        </div>
                        <p className="mt-5 font-serif text-xl italic leading-relaxed text-ivory/92">
                          “{rev.quote}”
                        </p>
                      </div>
                      <footer className="mt-6 border-t border-gold/20 pt-4">
                        <p className="text-sm font-medium text-gold">{rev.author}</p>
                        <p className="text-xs text-ivory/65">{rev.context}</p>
                      </footer>
                    </blockquote>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 10. RESTAURANT LOCATION */}
          <section id="location" className="bg-ivory py-20 sm:py-28">
            <div className="mx-auto w-[min(1200px,92%)]">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <Reveal direction="right">
                    <p className="text-xs font-medium tracking-[0.24em] uppercase text-burgundy">
                      Restaurant Location
                    </p>
                    <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-charcoal">
                      Find Us in Joliet, Illinois
                    </h2>
                    <div aria-hidden="true" className="my-5 h-px w-16 bg-gold" />

                    <div className="space-y-5 text-sm text-charcoal/82">
                      <div className="flex items-start gap-3.5">
                        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" strokeWidth={1.7} />
                        <div>
                          <p className="font-semibold text-charcoal">{RESTAURANT.address}</p>
                          <p>{RESTAURANT.cityStateZip}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3.5">
                        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" strokeWidth={1.7} />
                        <div>
                          <p className="font-semibold text-charcoal tabular-nums">
                            {RESTAURANT.hours}
                          </p>
                          <p className="text-charcoal/65 text-xs mt-0.5">
                            Dine in · Takeout · Family Catering
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3.5">
                        <Phone className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" strokeWidth={1.7} />
                        <div>
                          <a
                            href={`tel:${RESTAURANT.phoneHref}`}
                            className="font-semibold text-charcoal tabular-nums hover:text-burgundy transition-colors"
                          >
                            {RESTAURANT.phoneDisplay}
                          </a>
                          <p className="text-charcoal/65 text-xs mt-0.5">
                            Call for orders or group seating
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={RESTAURANT.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-forest-deep"
                      >
                        Get Directions
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <a
                        href={RESTAURANT.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-forest/35 px-6 py-3 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-ivory-soft"
                      >
                        Facebook Page
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </Reveal>
                </div>

                <div className="lg:col-span-7">
                  <Reveal direction="left">
                    <div className="overflow-hidden rounded-2xl border border-gold/35 bg-ivory-soft shadow-lg aspect-[16/10]">
                      <iframe
                        title="Map showing Kazan Kebab Restaurant at 1220 Richards St, Joliet, IL 60433"
                        src="https://www.openstreetmap.org/export/embed.html?bbox=-88.0865%2C41.5005%2C-88.0550%2C41.5190&layer=mapnik&marker=41.5098%2C-88.0708"
                        loading="lazy"
                        className="h-full w-full border-0"
                      />
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>

          {/* 11. CONTACT SECTION */}
          <section id="contact" className="bg-charcoal py-20 sm:py-28 text-ivory">
            <div className="mx-auto w-[min(920px,92%)]">
              <Reveal className="text-center">
                <p className="text-xs font-medium tracking-[0.24em] uppercase text-gold">
                  Contact Us
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-ivory">
                  Reserve a Table or Inquire About Catering
                </h2>
                <SectionDivider tone="dark" className="my-5" />
                <p className="mx-auto max-w-xl text-base text-ivory/78">
                  Send us your party details or reach our kitchen directly at{' '}
                  <a href={`tel:${RESTAURANT.phoneHref}`} className="text-gold underline underline-offset-4 tabular-nums">
                    {RESTAURANT.phoneDisplay}
                  </a>
                  .
                </p>
              </Reveal>

              <Reveal delay={0.12} distance={30}>
                <form
                  onSubmit={handleInquirySubmit}
                  noValidate
                  className="mt-10 rounded-2xl border border-gold/25 bg-ivory p-6 sm:p-10 text-charcoal shadow-2xl"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-medium text-charcoal/80">Full Name</span>
                      <input
                        type="text"
                        required
                        value={inquiry.name}
                        onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-lg border border-charcoal/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-forest"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-charcoal/80">Phone Number</span>
                      <input
                        type="tel"
                        required
                        value={inquiry.phone}
                        onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })}
                        placeholder="(551) 000-0000"
                        className="mt-1.5 w-full rounded-lg border border-charcoal/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-forest"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-charcoal/80">Party Size</span>
                      <select
                        value={inquiry.guests}
                        onChange={(e) => setInquiry({ ...inquiry, guests: e.target.value })}
                        className="mt-1.5 w-full rounded-lg border border-charcoal/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-forest"
                      >
                        <option value="2">2 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="6">6 Guests</option>
                        <option value="8">8+ Guests</option>
                        <option value="catering">Group Catering (15+)</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-charcoal/80">Preferred Date</span>
                      <input
                        type="date"
                        value={inquiry.date}
                        onChange={(e) => setInquiry({ ...inquiry, date: e.target.value })}
                        className="mt-1.5 w-full rounded-lg border border-charcoal/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-forest"
                      />
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="text-xs font-medium text-charcoal/80">
                        Message or Dish Requests
                      </span>
                      <textarea
                        rows={3}
                        value={inquiry.message}
                        onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                        placeholder="Plov trays, Kazan Kebab, whole Napoleon or Medovik cake..."
                        className="mt-1.5 w-full rounded-lg border border-charcoal/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-forest resize-none"
                      />
                    </label>
                  </div>

                  <AnimatePresence>
                    {inquiryStatus.type !== 'idle' && (
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        role="status"
                        className={`mt-5 rounded-lg px-4 py-3 text-sm ${
                          inquiryStatus.type === 'error'
                            ? 'border border-burgundy/30 bg-burgundy/5 text-burgundy'
                            : 'border border-forest/30 bg-forest/5 text-forest'
                        }`}
                      >
                        {inquiryStatus.text}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className="rounded-full bg-burgundy px-7 py-3 text-sm font-medium text-ivory transition-colors hover:bg-burgundy-dark cursor-pointer"
                    >
                      Send Inquiry
                    </motion.button>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(true)}
                      className="text-sm font-medium text-forest underline underline-offset-4 hover:text-burgundy cursor-pointer"
                    >
                      Review Order Bag ({totalCartCount})
                    </button>
                  </div>
                </form>
              </Reveal>
            </div>
          </section>
        </main>

        {/* 12. FOOTER */}
        <footer className="border-t border-gold/25 bg-forest-deep py-14 text-ivory/82">
          <div className="mx-auto w-[min(1200px,92%)]">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <Reveal delay={0.04} distance={20}>
                <p className="font-serif text-3xl font-semibold text-ivory">{RESTAURANT.shortName}</p>
                <p className="mt-2 text-xs tracking-[0.18em] uppercase text-gold">
                  {RESTAURANT.tagline}
                </p>
                <p className="mt-3 text-sm text-ivory/70">
                  Authentic Uzbek recipes, cast-iron cooking, and warm hospitality in Joliet, Illinois.
                </p>
              </Reveal>

              <Reveal delay={0.1} distance={20}>
                <h3 className="font-serif text-xl text-gold">Explore</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
                  <li><a href="#story" className="hover:text-gold transition-colors">Restaurant Story</a></li>
                  <li><a href="#menu" className="hover:text-gold transition-colors">Full Menu</a></li>
                  <li><a href="#gallery" className="hover:text-gold transition-colors">Food Gallery</a></li>
                </ul>
              </Reveal>

              <Reveal delay={0.16} distance={20}>
                <h3 className="font-serif text-xl text-gold">Visit Us</h3>
                <p className="mt-3 text-sm text-ivory/78">{RESTAURANT.address}</p>
                <p className="text-sm text-ivory/78">{RESTAURANT.cityStateZip}</p>
                <a
                  href={`tel:${RESTAURANT.phoneHref}`}
                  className="mt-2 block text-sm font-medium text-gold tabular-nums hover:underline underline-offset-4"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
              </Reveal>

              <Reveal delay={0.22} distance={20}>
                <h3 className="font-serif text-xl text-gold">Hours &amp; Social</h3>
                <p className="mt-3 text-sm text-ivory/78 tabular-nums">{RESTAURANT.hours}</p>
                <a
                  href={RESTAURANT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:underline underline-offset-4"
                >
                  Facebook
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Reveal>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.9, ease: EASE_LUXE }}
              className="mt-12 h-px w-full origin-center bg-gold/30"
            />
            <p className="mt-6 text-center text-xs text-ivory/55">
              © {new Date().getFullYear()} {RESTAURANT.name}. All rights reserved.
            </p>
          </div>
        </footer>

        {/* Order Bag Drawer */}
        <OrderDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          entries={cart}
          onUpdateQty={updateCartQty}
          onRemove={removeFromCart}
          onClear={clearCart}
        />

        {/* Lightbox */}
        <GalleryLightbox
          photos={GALLERY_PHOTOS}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(next) => setLightboxIndex(next)}
        />

        {/* Toast Feedback */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ duration: 0.25, ease: EASE_LUXE }}
              className="fixed bottom-6 left-1/2 z-[75] -translate-x-1/2"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-ivory shadow-xl ring-1 ring-gold/40">
                <Check className="h-4 w-4 text-gold" />
                <span>{toast}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
