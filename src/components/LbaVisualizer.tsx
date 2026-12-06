import { useCallback, useEffect, useState, type FormEvent } from 'react';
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
    <section id="lba-visualizer" className="max-w-7xl mx-auto px-4 lg:px-8 py-12 border-b border-outline-variant">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8 items-start">
        <div className="lg:col-span-6 flex flex-col gap-3">
          <h2 className="font-headline text-2xl lg:text-4xl font-bold text-on-surface text-balance">
            Pengenalan Linear Bounded Automata (LBA)
          </h2>
          <p className="font-body text-base leading-relaxed text-on-surface-variant text-pretty">
            Linear Bounded Automata adalah Mesin Turing non-deterministik yang pitanya dibatasi tepat sepanjang string
            input oleh penanda batas kiri (<span className="font-mono text-primary">#</span>) dan batas kanan (
            <span className="font-mono text-primary">$</span>).
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-surface-container border border-outline-variant rounded-md p-4 flex flex-col gap-1.5">
            <span className="text-xs font-bold text-primary">Mengapa &ldquo;Linear Bounded&rdquo;?</span>
            <p className="font-body text-sm leading-relaxed text-on-surface-variant">
              Head baca/tulis tidak boleh melewati <span className="font-mono text-on-surface">#</span> dan{' '}
              <span className="font-mono text-on-surface">$</span>. Ruang memori tumbuh secara linear{' '}
              <span className="font-mono text-secondary">O(n)</span> terhadap panjang input.
            </p>
          </div>
          <div className="bg-surface-container border border-outline-variant rounded-md p-4 flex flex-col gap-1.5">
            <span className="text-xs font-bold text-primary">Ekuivalen dengan CSG</span>
            <p className="font-body text-sm leading-relaxed text-on-surface-variant">
              Setiap bahasa yang dibangkitkan oleh Context-Sensitive Grammar tepat dikenali oleh sebuah LBA, dan
              sebaliknya.
            </p>
          </div>
        </div>
      </div>

      <article className="bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col gap-6">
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
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => loadInput(preset.value)}
                  aria-pressed={isSelected}
                  className={`px-3 py-1.5 rounded border font-mono text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'border-primary bg-primary text-on-primary font-bold'
                      : 'border-outline-variant bg-surface-container-high text-on-surface hover:border-primary'
                  }`}
                >
                  {preset.label}
                </button>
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
              className="w-full rounded bg-surface-container-lowest border border-outline-variant px-3 py-1.5 font-mono text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded bg-surface-container-high text-secondary border border-outline-variant text-sm font-bold hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
            >
              Muat Pita
            </button>
          </div>
          {inputError && <span className="text-xs font-medium text-error">{inputError}</span>}
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex items-center justify-between">
            <span className="text-xs font-bold text-on-surface-variant">State Mesin</span>
            <span className="font-mono text-lg font-semibold text-primary">{snapshot.state}</span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex items-center justify-between">
            <span className="text-xs font-bold text-on-surface-variant">Langkah Eksekusi</span>
            <span className="font-mono text-lg font-semibold text-on-surface tabular-nums">{snapshot.steps}</span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex items-center justify-between">
            <span className="text-xs font-bold text-on-surface-variant">Status</span>
            <span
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
            </span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 overflow-x-auto">
          <div className="flex items-end justify-center gap-1.5 min-w-max py-2">
            {snapshot.tape.map((cell, idx) => {
              const isBoundary = cell === '#' || cell === '$';
              const isActive = idx === snapshot.head;
              return (
                <div key={`${idx}-${isBoundary ? cell : 'cell'}`} className="flex flex-col items-center gap-1">
                  <div className="h-7 flex items-center justify-center">
                    {isActive && (
                      <ArrowDown
                        className="w-5 h-5 text-primary"
                        aria-label={`Head aktif di indeks ${idx}`}
                      />
                    )}
                  </div>
                  <div
                    className={`w-12 h-12 rounded flex items-center justify-center font-mono text-lg transition-colors duration-150 ${
                      isActive
                        ? 'bg-primary text-on-primary border-2 border-primary font-bold'
                        : isBoundary
                          ? 'bg-secondary-container text-on-secondary-container border border-outline-variant font-semibold'
                          : 'bg-surface-container-high text-on-surface border border-outline-variant font-semibold'
                    }`}
                  >
                    {cell}
                  </div>
                  <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                    {isBoundary ? (cell === '#' ? 'L-End' : 'R-End') : idx}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-surface-container-low border border-outline-variant rounded p-4 flex items-center gap-3">
          <Info className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          <p className="font-body text-sm leading-relaxed text-on-surface">{snapshot.narration}</p>
        </div>

        <footer className="pt-3 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleStep}
              disabled={isHalted}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded bg-primary text-on-primary text-sm font-bold hover:bg-primary-container disabled:bg-surface-container-low disabled:text-on-surface-variant disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
            >
              <SkipForward className="w-4 h-4" aria-hidden="true" />
              <span>Langkah Berikutnya</span>
            </button>
            <button
              type="button"
              onClick={handleToggleAuto}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-surface-container-high text-secondary border border-outline-variant text-sm font-bold hover:bg-surface-container-highest transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
            >
              {isAutoPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              )}
              <span>{isAutoPlaying ? 'Jeda' : 'Putar Otomatis'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-surface-container-low text-on-surface-variant border border-outline-variant text-sm font-bold hover:text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Pita</span>
          </button>
        </footer>
      </article>
    </section>
  );
}
