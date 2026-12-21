import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { prefersReducedMotion, useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function RevealBlock({ children, className = '', delay = 0 }: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SwipeTextProps {
  text: string;
  className?: string;
  stepMs?: number;
  baseDelayMs?: number;
  trigger?: 'inView' | 'mount';
  active?: boolean;
}

export function SwipeText({
  text,
  className = '',
  stepMs = 18,
  baseDelayMs = 0,
  trigger = 'inView',
  active,
}: SwipeTextProps) {
  const isControlled = active !== undefined;
  const { ref, revealed: inViewRevealed } = useRevealOnScroll<HTMLSpanElement>();
  const [mountRevealed, setMountRevealed] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (isControlled || trigger !== 'mount' || mountRevealed) return;
    const id = window.requestAnimationFrame(() => setMountRevealed(true));
    return () => window.cancelAnimationFrame(id);
  }, [isControlled, trigger, mountRevealed]);

  const isActive = isControlled
    ? active
    : trigger === 'mount'
      ? mountRevealed
      : inViewRevealed;

  const words = text.split(' ');
  let charCursor = 0;

  return (
    <span
      ref={isControlled || trigger === 'mount' ? undefined : ref}
      aria-hidden="true"
      className={`${isActive ? 'swipe-active ' : ''}${className}`.trim()}
    >
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, cIdx) => {
              const delay = baseDelayMs + charCursor * stepMs;
              charCursor += 1;
              return (
                <span key={cIdx} className="swipe-char-mask">
                  <span className="swipe-char" style={{ transitionDelay: `${delay}ms` }}>
                    {char}
                  </span>
                </span>
              );
            })}
          </span>
          {wIdx < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  );
}
