'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
// Moves its content slowly against the scroll. The parent needs overflow-hidden.
export default function Parallax({ children, className = '', amount = 8 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const a = reduce ? 0 : amount;
  const y = useTransform(scrollYProgress, [0, 1], [`-${a}%`, `${a}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y, scale: 1 + a / 40 }} className="h-full w-full">{children}</motion.div>
    </div>
  );
}
