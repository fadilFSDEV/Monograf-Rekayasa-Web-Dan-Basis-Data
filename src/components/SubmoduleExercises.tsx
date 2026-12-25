import { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  Eye,
  Lightbulb,
  Lock,
  Play,
  RotateCcw,
} from 'lucide-react';
import type {
  PhaseId,
  PracticeDifficulty,
  PracticeExercise,
  PracticeExerciseProgress,
} from '../types';
import { runPracticeExercise, type PracticeRunResult } from '../utils/codeSandbox';
import { CodeEditorBox } from './CodeEditorBox';

interface SubmoduleExercisesProps {
  phaseId?: PhaseId;
  submoduleCode: string;
  exercises: PracticeExercise[];
  savedExercises: Record<string, PracticeExerciseProgress>;
  onSaveExerciseProgress: (exerciseId: string, next: PracticeExerciseProgress) => void;
}

function maskConceptExpectedLine(line: string, index: number): string {
  const colonIdx = line.lastIndexOf(':');
  if (colonIdx > 0 && colonIdx < line.length - 1) {
    return `${line.slice(0, colonIdx)}: [isi jawabanmu]`;
  }
  return `Baris ${index + 1}: [isi jawabanmu]`;
}

const DIFFICULTY_META: Record<PracticeDifficulty, { label: string; className: string }> = {
  1: {
    label: 'Tingkat 1 · Dasar',
    className: 'border-app-success-border bg-app-success-soft text-app-success',
  },
  2: {
    label: 'Tingkat 2 · Menengah',
    className: 'border-app-accent/45 bg-app-accent-soft text-app-accent',
  },
  3: {
    label: 'Tingkat 3 · Tantangan',
    className: 'border-app-danger/45 bg-app-danger/10 text-app-danger',
  },
};

export function SubmoduleExercises({
  phaseId,
  submoduleCode,
  exercises,
  savedExercises,
  onSaveExerciseProgress,
}: SubmoduleExercisesProps) {
  const [activeId, setActiveId] = useState<string>(exercises[0]?.id ?? '');

  const activeExercise = exercises.find((item) => item.id === activeId) ?? exercises[0];
  const savedActive = activeExercise ? savedExercises[activeExercise.id] : undefined;

  const [code, setCode] = useState<string>(
    savedActive?.code || activeExercise?.starterCode || ''
  );
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<PracticeRunResult | null>(null);
  const [revealedHintsCount, setRevealedHintsCount] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [copiedSolution, setCopiedSolution] = useState(false);
  const runRequestIdRef = useRef(0);

  useEffect(() => {
    setActiveId(exercises[0]?.id ?? '');
  }, [submoduleCode, exercises]);

  useEffect(() => {
    runRequestIdRef.current += 1;
    if (!activeExercise) return;
    const saved = savedExercises[activeExercise.id];
    setCode(saved?.code || activeExercise.starterCode);
    setRunResult(null);
    setRevealedHintsCount(0);
    setShowSolution(false);
    setCopiedSolution(false);
    setIsRunning(false);
    // Hanya reset saat berpindah sub-modul atau latihan agar ketikan aktif tidak terhapus saat auto-save
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submoduleCode, activeExercise?.id]);

  if (!activeExercise) return null;

  const passedCount = exercises.filter((ex) => Boolean(savedExercises[ex.id]?.passed)).length;
  const scorePercent = Math.round((passedCount / exercises.length) * 100);
  const attempts = savedActive?.attempts ?? 0;
  const isPassed = Boolean(savedActive?.passed);
  const canRevealSolution = attempts >= 2 || isPassed;
  const remainingAttemptsForSolution = Math.max(0, 2 - attempts);
  const difficultyMeta = DIFFICULTY_META[activeExercise.difficulty];
  const isNonJsPhase = phaseId !== undefined && phaseId <= 4;
  const isTypeScriptExercise = activeExercise.language === 'typescript' || phaseId === 10;
  const isTypeScriptPhase =
    phaseId === 10 || exercises.every((ex) => ex.language === 'typescript');
  const isConceptFillBlank =
    activeExercise.hideExpectedOutput ??
    (isNonJsPhase || activeExercise.starterCode.includes('???'));
  const allConceptExercises =
    isNonJsPhase ||
    exercises.every((ex) => ex.hideExpectedOutput || ex.starterCode.includes('???'));

  const handleRun = async () => {
    if (isRunning) return;
    const requestId = ++runRequestIdRef.current;
    const targetExerciseId = activeExercise.id;
    const submittedCode = code;
    const baseAttempts = attempts;
    const basePassed = isPassed;

    setIsRunning(true);
    const result = await runPracticeExercise(
      submittedCode,
      activeExercise.expectedOutput,
      2000,
      activeExercise.alternativeExpectedOutputs,
      { stripTypeScript: isTypeScriptExercise }
    );
    if (runRequestIdRef.current !== requestId) {
      return;
    }

    setRunResult(result);
    setIsRunning(false);

    const nextAttempts = baseAttempts + 1;
    const nextPassed = basePassed || result.passed;
    onSaveExerciseProgress(targetExerciseId, {
      code: submittedCode,
      attempts: nextAttempts,
      passed: nextPassed,
      lastOutput: result.comparison.actualLines,
    });
  };

  const handleReset = () => {
    setCode(activeExercise.starterCode);
    setRunResult(null);
  };

  const handleRevealHint = () => {
    if (activeExercise.hints.length === 0) return;
    setRevealedHintsCount((prev) => (prev < activeExercise.hints.length ? prev + 1 : 0));
  };

  const hintButtonLabel =
    revealedHintsCount === 0
      ? 'Petunjuk'
      : revealedHintsCount < activeExercise.hints.length
        ? `Petunjuk berikutnya (${revealedHintsCount}/${activeExercise.hints.length})`
        : 'Sembunyikan petunjuk';

  const handleCopySolution = async () => {
    try {
      await navigator.clipboard.writeText(activeExercise.solution);
      setCopiedSolution(true);
      window.setTimeout(() => setCopiedSolution(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <section className="space-y-5 rounded-xl border border-app-border-strong bg-app-surface p-5">
      <div className="space-y-3 border-b border-app-border pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-app-ink">
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-app-border-strong bg-app-elevated text-app-brand">
              <Code2 className="h-3.5 w-3.5" strokeWidth={1.5} />
            </span>
            <span>Latihan Praktik · Sub-Modul {submoduleCode}</span>
          </div>
          <span className="font-mono text-xs font-semibold tabular-nums text-app-brand">
            {passedCount}/{exercises.length} selesai ({scorePercent}%)
          </span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-app-border-strong/50">
          <div
            className="h-full rounded-full bg-app-brand transition-all duration-300"
            style={{ width: `${scorePercent}%` }}
          />
        </div>
        <p className="text-xs leading-relaxed text-app-muted">
          {allConceptExercises ? (
            <>
              Ganti tanda <code className="font-mono text-app-brand">???</code> di dalam tanda
              kutip sesuai pemahaman materimu, lalu tekan{' '}
              <strong className="text-app-ink">Jalankan</strong> untuk memeriksa jawaban otomatis.
            </>
          ) : isTypeScriptPhase ? (
            <>
              Tulis kode TypeScript langsung di bawah lalu tekan{' '}
              <strong className="text-app-ink">Jalankan</strong>. Kode akan dijalankan di sandbox
              dan output <code className="font-mono text-app-brand">console.log</code> kamu
              dibandingkan otomatis dengan hasil yang diharapkan.
            </>
          ) : (
            <>
              Tulis kode JavaScript langsung di bawah lalu tekan{' '}
              <strong className="text-app-ink">Jalankan</strong>. Output{' '}
              <code className="font-mono text-app-brand">console.log</code> kamu dibandingkan
              otomatis dengan hasil yang diharapkan.
            </>
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {exercises.map((ex, idx) => {
          const exSaved = savedExercises[ex.id];
          const exPassed = Boolean(exSaved?.passed);
          const isActive = ex.id === activeExercise.id;
          const badge = DIFFICULTY_META[ex.difficulty];
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => setActiveId(ex.id)}
              className={`flex items-start gap-2.5 rounded-lg border p-3 text-left transition-colors ${
                isActive
                  ? 'border-app-brand bg-app-elevated/80'
                  : 'border-app-border bg-app-surface hover:bg-app-hover'
              }`}
            >
              <span className="mt-0.5 shrink-0">
                {exPassed ? (
                  <CheckCircle2 className="h-4 w-4 text-app-success" strokeWidth={1.5} />
                ) : (
                  <Circle className="h-4 w-4 text-app-border-strong" strokeWidth={1.5} />
                )}
              </span>
              <span className="min-w-0 flex-1 space-y-1">
                <span className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="font-mono text-[11px] font-semibold text-app-brand">
                    Latihan {idx + 1}
                  </span>
                  <span
                    className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                </span>
                <span className="block text-xs font-medium leading-snug text-app-ink">
                  {ex.title}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4 border-t border-app-border pt-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-app-ink">
              {activeExercise.title}
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className={`rounded border px-2 py-0.5 ${difficultyMeta.className}`}>
                {difficultyMeta.label}
              </span>
              <span className="text-app-muted">Percobaan: {attempts}x</span>
              {isPassed && (
                <span className="font-semibold text-app-success">LULUS</span>
              )}
            </div>
          </div>
        </div>

        <p className="whitespace-pre-line text-sm leading-relaxed text-app-body">
          {activeExercise.instruction}
        </p>

        <div className="rounded-md border border-app-border bg-app-elevated/55 p-3.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
            {isConceptFillBlank && !isPassed
              ? 'Pola Jawaban yang Diharapkan (Tersembunyi agar kamu berpikir sendiri)'
              : 'Output yang diharapkan'}
          </p>
          {isConceptFillBlank && !isPassed ? (
            <>
              <pre className="mt-2 overflow-x-auto rounded border border-app-code-border bg-app-code-bg px-3 py-2 font-mono text-xs leading-relaxed text-app-code-ink">
                <code>
                  {activeExercise.expectedOutput
                    .map((line, idx) => maskConceptExpectedLine(line, idx))
                    .join('\n')}
                </code>
              </pre>
              <p className="mt-2 text-[11px] text-app-muted">
                Isi semua tanda <code className="font-mono text-app-brand">???</code> di kotak
                latihan lalu klik <strong className="text-app-ink">Jalankan</strong>. Target:{' '}
                {activeExercise.expectedOutput.length} baris jawaban.
              </p>
            </>
          ) : (
            <pre className="mt-2 overflow-x-auto rounded border border-app-code-border bg-app-code-bg px-3 py-2 font-mono text-xs leading-relaxed text-app-code-ink">
              <code>{activeExercise.expectedOutput.join('\n')}</code>
            </pre>
          )}
        </div>

        <CodeEditorBox
          value={code}
          onChange={setCode}
          fileName={
            isConceptFillBlank
              ? `Latihan ${activeExercise.id}`
              : isTypeScriptExercise
                ? `${activeExercise.id}.ts`
                : `${activeExercise.id}.js`
          }
          subtitle={
            isConceptFillBlank
              ? 'Ganti ??? di dalam kutip · Ctrl+Enter = periksa'
              : 'Tab = indent · Ctrl+Enter = jalankan'
          }
          rows={10}
          onRunShortcut={handleRun}
        />

        {isTypeScriptExercise && (
          <p className="text-[11px] leading-relaxed text-app-muted">
            Catatan TypeScript: sandbox browser menjalankan logika kode untuk mengecek output;
            pengecekan error tipe penuh dilakukan lewat{' '}
            <code className="font-mono text-app-brand">npx tsc --noEmit</code> di laptop.
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRun}
              disabled={isRunning}
              className="inline-flex items-center gap-1.5 rounded-full bg-app-cta-bg px-4 py-2 text-xs font-semibold text-app-cta-ink transition-colors hover:bg-app-cta-hover disabled:opacity-60"
            >
              <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
              {isRunning ? 'Menjalankan...' : 'Jalankan'}
            </button>

            {activeExercise.hints.length > 0 && (
              <button
                type="button"
                onClick={handleRevealHint}
                className="inline-flex items-center gap-1.5 rounded-full border border-app-border-strong bg-app-surface px-3.5 py-2 text-xs font-medium text-app-body transition-colors hover:border-app-brand/45 hover:text-app-ink"
              >
                <Lightbulb className="h-3.5 w-3.5 text-app-brand" strokeWidth={1.5} />
                {hintButtonLabel}
              </button>
            )}

            <button
              type="button"
              onClick={() => canRevealSolution && setShowSolution((prev) => !prev)}
              disabled={!canRevealSolution}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                canRevealSolution
                  ? 'border-app-brand/45 bg-app-accent-soft text-app-brand hover:bg-app-hover'
                  : 'cursor-not-allowed border-app-border bg-app-elevated text-app-muted opacity-75'
              }`}
            >
              {canRevealSolution ? (
                <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
              ) : (
                <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
              )}
              {canRevealSolution
                ? showSolution
                  ? 'Sembunyikan solusi'
                  : 'Lihat solusi'
                : `Lihat solusi (coba ${remainingAttemptsForSolution}x lagi)`}
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-app-border bg-app-surface px-3 py-2 text-xs text-app-muted transition-colors hover:border-app-border-strong hover:text-app-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            Reset
          </button>
        </div>

        {!canRevealSolution && (
          <p className="text-[11px] text-app-muted">
            Tombol <strong className="text-app-ink">Lihat solusi</strong> akan terbuka otomatis
            setelah kamu mencoba menjalankan kode minimal 2 kali.
          </p>
        )}

        {revealedHintsCount > 0 && (
          <div className="rounded-md border border-app-accent/40 bg-app-accent-soft p-3.5 space-y-2 text-xs leading-relaxed">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-accent">
              Petunjuk ({revealedHintsCount}/{activeExercise.hints.length})
            </p>
            <ol className="list-decimal space-y-1.5 pl-4 text-app-body">
              {activeExercise.hints.slice(0, revealedHintsCount).map((hint, idx) => (
                <li key={idx}>{hint}</li>
              ))}
            </ol>
          </div>
        )}

        {runResult && (
          <div className="studio-enter overflow-hidden rounded-xl border border-app-code-border bg-app-code-bg font-mono text-xs text-app-code-ink">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-code-border bg-app-code-bar px-4 py-2.5 text-[11px] uppercase">
              <span className="tabular-nums text-app-code-muted">
                Console Output · {runResult.sandbox.durationMs} ms
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${
                  runResult.passed
                    ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300'
                    : !runResult.sandbox.ok
                      ? 'border-rose-400/35 bg-rose-400/10 text-rose-300'
                      : 'border-amber-300/35 bg-amber-300/10 text-amber-200'
                }`}
              >
                {runResult.passed
                  ? 'COCOK & LULUS'
                  : !runResult.sandbox.ok
                    ? 'ADA ERROR'
                    : 'OUTPUT BELUM COCOK'}
              </span>
            </div>
            <div className="space-y-3 p-4">

            {runResult.sandbox.errorMessage && (
              <div className="space-y-1.5">
                <p className="text-[#FCA5A5]">{runResult.sandbox.errorMessage}</p>
                {runResult.sandbox.beginnerTip && (
                  <p className="rounded bg-[#1E293B] p-2.5 text-[11px] leading-relaxed text-[#FDE68A]">
                    {runResult.sandbox.beginnerTip}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-1">
              <p className="text-[11px] uppercase text-app-code-muted">Output kamu</p>
              {runResult.sandbox.logs.length > 0 ? (
                runResult.sandbox.logs.map((entry, idx) => (
                  <p
                    key={idx}
                    className={
                      entry.level === 'error'
                        ? 'text-[#FCA5A5]'
                        : entry.level === 'warn'
                          ? 'text-[#FDE68A]'
                          : 'text-[#A7F3D0]'
                    }
                  >
                    &gt; {entry.text}
                  </p>
                ))
              ) : (
                <p className="text-[#9CA3AF]">(tidak ada output console.log)</p>
              )}
            </div>

            {runResult.sandbox.ok && !runResult.passed && (
              <div className="space-y-2 border-t border-app-code-border pt-3">
                {isConceptFillBlank ? (
                  (() => {
                    const totalExpected = runResult.comparison.expectedLines.length;
                    const matchedCount = runResult.comparison.expectedLines.filter(
                      (line, idx) => runResult.comparison.actualLines[idx] === line
                    ).length;
                    const firstWrongLine = (runResult.comparison.firstMismatchIndex ?? 0) + 1;
                    return (
                      <p className="text-[#FDE68A]">
                        {matchedCount} dari {totalExpected} baris sudah cocok. Periksa kembali
                        jawabanmu pada baris {firstWrongLine} (perhatikan ejaan &amp; huruf
                        besar/kecil, atau buka Petunjuk).
                      </p>
                    );
                  })()
                ) : (
                  <>
                    {runResult.comparison.mismatchSummary && (
                      <p className="text-[#FDE68A]">{runResult.comparison.mismatchSummary}</p>
                    )}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div className="rounded border border-app-code-border bg-[#0F172A] p-2.5">
                        <p className="text-[10px] uppercase text-app-code-muted">Output kamu</p>
                        <pre className="mt-1 whitespace-pre-wrap text-[11px] text-[#FCA5A5]">
                          {runResult.comparison.actualLines.length > 0
                            ? runResult.comparison.actualLines.join('\n')
                            : '(kosong)'}
                        </pre>
                      </div>
                      <div className="rounded border border-app-code-border bg-[#0F172A] p-2.5">
                        <p className="text-[10px] uppercase text-app-code-muted">Diharapkan</p>
                        <pre className="mt-1 whitespace-pre-wrap text-[11px] text-[#A7F3D0]">
                          {runResult.comparison.expectedLines.join('\n')}
                        </pre>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {runResult.passed && (
              <p className="text-emerald-300">
                Bagus! Seluruh baris output sudah cocok persis dengan target latihan.
              </p>
            )}
            </div>
          </div>
        )}

        {showSolution && canRevealSolution && (
          <div className="overflow-hidden rounded-xl border border-app-border">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-border bg-app-elevated/80 px-4 py-2 font-mono text-xs text-app-brand">
              <span>
                Contoh Solusi (
                {isConceptFillBlank
                  ? `Latihan ${activeExercise.id}`
                  : isTypeScriptExercise
                    ? `${activeExercise.id}.ts`
                    : `${activeExercise.id}.js`}
                )
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopySolution}
                  className="inline-flex items-center gap-1 rounded-full border border-app-border-strong bg-app-surface px-2.5 py-0.5 text-[11px] text-app-body transition-colors hover:border-app-brand/50 hover:text-app-brand"
                >
                  {copiedSolution ? (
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
                <button
                  type="button"
                  onClick={() => {
                    setCode(activeExercise.solution);
                    setRunResult(null);
                  }}
                  className="underline hover:text-app-accent"
                >
                  Salin ke Editor
                </button>
              </div>
            </div>
            <pre className="devdocs-scroll overflow-x-auto bg-app-code-bg p-4 font-mono text-xs leading-relaxed text-app-code-ink">
              <code>{activeExercise.solution}</code>
            </pre>
          </div>
        )}
      </div>
    </section>
  );
}
