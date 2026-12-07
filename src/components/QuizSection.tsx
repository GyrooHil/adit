import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/chomskyContent';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_VIEWPORT = { once: false, amount: 'some' } as const;

export function QuizSection() {
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    new Array(QUIZ_QUESTIONS.length).fill(null)
  );

  const score = answers.reduce<number>(
    (acc, chosen, idx) => (chosen === QUIZ_QUESTIONS[idx].correctIndex ? acc + 1 : acc),
    0
  );
  const hasAnyAnswer = answers.some((a) => a !== null);

  const handleSelectOption = (questionIndex: number, optionIndex: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[questionIndex] = optionIndex;
      return next;
    });
  };

  const handleResetQuiz = () => {
    setAnswers(new Array(QUIZ_QUESTIONS.length).fill(null));
  };

  return (
    <section id="kuis" className="max-w-7xl mx-auto px-4 lg:px-8 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto mb-8"
      >
        <span className="font-mono text-xs tracking-wide text-secondary">Evaluasi Pemahaman</span>
        <h2 className="font-headline text-3xl lg:text-4xl font-bold text-on-surface text-balance">
          Kuis Pemahaman CSG &amp; LBA
        </h2>
        <p className="font-body text-base leading-relaxed text-on-surface-variant">
          Uji pemahaman Anda mengenai aturan produksi peka-konteks dan batasan pita LBA.
        </p>

        <div className="flex items-center gap-3 pt-2">
          <AnimatePresence>
            {hasAnyAnswer && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.16 }}
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low border border-outline-variant text-xs font-bold text-on-surface-variant hover:text-on-surface hover:border-outline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ulangi Kuis</span>
              </motion.button>
            )}
          </AnimatePresence>
          <div className="bg-surface-container border border-outline-variant rounded-xl px-4 py-2 flex items-center gap-3">
            <span className="text-xs font-bold text-on-surface-variant">Skor Saat Ini</span>
            <motion.span
              key={score}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              className="font-mono text-base font-semibold text-primary tabular-nums"
            >
              {score} / {QUIZ_QUESTIONS.length}
            </motion.span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {QUIZ_QUESTIONS.map((item, qIdx) => {
          const chosen = answers[qIdx];
          const isAnswered = chosen !== null;
          const isCorrect = chosen === item.correctIndex;

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.5, delay: qIdx * 0.08, ease: EASE_OUT_EXPO }}
              className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-4 h-full hover:border-outline transition-colors duration-150"
            >
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-primary">Pertanyaan {item.id}</span>
                <h3 className="font-title text-base font-bold text-on-surface leading-snug">{item.question}</h3>
              </div>

              <div className="flex flex-col gap-2">
                {item.options.map((optText, optIdx) => {
                  let optionStyle =
                    'bg-surface-container-low border-outline-variant text-on-surface hover:border-primary';

                  if (isAnswered) {
                    if (optIdx === item.correctIndex) {
                      optionStyle = 'bg-surface-container-high border-success text-success font-bold';
                    } else if (optIdx === chosen) {
                      optionStyle = 'bg-error-container border-error text-on-error-container';
                    } else {
                      optionStyle = 'bg-surface-container-low border-outline-variant text-on-surface-variant opacity-60';
                    }
                  }

                  return (
                    <motion.button
                      key={optText}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      aria-pressed={chosen === optIdx}
                      className={`text-left px-4 py-2.5 rounded-xl border font-body text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary ${optionStyle}`}
                    >
                      {optText}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className={`bg-surface-container-lowest border rounded-xl p-3 text-sm flex items-start gap-2 ${
                      isCorrect ? 'border-success text-success' : 'border-error text-error'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>
                      <strong>{isCorrect ? 'Tepat! ' : 'Belum tepat. '}</strong>
                      {item.explanation}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
