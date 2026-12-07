import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cpu, GitCompareArrows, Lightbulb, Maximize2, Sigma } from 'lucide-react';

type ExplanationMode = 'intuisi' | 'formal';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_VIEWPORT = { once: false, amount: 'some' } as const;

const PILLAR_CARDS = [
  {
    icon: GitCompareArrows,
    title: 'Penggantian Peka Konteks',
    description: 'Simbol A hanya berubah menjadi γ saat diapit tetangga kiri α dan tetangga kanan β.',
  },
  {
    icon: Maximize2,
    title: 'Panjang Tidak Menyusut',
    description: 'Setiap aturan menjaga |αAβ| ≤ |αγβ| sehingga panjang string selalu tetap atau bertambah.',
  },
  {
    icon: Cpu,
    title: 'Dikenali Mesin LBA',
    description: 'Pita komputasi dibatasi secara linear oleh penanda # dan $ tepat sepanjang input.',
  },
];

export function DefinitionSection() {
  const [mode, setMode] = useState<ExplanationMode>('intuisi');

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setMode((prev) => (prev === 'intuisi' ? 'formal' : 'intuisi'));
    }
  };

  return (
    <section id="definisi" className="max-w-7xl mx-auto px-4 lg:px-8 py-16 sm:py-20 border-b border-outline-variant">
      {/* Centered Intro Header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto mb-10"
      >
        <span className="font-mono text-xs tracking-wide text-secondary">Pengenalan Konsep</span>
        <h2 className="font-headline text-3xl lg:text-4xl font-bold text-on-surface text-balance">
          Apa itu Context-Sensitive Grammar?
        </h2>
        <p className="font-body text-base leading-relaxed text-on-surface-variant text-pretty">
          Tata bahasa formal tingkat 1 dalam Hierarki Chomsky di mana aturan substitusi bergantung pada konteks simbol
          di sebelah kiri dan kanannya.
        </p>
      </motion.div>

      {/* 3-Card Pillar Row matching reference */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {PILLAR_CARDS.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -3 }}
              className="bg-surface-container border border-outline-variant rounded-xl p-5 flex items-start gap-4 hover:border-outline transition-colors duration-150"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-surface-container-high border border-outline-variant text-primary shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-base font-bold text-on-surface">{card.title}</h3>
                <p className="font-body text-sm leading-relaxed text-on-surface-variant">{card.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Mode Switcher Panel */}
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
        className="max-w-4xl mx-auto flex flex-col items-center"
      >
        <div
          role="tablist"
          aria-label="Mode Penjelasan CSG"
          onKeyDown={handleKeyDown}
          className="inline-flex bg-surface-container-low p-1 rounded-full border border-outline-variant gap-1 mb-5"
        >
          <button
            type="button"
            role="tab"
            id="tab-intuisi"
            aria-selected={mode === 'intuisi'}
            aria-controls="panel-intuisi"
            tabIndex={mode === 'intuisi' ? 0 : -1}
            onClick={() => setMode('intuisi')}
            className={`relative inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
              mode === 'intuisi' ? 'text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {mode === 'intuisi' && (
              <motion.span
                layoutId="definition-tab-bg"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-primary"
              />
            )}
            <Lightbulb className="w-4 h-4 relative z-10" aria-hidden="true" />
            <span className="relative z-10">Intuisi Visual</span>
          </button>

          <button
            type="button"
            role="tab"
            id="tab-formal"
            aria-selected={mode === 'formal'}
            aria-controls="panel-formal"
            tabIndex={mode === 'formal' ? 0 : -1}
            onClick={() => setMode('formal')}
            className={`relative inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
              mode === 'formal' ? 'text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {mode === 'formal' && (
              <motion.span
                layoutId="definition-tab-bg"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-primary"
              />
            )}
            <Sigma className="w-4 h-4 relative z-10" aria-hidden="true" />
            <span className="relative z-10">Notasi Formal</span>
          </button>
        </div>

        <div className="w-full">
          <AnimatePresence mode="wait">
            {mode === 'intuisi' ? (
              <motion.div
                key="intuisi"
                role="tabpanel"
                id="panel-intuisi"
                aria-labelledby="tab-intuisi"
                tabIndex={0}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="bg-surface-container border border-outline-variant rounded-2xl p-6 sm:p-8 flex flex-col gap-4"
              >
                <h3 className="font-title text-xl font-bold text-primary">
                  Analogi Tetangga &amp; Aturan Tidak Menyusut
                </h3>
                <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant">
                  Bayangkan Anda sedang mengantre. Pada Context-Free Grammar, seseorang boleh berganti baju kapan saja
                  tanpa peduli siapa yang berdiri di sebelahnya. Namun pada{' '}
                  <strong className="text-primary">Context-Sensitive Grammar</strong>, simbol{' '}
                  <span className="font-mono text-primary">A</span> hanya boleh berubah menjadi{' '}
                  <span className="font-mono text-primary">γ</span> jika diapit oleh tetangga kiri{' '}
                  <span className="font-mono text-primary">α</span> dan tetangga kanan{' '}
                  <span className="font-mono text-primary">β</span>.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                    <span className="text-xs font-bold text-primary block mb-1">Contoh Peka Konteks</span>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      Simbol <span className="font-mono text-on-surface">CB</span> bisa bertukar menjadi{' '}
                      <span className="font-mono text-on-surface">BC</span> hanya ketika{' '}
                      <span className="font-mono text-on-surface">C</span> tepat berada di kiri{' '}
                      <span className="font-mono text-on-surface">B</span>.
                    </p>
                  </div>
                  <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                    <span className="text-xs font-bold text-primary block mb-1">Memori Selalu Terbatas</span>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      Karena panjang string tidak pernah menyusut selama derivasi, pengecekan string selalu bisa
                      diselesaikan dalam pita terbatas LBA.
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="formal"
                role="tabpanel"
                id="panel-formal"
                aria-labelledby="tab-formal"
                tabIndex={0}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="bg-surface-container border border-outline-variant rounded-2xl p-6 sm:p-8 flex flex-col gap-4"
              >
                <h3 className="font-title text-xl font-bold text-primary">Definisi 4-Tuple Formal</h3>
                <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant">
                  Sebuah Context-Sensitive Grammar didefinisikan sebagai 4-tuple{' '}
                  <span className="font-mono text-primary">G = (Vₙ, Vₜ, P, S)</span> di mana:
                </p>
                <ul className="flex flex-col gap-2 text-sm leading-relaxed text-on-surface-variant">
                  <li>
                    <span className="font-mono font-semibold text-primary">Vₙ</span> : Himpunan berhingga simbol
                    non-terminal (variabel).
                  </li>
                  <li>
                    <span className="font-mono font-semibold text-primary">Vₜ</span> : Himpunan berhingga simbol
                    terminal (alfabet output), <span className="font-mono">Vₙ ∩ Vₜ = ∅</span>.
                  </li>
                  <li>
                    <span className="font-mono font-semibold text-primary">S ∈ Vₙ</span> : Simbol awal (start symbol).
                  </li>
                  <li>
                    <span className="font-mono font-semibold text-primary">P</span> : Himpunan aturan produksi
                    berbentuk <span className="font-mono text-primary">αAβ → αγβ</span> dengan{' '}
                    <span className="font-mono">A ∈ Vₙ</span>, <span className="font-mono">α, β ∈ (Vₙ ∪ Vₜ)*</span>,
                    dan <span className="font-mono">γ ∈ (Vₙ ∪ Vₜ)⁺</span>.
                  </li>
                </ul>
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
                  <span className="text-xs font-bold text-secondary block mb-1">
                    Syarat Monotonik (Non-Contracting)
                  </span>
                  <span className="font-mono text-sm font-medium text-on-surface">
                    ∀(u → v) ∈ P : |u| ≤ |v|, kecuali S → ε (jika S tidak muncul di sisi kanan aturan mana pun).
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
