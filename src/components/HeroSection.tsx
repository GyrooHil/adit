import { BookOpen, Cpu, GraduationCap } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="border-b border-outline-variant bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-secondary">
            <BookOpen className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span>Teori Bahasa &amp; Otomata</span>
            <span aria-hidden="true" className="text-outline">·</span>
            <span>Hierarki Chomsky Tipe 1</span>
          </div>

          <h1 className="font-display text-3xl lg:text-4xl font-bold leading-tight text-on-surface text-balance">
            Memahami <span className="text-primary block">Context-Sensitive Grammar</span> &amp; Linear Bounded Automata
          </h1>

          <p className="font-body text-base leading-relaxed text-on-surface-variant max-w-prose text-pretty">
            Pelajari bagaimana tata bahasa formal peka-konteks mengganti simbol berdasarkan tetangganya, mengapa ia lebih
            kuat daripada Regular dan Context-Free Grammar, serta bagaimana pita terbatas LBA mengenalinya.
          </p>

          <div className="flex flex-wrap items-center gap-2 text-sm text-on-surface-variant">
            <span>Disusun oleh</span>
            <strong className="font-bold text-on-surface">Muh. Aditya</strong>
            <span aria-hidden="true" className="text-outline">·</span>
            <span className="font-mono text-secondary tabular-nums">NIM D121251104</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#definisi"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Mulai Belajar</span>
            </a>
            <a
              href="#lba-visualizer"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-surface-container-high text-secondary border border-outline-variant text-sm font-bold hover:bg-surface-container-highest transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Cpu className="w-4 h-4" aria-hidden="true" />
              <span>Coba Pita LBA</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <article className="bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <header className="flex items-center justify-between gap-4 border-b border-outline-variant pb-3">
              <h2 className="font-title text-base font-bold text-primary">Inti Aturan Produksi Tipe 1</h2>
              <span className="text-xs font-bold text-secondary whitespace-nowrap shrink-0">Non-Contracting</span>
            </header>

            <div className="bg-surface-container-lowest border border-outline-variant rounded p-4 flex flex-col gap-2">
              <div className="font-mono text-lg font-semibold text-primary text-center tracking-wide">
                α A β → α γ β
              </div>
              <p className="font-mono text-sm font-medium text-secondary text-center">
                syarat: |αAβ| ≤ |αγβ| dan γ ≠ ε
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-surface-container-low border border-outline-variant rounded p-3">
                <span className="text-xs font-bold text-on-surface-variant block mb-1">Contoh Bahasa Klasik</span>
                <span className="font-mono text-sm font-medium text-on-surface">L = &#123; aⁿbⁿcⁿ | n ≥ 1 &#125;</span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-3">
                <span className="text-xs font-bold text-on-surface-variant block mb-1">Otomata Pengenal</span>
                <span className="font-mono text-sm font-medium text-on-surface">Linear Bounded Automata</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
