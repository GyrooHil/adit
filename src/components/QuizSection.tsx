import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/chomskyContent';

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
    <section id="kuis" className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-headline text-2xl lg:text-4xl font-bold text-on-surface text-balance">
            Kuis Pemahaman CSG &amp; LBA
          </h2>
          <p className="font-body text-base leading-relaxed text-on-surface-variant">
            Uji pemahaman Anda mengenai aturan produksi peka-konteks dan batasan pita LBA.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {hasAnyAnswer && (
            <button
              type="button"
              onClick={handleResetQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface-container-low border border-outline-variant text-xs font-bold text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ulangi Kuis</span>
            </button>
          )}
          <div className="bg-surface-container border border-outline-variant rounded px-4 py-2 flex items-center gap-3">
            <span className="text-xs font-bold text-on-surface-variant">Skor Saat Ini</span>
            <span className="font-mono text-lg font-semibold text-primary tabular-nums">
              {score} / {QUIZ_QUESTIONS.length}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {QUIZ_QUESTIONS.map((item, qIdx) => {
          const chosen = answers[qIdx];
          const isAnswered = chosen !== null;
          const isCorrect = chosen === item.correctIndex;

          return (
            <article
              key={item.id}
              className="bg-surface-container border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 h-full"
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
                    <button
                      key={optText}
                      type="button"
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      aria-pressed={chosen === optIdx}
                      className={`text-left px-4 py-2.5 rounded border font-body text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary ${optionStyle}`}
                    >
                      {optText}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`bg-surface-container-lowest border rounded p-3 text-sm flex items-start gap-2 ${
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
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
