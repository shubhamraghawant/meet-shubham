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
 * Apple-inspired squircle Bento surface with hairline border and smooth spring reveal.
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
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`bento-surface rounded-[28px] p-5 sm:p-7 ${tactile ? 'bento-tactile' : ''} ${className}`}
    >
      {children}
    </motion.section>
  );
}
