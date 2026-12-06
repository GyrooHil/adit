// Isi dengan tautan Google Drive, YouTube, atau file video (.mp4) untuk menayangkan video pembelajaran.
export const LEARNING_VIDEO_URL = 'https://drive.google.com/file/d/1EG08gvV1BOsLoGtyLjAvEFXRubSH0T9Q/view?usp=sharing';

export interface ProductionRule {
  id: string;
  number: number;
  rule: string;
  description: string;
  isContextSensitive?: boolean;
}

export interface DerivationStep {
  str: string;
  hlStart: number;
  hlEnd: number;
  rule: string | null;
  note: string;
}

export interface HierarchyRow {
  level: string;
  ruleForm: string;
  exampleLanguage: string;
  automaton: string;
  highlight?: boolean;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const PRODUCTION_RULES: ProductionRule[] = [
  { id: 'R1', number: 1, rule: 'S → aSBC', description: 'Rekursi panjang' },
  { id: 'R2', number: 2, rule: 'S → aBC', description: 'Basis n = 1' },
  { id: 'R3', number: 3, rule: 'CB → BC', description: 'Peka Konteks!', isContextSensitive: true },
  { id: 'R4', number: 4, rule: 'aB → ab', description: "Konteks kiri 'a'" },
  { id: 'R5', number: 5, rule: 'bB → bb', description: "Konteks kiri 'b'" },
  { id: 'R6', number: 6, rule: 'bC → bc', description: "Konteks kiri 'b'" },
  { id: 'R7', number: 7, rule: 'cC → cc', description: "Konteks kiri 'c'" },
];

export const DERIVATION_SCENARIOS: Record<1 | 2 | 3, DerivationStep[]> = {
  1: [
    { str: 'S', hlStart: 0, hlEnd: 1, rule: null, note: 'Mulai dari simbol awal S.' },
    { str: 'aBC', hlStart: 0, hlEnd: 3, rule: 'R2', note: 'Terapkan S → aBC untuk menghasilkan pasangan dasar n = 1.' },
    { str: 'abC', hlStart: 1, hlEnd: 2, rule: 'R4', note: 'Karena B berada tepat di kanan terminal a (aB → ab), ubah B menjadi b.' },
    { str: 'abc', hlStart: 2, hlEnd: 3, rule: 'R6', note: 'Karena C berada tepat di kanan terminal b (bC → bc), ubah C menjadi c. Derivasi selesai!' },
  ],
  2: [
    { str: 'S', hlStart: 0, hlEnd: 1, rule: null, note: 'Mulai dari simbol awal S.' },
    { str: 'aSBC', hlStart: 0, hlEnd: 4, rule: 'R1', note: 'Terapkan S → aSBC untuk menambah satu kelompok a, B, C.' },
    { str: 'aaBCBC', hlStart: 1, hlEnd: 4, rule: 'R2', note: 'Terapkan S → aBC untuk mengganti S bagian dalam.' },
    { str: 'aaBBCC', hlStart: 3, hlEnd: 5, rule: 'R3', note: 'Aturan peka-konteks CB → BC menukar C dan B yang bersebelahan agar semua B berkumpul di tengah.' },
    { str: 'aabBCC', hlStart: 2, hlEnd: 3, rule: 'R4', note: 'Konteks kiri a mengaktifkan aB → ab pada B pertama.' },
    { str: 'aabbCC', hlStart: 3, hlEnd: 4, rule: 'R5', note: 'Konteks kiri b mengaktifkan bB → bb pada B kedua.' },
    { str: 'aabbcC', hlStart: 4, hlEnd: 5, rule: 'R6', note: 'Konteks kiri b mengaktifkan bC → bc pada C pertama.' },
    { str: 'aabbcc', hlStart: 5, hlEnd: 6, rule: 'R7', note: 'Konteks kiri c mengaktifkan cC → cc pada C kedua. String aabbcc tercapai!' },
  ],
  3: [
    { str: 'S', hlStart: 0, hlEnd: 1, rule: null, note: 'Mulai dari simbol awal S.' },
    { str: 'aSBC', hlStart: 0, hlEnd: 4, rule: 'R1', note: 'Terapkan S → aSBC (lapis pertama).' },
    { str: 'aaSBCBC', hlStart: 1, hlEnd: 5, rule: 'R1', note: 'Terapkan S → aSBC lagi (lapis kedua).' },
    { str: 'aaaBCBCBC', hlStart: 2, hlEnd: 5, rule: 'R2', note: 'Terapkan S → aBC untuk menutup rekursi.' },
    { str: 'aaaBBCBCC', hlStart: 4, hlEnd: 6, rule: 'R3', note: 'Terapkan CB → BC untuk menggeser B ke kiri.' },
    { str: 'aaaBBBCCC', hlStart: 5, hlEnd: 8, rule: 'R3', note: 'Terapkan CB → BC berulang hingga semua B berada sebelum C.' },
    { str: 'aaabBBCCC', hlStart: 3, hlEnd: 4, rule: 'R4', note: 'Terapkan aB → ab.' },
    { str: 'aaabbbCCC', hlStart: 4, hlEnd: 6, rule: 'R5', note: 'Terapkan bB → bb berturut-turut hingga seluruh B menjadi b.' },
    { str: 'aaabbbcCC', hlStart: 6, hlEnd: 7, rule: 'R6', note: 'Terapkan bC → bc.' },
    { str: 'aaabbbccc', hlStart: 7, hlEnd: 9, rule: 'R7', note: 'Terapkan cC → cc berturut-turut. String aaabbbccc selesai!' },
  ],
};

export const HIERARCHY_ROWS: HierarchyRow[] = [
  {
    level: 'Tipe 3 — Regular Grammar',
    ruleForm: 'A → aB atau A → a',
    exampleLanguage: 'L = { aⁿbᵐ | n, m ≥ 1 }',
    automaton: 'Tanpa memori eksternal (Finite Automata)',
  },
  {
    level: 'Tipe 2 — Context-Free Grammar',
    ruleForm: 'A → γ (1 non-terminal tunggal)',
    exampleLanguage: 'L = { aⁿbⁿ | n ≥ 1 }',
    automaton: '1 Stack LIFO (Pushdown Automata)',
  },
  {
    level: 'Tipe 1 — Context-Sensitive Grammar',
    ruleForm: 'αAβ → αγβ (|αAβ| ≤ |αγβ|)',
    exampleLanguage: 'L = { aⁿbⁿcⁿ | n ≥ 1 }',
    automaton: 'Pita terbatas sepanjang input (LBA)',
    highlight: true,
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Apa syarat utama panjang sisi kiri (u) dan sisi kanan (v) pada aturan produksi Context-Sensitive Grammar?',
    options: [
      '|u| ≤ |v| (panjang tidak boleh menyusut)',
      '|u| = 1 dan selalu berupa terminal',
      '|u| > |v| agar string cepat selesai',
      'Tidak ada batasan panjang sama sekali',
    ],
    correctIndex: 0,
    explanation: 'CSG bersifat non-contracting (|αAβ| ≤ |αγβ|), sehingga panjang string tidak pernah menyusut selama derivasi.',
  },
  {
    id: 2,
    question: 'Mengapa Context-Free Grammar (CFG) tidak dapat mengenali bahasa L = { aⁿbⁿcⁿ | n ≥ 1 }?',
    options: [
      'CFG tidak memiliki simbol awal S',
      'PDA hanya punya 1 stack sehingga tidak bisa mencocokkan 3 kelompok sekaligus',
      'CFG hanya menerima string berpanjang ganjil',
      'CFG tidak mendukung huruf terminal c',
    ],
    correctIndex: 1,
    explanation: 'Satu stack hanya bisa membandingkan dua kelompok (aⁿ dan bⁿ), lalu kehilangan hitungan saat bertemu cⁿ.',
  },
  {
    id: 3,
    question: 'Manakah aturan produksi berikut yang menunjukkan sifat peka-konteks (context-sensitive)?',
    options: ['S → aB', 'A → aAb', 'CB → BC', 'B → ε'],
    correctIndex: 2,
    explanation: 'Aturan CB → BC mengganti simbol hanya ketika C dan B berada dalam konteks berdampingan, dengan panjang 2 ≤ 2.',
  },
  {
    id: 4,
    question: 'Apa yang membedakan Linear Bounded Automata (LBA) dari Mesin Turing standar?',
    options: [
      'LBA tidak memiliki head baca/tulis',
      'LBA hanya bisa membaca dari kiri ke kanan tanpa mundur',
      'Pita LBA dibatasi sepanjang input oleh penanda batas # dan $',
      'LBA hanya menerima bahasa Regular',
    ],
    correctIndex: 2,
    explanation: 'LBA adalah Mesin Turing yang pitanya dibatasi secara linear sesuai panjang input dengan end-marker kiri (#) dan kanan ($).',
  },
];
