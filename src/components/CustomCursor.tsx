import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

type CursorMode = 'default' | 'pointer' | 'view' | 'external' | 'input';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState<string>('');
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 280, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced) {
      setEnabled(false);
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => {
      setEnabled(mq.matches);
      if (mq.matches) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };
    sync();
    mq.addEventListener('change', sync);

    return () => {
      mq.removeEventListener('change', sync);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode('default');
        setLabel('');
        return;
      }

      const customEl = target.closest<HTMLElement>('[data-cursor]');
      if (customEl) {
        const cursorType = customEl.dataset.cursor as CursorMode;
        const customLabel = customEl.dataset.cursorLabel ?? '';
        setMode(cursorType);
        setLabel(
          customLabel ||
            (cursorType === 'view' ? 'EXPLORE' : cursorType === 'external' ? 'OPEN ↗' : ''),
        );
        return;
      }

      if (target.closest('input, textarea, select')) {
        setMode('input');
        setLabel('');
        return;
      }

      if (target.closest('a, button, [role="button"]')) {
        setMode('pointer');
        setLabel('');
        return;
      }

      setMode('default');
      setLabel('');
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    document.addEventListener('pointerenter', handleEnter);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      document.removeEventListener('pointerenter', handleEnter);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  const isPill = mode === 'view' || mode === 'external';
  const size = isPill ? 84 : mode === 'pointer' ? 44 : mode === 'input' ? 18 : 28;

  return (
    <div className="pointer-events-none fixed inset-0 z-[120]" aria-hidden="true">
      {/* Trailing ring / morphing pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isPill ? 92 : size,
          height: isPill ? 36 : size,
          marginLeft: isPill ? -46 : -size / 2,
          marginTop: isPill ? -18 : -size / 2,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.88 : 1,
          backgroundColor: isPill
            ? '#d4ff32'
            : mode === 'pointer'
              ? 'rgba(212, 255, 50, 0.12)'
              : 'rgba(244, 242, 235, 0)',
          borderColor: isPill
            ? '#d4ff32'
            : mode === 'pointer'
              ? 'rgba(212, 255, 50, 0.7)'
              : 'rgba(244, 242, 235, 0.35)',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 flex items-center justify-center border ${
          isPill ? 'rounded-full' : 'rounded-full'
        }`}
      >
        {isPill && (
          <span className="font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#0c0c0b]">
            {label}
          </span>
        )}
      </motion.div>

      {/* Precise inner dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible && !isPill ? 1 : 0,
          scale: mode === 'pointer' ? 0.55 : mode === 'input' ? 0.3 : pressed ? 1.5 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 -mt-[3px] -ml-[3px] h-1.5 w-1.5 rounded-full bg-[#d4ff32]"
      />
    </div>
  );
}
