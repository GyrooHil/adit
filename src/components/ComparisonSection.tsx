import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HIERARCHY_ROWS } from '../data/chomskyContent';

type HierarchyTab = 'csg' | 'cfg' | 'rg';

const TAB_ORDER: HierarchyTab[] = ['csg', 'cfg', 'rg'];
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_VIEWPORT = { once: false, amount: 'some' } as const;

const TAB_LABELS: Record<HierarchyTab, string> = {
  csg: 'Mengapa Butuh CSG? (Tipe 1)',
  cfg: 'Batas Context-Free (Tipe 2)',
  rg: 'Batas Regular (Tipe 3)',
};

const WORKFLOW_CARDS = [
  {
    step: '01. Simbol Awal',
    title: 'Mulai dari S',
    description: 'Derivasi dimulai dari satu simbol awal S sebelum berkembang sesuai target panjang n.',
    preview: (
      <div className="mt-auto pt-4 flex items-center justify-center">
        <div className="w-16 h-16 rounded-2xl bg-surface-container-highest border border-outline-variant flex items-center justify-center font-mono text-2xl font-bold text-primary shadow-inner">
          S
        </div>
      </div>
    ),
  },
  {
    step: '02. Ekspansi Rekursif',
    title: 'Terapkan S → aSBC',
    description: 'Menumbuhkan kelompok a, B, C secara seimbang sambil menjaga jumlahnya sama.',
    preview: (
      <div className="mt-auto pt-4 flex flex-col gap-1.5 font-mono text-xs">
        <div className="px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface-variant">
          S → aSBC
        </div>
        <div className="px-2.5 py-1.5 rounded bg-surface-container-highest border border-outline text-primary font-semibold">
          aSBC → aaBCBC
        </div>
        <div className="px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface-variant">
          Basis: S → aBC
        </div>
      </div>
    ),
  },
  {
    step: '03. Peka Konteks',
    title: 'Tukar CB → BC',
    description: 'Aturan dua simbol menyusun posisi B dan C hanya ketika keduanya bersebelahan.',
    preview: (
      <div className="mt-auto pt-4 flex items-center justify-center gap-1.5 font-mono text-sm">
        <span className="px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface-variant">
          aa
        </span>
        <span className="px-2.5 py-1.5 rounded bg-primary text-on-primary font-bold">BC</span>
        <span className="px-2.5 py-1.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface-variant">
          CC
        </span>
      </div>
    ),
  },
  {
    step: '04. Mesin Pengenal',
    title: 'Validasi Pita LBA',
    description: 'Head mencoret a→X, b→Y, c→Z berulang di dalam batas pita # dan $.',
    preview: (
      <div className="mt-auto pt-4 font-mono text-xs bg-surface-container-lowest border border-outline-variant rounded-lg p-3 text-on-surface-variant leading-relaxed">
        <div>
          <span className="text-primary">#</span> X Y Z <span className="text-primary">$</span>
        </div>
        <div className="text-success mt-1">state: q_accept</div>
      </div>
    ),
  },
];

export function ComparisonSection() {
  const [activeTab, setActiveTab] = useState<HierarchyTab>('csg');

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

  return (
    <section id="perbandingan" className="max-w-7xl mx-auto px-4 lg:px-8 py-16 sm:py-20 border-b border-outline-variant">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto mb-10"
      >
        <span className="font-mono text-xs tracking-wide text-secondary">
          Alur Kerja &amp; Hierarki Chomsky
        </span>
        <h2 className="font-headline text-3xl lg:text-4xl font-bold text-on-surface text-balance">
          Bagaimana CSG Bekerja &amp; Perbandingannya
        </h2>
        <p className="font-body text-base leading-relaxed text-on-surface-variant text-pretty">
          Setiap tingkatan dalam Hierarki Chomsky memiliki batasan aturan produksi yang menentukan seberapa kompleks
          bahasa yang dapat dikenalinya.
        </p>
      </motion.div>

      {/* 4-Column Showcase Grid inspired by reference */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {WORKFLOW_CARDS.map((item, idx) => (
          <motion.article
            key={item.step}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -4 }}
            className="bg-surface-container border border-outline-variant rounded-2xl p-5 flex flex-col gap-2 hover:border-outline transition-colors duration-150 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,rgba(255,255,255,0.05),transparent)]"
            />
            <span className="font-mono text-xs text-secondary">{item.step}</span>
            <h3 className="font-title text-lg font-bold text-on-surface">{item.title}</h3>
            <p className="font-body text-sm leading-relaxed text-on-surface-variant">{item.description}</p>
            {item.preview}
          </motion.article>
        ))}
      </div>

      {/* Comparison Table */}
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
        className="w-full overflow-x-auto mb-8"
      >
        <div className="w-full border border-outline-variant rounded-2xl overflow-hidden bg-surface-container">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-high border-b border-outline-variant">
              <tr>
                <th scope="col" className="px-4 py-3.5 text-primary text-xs font-bold tracking-wide">
                  Tingkatan Chomsky
                </th>
                <th scope="col" className="px-4 py-3.5 text-primary text-xs font-bold tracking-wide">
                  Bentuk Aturan Produksi
                </th>
                <th scope="col" className="px-4 py-3.5 text-primary text-xs font-bold tracking-wide">
                  Contoh Bahasa
                </th>
                <th scope="col" className="px-4 py-3.5 text-primary text-xs font-bold tracking-wide">
                  Memori &amp; Mesin Pengenal
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {HIERARCHY_ROWS.map((row) => (
                <tr
                  key={row.level}
                  className={`transition-colors duration-150 hover:bg-surface-container-high ${
                    row.highlight ? 'bg-surface-container-high/70' : ''
                  }`}
                >
                  <td className={`px-4 py-4 text-sm font-bold ${row.highlight ? 'text-primary' : 'text-on-surface'}`}>
                    {row.level}
                  </td>
                  <td
                    className={`px-4 py-4 font-mono text-sm font-medium ${
                      row.highlight ? 'text-primary' : 'text-secondary'
                    }`}
                  >
                    {row.ruleForm}
                  </td>
                  <td
                    className={`px-4 py-4 font-mono text-sm font-medium ${
                      row.highlight ? 'text-primary' : 'text-on-surface'
                    }`}
                  >
                    {row.exampleLanguage}
                  </td>
                  <td
                    className={`px-4 py-4 text-sm ${
                      row.highlight ? 'text-on-surface' : 'text-on-surface-variant'
                    }`}
                  >
                    {row.automaton}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Interactive Hierarchy Explorer Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
        className="w-full"
      >
        <div
          role="tablist"
          aria-label="Detail Perbandingan Hierarki Chomsky"
          onKeyDown={handleKeyDown}
          className="flex flex-wrap border-b border-outline-variant gap-2"
        >
          {TAB_ORDER.map((tab) => {
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                id={`tab-${tab}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab)}
                className={`relative px-5 py-2.5 text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                  isSelected ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span>{TAB_LABELS[tab]}</span>
                {isSelected && (
                  <motion.span
                    layoutId="hierarchy-tab-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'csg' && (
            <motion.div
              key="csg"
              role="tabpanel"
              id="panel-csg"
              aria-labelledby="tab-csg"
              tabIndex={0}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="p-6 bg-surface-container border border-t-0 border-outline-variant rounded-b-2xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
            >
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-xl font-bold text-primary">
                  Menjaga Sinkronisasi Tiga Kelompok Simbol
                </h3>
                <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                  Bahasa <span className="font-mono text-primary">L = &#123; aⁿbⁿcⁿ | n ≥ 1 &#125;</span> mewajibkan
                  jumlah <span className="font-mono">a</span>, <span className="font-mono">b</span>, dan{' '}
                  <span className="font-mono">c</span> sama persis. Karena aturan CSG boleh memiliki lebih dari satu
                  simbol di sisi kiri (<span className="font-mono text-primary">CB → BC</span>), simbol pembantu dapat
                  &ldquo;berjalan&rdquo; melintasi simbol lain untuk menyusun urutan yang benar.
                </p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-1.5">
                <span className="text-xs font-bold text-secondary">Contoh Ketergantungan Konteks</span>
                <span className="font-mono text-sm font-medium text-on-surface">
                  a S B C → a a B C B C → a a B B C C
                </span>
                <span className="font-body text-sm text-on-surface-variant">
                  Pertukaran CB → BC hanya terjadi saat C dan B bersebelahan.
                </span>
              </div>
            </motion.div>
          )}

          {activeTab === 'cfg' && (
            <motion.div
              key="cfg"
              role="tabpanel"
              id="panel-cfg"
              aria-labelledby="tab-cfg"
              tabIndex={0}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="p-6 bg-surface-container border border-t-0 border-outline-variant rounded-b-2xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
            >
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-xl font-bold text-primary">Satu Stack Tidak Cukup untuk Tiga Hitungan</h3>
                <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                  Context-Free Grammar hanya mengizinkan satu non-terminal tunggal di sisi kiri (
                  <span className="font-mono text-primary">A → γ</span>). Mesin pengenalnya (PDA) hanya punya satu
                  stack: ia bisa mencocokkan <span className="font-mono">aⁿ</span> dengan{' '}
                  <span className="font-mono">bⁿ</span>, tetapi setelah stack kosong, ia lupa berapa jumlah{' '}
                  <span className="font-mono">a</span> untuk dicocokkan dengan <span className="font-mono">cⁿ</span>.
                </p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-1.5">
                <span className="text-xs font-bold text-secondary">Kemampuan Maksimal CFG</span>
                <span className="font-mono text-sm font-medium text-on-surface">
                  S → aSb | ab (Menghasilkan aⁿbⁿ)
                </span>
                <span className="font-body text-sm text-on-surface-variant">
                  Cocok untuk kurung berpasangan dan sintaks bahasa pemrograman, tetapi gagal pada aⁿbⁿcⁿ.
                </span>
              </div>
            </motion.div>
          )}

          {activeTab === 'rg' && (
            <motion.div
              key="rg"
              role="tabpanel"
              id="panel-rg"
              aria-labelledby="tab-rg"
              tabIndex={0}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="p-6 bg-surface-container border border-t-0 border-outline-variant rounded-b-2xl grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
            >
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-xl font-bold text-primary">Tanpa Memori untuk Menghitung</h3>
                <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                  Regular Grammar membatasi aturan pada bentuk linear kanan (
                  <span className="font-mono text-primary">A → aB</span>) atau kiri. Karena tidak memiliki memori
                  tambahan selain jumlah state yang berhingga, Finite Automata bahkan tidak mampu mengenali{' '}
                  <span className="font-mono">aⁿbⁿ</span> jika <span className="font-mono">n</span> tidak dibatasi.
                </p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-1.5">
                <span className="text-xs font-bold text-secondary">Kemampuan Maksimal Regular</span>
                <span className="font-mono text-sm font-medium text-on-surface">S → aS | bA, A → bA | ε</span>
                <span className="font-body text-sm text-on-surface-variant">
                  Ideal untuk tokenisasi leksikal dan ekspresi reguler (RegEx).
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
