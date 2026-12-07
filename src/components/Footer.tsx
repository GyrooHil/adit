import { motion } from 'motion/react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className="border-t border-outline-variant bg-surface-container-lowest py-6"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-wrap items-center justify-between gap-4">
        <span className="font-body text-sm text-on-surface-variant">
          Chomsky Lab — Modul Interaktif Context-Sensitive Grammar &amp; Linear Bounded Automata
        </span>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="font-body text-on-surface-variant">Muh. Aditya</span>
          <span aria-hidden="true" className="text-outline">·</span>
          <span className="font-mono font-medium text-secondary tabular-nums">D121251104</span>
          <span aria-hidden="true" className="text-outline">·</span>
          <span className="font-mono text-sm font-medium text-secondary">Hierarki Chomsky Tipe 1</span>
        </div>
      </div>
    </motion.footer>
  );
}
