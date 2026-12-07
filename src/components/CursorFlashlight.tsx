import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

const FLASHLIGHT_SIZE = 220;
const HALF_SIZE = FLASHLIGHT_SIZE / 2;

function isInsideExcludedTarget(target: EventTarget | null): boolean {
  return target instanceof Element && Boolean(target.closest('iframe, video, [data-no-flashlight="true"]'));
}

export function CursorFlashlight() {
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const visibleRef = useRef(false);

  const rawX = useMotionValue(-FLASHLIGHT_SIZE);
  const rawY = useMotionValue(-FLASHLIGHT_SIZE);

  const x = useSpring(rawX, { stiffness: 580, damping: 40, mass: 0.3 });
  const y = useSpring(rawY, { stiffness: 580, damping: 40, mass: 0.3 });

  useEffect(() => {
    const hideFlashlight = () => {
      visibleRef.current = false;
      setVisible(false);
      setPressed(false);
    };

    const updatePosition = (clientX: number, clientY: number) => {
      const nextX = clientX - HALF_SIZE;
      const nextY = clientY - HALF_SIZE;

      if (!visibleRef.current) {
        rawX.jump(nextX);
        rawY.jump(nextY);
        x.jump(nextX);
        y.jump(nextY);
        visibleRef.current = true;
        setVisible(true);
      } else {
        rawX.set(nextX);
        rawY.set(nextY);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || isInsideExcludedTarget(e.target)) {
        hideFlashlight();
        return;
      }
      updatePosition(e.clientX, e.clientY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isInsideExcludedTarget(e.target)) {
        hideFlashlight();
        return;
      }
      updatePosition(e.clientX, e.clientY);
    };

    const handlePointerOver = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (isInsideExcludedTarget(e.target)) {
        hideFlashlight();
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget || isInsideExcludedTarget(e.relatedTarget)) {
        hideFlashlight();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || isInsideExcludedTarget(e.target)) return;
      setPressed(true);
    };

    const handlePointerUp = () => setPressed(false);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('mouseout', handleMouseOut, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('blur', hideFlashlight);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('blur', hideFlashlight);
    };
  }, [rawX, rawY, x, y]);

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
      className="pointer-events-none fixed top-0 left-0 z-40 rounded-full"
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
