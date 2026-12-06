import { useState, type KeyboardEvent } from 'react';
import { HIERARCHY_ROWS } from '../data/chomskyContent';

type HierarchyTab = 'csg' | 'cfg' | 'rg';

const TAB_ORDER: HierarchyTab[] = ['csg', 'cfg', 'rg'];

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
    <section id="perbandingan" className="max-w-7xl mx-auto px-4 lg:px-8 py-12 border-b border-outline-variant">
      <div className="flex flex-col gap-2 mb-8">
        <h2 className="font-headline text-2xl lg:text-4xl font-bold text-on-surface text-balance">
          Perbedaan dengan Regular &amp; Context-Free Grammar
        </h2>
        <p className="font-body text-base leading-relaxed text-on-surface-variant max-w-prose">
          Setiap tingkatan dalam Hierarki Chomsky memiliki batasan bentuk aturan produksi yang menentukan seberapa
          kompleks pola bahasa yang mampu dikenalinya.
        </p>
      </div>

      <div className="w-full overflow-x-auto mb-8">
        <div className="w-full border border-outline-variant rounded-md overflow-hidden bg-surface-container">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-high border-b border-outline-variant">
              <tr>
                <th scope="col" className="px-4 py-3 text-primary text-xs font-bold tracking-wide">
                  Tingkatan Chomsky
                </th>
                <th scope="col" className="px-4 py-3 text-primary text-xs font-bold tracking-wide">
                  Bentuk Aturan Produksi
                </th>
                <th scope="col" className="px-4 py-3 text-primary text-xs font-bold tracking-wide">
                  Contoh Bahasa
                </th>
                <th scope="col" className="px-4 py-3 text-primary text-xs font-bold tracking-wide">
                  Memori &amp; Mesin Pengenal
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {HIERARCHY_ROWS.map((row) => (
                <tr
                  key={row.level}
                  className={`transition-colors duration-150 hover:bg-surface-container-high ${
                    row.highlight ? 'bg-surface-container-high/60' : ''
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
      </div>

      <div className="w-full">
        <div
          role="tablist"
          aria-label="Detail Perbandingan Hierarki Chomsky"
          onKeyDown={handleKeyDown}
          className="flex flex-wrap border-b border-outline-variant gap-2"
        >
          <button
            type="button"
            role="tab"
            id="tab-csg"
            aria-selected={activeTab === 'csg'}
            aria-controls="panel-csg"
            tabIndex={activeTab === 'csg' ? 0 : -1}
            onClick={() => setActiveTab('csg')}
            className={`px-5 py-2.5 border-b-2 text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
              activeTab === 'csg'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Mengapa Butuh CSG? (Tipe 1)
          </button>
          <button
            type="button"
            role="tab"
            id="tab-cfg"
            aria-selected={activeTab === 'cfg'}
            aria-controls="panel-cfg"
            tabIndex={activeTab === 'cfg' ? 0 : -1}
            onClick={() => setActiveTab('cfg')}
            className={`px-5 py-2.5 border-b-2 text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
              activeTab === 'cfg'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Batas Context-Free (Tipe 2)
          </button>
          <button
            type="button"
            role="tab"
            id="tab-rg"
            aria-selected={activeTab === 'rg'}
            aria-controls="panel-rg"
            tabIndex={activeTab === 'rg' ? 0 : -1}
            onClick={() => setActiveTab('rg')}
            className={`px-5 py-2.5 border-b-2 text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
              activeTab === 'rg'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Batas Regular (Tipe 3)
          </button>
        </div>

        {activeTab === 'csg' && (
          <div
            role="tabpanel"
            id="panel-csg"
            aria-labelledby="tab-csg"
            tabIndex={0}
            className="p-6 bg-surface-container border border-t-0 border-outline-variant rounded-b grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
          >
            <div className="flex flex-col gap-2">
              <h3 className="font-title text-xl font-bold text-primary">Menjaga Sinkronisasi Tiga Kelompok Simbol</h3>
              <p className="font-body text-sm leading-relaxed text-on-surface">
                Bahasa <span className="font-mono text-secondary">L = &#123; aⁿbⁿcⁿ | n ≥ 1 &#125;</span> mewajibkan
                jumlah <span className="font-mono">a</span>, <span className="font-mono">b</span>, dan{' '}
                <span className="font-mono">c</span> sama persis. Karena aturan CSG boleh memiliki lebih dari satu
                simbol di sisi kiri (<span className="font-mono text-primary">CB → BC</span>), simbol pembantu dapat
                &ldquo;berjalan&rdquo; melintasi simbol lain untuk menyusun urutan yang benar.
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex flex-col gap-1.5">
              <span className="text-xs font-bold text-secondary">Contoh Ketergantungan Konteks</span>
              <span className="font-mono text-sm font-medium text-on-surface">
                a S B C → a a B C B C → a a B B C C
              </span>
              <span className="font-body text-sm text-on-surface-variant">
                Pertukaran CB → BC hanya terjadi saat C dan B bersebelahan.
              </span>
            </div>
          </div>
        )}

        {activeTab === 'cfg' && (
          <div
            role="tabpanel"
            id="panel-cfg"
            aria-labelledby="tab-cfg"
            tabIndex={0}
            className="p-6 bg-surface-container border border-t-0 border-outline-variant rounded-b grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
          >
            <div className="flex flex-col gap-2">
              <h3 className="font-title text-xl font-bold text-primary">Satu Stack Tidak Cukup untuk Tiga Hitungan</h3>
              <p className="font-body text-sm leading-relaxed text-on-surface">
                Context-Free Grammar hanya mengizinkan satu non-terminal tunggal di sisi kiri (
                <span className="font-mono text-secondary">A → γ</span>). Mesin pengenalnya (PDA) hanya punya satu
                stack: ia bisa mencocokkan <span className="font-mono">aⁿ</span> dengan{' '}
                <span className="font-mono">bⁿ</span>, tetapi setelah stack kosong, ia lupa berapa jumlah{' '}
                <span className="font-mono">a</span> untuk dicocokkan dengan <span className="font-mono">cⁿ</span>.
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex flex-col gap-1.5">
              <span className="text-xs font-bold text-secondary">Kemampuan Maksimal CFG</span>
              <span className="font-mono text-sm font-medium text-on-surface">
                S → aSb | ab (Menghasilkan aⁿbⁿ)
              </span>
              <span className="font-body text-sm text-on-surface-variant">
                Cocok untuk kurung berpasangan dan sintaks bahasa pemrograman, tetapi gagal pada aⁿbⁿcⁿ.
              </span>
            </div>
          </div>
        )}

        {activeTab === 'rg' && (
          <div
            role="tabpanel"
            id="panel-rg"
            aria-labelledby="tab-rg"
            tabIndex={0}
            className="p-6 bg-surface-container border border-t-0 border-outline-variant rounded-b grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
          >
            <div className="flex flex-col gap-2">
              <h3 className="font-title text-xl font-bold text-primary">Tanpa Memori untuk Menghitung</h3>
              <p className="font-body text-sm leading-relaxed text-on-surface">
                Regular Grammar membatasi aturan pada bentuk linear kanan (
                <span className="font-mono text-secondary">A → aB</span>) atau kiri. Karena tidak memiliki memori
                tambahan selain jumlah state yang berhingga, Finite Automata bahkan tidak mampu mengenali{' '}
                <span className="font-mono">aⁿbⁿ</span> jika <span className="font-mono">n</span> tidak dibatasi.
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex flex-col gap-1.5">
              <span className="text-xs font-bold text-secondary">Kemampuan Maksimal Regular</span>
              <span className="font-mono text-sm font-medium text-on-surface">S → aS | bA, A → bA | ε</span>
              <span className="font-body text-sm text-on-surface-variant">
                Ideal untuk tokenisasi leksikal dan ekspresi reguler (RegEx).
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
