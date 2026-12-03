'use client';
import { motion } from 'framer-motion';
const from = { up: { y: 28 }, left: { x: -36 }, right: { x: 36 }, scale: { scale: 0.94, y: 12 } };
export default function Reveal({ children, delay = 0, className = '', dir = 'up' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, ...from[dir] }} whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
