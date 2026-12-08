import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  Cpu,
  GitBranch,
  HelpCircle,
  Layers,
  RotateCcw,
  SkipForward,
  Sparkles,
  XCircle,
} from 'lucide-react';

type CflTab = 'what' | 'why' | 'how' | 'machine' | 'examples';

const TAB_ORDER: CflTab[] = ['what', 'why', 'how', 'machine', 'examples'];

const TAB_ITEMS: { id: CflTab; label: string; icon: typeof BookOpen }[] = [
  { id: 'what', label: 'What & Chomsky', icon: Layers },
  { id: 'why', label: 'Why', icon: HelpCircle },
  { id: 'how', label: 'How', icon: GitBranch },
  { id: 'machine', label: 'Mesin Logic (PDA)', icon: Cpu },
  { id: 'examples', label: 'Examples', icon: Sparkles },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_VIEWPORT = { once: false, amount: 'some' } as const;

interface PdaPreset {
  value: string;
  label: string;
}

const PDA_PRESETS: PdaPreset[] = [
  { value: 'aabb', label: 'aabb (Valid)' },
  { value: 'aaabbb', label: 'aaabbb (Valid)' },
  { value: 'aab', label: 'aab (Tolak)' },
  { value: 'abb', label: 'abb (Tolak)' },
];

interface PdaState {
  index: number;
  stack: string[];
  phase: 'q0' | 'q1' | 'q_accept' | 'q_reject';
  note: string;
}

function createInitialPda(input: string): PdaState {
  return {
    index: 0,
    stack: ['Z₀'],
    phase: 'q0',
    note: `Input "${input}" dimuat. Stack diawali penanda dasar Z₀. Tekan "Jalankan PDA" untuk membaca simbol.`,
  };
}

function stepPda(prev: PdaState, input: string): PdaState {
  if (prev.phase === 'q_accept' || prev.phase === 'q_reject') {
    return prev;
  }

  const stack = [...prev.stack];
  const ch = prev.index < input.length ? input[prev.index] : null;

  if (ch === null) {
    if (stack.length === 1 && stack[0] === 'Z₀' && input.length > 0) {
      return {
        index: prev.index,
        stack,
        phase: 'q_accept',
        note: 'Input habis dan seluruh "A" di stack telah terpasang habis menyisakan Z₀. String DITERIMA!',
      };
    }
    return {
      index: prev.index,
      stack,
      phase: 'q_reject',
      note: 'Input habis, tetapi masih ada simbol "A" tersisa di stack (jumlah a > b). String DITOLAK.',
    };
  }

  if (prev.phase === 'q0') {
    if (ch === 'a') {
      stack.push('A');
      return {
        index: prev.index + 1,
        stack,
        phase: 'q0',
        note: `Membaca "${ch}" di q0 → PUSH "A" ke puncak stack untuk mencatat jumlah huruf a.`,
      };
    }
    if (ch === 'b') {
      if (stack[stack.length - 1] === 'A') {
        stack.pop();
        return {
          index: prev.index + 1,
          stack,
          phase: 'q1',
          note: `Membaca "${ch}" → transisi ke q1 dan POP satu "A" dari puncak stack.`,
        };
      }
      return {
        index: prev.index,
        stack,
        phase: 'q_reject',
        note: `Membaca "${ch}" saat stack tidak memiliki "A". String DITOLAK.`,
      };
    }
  }

  if (prev.phase === 'q1') {
    if (ch === 'b') {
      if (stack[stack.length - 1] === 'A') {
        stack.pop();
        return {
          index: prev.index + 1,
          stack,
          phase: 'q1',
          note: `Membaca "${ch}" di q1 → POP satu "A" lagi dari stack untuk mencocokkan pasangan.`,
        };
      }
      return {
        index: prev.index,
        stack,
        phase: 'q_reject',
        note: `Membaca "${ch}" lebih banyak daripada "a" (stack sudah kosong pada Z₀). String DITOLAK.`,
      };
    }
    return {
      index: prev.index,
      stack,
      phase: 'q_reject',
      note: `Menemukan "${ch}" setelah huruf "b" (urutan tidak valid untuk aⁿbⁿ). String DITOLAK.`,
    };
  }

  return {
    index: prev.index,
    stack,
    phase: 'q_reject',
    note: `Simbol "${ch}" tidak valid. String DITOLAK.`,
  };
}

const CFL_DERIVATION = [
  { expr: 'S', rule: 'Simbol Awal', desc: 'Mulai dari satu non-terminal S.' },
  { expr: 'aSb', rule: 'S → aSb', desc: 'Simbol S diganti langsung menjadi aSb tanpa syarat konteks.' },
  { expr: 'aaSbb', rule: 'S → aSb', desc: 'S di tengah kembali membelah membentuk lapisan kedua.' },
  { expr: 'aaabbb', rule: 'S → ab', desc: 'Basis menutup rekursi sehingga terbentuk pasangan seimbang.' },
];

const CFL_EXAMPLES = [
  {
    name: 'Bahasa aⁿbⁿ (n ≥ 1)',
    grammar: 'S → aSb | ab',
    sample: 'ab, aabb, aaabbb',
    detail: 'Setiap kemunculan "a" di kiri selalu diimbangi satu "b" di kanan menggunakan 1 stack LIFO.',
  },
  {
    name: 'Kurung Seimbang (Balanced Parentheses)',
    grammar: 'S → (S) | SS | ε',
    sample: '(()), ()(()), ((()))',
    detail: 'Menjamin setiap kurung buka memiliki pasangan kurung tutup yang valid dalam ekspresi & kode.',
  },
  {
    name: 'Palindrom dengan Penanda Tengah',
    grammar: 'S → aSa | bSb | c',
    sample: 'aca, abcba, aabaa',
    detail: 'Mencocokkan setengah string pertama dengan kebalikan setengah kedua (w c wᴿ).',
  },
  {
    name: 'Ekspresi Aritmatika Bersarang',
    grammar: 'E → E + E | E * E | (E) | id',
    sample: '(id + id) * id',
    detail: 'Menentukan struktur hierarki operator dan prioritas tanda kurung pada bahasa pemrograman.',
  },
];

export function CflSection() {
  const [activeTab, setActiveTab] = useState<CflTab>('what');
  const [cflStep, setCflStep] = useState(0);
  const [pdaInput, setPdaInput] = useState('aabb');
  const [pdaState, setPdaState] = useState<PdaState>(() => createInitialPda('aabb'));

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = TAB_ORDER.indexOf(activeTab);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab(TAB_ORDER[(idx + 1) % TAB_ORDER.length]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab(TAB_ORDER[(idx - 1 + TAB_ORDER.length) % TAB_ORDER.length]);
    }
  };

  const handleSelectPdaPreset = (val: string) => {
    setPdaInput(val);
    setPdaState(createInitialPda(val));
  };

  return (
    <section id="cfl-pda" className="max-w-7xl mx-auto px-4 lg:px-8 py-16 sm:py-20 border-b border-outline-variant">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto mb-10"
      >
        <span className="font-mono text-xs tracking-wide text-secondary">
          Hierarki Chomsky Tipe 2 · Context-Free Language
        </span>
        <h2 className="font-headline text-3xl lg:text-4xl font-bold text-on-surface text-balance">
          Context-Free Language &amp; Pushdown Automata
        </h2>
        <p className="font-body text-base leading-relaxed text-on-surface-variant text-pretty">
          Pelajari posisi Context-Free Language (CFL) dalam klasifikasi Chomsky, alasan penggunaannya, cara kerja
          derivasi bebas-konteks, logika mesin stack (PDA), dan contoh bahasanya.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
        className="flex flex-col items-center gap-6"
      >
        {/* 5-Tab Switcher */}
        <div
          role="tablist"
          aria-label="Materi Context-Free Language"
          onKeyDown={handleKeyDown}
          className="flex flex-wrap items-center justify-center bg-surface-container-low p-1.5 rounded-2xl border border-outline-variant gap-1"
        >
          {TAB_ITEMS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`cfl-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`cfl-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                  isSelected ? 'text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="cfl-tab-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-primary"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panel */}
        <div className="w-full max-w-5xl">
          <AnimatePresence mode="wait">
            {activeTab === 'what' && (
              <motion.div
                key="what"
                role="tabpanel"
                id="cfl-panel-what"
                aria-labelledby="cfl-tab-what"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="bg-surface-container/90 border border-outline-variant rounded-2xl p-6 sm:p-8 flex flex-col gap-6"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="font-title text-xl font-bold text-primary">
                    What — Apa itu CFL &amp; Relasinya dengan Klasifikasi Chomsky
                  </h3>
                  <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant">
                    <strong className="text-on-surface">Context-Free Language (CFL)</strong> adalah bahasa formal yang
                    dibangkitkan oleh <strong className="text-primary">Context-Free Grammar (CFG)</strong> — menempati{' '}
                    <strong className="text-primary">Tipe 2</strong> dalam Hierarki Chomsky. Aturan produksinya
                    berbentuk <span className="font-mono text-primary">A → γ</span> dengan tepat satu simbol
                    non-terminal di sisi kiri tanpa dipengaruhi konteks tetangga.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-surface-container-low border border-outline-variant rounded-xl p-5 flex flex-col gap-2">
                    <span className="text-xs font-bold text-primary">Posisi di Klasifikasi Chomsky</span>
                    <div className="font-mono text-xs sm:text-sm text-on-surface bg-surface-container-lowest border border-outline-variant rounded-lg p-3 leading-relaxed">
                      Tipe 3 (Regular) ⊂ <span className="text-primary font-bold">Tipe 2 (Context-Free)</span> ⊂ Tipe 1
                      (Context-Sensitive) ⊂ Tipe 0
                    </div>
                    <p className="font-body text-sm text-on-surface-variant">
                      Setiap bahasa Regular pasti merupakan CFL, namun tidak semua CFL merupakan Regular (misalnya{' '}
                      <span className="font-mono text-on-surface">aⁿbⁿ</span>). Sebaliknya, CFL lebih sederhana
                      dibandingkan CSG Tipe 1 karena tidak memerlukan aturan peka-konteks.
                    </p>
                  </div>

                  <div className="bg-surface-container-low border border-outline-variant rounded-xl p-5 flex flex-col gap-2">
                    <span className="text-xs font-bold text-primary">Definisi Formal CFG</span>
                    <div className="font-mono text-xs sm:text-sm text-primary bg-surface-container-lowest border border-outline-variant rounded-lg p-3">
                      G = (Vₙ, Vₜ, P, S) · ∀(A → γ) ∈ P : A ∈ Vₙ
                    </div>
                    <p className="font-body text-sm text-on-surface-variant">
                      Berbeda dengan CSG (<span className="font-mono">αAβ → αγβ</span>), sisi kiri pada CFG selalu
                      tunggal (<span className="font-mono">|A| = 1</span>) sehingga penggantian simbol bebas dari
                      lingkungannya.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'why' && (
              <motion.div
                key="why"
                role="tabpanel"
                id="cfl-panel-why"
                aria-labelledby="cfl-tab-why"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="bg-surface-container/90 border border-outline-variant rounded-2xl p-6 sm:p-8 flex flex-col gap-6"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="font-title text-xl font-bold text-primary">
                    Why — Mengapa Context-Free Language Dibutuhkan?
                  </h3>
                  <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant">
                    Tata bahasa Regular (Tipe 3 / RegEx) hanya mampu memeriksa pola linear sederhana dan gagal total
                    ketika harus menghitung kedalaman atau pencocokan pasangan berulang secara tak terbatas.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-surface-container-low border border-outline-variant rounded-xl p-5 flex flex-col gap-2">
                    <span className="text-xs font-bold text-primary">1. Menangani Struktur Bersarang</span>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      Bahasa pemrograman penuh dengan struktur bersarang (blok <span className="font-mono">{'{...}'}</span>
                      , kurung <span className="font-mono">(a + (b * c))</span>, tag HTML) yang membutuhkan rekursi
                      seimbang.
                    </p>
                  </div>

                  <div className="bg-surface-container-low border border-outline-variant rounded-xl p-5 flex flex-col gap-2">
                    <span className="text-xs font-bold text-primary">2. Efisien untuk Parsing</span>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      Berbeda dengan CSG yang butuh backtracking pita LBA kompleks, CFG dapat di-parse cepat dalam waktu
                      polinomial/linear menjadi <strong className="text-on-surface">Parse Tree (AST)</strong>.
                    </p>
                  </div>

                  <div className="bg-surface-container-low border border-outline-variant rounded-xl p-5 flex flex-col gap-2">
                    <span className="text-xs font-bold text-primary">3. Jembatan ke Tipe 1 (CSG)</span>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      Memahami batas CFL (<span className="font-mono">aⁿbⁿ</span>) memperjelas mengapa bahasa 3
                      kelompok (<span className="font-mono">aⁿbⁿcⁿ</span>) memaksa kita naik ke CSG Tipe 1.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'how' && (
              <motion.div
                key="how"
                role="tabpanel"
                id="cfl-panel-how"
                aria-labelledby="cfl-tab-how"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="bg-surface-container/90 border border-outline-variant rounded-2xl p-6 sm:p-8 flex flex-col gap-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-xl font-bold text-primary">
                      How — Cara Kerja Derivasi Bebas-Konteks
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant">
                      Setiap simbol non-terminal <span className="font-mono text-primary">S</span> langsung diekspansi
                      di posisinya tanpa memeriksa simbol tetangga.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCflStep((prev) => (prev + 1) % CFL_DERIVATION.length)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary text-xs sm:text-sm font-bold hover:bg-primary-container transition-colors whitespace-nowrap shrink-0"
                    >
                      <SkipForward className="w-4 h-4" aria-hidden="true" />
                      <span>Langkah Berikutnya</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCflStep(0)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-xs sm:text-sm font-bold text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col items-center gap-4 text-center">
                  <span className="font-mono text-xs text-secondary">
                    Langkah {cflStep + 1} / {CFL_DERIVATION.length} · Aturan: {CFL_DERIVATION[cflStep].rule}
                  </span>
                  <motion.div
                    key={cflStep}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="font-mono text-2xl sm:text-3xl font-bold text-primary tracking-wider"
                  >
                    {CFL_DERIVATION[cflStep].expr}
                  </motion.div>
                  <p className="font-body text-sm text-on-surface-variant max-w-lg">
                    {CFL_DERIVATION[cflStep].desc}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CFL_DERIVATION.map((step, idx) => (
                    <button
                      key={step.expr}
                      type="button"
                      onClick={() => setCflStep(idx)}
                      className={`p-3 rounded-xl border text-left transition-colors ${
                        cflStep === idx
                          ? 'bg-surface-container-high border-primary text-primary'
                          : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:border-outline'
                      }`}
                    >
                      <div className="font-mono text-xs opacity-75">{step.rule}</div>
                      <div className="font-mono text-sm font-bold mt-0.5">{step.expr}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'machine' && (
              <motion.div
                key="machine"
                role="tabpanel"
                id="cfl-panel-machine"
                aria-labelledby="cfl-tab-machine"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="bg-surface-container/90 border border-outline-variant rounded-2xl p-6 sm:p-8 flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4 flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-primary">What — Pushdown Automata (PDA)</span>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      Mesin logika pengenal CFL adalah <strong className="text-on-surface">Pushdown Automata</strong>:
                      Finite Automata yang ditambah memori <strong className="text-primary">1 Stack (LIFO)</strong>.
                    </p>
                  </div>
                  <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4 flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-primary">How — Cara Kerja PUSH &amp; POP</span>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      Saat membaca <span className="font-mono text-primary">a</span>, mesin melakukan{' '}
                      <span className="font-mono">PUSH(A)</span>. Saat membaca{' '}
                      <span className="font-mono text-primary">b</span>, mesin melakukan{' '}
                      <span className="font-mono">POP(A)</span>. Input diterima jika tepat kembali ke{' '}
                      <span className="font-mono">Z₀</span>.
                    </p>
                  </div>
                </div>

                {/* Mini Interactive PDA Stack Simulator */}
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-3">
                    <span className="font-title text-base font-bold text-on-surface">
                      Simulasi Stack PDA — Penguji aⁿbⁿ
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {PDA_PRESETS.map((preset) => (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => handleSelectPdaPreset(preset.value)}
                          className={`px-2.5 py-1 rounded-lg border font-mono text-xs transition-colors whitespace-nowrap shrink-0 ${
                            pdaInput === preset.value
                              ? 'bg-primary text-on-primary border-primary font-bold'
                              : 'bg-surface-container-high border-outline-variant text-on-surface hover:border-outline'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                    <div className="md:col-span-7 flex flex-col gap-3">
                      <span className="text-xs font-bold text-on-surface-variant">Pita Input &amp; Head Pembaca</span>
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-base">
                        {pdaInput.split('').map((ch, idx) => {
                          const isCurrent = idx === pdaState.index && pdaState.phase !== 'q_accept' && pdaState.phase !== 'q_reject';
                          const isRead = idx < pdaState.index;
                          return (
                            <span
                              key={`${pdaInput}-${idx}`}
                              className={`w-10 h-10 rounded-lg border flex items-center justify-center font-bold transition-colors ${
                                isCurrent
                                  ? 'bg-primary text-on-primary border-primary'
                                  : isRead
                                    ? 'bg-surface-container-low border-outline-variant text-on-surface-variant opacity-50'
                                    : 'bg-surface-container-high border-outline-variant text-on-surface'
                              }`}
                            >
                              {ch}
                            </span>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono pt-1">
                        <span className="text-on-surface-variant">State:</span>
                        <span
                          className={`inline-flex items-center gap-1 font-bold ${
                            pdaState.phase === 'q_accept'
                              ? 'text-success'
                              : pdaState.phase === 'q_reject'
                                ? 'text-error'
                                : 'text-primary'
                          }`}
                        >
                          {pdaState.phase === 'q_accept' && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                          {pdaState.phase === 'q_reject' && <XCircle className="w-3.5 h-3.5" aria-hidden="true" />}
                          {pdaState.phase}
                        </span>
                      </div>

                      <p className="font-body text-sm text-on-surface leading-relaxed">{pdaState.note}</p>
                    </div>

                    <div className="md:col-span-5 flex flex-col items-center gap-2">
                      <span className="text-xs font-bold text-on-surface-variant">Memori Stack (LIFO)</span>
                      <div className="w-36 min-h-36 bg-surface-container border border-outline-variant border-t-0 rounded-b-xl p-2 flex flex-col-reverse items-center gap-1.5">
                        <AnimatePresence initial={false}>
                          {pdaState.stack.map((item, idx) => (
                            <motion.div
                              key={`${idx}-${item}`}
                              initial={{ opacity: 0, y: -14, scale: 0.9 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -14, scale: 0.85 }}
                              transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                              className={`w-full py-1.5 rounded-lg font-mono text-sm font-bold text-center border ${
                                item === 'Z₀'
                                  ? 'bg-surface-container-high border-outline-variant text-secondary'
                                  : 'bg-primary text-on-primary border-primary'
                              }`}
                            >
                              {item}
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant">
                    <button
                      type="button"
                      disabled={pdaState.phase === 'q_accept' || pdaState.phase === 'q_reject'}
                      onClick={() => setPdaState((prev) => stepPda(prev, pdaInput))}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary text-xs sm:text-sm font-bold hover:bg-primary-container disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                    >
                      <SkipForward className="w-4 h-4" aria-hidden="true" />
                      <span>Jalankan PDA</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPdaState(createInitialPda(pdaInput))}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant text-xs sm:text-sm font-bold text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Reset Stack</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'examples' && (
              <motion.div
                key="examples"
                role="tabpanel"
                id="cfl-panel-examples"
                aria-labelledby="cfl-tab-examples"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="bg-surface-container/90 border border-outline-variant rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-xl font-bold text-primary">
                    Examples — Contoh Bahasa Context-Free
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant">
                    Contoh bahasa formal dan struktur sintaks nyata yang dibentuk oleh aturan CFG (<span className="font-mono">A → γ</span>).
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {CFL_EXAMPLES.map((ex) => (
                    <div
                      key={ex.name}
                      className="bg-surface-container-low border border-outline-variant rounded-xl p-4 flex flex-col gap-2"
                    >
                      <h4 className="font-title text-base font-bold text-on-surface">{ex.name}</h4>
                      <div className="font-mono text-xs sm:text-sm text-primary bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2">
                        {ex.grammar}
                      </div>
                      <div className="font-mono text-xs text-secondary">Contoh string: {ex.sample}</div>
                      <p className="font-body text-sm text-on-surface-variant leading-relaxed">{ex.detail}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
