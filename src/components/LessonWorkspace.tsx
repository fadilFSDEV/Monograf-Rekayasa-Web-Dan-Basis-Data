import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Check,
  Compass,
  Cpu,
  HelpCircle,
  Layers,
  Lightbulb,
  ListChecks,
  Terminal,
} from 'lucide-react';
import { BEGINNER_SUBMODULE_GUIDES } from '../data/beginnerGuides';
import { getSubmoduleById } from '../data/curriculum';
import { PHASE_ARCHITECTURE_GUIDES } from '../data/phaseArchitectureGuides';
import type { PhaseModule, PhaseProgress, PracticeExerciseProgress } from '../types';
import { SCORE_WEIGHTS } from '../utils/storage';
import { CodeDissector } from './CodeDissector';
import { PhaseSimulatorHost } from './simulators/PhaseSimulatorHost';
import { SubmoduleExercises } from './SubmoduleExercises';

interface LessonWorkspaceProps {
  phase: PhaseModule;
  progress: PhaseProgress;
  activeSubmoduleId: string;
  onSelectSubmodule: (submoduleId: string) => void;
  onToggleSubmoduleComplete: (submoduleId: string) => void;
  onSimulatorInteract: () => void;
  onSaveExerciseProgress: (exerciseId: string, next: PracticeExerciseProgress) => void;
  onGoToChallenge: () => void;
}

export function LessonWorkspace({
  phase,
  progress,
  activeSubmoduleId,
  onSelectSubmodule,
  onToggleSubmoduleComplete,
  onSimulatorInteract,
  onSaveExerciseProgress,
  onGoToChallenge,
}: LessonWorkspaceProps) {
  const [forceShowSimulator, setForceShowSimulator] = useState(false);
  const [microChoice, setMicroChoice] = useState<'fix' | 'mistake' | null>(null);

  const activeSub = getSubmoduleById(phase, activeSubmoduleId);
  const currentIndex = phase.submodules.findIndex((s) => s.id === activeSub.id);
  const prevSub = currentIndex > 0 ? phase.submodules[currentIndex - 1] : null;
  const nextSub =
    currentIndex < phase.submodules.length - 1 ? phase.submodules[currentIndex + 1] : null;

  const completedSet = new Set(progress.completedSubmodules);
  const isCurrentDone = completedSet.has(activeSub.id);
  const completedCount = phase.submodules.filter((s) => completedSet.has(s.id)).length;
  const totalSubs = phase.submodules.length;
  const hasSimulator = Boolean(phase.simulatorId);
  const showSimulatorHere =
    hasSimulator && (Boolean(activeSub.includeSimulator) || forceShowSimulator);
  const phaseGuide = PHASE_ARCHITECTURE_GUIDES[phase.id];
  const subBlueprint = activeSub.architectureBlueprint;
  const beginnerGuide = activeSub.beginnerGuide ?? BEGINNER_SUBMODULE_GUIDES[activeSub.id];

  useEffect(() => {
    setForceShowSimulator(false);
    setMicroChoice(null);
  }, [phase.id, activeSub.id]);

  const primaryPitfall = activeSub.pitfalls?.[0];
  const fixFirst =
    activeSub.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 2 === 0;

  const handleSelectAndScroll = (subId: string) => {
    onSelectSubmodule(subId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-7">
      {phaseGuide && (
        <details className="group rounded-xl border border-app-border bg-app-surface/75 px-5 py-3.5 text-xs">
          <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-semibold text-app-ink">
              <Layers className="h-3.5 w-3.5 text-app-brand" strokeWidth={1.5} />
              Gambaran singkat F{String(phase.id).padStart(2, '0')} &amp; target belajar (
              {phase.objectives.length} poin)
            </span>
            <span className="font-mono text-[11px] text-app-muted group-open:text-app-brand">
              Dibaca {completedCount}/{totalSubs} · klik untuk buka/tutup
            </span>
          </summary>

          <div className="mt-4 space-y-4 border-t border-app-border pt-4">
            <div className="devdocs-scroll overflow-x-auto rounded-lg border border-app-border bg-app-code-bg/80 px-3.5 py-2 font-mono text-xs text-app-brand">
              {phaseGuide.flowSummary}
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-app-border bg-app-elevated/45 p-3.5 leading-relaxed">
                <p className="font-semibold text-app-ink">Yang dibuat di fase ini</p>
                <p className="mt-1 text-app-body">{phaseGuide.whatWeBuild}</p>
              </div>
              <div className="rounded-lg border border-app-brand/25 bg-app-brand/[0.06] p-3.5 leading-relaxed">
                <p className="font-semibold text-app-ink">Kenapa dibuat begitu</p>
                <p className="mt-1 text-app-body">{phaseGuide.whyItMatters}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {phaseGuide.components.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-app-border bg-app-surface p-3"
                >
                  <p className="font-mono text-[11px] font-semibold text-app-brand">
                    {item.component}
                  </p>
                  <p className="mt-0.5 leading-relaxed text-app-body">{item.purpose}</p>
                </div>
              ))}
            </div>

            <ul className="grid grid-cols-1 gap-x-6 gap-y-2 leading-relaxed text-app-body md:grid-cols-2">
              {phase.objectives.map((objective, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-0.5 font-mono text-[11px] font-semibold text-app-brand">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>
        </details>
      )}

      <article key={activeSub.id} className="studio-enter space-y-7">
        <header className="border-b border-app-border pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="font-medium uppercase tracking-[0.12em] text-app-brand tabular-nums">
              Sub-Modul {activeSub.code} · ~{activeSub.estimatedMinutes} Menit
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${
                isCurrentDone
                  ? 'border-app-success-border bg-app-success-soft text-app-success'
                  : 'border-app-brand/30 bg-app-accent-soft text-app-brand'
              }`}
            >
              {isCurrentDone ? 'SELESAI DIBACA' : 'SEDANG DIPELAJARI'}
            </span>
          </div>

          <h2 className="mt-2.5 text-2xl font-semibold leading-snug tracking-tight text-app-ink sm:text-3xl">
            {activeSub.title}
          </h2>

          <div className="mt-4 flex items-start gap-3 rounded-xl border border-app-border bg-app-surface p-4">
            <Compass className="mt-0.5 h-4 w-4 shrink-0 text-app-brand" strokeWidth={1.5} />
            <p className="text-sm leading-7 text-app-body">
              <span className="font-semibold text-app-brand">Ringkasan Inti: </span>
              {activeSub.summary}
            </p>
          </div>
        </header>

        {beginnerGuide && (
          <section className="space-y-4 rounded-xl border border-app-border bg-app-surface/90 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-border pb-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-app-brand">
                <BookOpen className="h-4 w-4" strokeWidth={1.5} />
                <span>Pengantar Singkat</span>
              </div>
              <span className="text-[11px] text-app-muted">
                Penjelasan ramah pemula sebelum detail teknis
              </span>
            </div>

            <p className="text-[15px] leading-[1.85] text-app-ink">
              {beginnerGuide.plainExplanation}
            </p>

            {beginnerGuide.reassurance && (
              <div className="rounded-lg border border-app-border-strong/70 bg-app-elevated/45 px-3.5 py-2.5 text-xs leading-relaxed text-app-body">
                <span className="font-semibold text-app-ink">Catatan: </span>
                {beginnerGuide.reassurance}
              </div>
            )}

            {beginnerGuide.glossary.length > 0 && (
              <div className="space-y-2.5 pt-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-app-brand">
                  <BookMarked className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Glosarium Istilah ({beginnerGuide.glossary.length} istilah)
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {beginnerGuide.glossary.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-app-border bg-app-elevated/50 p-3.5 text-xs leading-relaxed"
                    >
                      <p className="font-mono font-semibold text-app-brand">{item.term}</p>
                      <p className="mt-1 text-app-body">{item.plainMeaning}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {subBlueprint && (
          <section className="space-y-4 rounded-xl border border-app-border bg-app-surface/80 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-app-brand">
              <Layers className="h-4 w-4" strokeWidth={1.5} />
              <span>Ringkasan Rancangan Sub-Bab {activeSub.code}</span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs leading-relaxed">
              <div className="rounded-lg border border-app-border bg-app-elevated/45 p-3.5">
                <p className="font-semibold text-app-brand">1. Komponen yang Dibangun</p>
                <p className="mt-1 text-app-body">{subBlueprint.whatWeBuild}</p>
              </div>
              <div className="rounded-lg border border-app-border bg-app-elevated/45 p-3.5">
                <p className="font-semibold text-app-brand">2. Alasan Perancangan</p>
                <p className="mt-1 text-app-body">{subBlueprint.whyArchitecturally}</p>
              </div>
            </div>

            <div className="devdocs-scroll overflow-x-auto rounded-lg border border-app-border bg-app-code-bg/40">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-app-border bg-app-elevated/70 font-mono text-app-ink">
                  <tr>
                    <th className="px-3.5 py-2.5 font-semibold">
                      3. Komponen yang Diperlukan
                    </th>
                    <th className="px-3.5 py-2.5 font-semibold">Peran dalam Sistem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-border">
                  {subBlueprint.componentsNeeded.map((item, idx) => (
                    <tr key={idx}>
                      <td className="px-3.5 py-2.5 align-top font-mono font-semibold text-app-brand">
                        {item.component}
                      </td>
                      <td className="px-3.5 py-2.5 align-top leading-relaxed text-app-body">
                        {item.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeSub.windowsPowerShellNote && (
          <div className="flex items-start gap-3 rounded-xl border border-app-border-strong bg-app-elevated/55 p-4 text-xs leading-relaxed text-app-body">
            <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-app-brand" strokeWidth={1.5} />
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
                Catatan Pengguna Windows PowerShell &amp; Terminal IDE
              </p>
              <p className="mt-1">{activeSub.windowsPowerShellNote}</p>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {activeSub.paragraphs.map((paragraph, idx) => (
            <p key={idx} className="text-[15.5px] leading-7 text-app-body">
              {paragraph}
            </p>
          ))}
        </div>

        {activeSub.analogy && (
          <div className="flex items-start gap-3.5 rounded-xl border border-app-border bg-app-surface p-4 sm:p-5">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-app-border-strong bg-app-elevated text-app-brand">
              <Lightbulb className="h-4 w-4" strokeWidth={1.5} />
            </span>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
                Analogi Awam
              </p>
              <p className="mt-1.5 text-sm leading-7 text-app-body">{activeSub.analogy}</p>
            </div>
          </div>
        )}

        {activeSub.bullets && activeSub.bullets.length > 0 && (
          <div className="rounded-xl border border-app-border bg-app-surface p-5">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
              <ListChecks className="h-3.5 w-3.5" strokeWidth={1.5} />
              Aturan Teknis &amp; Poin Wajib Ingat
            </p>
            <ul className="mt-3 space-y-2.5 text-sm leading-7 text-app-body">
              {activeSub.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-app-brand" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeSub.table && (
          <div className="devdocs-scroll overflow-x-auto rounded-xl border border-app-border bg-app-surface/80">
            {activeSub.table.caption && (
              <div className="border-b border-app-border bg-app-elevated/70 px-4 py-2.5 font-mono text-xs font-semibold text-app-brand">
                {activeSub.table.caption}
              </div>
            )}
            <table className="w-full text-left text-xs">
              <thead className="border-b border-app-rule bg-app-elevated/50 font-mono text-app-ink">
                <tr>
                  {activeSub.table.headers.map((header, idx) => (
                    <th key={idx} className="px-3.5 py-2.5 font-semibold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-app-border">
                {activeSub.table.rows.map((row, rowIdx) => (
                  <tr key={rowIdx} className="hover:bg-app-elevated/50">
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className={`px-3.5 py-2.5 align-top leading-relaxed ${
                          cellIdx === 0
                            ? 'font-mono font-medium text-app-brand'
                            : 'text-app-body'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <CodeDissector block={activeSub.dissectedCode} resetKey={activeSub.id} />

        {activeSub.exercises && activeSub.exercises.length > 0 && (
          <SubmoduleExercises
            phaseId={phase.id}
            submoduleCode={activeSub.code}
            exercises={activeSub.exercises}
            savedExercises={progress.exercises ?? {}}
            onSaveExerciseProgress={onSaveExerciseProgress}
          />
        )}

        {activeSub.pitfalls && activeSub.pitfalls.length > 0 && (
          <section className="space-y-3">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-app-danger">
              <AlertTriangle className="h-4 w-4" strokeWidth={1.5} />
              Kesalahan Umum yang Sering Terjadi
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {activeSub.pitfalls.map((pitfall, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-app-danger-border/60 bg-app-danger-soft/60 p-4 text-xs leading-relaxed"
                >
                  <h4 className="flex items-start gap-2 text-sm font-semibold text-app-ink">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-app-danger" strokeWidth={1.5} />
                    <span>{pitfall.title}</span>
                  </h4>
                  <p className="mt-2.5 text-app-body">
                    <span className="font-semibold text-app-danger">Yang keliru:</span>{' '}
                    {pitfall.mistake}
                  </p>
                  <p className="mt-2 text-app-body">
                    <span className="font-semibold text-app-success">Cara benarnya:</span>{' '}
                    {pitfall.industryFix}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {hasSimulator && !showSimulatorHere && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-app-brand/30 bg-app-surface/85 p-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-app-brand/30 bg-app-brand/10 text-app-brand">
                <Cpu className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-xs font-semibold text-app-ink">
                  Lab Simulasi Interaktif ({SCORE_WEIGHTS.simulator} poin)
                  <span
                    className={`ml-2 font-mono text-[10px] font-semibold ${
                      progress.simulatorExplored ? 'text-app-success' : 'text-app-muted'
                    }`}
                  >
                    {progress.simulatorExplored ? '· Sudah dicoba' : '· Belum dicoba'}
                  </span>
                </p>
                {phase.simulatorTitle && (
                  <p className="mt-0.5 text-xs text-app-muted">{phase.simulatorTitle}</p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setForceShowSimulator(true)}
              className="rounded-full border border-app-brand/40 bg-app-accent-soft px-4 py-1.5 text-xs font-semibold text-app-brand transition-colors hover:bg-app-primary hover:text-app-primary-ink"
            >
              Buka Simulator
            </button>
          </div>
        )}

        {showSimulatorHere && (
          <section className="rounded-xl border border-app-border-strong bg-app-surface p-5">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-app-border pb-3.5">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-app-brand">
                  Simulasi Fase {String(phase.id).padStart(2, '0')} · bobot{' '}
                  {SCORE_WEIGHTS.simulator} poin
                </p>
                <h3 className="mt-0.5 text-xl font-bold text-app-ink">
                  {phase.simulatorTitle ?? `Simulator Fase ${String(phase.id).padStart(2, '0')}`}
                </h3>
                {phase.simulatorSubtitle && (
                  <p className="mt-1 text-xs leading-relaxed text-app-muted">
                    {phase.simulatorSubtitle}
                  </p>
                )}
              </div>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${
                  progress.simulatorExplored
                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                    : 'border-app-border bg-app-elevated text-app-muted'
                }`}
              >
                {progress.simulatorExplored ? 'Sudah dicoba' : 'Belum dicoba'}
              </span>
            </div>
            <PhaseSimulatorHost
              simulatorId={phase.simulatorId}
              phaseId={phase.id}
              onInteract={onSimulatorInteract}
            />
          </section>
        )}

        {primaryPitfall && (
          <section className="rounded-xl border border-app-border bg-app-surface/90 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-2 text-xs font-semibold text-app-ink">
                <HelpCircle className="h-4 w-4 text-app-brand" strokeWidth={1.5} />
                Cek cepat · {activeSub.code}
              </p>
              {microChoice && (
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    microChoice === 'fix' ? 'text-app-success' : 'text-app-danger'
                  }`}
                >
                  {microChoice === 'fix' ? 'Benar' : 'Coba lagi'}
                </span>
              )}
            </div>
            <p className="mt-2.5 text-sm font-medium text-app-ink">
              Di kasus &quot;{primaryPitfall.title}&quot;, mana cara yang lebih aman?
            </p>
            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(fixFirst
                ? ([
                    { kind: 'fix', text: primaryPitfall.industryFix },
                    { kind: 'mistake', text: primaryPitfall.mistake },
                  ] as const)
                : ([
                    { kind: 'mistake', text: primaryPitfall.mistake },
                    { kind: 'fix', text: primaryPitfall.industryFix },
                  ] as const)
              ).map((option, idx) => {
                const selected = microChoice === option.kind;
                const isCorrect = option.kind === 'fix';
                return (
                  <button
                    key={option.kind}
                    type="button"
                    onClick={() => setMicroChoice(option.kind)}
                    className={`rounded-xl border p-3.5 text-left text-xs leading-relaxed transition-all ${
                      selected
                        ? isCorrect
                          ? 'border-app-success-border bg-app-success-soft text-app-ink'
                          : 'border-app-danger-border bg-app-danger-soft text-app-ink'
                        : 'border-app-border bg-app-elevated/45 text-app-body hover:border-app-brand/50'
                    }`}
                  >
                    <span className="mb-1 block font-mono text-[11px] font-semibold text-app-brand">
                      Pilihan {idx === 0 ? 'A' : 'B'}
                    </span>
                    {option.text}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-app-border pt-6">
          <div className="flex items-center gap-2">
            {prevSub ? (
              <button
                type="button"
                onClick={() => handleSelectAndScroll(prevSub.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-app-border-strong bg-app-surface px-4 py-2 text-xs font-medium text-app-body transition-colors hover:border-app-brand/50 hover:text-app-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                Sub-Modul {prevSub.code}
              </button>
            ) : (
              <span className="font-mono text-xs tabular-nums text-app-muted">
                Awal F{String(phase.id).padStart(2, '0')}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleSubmoduleComplete(activeSub.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                isCurrentDone
                  ? 'border border-app-success-border bg-app-success-soft text-app-success hover:brightness-110'
                  : 'bg-app-primary text-app-primary-ink hover:bg-app-primary-hover'
              }`}
            >
              <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
              {isCurrentDone
                ? `Sub-Modul ${activeSub.code} Tuntas`
                : `Tandai ${activeSub.code} Selesai`}
            </button>

            {nextSub ? (
              <button
                type="button"
                onClick={() => {
                  if (!isCurrentDone) onToggleSubmoduleComplete(activeSub.id);
                  handleSelectAndScroll(nextSub.id);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-app-brand/40 bg-app-accent-soft px-4 py-2 text-xs font-semibold text-app-brand transition-colors hover:bg-app-primary hover:text-app-primary-ink"
              >
                Lanjut {nextSub.code}
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (!isCurrentDone) onToggleSubmoduleComplete(activeSub.id);
                  onGoToChallenge();
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-app-cta-bg px-4 py-2 text-xs font-semibold text-app-cta-ink transition-colors hover:bg-app-cta-hover"
              >
                Lanjut ke Latihan Kode
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </footer>
      </article>
    </div>
  );
}
