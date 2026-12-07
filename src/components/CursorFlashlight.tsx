import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

const FLASHLIGHT_SIZE = 220;
const HALF_SIZE = FLASHLIGHT_SIZE / 2;

export function CursorFlashlight() {
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-FLASHLIGHT_SIZE);
  const rawY = useMotionValue(-FLASHLIGHT_SIZE);

  const x = useSpring(rawX, { stiffness: 580, damping: 40, mass: 0.3 });
  const y = useSpring(rawY, { stiffness: 580, damping: 40, mass: 0.3 });

  useEffect(() => {
    const updatePosition = (clientX: number, clientY: number) => {
      rawX.set(clientX - HALF_SIZE);
      rawY.set(clientY - HALF_SIZE);
      setVisible(true);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setVisible(false);
        return;
      }
      updatePosition(e.clientX, e.clientY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePosition(e.clientX, e.clientY);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      setPressed(true);
    };

    const handlePointerUp = () => setPressed(false);

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.relatedTarget === null) {
        setVisible(false);
        setPressed(false);
      }
    };

    const handleBlur = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleBlur);
    };
  }, [rawX, rawY]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        width: FLASHLIGHT_SIZE,
        height: FLASHLIGHT_SIZE,
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: pressed ? 0.85 : 1,
      }}
      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-50 rounded-full"
    >
      <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.20)_0%,rgba(226,232,240,0.10)_28%,rgba(203,213,225,0.035)_55%,transparent_74%)]" />
      <div
        className={`absolute inset-0 m-auto rounded-full transition-transform duration-150 ${
          pressed ? 'w-14 h-14 scale-110' : 'w-12 h-12 scale-100'
        } bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.34)_0%,rgba(255,255,255,0.08)_55%,transparent_75%)]`}
      />
      <div className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-white/55 blur-[1px]" />
    </motion.div>
  );
}
