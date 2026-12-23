import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 920);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0c0c0b] px-6 py-8 sm:px-10 sm:py-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#98958b]">
            <span>Saketh Kothwal</span>
            <span>Hyderabad · IN</span>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.8rem,10vw,7.5rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-[#f4f2eb]"
            >
              SK<span className="text-[#d4ff32]">.</span>
            </motion.p>
          </div>

          <div className="space-y-3">
            <div className="h-[1px] w-full bg-[#f4f2eb]/12 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[#d4ff32]"
              />
            </div>
            <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#66635b]">
              <span>Portfolio Edition</span>
              <span>2026</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
