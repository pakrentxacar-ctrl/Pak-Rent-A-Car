'use client';
import { MotionConfig } from 'framer-motion';
// Honours the visitor's "reduce motion" setting without changing the markup (so it cannot break hydration).
export default function Motion({ children }) { return <MotionConfig reducedMotion="user">{children}</MotionConfig>; }
