import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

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
