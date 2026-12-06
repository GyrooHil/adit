import { useState, type KeyboardEvent } from 'react';
import { Lightbulb, Sigma } from 'lucide-react';

type ExplanationMode = 'intuisi' | 'formal';

export function DefinitionSection() {
  const [mode, setMode] = useState<ExplanationMode>('intuisi');

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setMode((prev) => (prev === 'intuisi' ? 'formal' : 'intuisi'));
    }
  };

  return (
    <section id="definisi" className="max-w-7xl mx-auto px-4 lg:px-8 py-12 border-b border-outline-variant">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-headline text-2xl font-semibold text-on-surface text-balance">
            Apa itu Context-Sensitive Grammar?
          </h2>
          <p className="font-body text-base leading-relaxed text-on-surface-variant text-pretty">
            Context-Sensitive Grammar (CSG) adalah tata bahasa formal tingkat 1 dalam Hierarki Chomsky di mana
            penggantian sebuah simbol non-terminal bergantung pada simbol lain di sebelah kiri dan kanannya.
          </p>
          <p className="font-body text-sm leading-relaxed text-on-surface-variant text-pretty">
            Gunakan pengalih di sebelah kanan untuk melihat penjelasan intuitif bagi pemula atau definisi matematis
            formal bagi mahasiswa ilmu komputer.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="w-full">
            <div
              role="tablist"
              aria-label="Mode Penjelasan CSG"
              onKeyDown={handleKeyDown}
              className="inline-flex bg-surface-container-low p-1 rounded border border-outline-variant gap-1 mb-4"
            >
              <button
                type="button"
                role="tab"
                id="tab-intuisi"
                aria-selected={mode === 'intuisi'}
                aria-controls="panel-intuisi"
                tabIndex={mode === 'intuisi' ? 0 : -1}
                onClick={() => setMode('intuisi')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                  mode === 'intuisi'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                <span>Intuisi Visual</span>
              </button>

              <button
                type="button"
                role="tab"
                id="tab-formal"
                aria-selected={mode === 'formal'}
                aria-controls="panel-formal"
                tabIndex={mode === 'formal' ? 0 : -1}
                onClick={() => setMode('formal')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                  mode === 'formal'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Sigma className="w-4 h-4" aria-hidden="true" />
                <span>Notasi Formal</span>
              </button>
            </div>

            {mode === 'intuisi' ? (
              <div
                role="tabpanel"
                id="panel-intuisi"
                aria-labelledby="tab-intuisi"
                tabIndex={0}
                className="bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col gap-4"
              >
                <h3 className="font-title text-xl font-bold text-primary">Analogi Tetangga &amp; Aturan Tidak Menyusut</h3>
                <p className="font-body text-sm leading-relaxed text-on-surface">
                  Bayangkan Anda sedang mengantre. Pada Context-Free Grammar, seseorang boleh berganti baju kapan saja
                  tanpa peduli siapa yang berdiri di sebelahnya. Namun pada{' '}
                  <strong className="text-primary">Context-Sensitive Grammar</strong>, simbol{' '}
                  <span className="font-mono text-secondary">A</span> hanya boleh berubah menjadi{' '}
                  <span className="font-mono text-secondary">γ</span> jika diapit oleh tetangga kiri{' '}
                  <span className="font-mono text-secondary">α</span> dan tetangga kanan{' '}
                  <span className="font-mono text-secondary">β</span>.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-surface-container-low border border-outline-variant rounded p-4">
                    <span className="text-xs font-bold text-primary block mb-1">Peka Konteks</span>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      Simbol <span className="font-mono text-on-surface">CB</span> bisa bertukar menjadi{' '}
                      <span className="font-mono text-on-surface">BC</span> hanya ketika{' '}
                      <span className="font-mono text-on-surface">C</span> tepat berada di kiri{' '}
                      <span className="font-mono text-on-surface">B</span>.
                    </p>
                  </div>
                  <div className="bg-surface-container-low border border-outline-variant rounded p-4">
                    <span className="text-xs font-bold text-primary block mb-1">Panjang Tidak Berkurang</span>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      Setiap langkah derivasi menjaga panjang string tetap sama atau bertambah, sehingga proses
                      pengecekan selalu bisa diselesaikan dalam memori terbatas.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div
                role="tabpanel"
                id="panel-formal"
                aria-labelledby="tab-formal"
                tabIndex={0}
                className="bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col gap-4"
              >
                <h3 className="font-title text-xl font-bold text-primary">Definisi 4-Tuple Formal</h3>
                <p className="font-body text-sm leading-relaxed text-on-surface">
                  Sebuah Context-Sensitive Grammar didefinisikan sebagai 4-tuple{' '}
                  <span className="font-mono text-primary">G = (Vₙ, Vₜ, P, S)</span> di mana:
                </p>
                <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-on-surface-variant">
                  <li>
                    <span className="font-mono font-medium text-secondary">Vₙ</span> : Himpunan berhingga simbol
                    non-terminal (variabel).
                  </li>
                  <li>
                    <span className="font-mono font-medium text-secondary">Vₜ</span> : Himpunan berhingga simbol
                    terminal (alfabet output), <span className="font-mono">Vₙ ∩ Vₜ = ∅</span>.
                  </li>
                  <li>
                    <span className="font-mono font-medium text-secondary">S ∈ Vₙ</span> : Simbol awal (start symbol).
                  </li>
                  <li>
                    <span className="font-mono font-medium text-secondary">P</span> : Himpunan aturan produksi
                    berbentuk <span className="font-mono text-primary">αAβ → αγβ</span> dengan{' '}
                    <span className="font-mono">A ∈ Vₙ</span>, <span className="font-mono">α, β ∈ (Vₙ ∪ Vₜ)*</span>,
                    dan <span className="font-mono">γ ∈ (Vₙ ∪ Vₜ)⁺</span>.
                  </li>
                </ul>
                <div className="bg-surface-container-lowest border border-outline-variant rounded p-4">
                  <span className="text-xs font-bold text-secondary block mb-1">
                    Syarat Monotonik (Non-Contracting)
                  </span>
                  <span className="font-mono text-sm font-medium text-on-surface">
                    ∀(u → v) ∈ P : |u| ≤ |v|, kecuali S → ε (jika S tidak muncul di sisi kanan aturan mana pun).
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
