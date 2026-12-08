import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Code2, Cpu, Dna, SearchCheck } from 'lucide-react';

interface ApplicationDomain {
  id: string;
  icon: typeof Code2;
  title: string;
  chomskyLevel: string;
  automaton: string;
  summary: string;
  mechanism: string;
  realExamples: string[];
}

const APPLICATION_DOMAINS: ApplicationDomain[] = [
  {
    id: 'compiler',
    icon: Code2,
    title: 'Compiler & Parser Bahasa Pemrograman',
    chomskyLevel: 'Tipe 3 (Lexer) · Tipe 2 CFG (Parser) · Tipe 1 (Semantik)',
    automaton: 'Finite Automata → Pushdown Automata → Pengecekan Konteks',
    summary:
      'Mengubah kode sumber manusia menjadi struktur pohon sintaks (AST) dan instruksi mesin secara terstruktur.',
    mechanism:
      'Tahap Lexical Analysis memakai Regular Grammar (FA) untuk memecah token kata kunci/variabel, lalu Syntax Analysis memakai CFG & PDA untuk menyusun hierarki blok kode, dan Semantic Analysis memvalidasi deklarasi variabel sesuai konteks ruang lingkupnya.',
    realExamples: ['Parser JSON, HTML & XML', 'Compiler C++, Rust, TypeScript & Python', 'Linter & Formatter Kode (ESLint)'],
  },
  {
    id: 'regex',
    icon: SearchCheck,
    title: 'Validasi Data, RegEx & Mesin Pencari',
    chomskyLevel: 'Tipe 3 (Regular) & Tipe 2 (Query Expression)',
    automaton: 'Deterministic / Nondeterministic Finite Automata (DFA/NFA)',
    summary:
      'Mencocokkan ribuan pola teks dalam hitungan mikrodetik untuk pencarian log, validasi form, dan filter keamanan.',
    mechanism:
      'Setiap ekspresi reguler (RegEx) dikompilasi menjadi grafik NFA/DFA. Mesin cukup berpindah state tanpa memerlukan memori tambahan, sehingga pencarian pola email, URL, atau kata kunci di basis data berjalan sangat cepat.',
    realExamples: ['Validasi input form & format email', 'Pencarian teks & grep pada terminal', 'Routing URL pada web server'],
  },
  {
    id: 'nlp',
    icon: Dna,
    title: 'Pemrosesan Bahasa & Bioinformatika',
    chomskyLevel: 'Tipe 2 (CFG) & Tipe 1 (Context-Sensitive)',
    automaton: 'Chart Parser & Linear Bounded Automata (LBA)',
    summary:
      'Menganalisis struktur gramatika kalimat bahasa manusia serta memodelkan lipatan genetik RNA/DNA.',
    mechanism:
      'Aturan CFG memetakan hubungan Subjek–Predikat–Objek pada pemrosesan bahasa alami (NLP), sementara interaksi silang pasangan basa RNA (pseudoknot) dimodelkan dengan Context-Sensitive Grammar karena bergantung pada konteks untaian.',
    realExamples: ['Analisis sintaks & koreksi tata bahasa (NLP)', 'Pemodelan struktur sekunder RNA', 'Mesin penerjemah berbasis aturan'],
  },
  {
    id: 'systems',
    icon: Cpu,
    title: 'Sistem Digital, Protokol & UI State',
    chomskyLevel: 'Tipe 3 (State Machine) & Tipe 1 (Bounded Memory)',
    automaton: 'Finite State Machine (FSM) & Bounded Turing Model',
    summary:
      'Memastikan sistem perangkat keras, protokol jaringan, dan alur antarmuka selalu berada pada kondisi yang valid.',
    mechanism:
      'Perilaku mesin ATM, lampu lalu lintas, protokol jabat tangan jaringan (TCP), hingga logika state di aplikasi modern dirancang sebagai himpunan state dan transisi deterministik untuk mencegah bug atau kondisi buntu (deadlock).',
    realExamples: ['Protokol komunikasi jaringan (TCP/HTTP)', 'State machine aplikasi & AI NPC game', 'Kontroler sirkuit digital & sistem tertanam'],
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_VIEWPORT = { once: false, amount: 'some' } as const;

export function ApplicationsSection() {
  const [selectedId, setSelectedId] = useState<string>(APPLICATION_DOMAINS[0].id);
  const activeDomain = APPLICATION_DOMAINS.find((d) => d.id === selectedId) ?? APPLICATION_DOMAINS[0];

  return (
    <section id="pemanfaatan" className="max-w-7xl mx-auto px-4 lg:px-8 py-16 sm:py-20 border-b border-outline-variant">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto mb-10"
      >
        <span className="font-mono text-xs tracking-wide text-secondary">Implementasi Dunia Nyata</span>
        <h2 className="font-headline text-3xl lg:text-4xl font-bold text-on-surface text-balance">
          Pemanfaatan Teori Bahasa Formal &amp; Automata
        </h2>
        <p className="font-body text-base leading-relaxed text-on-surface-variant text-pretty">
          Pilih bidang penerapan di bawah untuk melihat bagaimana klasifikasi bahasa Chomsky dan mesin otomata bekerja
          di balik teknologi perangkat lunak sehari-hari.
        </p>
      </motion.div>

      {/* 4 Domain Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {APPLICATION_DOMAINS.map((domain, idx) => {
          const Icon = domain.icon;
          const isSelected = domain.id === selectedId;
          return (
            <motion.button
              key={domain.id}
              type="button"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedId(domain.id)}
              aria-pressed={isSelected}
              className={`relative text-left rounded-2xl p-5 border transition-colors duration-150 flex flex-col gap-3 focus-visible:outline-2 focus-visible:outline-primary ${
                isSelected
                  ? 'bg-surface-container-high border-primary shadow-[0_0_24px_rgba(245,246,248,0.12)]'
                  : 'bg-surface-container/90 border-outline-variant hover:border-outline'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border ${
                  isSelected
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-high text-primary border-outline-variant'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-base font-bold text-on-surface leading-snug">{domain.title}</h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">{domain.summary}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Detailed Mechanism Spotlight */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
        className="bg-surface-container/90 border border-outline-variant rounded-2xl p-6 sm:p-8"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDomain.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-mono text-xs text-primary">{activeDomain.chomskyLevel}</span>
              <h3 className="font-title text-xl font-bold text-on-surface">{activeDomain.title}</h3>
              <p className="font-body text-sm sm:text-base leading-relaxed text-on-surface-variant">
                {activeDomain.mechanism}
              </p>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 font-mono text-xs sm:text-sm text-secondary">
                Alur Mesin: <span className="text-primary">{activeDomain.automaton}</span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-3">
              <span className="text-xs font-bold text-primary">Contoh Penerapan Nyata</span>
              <ul className="flex flex-col gap-2.5">
                {activeDomain.realExamples.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-on-surface-variant font-body">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
