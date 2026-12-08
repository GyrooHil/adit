import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, Network, Play, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#video-pembelajaran', id: 'video-pembelajaran', label: 'Video' },
  { href: '#definisi', id: 'definisi', label: 'Konsep CSG' },
  { href: '#cfl-pda', id: 'cfl-pda', label: 'CFL & PDA' },
  { href: '#perbandingan', id: 'perbandingan', label: 'Perbandingan' },
  { href: '#lba-visualizer', id: 'lba-visualizer', label: 'Mesin LBA' },
  { href: '#pemanfaatan', id: 'pemanfaatan', label: 'Pemanfaatan' },
  { href: '#kuis', id: 'kuis', label: 'Kuis' },
];

const TRACKED_SECTIONS = [
  'video-pembelajaran',
  'definisi',
  'cfl-pda',
  'perbandingan',
  'simulator-produksi',
  'lba-visualizer',
  'pemanfaatan',
  'kuis',
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('video-pembelajaran');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [flashNonce, setFlashNonce] = useState(0);
  const clickLockUntilRef = useRef<number>(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      if (Date.now() < clickLockUntilRef.current) return;

      const triggerY = 160;
      let currentId = TRACKED_SECTIONS[0];

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentId = id;
        }
      }

      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        currentId = 'kuis';
      }

      setActiveId((prev) => (prev === currentId ? prev : currentId));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleOpenLink = (id: string) => {
    clickLockUntilRef.current = Date.now() + 850;
    setActiveId(id);
    setFlashNonce((prev) => prev + 1);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface/85 backdrop-blur-md border-b border-outline-variant">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4">
        <a
          href="#top"
          onClick={() => handleOpenLink('video-pembelajaran')}
          className="justify-self-start inline-flex items-center gap-2.5 h-9 whitespace-nowrap shrink-0 rounded-lg group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <motion.span
            whileHover={{ rotate: -6, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface-container-high border border-outline-variant text-primary shrink-0 group-hover:border-outline group-hover:shadow-[0_0_16px_rgba(245,246,248,0.22)] transition-shadow duration-200"
          >
            <Network className="w-5 h-5" aria-hidden="true" />
          </motion.span>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-on-surface whitespace-nowrap shrink-0 group-hover:text-primary transition-colors duration-150">
            Chomsky Lab
          </span>
        </a>

        <nav
          aria-label="Navigasi Materi"
          onMouseLeave={() => setHoveredId(null)}
          className="hidden lg:flex lg:justify-self-center items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            const isHovered = hoveredId === link.id;

            return (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredId(link.id)}
                onClick={() => handleOpenLink(link.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-2.5 xl:px-3 py-2 rounded-lg text-xs xl:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {isHovered && !isActive && (
                  <motion.span
                    layoutId="navbar-hover-glow"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-surface-container-high/80 border border-outline-variant/90 shadow-[0_0_14px_rgba(245,246,248,0.08)]"
                  />
                )}

                {isActive && (
                  <motion.span
                    layoutId="navbar-active-spotlight"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-surface-container-high border border-outline/75 shadow-[0_0_24px_rgba(245,246,248,0.2)] overflow-hidden"
                  >
                    <motion.span
                      key={`flare-${link.id}-${flashNonce}`}
                      initial={{ opacity: 1, scale: 0.7 }}
                      animate={{ opacity: [0.95, 0.45, 0.8], scale: 1 }}
                      transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 bg-[radial-gradient(ellipse_80%_75%_at_50%_0%,rgba(245,246,248,0.28),transparent_78%)]"
                    />
                    <motion.span
                      animate={{ opacity: [0.55, 1, 0.55] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-x-2.5 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_14px_rgba(245,246,248,0.95)]"
                    />
                  </motion.span>
                )}

                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="lg:justify-self-end flex items-center gap-2 shrink-0">
          <motion.a
            href="#simulator-produksi"
            onClick={() => handleOpenLink('simulator-produksi')}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            animate={
              activeId === 'simulator-produksi'
                ? {
                    boxShadow: [
                      '0 0 14px rgba(245,246,248,0.25)',
                      '0 0 28px rgba(245,246,248,0.55)',
                      '0 0 14px rgba(245,246,248,0.25)',
                    ],
                  }
                : { boxShadow: '0 0 0 rgba(245,246,248,0)' }
            }
            transition={
              activeId === 'simulator-produksi'
                ? { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.2 }
            }
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-full bg-primary text-on-primary text-xs sm:text-sm font-bold hover:bg-primary-container transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" aria-hidden="true" />
            <span>Buka Simulator</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-primary ${
              mobileMenuOpen
                ? 'border-primary bg-surface-container-highest text-primary shadow-[0_0_20px_rgba(245,246,248,0.28)]'
                : 'border-outline-variant bg-surface-container-high text-on-surface hover:border-outline'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            aria-label="Navigasi Mobile"
            className="lg:hidden relative overflow-hidden border-t border-outline-variant bg-surface-container-low/95 backdrop-blur-md px-4 py-3 flex flex-col gap-1.5"
          >
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.6, 1, 0.7] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_85%_100%_at_50%_0%,rgba(245,246,248,0.16),transparent)]"
            />
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeId === link.id;
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
                  onClick={() => handleOpenLink(link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 flex items-center justify-between ${
                    isActive
                      ? 'bg-surface-container-high border border-outline/70 text-primary font-semibold shadow-[0_0_20px_rgba(245,246,248,0.16)]'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/70'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ opacity: [0.6, 1, 0.6], scale: [0.9, 1.2, 0.9] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-2 h-2 rounded-full bg-primary shadow-[0_0_12px_rgba(245,246,248,1)]"
                    />
                  )}
                </motion.a>
              );
            })}
            <motion.a
              href="#simulator-produksi"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, delay: NAV_LINKS.length * 0.04, ease: EASE_OUT_EXPO }}
              onClick={() => handleOpenLink('simulator-produksi')}
              className={`relative px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 flex items-center justify-between ${
                activeId === 'simulator-produksi'
                  ? 'bg-surface-container-high border border-outline/70 text-primary font-semibold shadow-[0_0_20px_rgba(245,246,248,0.16)]'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/70'
              }`}
            >
              <span>Aturan Produksi</span>
              {activeId === 'simulator-produksi' && (
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.6, 1, 0.6], scale: [0.9, 1.2, 0.9] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-2 h-2 rounded-full bg-primary shadow-[0_0_12px_rgba(245,246,248,1)]"
                />
              )}
            </motion.a>
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] bg-gradient-to-r from-transparent via-primary to-primary origin-left shadow-[0_0_10px_rgba(245,246,248,0.65)]"
      />
    </header>
  );
}
