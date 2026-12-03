'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const ease = [0.76, 0, 0.24, 1];

// Logo reveal: a red ring draws itself, the logo unmasks from the centre (blur to sharp),
// a racing-red light sweeps across it, the name fades in, then the curtain lifts.
export default function Preloader() {
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    const t = setTimeout(() => setDone(true), reduce ? 600 : 2700);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div key="pre" exit={{ y: '-100%' }} transition={{ duration: 0.8, ease }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-7 bg-night">
          <div className="relative h-40 w-40 sm:h-48 sm:w-48">
            <svg viewBox="0 0 100 100" className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] -rotate-90" aria-hidden="true">
              <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="1" />
              <motion.circle cx="50" cy="50" r="48" fill="none" stroke="#E10F1B" strokeWidth="1.6" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.3, ease: 'easeInOut' }} />
            </svg>
            <motion.div className="relative h-full w-full overflow-hidden rounded-full"
              initial={{ clipPath: 'circle(0% at 50% 50%)', scale: 0.85, filter: 'blur(14px)' }}
              animate={{ clipPath: 'circle(72% at 50% 50%)', scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.1, delay: 0.55, ease }}>
              <img src="/logo.png" alt="PAK Rent A Car & Tours" className="h-full w-full object-cover" />
              <motion.span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-red/60 to-transparent"
                initial={{ x: '-120%' }} animate={{ x: '520%' }} transition={{ duration: 0.9, delay: 1.5, ease: 'easeInOut' }} />
            </motion.div>
          </div>
          <div className="text-center">
            <motion.p className="h text-2xl tracking-[0.18em] text-white sm:text-3xl" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 1.5 }}>
              PAK <span className="text-redhi">RENT A CAR</span>
            </motion.p>
            <motion.div className="mx-auto mt-3 h-px bg-red" initial={{ width: 0 }} animate={{ width: '7rem' }} transition={{ duration: 0.7, delay: 1.8, ease }} />
            <motion.p className="mt-3 text-xs uppercase tracking-[0.3em] text-ice/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 2 }}>Lahore &middot; 24-hour service</motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
