import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  tactile?: boolean;
  spotlight?: boolean;
  id?: string;
}

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Apple-inspired squircle Bento surface with hairline border, smooth reveal,
 * and zero-rerender pointer-following specular glow on fine-pointer desktops.
 */
export function BentoCard({
  children,
  className = '',
  delay = 0,
  tactile = true,
  spotlight = true,
  id,
}: BentoCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const latestPointRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLElement>) => {
      if (!spotlight || e.pointerType !== 'mouse' || !cardRef.current) return;
      latestPointRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current !== null) return;

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const el = cardRef.current;
        const pt = latestPointRef.current;
        if (!el || !pt) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${pt.x - rect.left}px`);
        el.style.setProperty('--my', `${pt.y - rect.top}px`);
      });
    },
    [spotlight],
  );

  return (
    <motion.section
      ref={cardRef}
      id={id}
      onPointerMove={spotlight ? handlePointerMove : undefined}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay, ease: SMOOTH_EASE }}
      className={`bento-surface rounded-[28px] p-5 sm:p-7 ${spotlight ? 'bento-spotlight' : ''} ${tactile ? 'bento-tactile' : ''} ${className}`}
    >
      {children}
    </motion.section>
  );
}
