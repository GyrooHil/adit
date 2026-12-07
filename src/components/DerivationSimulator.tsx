import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { DERIVATION_SCENARIOS, PRODUCTION_RULES } from '../data/chomskyContent';

type TargetN = 1 | 2 | 3;

const TARGET_OPTIONS: { value: TargetN; label: string }[] = [
  { value: 1, label: 'n=1 (abc)' },
  { value: 2, label: 'n=2 (aabbcc)' },
  { value: 3, label: 'n=3 (aaabbbccc)' },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_VIEWPORT = { once: false, amount: 'some' } as const;

export function DerivationSimulator() {
  const [targetN, setTargetN] = useState<TargetN>(2);
  const [stepIndex, setStepIndex] = useState<number>(0);

  const steps = DERIVATION_SCENARIOS[targetN];
  const currentStep = steps[stepIndex];

  const handleSelectTarget = (n: TargetN) => {
    setTargetN(n);
    setStepIndex(0);
  };

  const handlePrev = () => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
  };

  const handleReset = () => {
    setStepIndex(0);
  };

  return (
    <section
      id="simulator-produksi"
      className="max-w-7xl mx-auto px-4 lg:px-8 py-16 sm:py-20 border-b border-outline-variant"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto mb-10"
      >
        <span className="font-mono text-xs tracking-wide text-secondary">
          Simulasi Langkah Demi Langkah
        </span>
        <h2 className="font-headline text-3xl lg:text-4xl font-bold text-on-surface text-balance">
          Bagaimana Aturan Produksi Bekerja
        </h2>
        <p className="font-body text-base leading-relaxed text-on-surface-variant text-pretty">
          Amati bagaimana aturan produksi CSG menurunkan string <span className="font-mono text-primary">aⁿbⁿcⁿ</span>{' '}
          langkah demi langkah. Perhatikan aturan <span className="font-mono text-primary">CB → BC</span> yang hanya
          aktif saat konteksnya tepat.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5 flex flex-col gap-4"
        >
          <article className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-4">
            <header className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h3 className="font-title text-xl font-bold text-primary">Daftar Aturan Produksi (P)</h3>
              <span className="text-xs font-bold text-on-surface-variant font-mono">L = &#123; aⁿbⁿcⁿ &#125;</span>
            </header>

            <ul className="flex flex-col gap-1 font-mono text-sm">
              {PRODUCTION_RULES.map((rule) => {
                const isActive = currentStep.rule === rule.id;
                return (
                  <li key={rule.id} className="relative px-3 py-2 rounded flex items-center justify-between gap-2">
                    {isActive && (
                      <motion.span
                        layoutId="active-production-rule"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded border border-primary bg-surface-container-high"
                      />
                    )}
                    <span
                      className={`relative z-10 transition-colors duration-150 ${
                        isActive
                          ? 'text-primary font-bold'
                          : rule.isContextSensitive
                            ? 'text-primary'
                            : 'text-on-surface'
                      }`}
                    >
                      {rule.number}. {rule.rule}
                    </span>
                    <span
                      className={`relative z-10 font-label text-xs font-bold transition-colors duration-150 ${
                        isActive
                          ? 'text-primary'
                          : rule.isContextSensitive
                            ? 'text-secondary'
                            : 'text-on-surface-variant'
                      }`}
                    >
                      {rule.description}
                    </span>
                  </li>
                );
              })}
            </ul>
          </article>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="lg:col-span-7"
        >
          <article className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-6">
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-3">
              <div>
                <h3 className="font-title text-xl font-bold text-on-surface">Simulator Derivasi String</h3>
                <p className="font-body text-sm text-on-surface-variant">
                  Pilih target panjang n lalu jalankan tiap langkah substitusi.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih target n">
                {TARGET_OPTIONS.map((option) => {
                  const isSelected = targetN === option.value;
                  return (
                    <motion.button
                      key={option.value}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleSelectTarget(option.value)}
                      aria-pressed={isSelected}
                      className={`px-3 py-1.5 rounded-lg border font-mono text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                        isSelected
                          ? 'border-primary bg-primary text-on-primary font-bold'
                          : 'border-outline-variant bg-surface-container-high text-on-surface hover:border-primary'
                      }`}
                    >
                      {option.label}
                    </motion.button>
                  );
                })}
              </div>
            </header>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-on-surface-variant">Bentuk Sentensial Saat Ini</span>
                <span className="text-xs font-bold text-primary font-mono tabular-nums">
                  Langkah {stepIndex} / {steps.length - 1}
                </span>
              </div>

              <div className="min-h-16 flex flex-wrap items-center justify-center gap-1.5 py-2 font-mono text-lg">
                <AnimatePresence mode="popLayout" initial={false}>
                  {currentStep.str.split('').map((ch, idx) => {
                    const isHighlighted = idx >= currentStep.hlStart && idx < currentStep.hlEnd;
                    const isUpper = ch >= 'A' && ch <= 'Z';
                    const tileClass = isHighlighted
                      ? 'bg-primary text-on-primary border-primary font-bold'
                      : isUpper
                        ? 'bg-surface-container-high border-outline-variant text-secondary font-semibold'
                        : 'bg-surface-container-low border-outline-variant text-on-surface font-medium';

                    return (
                      <motion.span
                        key={`${stepIndex}-${idx}-${ch}`}
                        layout
                        initial={{ opacity: 0, scale: 0.78, y: -6 }}
                        animate={{ opacity: 1, scale: isHighlighted ? 1.06 : 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.78, y: 6 }}
                        transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                        className={`inline-flex items-center justify-center w-9 h-10 rounded-lg border transition-colors duration-150 ${tileClass}`}
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                </AnimatePresence>
              </div>

              <div className="border-t border-outline-variant pt-3 flex flex-col gap-1">
                <span className="text-xs font-bold text-secondary">Penjelasan Langkah</span>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${targetN}-${stepIndex}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                    className="font-body text-sm leading-relaxed text-on-surface"
                  >
                    {currentStep.note}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-on-surface-variant">Jejak Derivasi</span>
              <div className="bg-surface-container-low border border-outline-variant rounded-xl p-3 font-mono text-sm text-on-surface-variant max-h-36 overflow-y-auto flex flex-wrap gap-1.5 items-center">
                {steps.slice(0, stepIndex + 1).map((step, idx) => (
                  <motion.span
                    key={`${targetN}-${idx}-${step.str}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="inline-flex items-center gap-1.5"
                  >
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-outline">
                        ⇒
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setStepIndex(idx)}
                      className={`rounded px-1 py-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary ${
                        idx === stepIndex
                          ? 'text-primary font-bold'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {step.str}
                    </button>
                  </motion.span>
                ))}
              </div>
            </div>

            <footer className="pt-3 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={handlePrev}
                  disabled={stepIndex === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-high text-secondary border border-outline-variant text-sm font-bold hover:bg-surface-container-highest disabled:text-on-surface-variant disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <SkipBack className="w-4 h-4" aria-hidden="true" />
                  <span>Mundur</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleNext}
                  disabled={stepIndex === steps.length - 1}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-bold hover:bg-primary-container disabled:bg-surface-container-low disabled:text-on-surface-variant disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span>Jalankan Langkah</span>
                  <SkipForward className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-low text-on-surface-variant border border-outline-variant text-sm font-bold hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset</span>
              </motion.button>
            </footer>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
