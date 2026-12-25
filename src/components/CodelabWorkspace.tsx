import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import type { PhaseModule, PhaseProgress } from '../types';
import {
  diagnoseChallengeMismatch,
  evaluateScratchRule,
  isRunnableJsFile,
  normalizeChallengeToken,
  runJavaScriptInSandbox,
  stripCommentsForRubric,
  type SandboxRunResult,
} from '../utils/codeSandbox';
import { CodeEditorBox } from './CodeEditorBox';

interface CodelabWorkspaceProps {
  mode: 'challenge' | 'scratch';
  phase: PhaseModule;
  progress: PhaseProgress;
  onSaveChallenge: (answers: Record<string, string>, score: number, passed: boolean) => void;
  onSaveScratch: (code: string, score: number, passed: boolean) => void;
  onNextStep: () => void;
}

export function CodelabWorkspace({
  mode,
  phase,
  progress,
  onSaveChallenge,
  onSaveScratch,
  onNextStep,
}: CodelabWorkspaceProps) {
  const [answers, setAnswers] = useState<Record<string, string>>(progress.challenge.answers);
  const [checkedChallenge, setCheckedChallenge] = useState(progress.challenge.passed);
  const [showHints, setShowHints] = useState(false);

  const [scratchCode, setScratchCode] = useState<string>(
    progress.scratch.code || phase.scratchMission.starterCode
  );
  const [checkedScratch, setCheckedScratch] = useState(progress.scratch.passed);
  const [showSolution, setShowSolution] = useState(false);
  const [copiedSolution, setCopiedSolution] = useState(false);
  const [activeStepNumber, setActiveStepNumber] = useState<number>(1);
  const [revealedTipSteps, setRevealedTipSteps] = useState<Record<number, boolean>>({});
  const [sandboxResult, setSandboxResult] = useState<SandboxRunResult | null>(null);
  const [isRunningSandbox, setIsRunningSandbox] = useState(false);

  const canRunInSandbox =
    phase.scratchMission.runnableInSandbox ?? isRunnableJsFile(phase.scratchMission.fileName);

  useEffect(() => {
    setAnswers(progress.challenge.answers);
    setCheckedChallenge(progress.challenge.passed);
    setShowHints(false);
    setScratchCode(progress.scratch.code || phase.scratchMission.starterCode);
    setCheckedScratch(progress.scratch.passed);
    setShowSolution(false);
    setActiveStepNumber(1);
    setRevealedTipSteps({});
    setSandboxResult(null);
    setIsRunningSandbox(false);
  }, [
    phase.id,
    phase.scratchMission.starterCode,
    progress.challenge.answers,
    progress.challenge.passed,
    progress.scratch.code,
    progress.scratch.passed,
  ]);

  // Challenge evaluation
  const blankIds = Object.keys(phase.challenge.blanks);
  const blankResults = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const id of blankIds) {
      const userVal = normalizeChallengeToken(answers[id] ?? '');
      const accepted = phase.challenge.blanks[id].acceptedAnswers.map(normalizeChallengeToken);
      map[id] = userVal.length > 0 && accepted.includes(userVal);
    }
    return map;
  }, [answers, blankIds, phase.challenge.blanks]);

  const blankDiagnostics = useMemo(() => {
    const map: Record<string, string | null> = {};
    for (const id of blankIds) {
      if (blankResults[id]) {
        map[id] = null;
      } else {
        map[id] = diagnoseChallengeMismatch(
          answers[id] ?? '',
          phase.challenge.blanks[id].acceptedAnswers
        );
      }
    }
    return map;
  }, [answers, blankIds, blankResults, phase.challenge.blanks]);

  const challengeCorrectCount = blankIds.filter((id) => blankResults[id]).length;
  const challengeScore =
    blankIds.length > 0 ? Math.round((challengeCorrectCount / blankIds.length) * 100) : 100;

  const handleVerifyChallenge = () => {
    setCheckedChallenge(true);
    onSaveChallenge(answers, challengeScore, challengeScore === 100);
  };

  const handleResetChallenge = () => {
    setAnswers({});
    setCheckedChallenge(false);
    onSaveChallenge({}, 0, false);
  };

  // Scratch evaluation (abaikan komentar sesuai jenis file agar komentar tidak menipu rubrik)
  const scratchRubricResults = useMemo(() => {
    const codeWithoutComments = stripCommentsForRubric(
      scratchCode,
      phase.scratchMission.fileName
    ).toLowerCase();
    return phase.scratchMission.rules.map((rule) => {
      const matched = evaluateScratchRule(codeWithoutComments, rule);
      return { ...rule, matched };
    });
  }, [scratchCode, phase.scratchMission.fileName, phase.scratchMission.rules]);

  const ruleMatchedMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const rule of scratchRubricResults) {
      map[rule.id] = rule.matched;
    }
    return map;
  }, [scratchRubricResults]);

  const scratchMatchedCount = scratchRubricResults.filter((r) => r.matched).length;
  const scratchScore =
    scratchRubricResults.length > 0
      ? Math.round((scratchMatchedCount / scratchRubricResults.length) * 100)
      : 100;

  const handleVerifyScratch = () => {
    setCheckedScratch(true);
    onSaveScratch(scratchCode, scratchScore, scratchScore >= 80);
  };

  const handleResetScratch = () => {
    setScratchCode(phase.scratchMission.starterCode);
    setCheckedScratch(false);
    setSandboxResult(null);
    onSaveScratch(phase.scratchMission.starterCode, 0, false);
  };

  const handleRunSandbox = async () => {
    setIsRunningSandbox(true);
    const result = await runJavaScriptInSandbox(scratchCode);
    setSandboxResult(result);
    setIsRunningSandbox(false);
  };

  const handleCopySolution = async () => {
    try {
      await navigator.clipboard.writeText(phase.scratchMission.solutionCode);
      setCopiedSolution(true);
      window.setTimeout(() => setCopiedSolution(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  if (mode === 'challenge') {
    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-app-border pb-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-app-accent">
              Tantangan Kode · Bobot 15 Poin
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-app-ink">
              {phase.challenge.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-app-muted">
              {phase.challenge.context}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHints((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-md border border-app-border bg-app-surface px-3 py-1.5 text-xs font-medium text-app-body hover:bg-app-hover"
            >
              <Lightbulb className="h-3.5 w-3.5 text-app-brand" strokeWidth={1.5} />
              {showHints ? 'Tutup Petunjuk' : 'Lihat Petunjuk'}
            </button>
            <button
              type="button"
              onClick={handleResetChallenge}
              className="inline-flex items-center gap-1.5 rounded-md border border-app-border bg-app-surface px-3 py-1.5 text-xs text-app-muted hover:bg-app-hover"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              Reset
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-app-code-border">
          <div className="flex items-center justify-between border-b border-app-code-border bg-app-code-bar px-2 pt-1.5 font-mono text-xs text-app-code-ink">
            <span className="-mb-px rounded-t-md border-b-2 border-sky-300 bg-app-code-bg px-3 py-1.5 text-[11.5px] font-medium text-slate-100">
              {phase.challenge.fileName}
            </span>
            <span className="mb-1 mr-2 uppercase text-[10.5px] text-app-code-muted">
              {phase.challenge.language}
            </span>
          </div>
          <div className="overflow-x-auto bg-app-code-bg p-4 font-mono text-xs leading-7 text-app-code-ink">
            {phase.challenge.lines.map((line) => (
              <div key={line.lineNumber} className="flex items-baseline whitespace-pre">
                <span className="mr-4 inline-block w-6 select-none text-right text-app-muted">
                  {line.lineNumber}
                </span>
                <div className="flex flex-wrap items-center">
                  {line.parts.map((part, idx) => {
                    if (part.type === 'text') {
                      return <span key={idx}>{part.value}</span>;
                    }
                    const blank = phase.challenge.blanks[part.blankId];
                    const value = answers[part.blankId] ?? '';
                    const isCorrect = blankResults[part.blankId];
                    return (
                      <input
                        key={part.blankId}
                        type="text"
                        value={value}
                        placeholder={blank.placeholder}
                        onChange={(e) => {
                          setAnswers((prev) => ({ ...prev, [part.blankId]: e.target.value }));
                          if (checkedChallenge) setCheckedChallenge(false);
                        }}
                        style={{ width: `${blank.widthCh ?? 12}ch` }}
                        className={`mx-0.5 rounded border px-1.5 py-0.5 font-mono text-xs outline-none transition-colors ${
                          checkedChallenge
                            ? isCorrect
                              ? 'border-[#10B981] bg-[#064E3B] text-[#A7F3D0]'
                              : 'border-[#EF4444] bg-[#7F1D1D] text-[#FECACA]'
                            : 'border-app-code-border bg-app-code-bar text-app-code-ink focus:border-app-code-accent'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {showHints && (
          <div className="rounded-md border border-app-border bg-app-elevated p-4">
            <p className="font-mono text-xs uppercase tracking-wider text-app-accent">
              Petunjuk Pengisian Bagian Kosong
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-app-body">
              {blankIds.map((id, idx) => (
                <li key={id}>
                  <span className="font-mono font-semibold text-app-brand">
                    Kotak {idx + 1} ({phase.challenge.blanks[id].placeholder}):
                  </span>{' '}
                  {phase.challenge.blanks[id].hint}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleVerifyChallenge}
            className="inline-flex items-center gap-2 rounded-full bg-app-cta-bg px-5 py-2 text-xs font-semibold text-app-cta-ink transition-colors hover:bg-app-cta-hover"
          >
            <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
            Periksa &amp; Jalankan Verifikasi
          </button>

          {checkedChallenge && (
            <div className="flex items-center gap-4">
              <span
                className={`font-mono text-xs font-semibold ${
                  challengeScore === 100 ? 'text-app-success' : 'text-app-accent'
                }`}
              >
                Hasil: {challengeCorrectCount}/{blankIds.length} benar ({challengeScore}%)
              </span>
              <button
                type="button"
                onClick={onNextStep}
                className="inline-flex items-center gap-1.5 rounded-md border border-app-brand px-3 py-1.5 text-xs font-medium text-app-brand hover:bg-app-hover"
              >
                Lanjut ke Misi Buat Dari Nol
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>

        {checkedChallenge && (
          <div className="rounded-md border border-app-code-border bg-app-code-bg p-4 font-mono text-xs text-app-code-ink">
            <p className="border-b border-app-code-border pb-2 text-[11px] uppercase text-app-code-muted">
              Terminal Verifikasi
            </p>
            {challengeScore === 100 ? (
              <div className="mt-2 space-y-1 text-[#A7F3D0]">
                {phase.challenge.expectedOutput.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            ) : (
              <div className="mt-2 space-y-2 text-[#FCA5A5]">
                <p>
                  Masih ada {blankIds.length - challengeCorrectCount} isian yang perlu diperbaiki
                  (ditandai merah pada editor di atas):
                </p>
                <ul className="space-y-1 text-[11px] text-[#FDE68A]">
                  {blankIds
                    .filter((id) => !blankResults[id])
                    .map((id) => {
                      const idx = blankIds.indexOf(id) + 1;
                      const tip = blankDiagnostics[id];
                      return (
                        <li key={id}>
                          • Kotak {idx} ({phase.challenge.blanks[id].placeholder}):{' '}
                          {tip ?? 'Periksa kembali sintaks pada bagian ini.'}
                        </li>
                      );
                    })}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  const guidedSteps = phase.scratchMission.guidedSteps ?? [];
  const completedStepsCount = guidedSteps.filter((step) =>
    step.ruleIds.every((rid) => ruleMatchedMap[rid])
  ).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-app-border pb-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-app-accent">
            {phase.scratchMission.milestoneName} · Bobot 20 Poin
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-app-ink">
            {phase.scratchMission.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-app-muted">
            {phase.scratchMission.scenario}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSolution((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-md border border-app-border bg-app-surface px-3 py-1.5 text-xs font-medium text-app-body hover:bg-app-hover"
          >
            <Eye className="h-3.5 w-3.5 text-app-brand" strokeWidth={1.5} />
            {showSolution ? 'Sembunyikan Referensi' : 'Bandingkan Solusi Referensi'}
          </button>
          <button
            type="button"
            onClick={handleResetScratch}
            className="inline-flex items-center gap-1.5 rounded-md border border-app-border bg-app-surface px-3 py-1.5 text-xs text-app-muted hover:bg-app-hover"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            Reset Starter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          {guidedSteps.length > 0 && (
            <div className="rounded-md border border-app-border bg-app-elevated p-4">
              <div className="flex items-center justify-between border-b border-app-border pb-2.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
                  Panduan Membangun Bertahap
                </p>
                <span className="font-mono text-xs font-semibold text-app-brand">
                  {completedStepsCount}/{guidedSteps.length} Langkah
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {guidedSteps.map((step) => {
                  const isStepDone =
                    step.ruleIds.length > 0 && step.ruleIds.every((rid) => ruleMatchedMap[rid]);
                  const isExpanded = activeStepNumber === step.stepNumber;
                  const isTipShown = Boolean(revealedTipSteps[step.stepNumber]);

                  return (
                    <div
                      key={step.stepNumber}
                      className={`rounded-md border bg-app-surface transition-colors ${
                        isExpanded ? 'border-app-brand' : 'border-app-border'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStepNumber(isExpanded ? -1 : step.stepNumber)
                        }
                        className="flex w-full items-start justify-between gap-3 px-3.5 py-2.5 text-left"
                      >
                        <div>
                          <div className="flex items-center gap-2 font-mono text-[11px]">
                            <span className="font-semibold text-app-brand">
                              Langkah {step.stepNumber}
                            </span>
                            <span
                              className={
                                isStepDone
                                  ? 'font-semibold text-app-success'
                                  : 'text-app-muted'
                              }
                            >
                              {isStepDone ? 'TERPENUHI' : 'BELUM'}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs font-semibold text-app-ink">
                            {step.title}
                          </p>
                        </div>
                        <span className="mt-0.5 shrink-0 text-app-muted">
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="space-y-3 border-t border-app-border px-3.5 py-3 text-xs leading-relaxed">
                          <p className="text-app-body">{step.instruction}</p>
                          <p className="rounded bg-app-elevated p-2.5 text-app-muted">
                            <span className="font-mono text-[11px] font-semibold uppercase text-app-brand">
                              Mengapa Penting:{' '}
                            </span>
                            {step.whyItMatters}
                          </p>

                          <div>
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedTipSteps((prev) => ({
                                  ...prev,
                                  [step.stepNumber]: !prev[step.stepNumber],
                                }))
                              }
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-app-accent underline hover:text-app-accent"
                            >
                              <Lightbulb className="h-3.5 w-3.5" />
                              {isTipShown ? 'Sembunyikan Petunjuk Sintaks' : 'Lihat Petunjuk Sintaks'}
                            </button>
                            {isTipShown && (
                              <pre className="mt-2 overflow-x-auto rounded bg-app-code-bg p-2.5 font-mono text-[11px] leading-relaxed text-app-code-accent">
                                <code>{step.syntaxTip}</code>
                              </pre>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="rounded-md border border-app-border bg-app-surface p-4">
            <div className="flex items-center justify-between border-b border-app-border pb-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
                Audit Rubrik Arsitektur (Live)
              </p>
              <span className="font-mono text-xs font-semibold text-app-brand">
                {scratchMatchedCount}/{scratchRubricResults.length} ({scratchScore}%)
              </span>
            </div>
            <ul className="mt-3 divide-y divide-app-border text-xs">
              {scratchRubricResults.map((rule) => (
                <li key={rule.id} className="flex items-start justify-between gap-3 py-2">
                  <span className={rule.matched ? 'text-app-ink' : 'text-app-muted'}>
                    {rule.label}
                  </span>
                  <span
                    className={`shrink-0 font-mono text-[11px] font-semibold ${
                      rule.matched ? 'text-app-success' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {rule.matched ? 'TERPENUHI' : 'BELUM'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <CodeEditorBox
            value={scratchCode}
            onChange={(nextVal) => {
              setScratchCode(nextVal);
              if (checkedScratch) setCheckedScratch(false);
            }}
            fileName={phase.scratchMission.fileName}
            subtitle={
              canRunInSandbox
                ? 'Tab = indent · Ctrl+Enter = jalankan sandbox'
                : 'Tab = indent · ikuti langkah panduan di kiri'
            }
            onRunShortcut={canRunInSandbox ? handleRunSandbox : undefined}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {canRunInSandbox && (
                <button
                  type="button"
                  onClick={handleRunSandbox}
                  disabled={isRunningSandbox}
                  className="inline-flex items-center gap-2 rounded-md border border-app-accent bg-app-surface px-3.5 py-2 text-xs font-medium text-app-accent hover:bg-app-hover disabled:opacity-60"
                >
                  <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} />
                  {isRunningSandbox ? 'Menjalankan...' : 'Jalankan di Sandbox'}
                </button>
              )}
              <button
                type="button"
                onClick={handleVerifyScratch}
                className="inline-flex items-center gap-2 rounded-full bg-app-cta-bg px-5 py-2 text-xs font-semibold text-app-cta-ink transition-colors hover:bg-app-cta-hover"
              >
                <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                Simpan &amp; Evaluasi Milestone
              </button>
            </div>
            <button
              type="button"
              onClick={onNextStep}
              className="inline-flex items-center gap-1.5 rounded-md border border-app-brand px-3 py-2 text-xs font-medium text-app-brand hover:bg-app-hover"
            >
              Lanjut ke Praktik di Laptop
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>

          {sandboxResult && (
            <div className="rounded-md border border-app-code-border bg-app-code-bg p-4 font-mono text-xs text-app-code-ink">
              <div className="flex items-center justify-between border-b border-app-code-border pb-2 text-[11px] uppercase text-app-code-muted">
                <span>Console Sandbox Browser ({sandboxResult.durationMs} ms)</span>
                <span className={sandboxResult.ok ? 'text-[#34D399]' : 'text-[#F87171]'}>
                  {sandboxResult.ok ? 'EKSEKUSI SUKSES' : 'ADA ERROR'}
                </span>
              </div>

              {sandboxResult.logs.length > 0 && (
                <div className="mt-2.5 space-y-1">
                  {sandboxResult.logs.map((entry, idx) => (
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
                  ))}
                </div>
              )}

              {sandboxResult.ok && sandboxResult.logs.length === 0 && (
                <p className="mt-2.5 text-[#9CA3AF]">
                  Kode berjalan tanpa error. Tambahkan <code>console.log(...)</code> bila ingin
                  melihat nilai output di sini.
                </p>
              )}

              {sandboxResult.errorMessage && (
                <div className="mt-2.5 space-y-1.5">
                  <p className="text-[#FCA5A5]">{sandboxResult.errorMessage}</p>
                  {sandboxResult.beginnerTip && (
                    <p className="rounded bg-[#1E293B] p-2 text-[11px] text-[#FDE68A]">
                      {sandboxResult.beginnerTip}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {checkedScratch && (
            <div className="rounded-md border border-app-code-border bg-app-code-bg p-4 font-mono text-xs text-app-code-ink">
              <p className="border-b border-app-code-border pb-2 text-[11px] uppercase text-app-code-muted">
                Laporan Evaluasi Milestone · Skor {scratchScore}%
              </p>
              {scratchScore >= 80 ? (
                <div className="mt-2 space-y-1 text-[#A7F3D0]">
                  {phase.scratchMission.expectedOutput.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-[#FDE68A]">
                  Tersimpan sementara ({scratchScore}%). Penuhi minimal 80% kriteria rubrik di
                  sebelah kiri untuk meluluskan milestone ini.
                </p>
              )}
            </div>
          )}

          {showSolution && (
            <div className="overflow-hidden rounded-xl border border-app-border">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-border bg-app-elevated/80 px-4 py-2 font-mono text-xs text-app-brand">
                <span>Contoh Solusi Referensi ({phase.scratchMission.fileName})</span>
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
                      setScratchCode(phase.scratchMission.solutionCode);
                      setCheckedScratch(false);
                    }}
                    className="underline hover:text-app-accent"
                  >
                    Salin ke Editor
                  </button>
                </div>
              </div>
              <pre className="devdocs-scroll overflow-x-auto bg-app-code-bg p-4 font-mono text-xs leading-relaxed text-app-code-ink">
                <code>{phase.scratchMission.solutionCode}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
