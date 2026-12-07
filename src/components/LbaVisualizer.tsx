import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  ArrowDown,
  CheckCircle2,
  Clock,
  Info,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  XCircle,
} from 'lucide-react';

type LbaState = 'q0' | 'q1' | 'q2' | 'q3' | 'q4' | 'q_accept' | 'q_reject';
type LbaStatus = 'Siap Dijalankan' | 'Berjalan' | 'DITERIMA' | 'DITOLAK';

interface LbaPreset {
  value: string;
  label: string;
}

const PRESETS: LbaPreset[] = [
  { value: 'aabbcc', label: 'aabbcc (Valid)' },
  { value: 'abc', label: 'abc (Valid)' },
  { value: 'aabbc', label: 'aabbc (Tolak)' },
  { value: 'abcc', label: 'abcc (Tolak)' },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_VIEWPORT = { once: false, amount: 'some' } as const;

interface LbaSnapshot {
  tape: string[];
  head: number;
  state: LbaState;
  steps: number;
  status: LbaStatus;
  narration: string;
}

function createInitialSnapshot(inputStr: string): LbaSnapshot {
  return {
    tape: ['#', ...inputStr.split(''), '$'],
    head: 1,
    state: 'q0',
    steps: 0,
    status: 'Siap Dijalankan',
    narration: `Pita dimuat dengan input "${inputStr}" di antara batas # dan $. Klik "Langkah Berikutnya" atau "Putar Otomatis" untuk memulai.`,
  };
}

function computeNextLbaStep(prev: LbaSnapshot): LbaSnapshot {
  if (prev.state === 'q_accept' || prev.state === 'q_reject') {
    return prev;
  }

  const tape = [...prev.tape];
  let head = prev.head;
  let state: LbaState = prev.state;
  let status: LbaStatus = prev.status;
  const steps = prev.steps + 1;
  const sym = tape[head];
  let msg = '';

  if (state === 'q0') {
    if (sym === 'a') {
      tape[head] = 'X';
      head++;
      state = 'q1';
      msg = 'State q0: Membaca "a", menulis "X", head bergerak ke kanan mencari "b".';
    } else if (sym === 'Y' && prev.steps > 0) {
      head++;
      state = 'q4';
      msg = 'State q0: Semua "a" sudah ditandai. Memeriksa sisa "Y" dan "Z" hingga batas $.';
    } else if (sym === '$' && prev.steps > 0) {
      state = 'q_accept';
      status = 'DITERIMA';
      msg = 'State q_accept: Pita mencapai batas kanan $ tanpa simbol tersisa. String DITERIMA!';
    } else {
      state = 'q_reject';
      status = 'DITOLAK';
      msg = `State q_reject: Menemukan "${sym}" yang tidak terduga di q0. String DITOLAK.`;
    }
  } else if (state === 'q1') {
    if (sym === 'a' || sym === 'Y') {
      head++;
      msg = `State q1: Melewati "${sym}" ke kanan sambil mencari "b".`;
    } else if (sym === 'b') {
      tape[head] = 'Y';
      head++;
      state = 'q2';
      msg = 'State q1: Menemukan "b", menulis "Y", head bergerak ke kanan mencari "c".';
    } else {
      state = 'q_reject';
      status = 'DITOLAK';
      msg = `State q_reject: Tidak menemukan pasangan "b" (bertemu "${sym}"). String DITOLAK.`;
    }
  } else if (state === 'q2') {
    if (sym === 'b' || sym === 'Z') {
      head++;
      msg = `State q2: Melewati "${sym}" ke kanan sambil mencari "c".`;
    } else if (sym === 'c') {
      tape[head] = 'Z';
      head--;
      state = 'q3';
      msg = 'State q2: Menemukan "c", menulis "Z", head kembali ke kiri mencari "X".';
    } else {
      state = 'q_reject';
      status = 'DITOLAK';
      msg = `State q_reject: Tidak menemukan pasangan "c" (bertemu "${sym}"). String DITOLAK.`;
    }
  } else if (state === 'q3') {
    if (sym === 'a' || sym === 'b' || sym === 'Y' || sym === 'Z') {
      head--;
      msg = `State q3: Mundur melewati "${sym}" menuju "X" terakhir.`;
    } else if (sym === 'X') {
      head++;
      state = 'q0';
      msg = 'State q3: Menemukan "X", kembali ke state q0 di sel kanannya untuk siklus berikutnya.';
    } else {
      state = 'q_reject';
      status = 'DITOLAK';
      msg = 'State q_reject: Gagal menemukan "X" saat mundur. String DITOLAK.';
    }
  } else if (state === 'q4') {
    if (sym === 'Y' || sym === 'Z') {
      head++;
      msg = `State q4: Memastikan "${sym}" sudah terpasang dengan benar menuju batas $.`;
    } else if (sym === '$') {
      state = 'q_accept';
      status = 'DITERIMA';
      msg = 'State q_accept: Mencapai batas kanan $ dan seluruh a, b, c seimbang. String DITERIMA!';
    } else {
      state = 'q_reject';
      status = 'DITOLAK';
      msg = `State q_reject: Ditemukan sisa "${sym}" yang tidak berpasangan. String DITOLAK.`;
    }
  }

  if (state !== 'q_accept' && state !== 'q_reject') {
    status = 'Berjalan';
  }

  return {
    tape,
    head,
    state,
    steps,
    status,
    narration: msg,
  };
}

export function LbaVisualizer() {
  const [activeInput, setActiveInput] = useState<string>('aabbcc');
  const [snapshot, setSnapshot] = useState<LbaSnapshot>(() => createInitialSnapshot('aabbcc'));
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [customInput, setCustomInput] = useState<string>('');
  const [inputError, setInputError] = useState<string>('');

  const isHalted = snapshot.state === 'q_accept' || snapshot.state === 'q_reject';

  const loadInput = useCallback((inputStr: string) => {
    setIsAutoPlaying(false);
    setActiveInput(inputStr);
    setSnapshot(createInitialSnapshot(inputStr));
    setInputError('');
  }, []);

  const handleStep = useCallback(() => {
    setSnapshot((prev) => {
      const next = computeNextLbaStep(prev);
      if (next.state === 'q_accept' || next.state === 'q_reject') {
        setIsAutoPlaying(false);
      }
      return next;
    });
  }, []);

  const handleToggleAuto = () => {
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
      return;
    }
    if (isHalted) {
      setSnapshot(createInitialSnapshot(activeInput));
    }
    setIsAutoPlaying(true);
  };

  const handleReset = () => {
    loadInput(activeInput);
  };

  const handleCustomSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = customInput.trim().toLowerCase();
    if (!cleaned || !/^[abc]{1,15}$/.test(cleaned)) {
      setInputError('Masukkan 1–15 karakter yang hanya terdiri dari huruf a, b, dan c.');
      return;
    }
    loadInput(cleaned);
    setCustomInput('');
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setSnapshot((prev) => {
        const next = computeNextLbaStep(prev);
        if (next.state === 'q_accept' || next.state === 'q_reject') {
          setIsAutoPlaying(false);
        }
        return next;
      });
    }, 550);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  return (
    <section
      id="lba-visualizer"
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
          Otomata Pita Terbatas
        </span>
        <h2 className="font-headline text-3xl lg:text-4xl font-bold text-on-surface text-balance">
          Pengenalan Linear Bounded Automata (LBA)
        </h2>
        <p className="font-body text-base leading-relaxed text-on-surface-variant text-pretty">
          Mesin Turing non-deterministik yang pitanya dibatasi tepat sepanjang string input oleh penanda batas kiri (
          <span className="font-mono text-primary">#</span>) dan batas kanan (
          <span className="font-mono text-primary">$</span>).
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
      >
        <div className="bg-surface-container border border-outline-variant rounded-2xl p-5 flex flex-col gap-1.5 hover:border-outline transition-colors duration-150">
          <span className="text-xs font-bold text-primary">Mengapa &ldquo;Linear Bounded&rdquo;?</span>
          <p className="font-body text-sm leading-relaxed text-on-surface-variant">
            Head baca/tulis tidak boleh melewati <span className="font-mono text-on-surface">#</span> dan{' '}
            <span className="font-mono text-on-surface">$</span>. Ruang memori tumbuh secara linear{' '}
            <span className="font-mono text-primary">O(n)</span> terhadap panjang input.
          </p>
        </div>
        <div className="bg-surface-container border border-outline-variant rounded-2xl p-5 flex flex-col gap-1.5 hover:border-outline transition-colors duration-150">
          <span className="text-xs font-bold text-primary">Ekuivalen dengan CSG</span>
          <p className="font-body text-sm leading-relaxed text-on-surface-variant">
            Setiap bahasa yang dibangkitkan oleh Context-Sensitive Grammar tepat dikenali oleh sebuah LBA, dan
            sebaliknya.
          </p>
        </div>
      </motion.div>

      <motion.article
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
        className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-6"
      >
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
          <div>
            <h3 className="font-title text-xl font-bold text-primary">Visualisasi Pita LBA — Penguji Bahasa aⁿbⁿcⁿ</h3>
            <p className="font-body text-sm text-on-surface-variant">
              LBA mencoret satu pasangan <span className="font-mono">a → X</span>,{' '}
              <span className="font-mono">b → Y</span>, dan <span className="font-mono">c → Z</span> secara berulang di
              dalam batas pita <span className="font-mono"># ... $</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih input uji LBA">
            {PRESETS.map((preset) => {
              const isSelected = activeInput === preset.value;
              return (
                <motion.button
                  key={preset.value}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => loadInput(preset.value)}
                  aria-pressed={isSelected}
                  className={`px-3 py-1.5 rounded-lg border font-mono text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'border-primary bg-primary text-on-primary font-bold'
                      : 'border-outline-variant bg-surface-container-high text-on-surface hover:border-primary'
                  }`}
                >
                  {preset.label}
                </motion.button>
              );
            })}
          </div>
        </header>

        <form onSubmit={handleCustomSubmit} className="flex flex-wrap items-center gap-3">
          <label htmlFor="lba-custom-input" className="text-xs font-bold text-on-surface-variant whitespace-nowrap">
            Uji string kustom (alfabet a, b, c):
          </label>
          <div className="flex items-center gap-2 flex-1 min-w-52 max-w-sm">
            <input
              id="lba-custom-input"
              type="text"
              value={customInput}
              onChange={(e) => {
                setCustomInput(e.target.value);
                if (inputError) setInputError('');
              }}
              placeholder="Contoh: aaabbbccc"
              className="w-full rounded-lg bg-surface-container-lowest border border-outline-variant px-3 py-1.5 font-mono text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none transition-colors duration-150"
            />
            <motion.button
              type="submit"
              whileTap={{ scale: 0.96 }}
              className="px-4 py-1.5 rounded-lg bg-surface-container-high text-secondary border border-outline-variant text-sm font-bold hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
            >
              Muat Pita
            </motion.button>
          </div>
          {inputError && <span className="text-xs font-medium text-error">{inputError}</span>}
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
            <span className="text-xs font-bold text-on-surface-variant">State Mesin</span>
            <motion.span
              key={snapshot.state}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16 }}
              className="font-mono text-lg font-semibold text-primary"
            >
              {snapshot.state}
            </motion.span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
            <span className="text-xs font-bold text-on-surface-variant">Langkah Eksekusi</span>
            <motion.span
              key={snapshot.steps}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.18 }}
              className="font-mono text-lg font-semibold text-on-surface tabular-nums"
            >
              {snapshot.steps}
            </motion.span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between">
            <span className="text-xs font-bold text-on-surface-variant">Status</span>
            <motion.span
              key={snapshot.status}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.18 }}
              className={`inline-flex items-center gap-1.5 text-sm font-bold ${
                snapshot.state === 'q_accept'
                  ? 'text-success'
                  : snapshot.state === 'q_reject'
                    ? 'text-error'
                    : 'text-secondary'
              }`}
            >
              {snapshot.state === 'q_accept' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : snapshot.state === 'q_reject' ? (
                <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : snapshot.status === 'Berjalan' ? (
                <Activity className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{snapshot.status}</span>
            </motion.span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 overflow-x-auto">
          <div className="flex items-end justify-center gap-1.5 min-w-max py-2">
            {snapshot.tape.map((cell, idx) => {
              const isBoundary = cell === '#' || cell === '$';
              const isActive = idx === snapshot.head;
              return (
                <div key={`${activeInput}-${idx}`} className="flex flex-col items-center gap-1">
                  <div className="h-7 flex items-center justify-center relative w-12">
                    {isActive && (
                      <motion.div
                        layoutId="lba-head-pointer"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="flex items-center justify-center"
                      >
                        <ArrowDown
                          className="w-5 h-5 text-primary"
                          aria-label={`Head aktif di indeks ${idx}`}
                        />
                      </motion.div>
                    )}
                  </div>
                  <motion.div
                    animate={{ scale: isActive ? 1.06 : 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    className={`w-12 h-12 rounded-lg flex items-center justify-center font-mono text-lg transition-colors duration-150 ${
                      isActive
                        ? 'bg-primary text-on-primary border-2 border-primary font-bold'
                        : isBoundary
                          ? 'bg-secondary-container text-on-secondary-container border border-outline-variant font-semibold'
                          : 'bg-surface-container-high text-on-surface border border-outline-variant font-semibold'
                    }`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={cell}
                        initial={{ opacity: 0, y: -5, scale: 0.85 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.85 }}
                        transition={{ duration: 0.14 }}
                      >
                        {cell}
                      </motion.span>
                    </AnimatePresence>
                  </motion.div>
                  <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                    {isBoundary ? (cell === '#' ? 'L-End' : 'R-End') : idx}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4 flex items-center gap-3">
          <Info className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          <AnimatePresence mode="wait">
            <motion.p
              key={`${activeInput}-${snapshot.steps}`}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.15 }}
              className="font-body text-sm leading-relaxed text-on-surface"
            >
              {snapshot.narration}
            </motion.p>
          </AnimatePresence>
        </div>

        <footer className="pt-3 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleStep}
              disabled={isHalted}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-bold hover:bg-primary-container disabled:bg-surface-container-low disabled:text-on-surface-variant disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
            >
              <SkipForward className="w-4 h-4" aria-hidden="true" />
              <span>Langkah Berikutnya</span>
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleToggleAuto}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-high text-secondary border border-outline-variant text-sm font-bold hover:bg-surface-container-highest transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
            >
              {isAutoPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              )}
              <span>{isAutoPlaying ? 'Jeda' : 'Putar Otomatis'}</span>
            </motion.button>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-low text-on-surface-variant border border-outline-variant text-sm font-bold hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Pita</span>
          </motion.button>
        </footer>
      </motion.article>
    </section>
  );
}
