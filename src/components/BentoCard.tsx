import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  tactile?: boolean;
  id?: string;
}

/**
 * Reusable Bento grid tile with subtle motion reveal and tactile hover lift.
 */
export function BentoCard({
  children,
  className = '',
  delay = 0,
  tactile = true,
  id,
}: BentoCardProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`bento-surface rounded-3xl p-5 sm:p-6 ${tactile ? 'bento-tactile' : ''} ${className}`}
    >
      {children}
    </motion.section>
  );
}
