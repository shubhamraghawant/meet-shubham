import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  tactile?: boolean;
  spotlight?: boolean;
  immediate?: boolean;
  id?: string;
}

const SNAPPY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Apple-inspired squircle Bento surface with hairline specular edge,
 * instant reveal, and zero-repaint GPU-translated pointer spotlight.
 */
export function BentoCard({
  children,
  className = '',
  delay = 0,
  tactile = true,
  spotlight = true,
  immediate = false,
  id,
}: BentoCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const orbRef = useRef<HTMLSpanElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);
  const latestPointRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerEnter = useCallback((e: ReactPointerEvent<HTMLElement>) => {
    if (!spotlight || e.pointerType !== 'mouse' || !cardRef.current) return;
    rectRef.current = cardRef.current.getBoundingClientRect();
  }, [spotlight]);

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLElement>) => {
      if (!spotlight || e.pointerType !== 'mouse') return;
      latestPointRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current !== null) return;

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const orb = orbRef.current;
        const card = cardRef.current;
        const pt = latestPointRef.current;
        if (!orb || !card || !pt) return;
        const rect = rectRef.current ?? card.getBoundingClientRect();
        rectRef.current = rect;
        orb.style.transform = `translate3d(${pt.x - rect.left}px, ${pt.y - rect.top}px, 0)`;
      });
    },
    [spotlight],
  );

  const handlePointerLeave = useCallback(() => {
    rectRef.current = null;
  }, []);

  const classes = `bento-surface rounded-[28px] p-5 sm:p-7 ${spotlight ? 'bento-spotlight-host' : ''} ${tactile ? 'bento-tactile' : ''} ${className}`;

  if (immediate) {
    return (
      <section
        ref={cardRef}
        id={id}
        onPointerEnter={spotlight ? handlePointerEnter : undefined}
        onPointerMove={spotlight ? handlePointerMove : undefined}
        onPointerLeave={spotlight ? handlePointerLeave : undefined}
        className={classes}
      >
        {spotlight && <span ref={orbRef} aria-hidden="true" className="bento-spotlight-orb" />}
        {children}
      </section>
    );
  }

  return (
    <motion.section
      ref={cardRef}
      id={id}
      onPointerEnter={spotlight ? handlePointerEnter : undefined}
      onPointerMove={spotlight ? handlePointerMove : undefined}
      onPointerLeave={spotlight ? handlePointerLeave : undefined}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28, delay: Math.min(delay, 0.06), ease: SNAPPY_EASE }}
      className={classes}
    >
      {spotlight && <span ref={orbRef} aria-hidden="true" className="bento-spotlight-orb" />}
      {children}
    </motion.section>
  );
}
