import { motion } from 'motion/react';
import { ArrowRight, Cpu, Layers } from 'lucide-react';
import { HeroParticles } from './HeroParticles';
import { Magnetic } from './Magnetic';

const MARQUEE_ITEMS = [
  'Tipe 1 · Context-Sensitive Grammar',
  'αAβ → αγβ',
  'Syarat Non-Contracting |u| ≤ |v|',
  'L = { aⁿbⁿcⁿ | n ≥ 1 }',
  'Linear Bounded Automata (LBA)',
  'Batas Pita # ... $',
  'Tukar Konteks CB → BC',
  'Memori Linear O(n)',
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-outline-variant bg-[radial-gradient(ellipse_110%_75%_at_50%_0%,#0e1526_0%,#06080e_58%,#040507_100%)] pt-14 pb-10 sm:pt-20 sm:pb-14">
      {/* Interactive Magnetic Starlight Particle Field */}
      <HeroParticles />

      {/* Outer Space Distant Nebula Glows */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.55, 0.9, 0.55], scale: [1, 1.04, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-20 left-1/4 w-[480px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.11)_0%,rgba(129,140,248,0.04)_46%,transparent_70%)] transform-gpu"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.8, 0.45] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-10 right-1/5 w-[400px] h-[320px] rounded-full bg-[radial-gradient(circle,rgba(226,232,240,0.09)_0%,transparent_68%)] transform-gpu"
      />

      {/* Subtle Top Spotlight Glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(245,246,248,0.14),transparent_75%)]"
      />

      {/* Planetary Orbit Horizon SVG Curves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-10 h-72 sm:h-96 flex items-end justify-center overflow-hidden opacity-85"
      >
        <svg
          viewBox="0 0 1440 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full max-w-[1600px] h-full object-cover"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="horizonStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(147,197,253,0.02)" />
              <stop offset="50%" stopColor="rgba(226,232,240,0.28)" />
              <stop offset="100%" stopColor="rgba(147,197,253,0.02)" />
            </linearGradient>
            <radialGradient id="centerBeam" cx="50%" cy="35%" r="50%">
              <stop offset="0%" stopColor="rgba(191,219,254,0.20)" />
              <stop offset="55%" stopColor="rgba(255,255,255,0.08)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
          </defs>
          <ellipse cx="720" cy="140" rx="440" ry="150" fill="url(#centerBeam)" />
          {Array.from({ length: 14 }).map((_, i) => {
            const offset = i * 14;
            return (
              <path
                key={i}
                d={`M -40 ${40 + offset * 0.6} Q 720 ${330 - offset * 0.5} 1480 ${40 + offset * 0.6}`}
                stroke="url(#horizonStroke)"
                strokeWidth="1"
              />
            );
          })}
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="inline-flex flex-wrap items-center justify-center gap-2 text-xs font-medium tracking-wide text-secondary mb-5"
        >
          <span>Teori Bahasa &amp; Otomata</span>
          <span aria-hidden="true" className="text-outline">·</span>
          <span>Hierarki Chomsky Tipe 1</span>
          <span aria-hidden="true" className="text-outline">·</span>
          <span className="text-on-surface font-semibold">Muh. Aditya</span>
          <span aria-hidden="true" className="text-outline">·</span>
          <span className="font-mono text-secondary tabular-nums">D121251104</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-on-surface text-balance max-w-4xl"
        >
          Context-Sensitive Grammar
          <span className="block text-secondary font-bold mt-1">&amp; Linear Bounded Automata</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="mt-5 font-body text-base sm:text-lg leading-relaxed text-on-surface-variant max-w-2xl text-pretty"
        >
          Tata bahasa formal peka-konteks yang mengganti simbol berdasarkan tetangganya dan dikenali oleh mesin pita
          terbatas sepanjang input.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic strength={0.32}>
            <motion.a
              href="#video-pembelajaran"
              whileHover={{ y: -2, boxShadow: '0 0 26px rgba(245,246,248,0.32)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Mulai Belajar</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.a>
          </Magnetic>

          <Magnetic strength={0.32}>
            <motion.a
              href="#lba-visualizer"
              whileHover={{ y: -2, boxShadow: '0 0 22px rgba(245,246,248,0.16)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-surface-container border border-outline-variant text-on-surface text-sm font-bold hover:border-outline hover:bg-surface-container-high transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Cpu className="w-4 h-4" aria-hidden="true" />
              <span>Coba Pita LBA</span>
            </motion.a>
          </Magnetic>
        </motion.div>

        {/* Floating Magnetic Central Core Node Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT_EXPO }}
          className="mt-14 mb-12 relative flex items-center justify-center"
        >
          <motion.div
            aria-hidden="true"
            animate={{ scale: [0.95, 1.1, 0.95], opacity: [0.55, 0.95, 0.55] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-48 h-48 rounded-full bg-[radial-gradient(circle,rgba(245,246,248,0.22)_0%,transparent_70%)] blur-xl"
          />
          <Magnetic strength={0.22}>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.04, borderColor: 'rgba(245,246,248,0.55)' }}
              className="relative bg-surface-container/90 backdrop-blur-md border border-outline-variant rounded-2xl p-5 sm:p-6 shadow-2xl flex flex-col items-center gap-2 cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-[0_0_20px_rgba(245,246,248,0.3)]">
                <Layers className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="font-mono text-base sm:text-lg font-semibold text-primary tracking-wide pt-1">
                α A β → α γ β
              </div>
              <span className="font-mono text-xs text-on-surface-variant">|αAβ| ≤ |αγβ| · γ ≠ ε</span>
            </motion.div>
          </Magnetic>
        </motion.div>
      </div>

      {/* Infinite Concept Marquee Strip */}
      <div className="relative z-10 mt-2 border-t border-outline-variant/60 pt-5 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${idx}-${item}`}
              className="flex items-center gap-6 px-6 text-xs sm:text-sm font-mono text-on-surface-variant whitespace-nowrap"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-outline">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
