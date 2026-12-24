import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, RotateCcw } from 'lucide-react';
import type { PhaseModule, PhaseProgress } from '../types';
import { SCORE_WEIGHTS } from '../utils/storage';

interface QuizWorkspaceProps {
  phase: PhaseModule;
  progress: PhaseProgress;
  hasNextPhase: boolean;
  onSubmitQuiz: (score: number, answers: Record<string, number>) => void;
  onUpdateNotes: (notes: string) => void;
  onGoNextPhase: () => void;
}

export function QuizWorkspace({
  phase,
  progress,
  hasNextPhase,
  onSubmitQuiz,
  onUpdateNotes,
  onGoNextPhase,
}: QuizWorkspaceProps) {
  const [selected, setSelected] = useState<Record<string, number>>(progress.quiz.lastAnswers);
  const [submitted, setSubmitted] = useState<boolean>(progress.quiz.completed);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopySnippet = async (id: string, snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  useEffect(() => {
    setSelected(progress.quiz.lastAnswers);
    setSubmitted(progress.quiz.completed);
  }, [phase.id, progress.quiz.completed, progress.quiz.lastAnswers]);

  const totalQuestions = phase.quiz.length;
  const answeredCount = Object.keys(selected).length;
  const correctCount = phase.quiz.filter((q) => selected[q.id] === q.correctIndex).length;
  const currentScore =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const handleSubmit = () => {
    setSubmitted(true);
    onSubmitQuiz(currentScore, selected);
  };

  const handleRetake = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-12">
      <section className="max-w-3xl space-y-6">
        <div className="border-b border-app-border pb-5">
          <p className="font-mono text-xs uppercase tracking-wider text-app-accent">
            Kuis Diagnostik · Bobot {SCORE_WEIGHTS.quiz} Poin
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-app-ink">
            Evaluasi Pemahaman Sistem Fase {String(phase.id).padStart(2, '0')}
          </h2>
          <p className="mt-1 text-sm text-app-muted">
            Jawab seluruh {totalQuestions} skenario produksi di bawah ini. Setiap jawaban langsung dilengkapi pembahasan teknis mendalam.
          </p>
        </div>

        {submitted && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-app-brand/35 bg-app-brand/[0.07] px-5 py-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-app-muted">
                Hasil Evaluasi Terakhir · Skor Terbaik: {Math.max(progress.quiz.bestScore, currentScore)}%
              </p>
              <p className="mt-1 text-xl font-bold text-app-brand">
                {correctCount} dari {totalQuestions} Benar ({currentScore}%)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-1.5 rounded-md border border-app-border bg-app-surface px-3 py-2 text-xs font-medium text-app-body hover:bg-app-hover"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                Ulangi Kuis
              </button>
              {hasNextPhase && (
                <button
                  type="button"
                  onClick={onGoNextPhase}
                  className="inline-flex items-center gap-1.5 rounded-full bg-app-cta-bg px-4 py-2 text-xs font-semibold text-app-cta-ink transition-colors hover:bg-app-cta-hover"
                >
                  Lanjut Fase Berikutnya
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              )}
            </div>
          </div>
        )}

        <div className="divide-y divide-app-border">
          {phase.quiz.map((q, qIdx) => {
            const chosen = selected[q.id];
            return (
              <div key={q.id} className="py-6 first:pt-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-app-accent">
                    {String(qIdx + 1).padStart(2, '0')}.
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-app-ink">{q.question}</p>
                </div>

                {q.codeSnippet && (
                  <div className="mt-3 overflow-hidden rounded-xl border border-app-code-border bg-app-code-bg">
                    <div className="flex items-center justify-end border-b border-app-code-border bg-app-code-bar px-3 py-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopySnippet(q.id, q.codeSnippet ?? '')}
                        className="inline-flex items-center gap-1 rounded-full border border-app-code-border px-2.5 py-0.5 font-mono text-[10.5px] text-app-code-muted transition-colors hover:border-app-brand/50 hover:text-app-brand"
                      >
                        {copiedId === q.id ? (
                          <>
                            <Check className="h-3 w-3 text-app-success" strokeWidth={1.5} />
                            Tersalin
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" strokeWidth={1.5} />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="devdocs-scroll overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-app-code-ink">
                      <code>{q.codeSnippet}</code>
                    </pre>
                  </div>
                )}

                <div className="mt-4 space-y-2 pl-7">
                  {q.options.map((opt, oIdx) => {
                    const isPicked = chosen === oIdx;
                    const isRight = q.correctIndex === oIdx;
                    let optionClass =
                      'border-app-border bg-app-surface text-app-body hover:border-app-brand';

                    if (submitted) {
                      if (isRight) {
                        optionClass = 'border-app-success-border bg-app-success-soft font-medium text-app-success';
                      } else if (isPicked && !isRight) {
                        optionClass = 'border-app-danger-border bg-app-danger-soft text-app-danger';
                      } else {
                        optionClass = 'border-app-border bg-app-surface text-app-muted';
                      }
                    } else if (isPicked) {
                      optionClass = 'border-app-brand bg-app-elevated font-medium text-app-brand';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setSelected((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`flex w-full items-start gap-3 rounded-md border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${optionClass}`}
                      >
                        <span className="font-mono font-semibold">
                          {String.fromCharCode(65 + oIdx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {submitted && isRight && (
                          <span className="font-mono text-[10px] font-semibold uppercase">Benar</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-3 ml-7 rounded-md border border-app-border bg-app-elevated p-3.5 text-xs leading-relaxed text-app-body">
                    <span className="font-mono text-[11px] font-semibold uppercase text-app-brand">
                      Pembahasan:{' '}
                    </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!submitted && (
          <div className="flex items-center justify-between border-t border-app-border pt-5">
            <span className="font-mono text-xs text-app-muted">
              Terjawab: {answeredCount} / {totalQuestions}
            </span>
            <button
              type="button"
              disabled={answeredCount < totalQuestions}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-full bg-app-cta-bg px-5 py-2.5 text-xs font-semibold text-app-cta-ink transition-colors hover:bg-app-cta-hover disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
              Kirim &amp; Nilai Kuis
            </button>
          </div>
        )}
      </section>

      <section className="max-w-3xl border-t-2 border-app-rule pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-app-accent">
              Catatan Belajar Pribadi · Fase {String(phase.id).padStart(2, '0')}
            </p>
            <h3 className="mt-1 text-xl font-bold tracking-tight text-app-ink">
              Ringkasan & Pertanyaan Lanjutan Anda
            </h3>
          </div>
          <span className="font-mono text-[11px] text-app-muted">
            Tersimpan otomatis di browser ({progress.notes.length} karakter)
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-app-muted">
          Tulis rangkuman dengan bahasa Anda sendiri, tempel penjelasan tambahan dari sesi belajar lain, atau catat konsep yang ingin Anda ulang lagi nanti.
        </p>
        <textarea
          value={progress.notes}
          onChange={(e) => onUpdateNotes(e.target.value)}
          rows={6}
          placeholder={`Contoh catatan Fase ${String(phase.id).padStart(2, '0')}: poin penting yang baru saya pahami hari ini...`}
          className="mt-3 block w-full rounded-md border border-app-border-strong bg-app-elevated p-3.5 text-sm leading-relaxed text-app-ink outline-none focus:border-app-brand focus:bg-app-surface"
        />
      </section>
    </div>
  );
}
