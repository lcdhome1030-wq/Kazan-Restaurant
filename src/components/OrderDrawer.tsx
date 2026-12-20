import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Minus, Phone, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { IMAGES, type MenuItem, RESTAURANT } from '../data/menuData';
import { EASE_LUXE } from './MotionPrimitives';

export interface CartEntry {
  item: MenuItem;
  qty: number;
}

interface OrderDrawerProps {
  open: boolean;
  onClose: () => void;
  entries: CartEntry[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function OrderDrawer({
  open,
  onClose,
  entries,
  onUpdateQty,
  onRemove,
  onClear,
}: OrderDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [orderType, setOrderType] = useState<'Pickup' | 'Dine-In'>('Pickup');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      const t = window.setTimeout(() => {
        setStep('cart');
        setFormError('');
      }, 280);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const subtotal = entries.reduce(
    (sum, e) => (e.item.price !== null ? sum + e.item.price * e.qty : sum),
    0
  );
  const hasUnpricedItems = entries.some((e) => e.item.price === null);
  const totalCount = entries.reduce((sum, e) => sum + e.qty, 0);

  const buildOrderText = () => {
    const lines = entries.map((e) =>
      e.item.price !== null
        ? `${e.qty} x ${e.item.name} (~$${(e.item.price * e.qty).toFixed(2)})`
        : `${e.qty} x ${e.item.name} (confirm price)`
    );
    return [
      `Hello Kazan Kebab Restaurant! I would like to ask about a ${orderType} order:`,
      '',
      ...lines,
      '',
      subtotal > 0
        ? `Estimated subtotal (priced items, before tax): ~$${subtotal.toFixed(2)}`
        : 'Please confirm total pricing by phone.',
      guestName.trim() ? `Name: ${guestName.trim()}` : '',
      guestPhone.trim() ? `Phone: ${guestPhone.trim()}` : '',
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopySummary = async () => {
    if (!guestName.trim() || guestPhone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter your name and a valid 10-digit phone number.');
      return;
    }
    setFormError('');
    try {
      await navigator.clipboard.writeText(buildOrderText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setFormError('Could not copy automatically. Use the text or call buttons below.');
    }
  };

  const smsHref = `sms:${RESTAURANT.phoneHref}?&body=${encodeURIComponent(buildOrderText())}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="order-drawer-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70]"
          aria-hidden={!open}
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/65 backdrop-blur-[2px]"
          />

          {/* Spring Slide-over Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your Order"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: EASE_LUXE }}
            className="absolute top-0 right-0 bottom-0 flex w-full max-w-md flex-col bg-ivory text-charcoal shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gold/25 px-6 py-5 bg-forest text-ivory">
              <div>
                <h2 className="font-serif text-2xl font-medium">
                  {step === 'cart' ? 'Your Order Bag' : 'Order Summary'}
                </h2>
                <p className="text-xs text-ivory/75 tabular-nums">
                  {totalCount} {totalCount === 1 ? 'dish' : 'dishes'} selected
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order bag"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <AnimatePresence mode="wait">
              {step === 'cart' ? (
                <motion.div
                  key="step-cart"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25, ease: EASE_LUXE }}
                  className="flex-1 overflow-y-auto px-6 py-4"
                >
                  {entries.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-forest/10 text-forest">
                        <ShoppingBag className="h-6 w-6" strokeWidth={1.6} />
                      </div>
                      <p className="font-serif text-2xl text-charcoal">Your order bag is empty</p>
                      <p className="mt-2 max-w-xs text-sm text-charcoal/65">
                        Add Kazan Kebab, Uzbek Plov, manti, soups, or desserts to build your order summary.
                      </p>
                      <a
                        href="#menu"
                        onClick={onClose}
                        className="mt-6 rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-forest-deep"
                      >
                        Browse Menu
                      </a>
                    </div>
                  ) : (
                    <ul className="divide-y divide-charcoal/10">
                      <AnimatePresence initial={false}>
                        {entries.map(({ item, qty }) => (
                          <motion.li
                            layout
                            key={item.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: 30, transition: { duration: 0.2 } }}
                            transition={{ duration: 0.28, ease: EASE_LUXE }}
                            className="flex items-start gap-4 py-4"
                          >
                            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-ivory-soft border border-gold/25">
                              <img
                                src={item.image}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                style={{ objectPosition: item.objectPosition || 'center' }}
                                onError={(e) => {
                                  e.currentTarget.src = IMAGES.plov;
                                }}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="font-serif text-lg font-medium leading-tight text-charcoal">
                                  {item.name}
                                </h3>
                                <span className="shrink-0 text-sm font-semibold text-burgundy tabular-nums">
                                  {item.price !== null
                                    ? `~$${(item.price * qty).toFixed(2)}`
                                    : 'Call'}
                                </span>
                              </div>
                              <p className="mt-0.5 text-xs text-charcoal/60 tabular-nums">
                                {item.price !== null
                                  ? `Est. $${item.price.toFixed(2)} each`
                                  : 'Price confirmed by phone'}
                              </p>
                              <div className="mt-3 flex items-center justify-between">
                                <div className="inline-flex items-center rounded-full border border-charcoal/20 bg-white">
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQty(item.id, -1)}
                                    aria-label={`Decrease quantity of ${item.name}`}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-forest transition-colors hover:bg-ivory-soft cursor-pointer"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span className="min-w-7 text-center text-xs font-semibold tabular-nums">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQty(item.id, 1)}
                                    aria-label={`Increase quantity of ${item.name}`}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-forest transition-colors hover:bg-ivory-soft cursor-pointer"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onRemove(item.id)}
                                  aria-label={`Remove ${item.name}`}
                                  className="inline-flex items-center gap-1 text-xs text-charcoal/55 transition-colors hover:text-burgundy cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  Remove
                                </button>
                              </div>
                            </div>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="step-checkout"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25, ease: EASE_LUXE }}
                  className="flex-1 overflow-y-auto px-6 py-5 space-y-4"
                >
                  <div className="flex rounded-full bg-ivory-soft p-1 border border-charcoal/10">
                    {(['Pickup', 'Dine-In'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setOrderType(mode)}
                        className={`flex-1 rounded-full py-2 text-xs font-medium transition-colors cursor-pointer ${
                          orderType === mode
                            ? 'bg-forest text-ivory shadow-xs'
                            : 'text-charcoal/70 hover:text-charcoal'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  <label className="block">
                    <span className="text-xs font-medium text-charcoal/80">Your name</span>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-lg border border-charcoal/20 bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-forest"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-charcoal/80">Phone number</span>
                    <input
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="(551) 000-0000"
                      className="mt-1.5 w-full rounded-lg border border-charcoal/20 bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-forest"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-charcoal/80">Special notes (optional)</span>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred pickup time, spice level, or whole-cake requests"
                      className="mt-1.5 w-full rounded-lg border border-charcoal/20 bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-forest resize-none"
                    />
                  </label>

                  {formError && (
                    <p className="rounded-lg border border-burgundy/30 bg-burgundy/5 px-3 py-2 text-xs text-burgundy">
                      {formError}
                    </p>
                  )}

                  <p className="rounded-lg bg-ivory-soft border border-gold/30 p-3 text-xs leading-relaxed text-charcoal/75">
                    Online payment is not processed on this site. Send your order summary directly to Kazan Kebab Restaurant at{' '}
                    <span className="font-medium text-charcoal tabular-nums">
                      {RESTAURANT.phoneDisplay}
                    </span>{' '}
                    to confirm exact pricing, availability, and pickup time.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer */}
            {entries.length > 0 && (
              <div className="border-t border-charcoal/12 bg-ivory-soft px-6 py-5 space-y-3">
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <span className="text-charcoal/75">
                    Estimated subtotal{hasUnpricedItems ? ' (priced items)' : ''}
                  </span>
                  <span className="font-serif text-xl font-semibold text-charcoal tabular-nums">
                    {subtotal > 0 ? `~$${subtotal.toFixed(2)}` : 'Confirm by phone'}
                  </span>
                </div>
                {hasUnpricedItems && (
                  <p className="text-[11px] text-charcoal/60">
                    Some selected dishes are confirmed by phone at in-house menu rates.
                  </p>
                )}

                {step === 'cart' ? (
                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setStep('checkout')}
                      className="w-full rounded-full bg-forest py-3 text-sm font-medium text-ivory transition-colors hover:bg-forest-deep cursor-pointer"
                    >
                      Continue to Order Summary
                    </button>
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={onClose}
                        className="text-xs font-medium text-charcoal/70 underline underline-offset-4 hover:text-charcoal cursor-pointer"
                      >
                        Keep browsing
                      </button>
                      <button
                        type="button"
                        onClick={onClear}
                        className="text-xs font-medium text-burgundy/80 hover:text-burgundy cursor-pointer"
                      >
                        Clear bag
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 pt-1">
                    <a
                      href={smsHref}
                      className="flex w-full items-center justify-center rounded-full bg-forest py-3 text-sm font-medium text-ivory transition-colors hover:bg-forest-deep"
                    >
                      Send Summary by Text Message
                    </a>
                    <a
                      href={`tel:${RESTAURANT.phoneHref}`}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-forest/35 bg-white py-2.5 text-sm font-medium text-forest transition-colors hover:border-forest"
                    >
                      <Phone className="h-4 w-4" />
                      Call {RESTAURANT.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="flex w-full items-center justify-center gap-2 rounded-full py-2 text-xs font-medium text-charcoal/75 transition-colors hover:text-charcoal cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-forest" />
                          Order summary copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy order summary
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('cart')}
                      className="w-full text-center text-xs text-charcoal/65 underline underline-offset-4 hover:text-charcoal cursor-pointer"
                    >
                      Back to bag
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
