import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface StarSpeck {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  tint: string;
  isSparkle: boolean;
  driftX: number;
  driftY: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  width: number;
}

const STAR_TINTS = ['255, 255, 255', '224, 236, 255', '245, 246, 248', '203, 213, 225'];

export function ShootingStarsBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const host = canvas.parentElement;
    if (!host) return;

    let width = host.clientWidth;
    let height = host.clientHeight;
    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();

    const createSpecks = (w: number, h: number): StarSpeck[] => {
      const count = w < 640 ? 60 : 115;
      return Array.from({ length: count }, (_, idx) => {
        const isSparkle = idx % 13 === 0;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          radius: isSparkle ? 1.5 + Math.random() * 0.9 : 0.45 + Math.random() * 1.25,
          baseAlpha: isSparkle ? 0.45 + Math.random() * 0.4 : 0.16 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          speed: 0.012 + Math.random() * 0.025,
          tint: STAR_TINTS[idx % STAR_TINTS.length],
          isSparkle,
          driftX: (Math.random() - 0.5) * 0.04,
          driftY: -0.02 - Math.random() * 0.05,
        };
      });
    };

    const spawnShootingStar = (w: number, h: number): ShootingStar => {
      const speed = 11 + Math.random() * 6;
      const angle = (26 + Math.random() * 16) * (Math.PI / 180);
      const fromRight = Math.random() > 0.35;
      const vx = (fromRight ? -1 : 1) * Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;

      return {
        x: fromRight ? w * (0.28 + Math.random() * 0.78) : w * (Math.random() * 0.62),
        y: Math.random() * h * 0.55 - 20,
        vx,
        vy,
        length: 120 + Math.random() * 115,
        life: 0,
        maxLife: 44 + Math.random() * 28,
        width: 1.2 + Math.random() * 0.9,
      };
    };

    let specks = createSpecks(width, height);
    const stars: ShootingStar[] = [];
    let spawnCooldown = 10;

    const resize = () => {
      width = host.clientWidth;
      height = host.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      specks = createSpecks(width, height);
    };

    resize();
    stars.push(spawnShootingStar(width, height));

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
        if (isVisible) {
          lastTime = performance.now();
        }
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(host);

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      const dt = Math.min(Math.max((now - lastTime) / 16.6667, 0.2), 3);
      lastTime = now;

      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);

      // Multi-depth twinkling starfield & distant cross-glints
      for (let i = 0; i < specks.length; i++) {
        const s = specks[i];
        s.phase += s.speed * dt;
        s.x += s.driftX * dt;
        s.y += s.driftY * dt;

        if (s.y < -4) s.y = height + 4;
        if (s.x < -4) s.x = width + 4;
        if (s.x > width + 4) s.x = -4;

        const pulse = 0.5 + 0.5 * Math.sin(s.phase);
        const alpha = s.baseAlpha * pulse;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (s.isSparkle && pulse > 0.45) {
          const rayLen = s.radius * (2.8 + pulse * 2.2);
          ctx.strokeStyle = `rgba(${s.tint}, ${(alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - rayLen, s.y);
          ctx.lineTo(s.x + rayLen, s.y);
          ctx.moveTo(s.x, s.y - rayLen);
          ctx.lineTo(s.x, s.y + rayLen);
          ctx.stroke();
        }
      }

      // Periodic shooting stars (bintang jatuh) using real-time delta
      spawnCooldown -= dt;
      if (spawnCooldown <= 0 && stars.length < 4) {
        stars.push(spawnShootingStar(width, height));
        spawnCooldown = 32 + Math.random() * 42;
      }

      for (let i = stars.length - 1; i >= 0; i--) {
        const star = stars[i];
        star.x += star.vx * dt;
        star.y += star.vy * dt;
        star.life += dt;

        const progress = star.life / star.maxLife;
        if (progress >= 1 || star.x < -250 || star.x > width + 250 || star.y > height + 250) {
          stars.splice(i, 1);
          continue;
        }

        const envelope = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);
        const speedMag = Math.hypot(star.vx, star.vy) || 1;
        const tailX = star.x - (star.vx / speedMag) * star.length;
        const tailY = star.y - (star.vy / speedMag) * star.length;

        const grad = ctx.createLinearGradient(star.x, star.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * envelope).toFixed(3)})`);
        grad.addColorStop(0.28, `rgba(219, 234, 254, ${(0.48 * envelope).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(245, 246, 248, 0)');

        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = star.width;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Lightweight concentric head halo (avoids per-frame radial gradient alloc)
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.width * 3.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(219, 234, 254, ${(0.22 * envelope).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.width * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.95 * envelope).toFixed(3)})`;
        ctx.fill();
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <div className="sticky top-0 h-screen w-full overflow-hidden transform-gpu bg-[radial-gradient(ellipse_110%_70%_at_50%_15%,#0b1020_0%,#06080f_55%,#040507_100%)]">
        {/* Diagonal Milky Way Cosmic Dust Band (gradient-feathered without heavy CSS blur) */}
        <div className="absolute -inset-x-1/4 top-1/4 h-80 -rotate-12 bg-[radial-gradient(ellipse_75%_55%_at_50%_50%,rgba(148,163,184,0.08),rgba(96,165,250,0.035)_45%,transparent_72%)]" />

        {/* Drifting Deep-Space Nebula Clouds */}
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -16, 0], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.12)_0%,rgba(99,102,241,0.05)_44%,transparent_70%)] transform-gpu"
        />
        <motion.div
          animate={{ x: [0, -28, 0], y: [0, 20, 0], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 -right-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(196,181,253,0.10)_0%,rgba(148,163,184,0.045)_42%,transparent_70%)] transform-gpu"
        />

        {/* Distant Ringed Planet / Crescent Horizon in Deep Space */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-[-70px] sm:right-10 w-44 h-44 sm:w-56 sm:h-56 opacity-55 transform-gpu"
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[radial-gradient(circle_at_28%_28%,rgba(226,232,240,0.22)_0%,rgba(30,41,59,0.45)_38%,rgba(5,6,10,0.96)_76%)] border border-white/10 shadow-[0_0_32px_rgba(147,197,253,0.12)]" />
            <div className="absolute w-48 sm:w-64 h-12 sm:h-14 rounded-[100%] border border-white/15 -rotate-18" />
          </div>
        </motion.div>

        {/* Starfield & Shooting Stars Canvas */}
        <canvas ref={canvasRef} className="relative z-10 w-full h-full block" />
      </div>
    </div>
  );
}
