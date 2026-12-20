import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export const EASE_LUXE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  scale?: number;
}

/**
 * Repeats EVERY time the element enters the viewport (`once: false`).
 * Resets automatically when scrolled out of view and replays on re-entry.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 28,
  scale = 1,
}: RevealProps) {
  const offset =
    direction === 'up'
      ? { y: distance, x: 0 }
      : direction === 'down'
      ? { y: -distance, x: 0 }
      : direction === 'left'
      ? { x: distance, y: 0 }
      : direction === 'right'
      ? { x: -distance, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.72, delay, ease: EASE_LUXE }}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Smooth clip-path + gentle scale image reveal that replays on every viewport entry.
 */
export function ImageReveal({ children, className = '', delay = 0 }: ImageRevealProps) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ opacity: 0.25, clipPath: 'inset(10% 0% 0% 0%)', scale: 1.04 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.9, delay, ease: EASE_LUXE }}
    >
      {children}
    </motion.div>
  );
}

interface SectionDividerProps {
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionDivider({ tone = 'light', className = '' }: SectionDividerProps) {
  const lineColor = tone === 'dark' ? 'bg-gold/65' : 'bg-gold';
  const diamondBorder = tone === 'dark' ? 'border-gold' : 'border-gold';
  return (
    <motion.div
      aria-hidden="true"
      className={`mx-auto flex items-center justify-center gap-3 ${className}`}
      initial={{ opacity: 0, scaleX: 0.35 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.8, ease: EASE_LUXE }}
    >
      <span className={`h-px w-12 sm:w-16 ${lineColor}`} />
      <span className={`h-2 w-2 rotate-45 border ${diamondBorder}`} />
      <span className={`h-px w-12 sm:w-16 ${lineColor}`} />
    </motion.div>
  );
}
