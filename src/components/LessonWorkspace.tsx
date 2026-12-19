import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Cpu,
  HelpCircle,
  Layers,
  Sparkles,
  Square,
  Terminal,
} from 'lucide-react';
import { BEGINNER_SUBMODULE_GUIDES } from '../data/beginnerGuides';
import { getSubmoduleById } from '../data/curriculum';
import { PHASE_ARCHITECTURE_GUIDES } from '../data/phaseArchitectureGuides';
import type { PhaseModule, PhaseProgress } from '../types';
import { SCORE_WEIGHTS } from '../utils/storage';
import { CodeDissector } from './CodeDissector';
import { PhaseSimulatorHost } from './simulators/PhaseSimulatorHost';

interface LessonWorkspaceProps {
  phase: PhaseModule;
  progress: PhaseProgress;
  activeSubmoduleId: string;
  onSelectSubmodule: (submoduleId: string) => void;
  onToggleSubmoduleComplete: (submoduleId: string) => void;
  onSimulatorInteract: () => void;
  onGoToChallenge: () => void;
}

export function LessonWorkspace({
  phase,
  progress,
  activeSubmoduleId,
  onSelectSubmodule,
  onToggleSubmoduleComplete,
  onSimulatorInteract,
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
  const showSimulatorHere = Boolean(activeSub.includeSimulator) || forceShowSimulator;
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
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-app-border bg-app-surface p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-app-accent">
            <Layers className="h-3.5 w-3.5" />
            Peta Arsitektur Fase {String(phase.id).padStart(2, '0')} · Apa, Butuh Apa &amp; Kenapa
          </p>
          <span className="font-mono text-xs font-semibold text-app-brand">
            Progres Baca: {completedCount}/{totalSubs} Sub-Modul Tuntas
          </span>
        </div>

        <div className="rounded-lg border border-app-border bg-app-elevated/70 px-4 py-2.5 font-mono text-xs text-app-brand overflow-x-auto">
          {phaseGuide.flowSummary}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-app-border bg-app-elevated/45 p-3.5 text-xs leading-relaxed">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
              Apa yang Kita Bangun di Fase Ini?
            </p>
            <p className="mt-1 text-app-body">{phaseGuide.whatWeBuild}</p>
          </div>
          <div className="rounded-lg border border-app-border bg-app-elevated/45 p-3.5 text-xs leading-relaxed">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-accent">
              Kenapa Secara Arsitektur Harus Begitu?
            </p>
            <p className="mt-1 text-app-body">{phaseGuide.whyItMatters}</p>
          </div>
        </div>

        <details className="rounded-lg border border-app-border bg-app-elevated/30 px-4 py-2.5 text-xs">
          <summary className="cursor-pointer font-mono text-[11px] font-semibold uppercase tracking-wider text-app-muted hover:text-app-ink">
            Lihat Daftar Komponen yang Dibutuhkan &amp; Target Kompetensi ({phase.objectives.length} Poin)
          </summary>
          <div className="mt-3 space-y-4 border-t border-app-border pt-3">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {phaseGuide.components.map((item, idx) => (
                <div key={idx} className="rounded border border-app-border bg-app-surface p-2.5">
                  <p className="font-mono text-[11px] font-semibold text-app-brand">
                    {item.component}
                  </p>
                  <p className="mt-0.5 text-app-body leading-relaxed">{item.purpose}</p>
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
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
          <div className="app-card-shadow overflow-hidden rounded-xl border border-app-border bg-app-surface">
            <div className="border-b border-app-border bg-app-elevated px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-app-brand">
                  <BookOpen className="h-3.5 w-3.5 text-app-accent" />
                  Daftar Sub-Modul
                </span>
                <span className="font-mono text-[11px] text-app-muted">
                  {completedCount}/{totalSubs}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-sm bg-app-border-strong">
                <div
                  className="h-full bg-app-primary transition-all"
                  style={{ width: `${Math.round((completedCount / totalSubs) * 100)}%` }}
                />
              </div>
            </div>

            <nav aria-label="Daftar Sub-Modul Fase" className="divide-y divide-app-border">
              {phase.submodules.map((sub) => {
                const isActive = sub.id === activeSub.id;
                const isDone = completedSet.has(sub.id);
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => handleSelectAndScroll(sub.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors ${
                      isActive ? 'bg-app-elevated' : 'bg-app-surface hover:bg-app-hover'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-app-success" />
                      ) : (
                        <Square className="h-4 w-4 text-app-border-strong" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span
                          className={
                            isActive ? 'font-semibold text-app-accent' : 'text-app-muted'
                          }
                        >
                          Sub-Modul {sub.code}
                        </span>
                        <span className="text-app-muted">~{sub.estimatedMinutes}m</span>
                      </div>
                      <p
                        className={`mt-0.5 text-xs leading-snug ${
                          isActive ? 'font-semibold text-app-brand' : 'text-app-body'
                        }`}
                      >
                        {sub.title}
                      </p>
                      {sub.includeSimulator && (
                        <p className="mt-1 font-mono text-[10px] text-app-accent">
                          + Lab Simulator Interaktif
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="rounded-xl border border-app-border bg-app-surface p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-app-brand">
                <Cpu className="h-3.5 w-3.5 text-app-accent" />
                Lab Simulasi ({SCORE_WEIGHTS.simulator} Poin)
              </span>
              <span
                className={`font-mono text-[11px] font-semibold ${
                  progress.simulatorExplored ? 'text-app-success' : 'text-app-muted'
                }`}
              >
                {progress.simulatorExplored ? 'TEREKSPLORASI' : 'BELUM DIUJI'}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-app-muted">
              {phase.simulatorTitle}
            </p>
            {!showSimulatorHere && (
              <button
                type="button"
                onClick={() => setForceShowSimulator(true)}
                className="mt-3 w-full rounded-md border border-app-brand bg-app-surface px-3 py-1.5 text-xs font-medium text-app-brand hover:bg-app-primary hover:text-white"
              >
                Buka Simulator di Bawah Materi
              </button>
            )}
          </div>
        </aside>

        <article className="app-card-shadow space-y-7 rounded-2xl border border-app-border bg-app-surface p-6 sm:p-8 lg:col-span-8">
          <header className="border-b border-app-border pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="uppercase tracking-wider text-app-accent">
                Sub-Modul {activeSub.code} · Estimasi ~{activeSub.estimatedMinutes} Menit
              </span>
              <span
                className={
                  isCurrentDone ? 'font-semibold text-app-success' : 'text-app-muted'
                }
              >
                Status: {isCurrentDone ? 'SELESAI DIBACA' : 'SEDANG DIPELAJARI'}
              </span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold leading-snug text-app-ink sm:text-3xl">
              {activeSub.title}
            </h2>
            <p className="mt-3.5 rounded-xl border-l-4 border-app-brand bg-app-elevated/85 p-4 text-sm leading-relaxed text-app-body">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
                Ringkasan Inti:{' '}
              </span>
              {activeSub.summary}
            </p>
          </header>

          {beginnerGuide && (
            <section className="rounded-xl border border-app-success-border bg-app-success-soft/55 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-app-success">
                  <Sparkles className="h-4 w-4" />
                  <span>Pengantar Ramah Pemula Nol · Bahasa Sehari-hari</span>
                </div>
                <span className="font-mono text-[11px] text-app-muted">
                  Baca ini dulu sebelum masuk istilah teknis
                </span>
              </div>

              <p className="text-[14.5px] leading-[1.82] text-app-ink">
                {beginnerGuide.plainExplanation}
              </p>

              {beginnerGuide.reassurance && (
                <div className="rounded-lg border border-app-border bg-app-surface/90 p-3.5 text-xs leading-relaxed text-app-body">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
                    <HelpCircle className="h-3.5 w-3.5 text-app-accent" />
                    Panduan Praktis &amp; Penenang Pemula
                  </p>
                  <p className="mt-1.5">{beginnerGuide.reassurance}</p>
                </div>
              )}

              {beginnerGuide.glossary.length > 0 && (
                <div className="space-y-2.5 pt-1">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
                    Kamus Mini Istilah Baru di Sub-Bab {activeSub.code} ({beginnerGuide.glossary.length} Istilah)
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {beginnerGuide.glossary.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-app-border bg-app-surface p-3 text-xs leading-relaxed"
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
            <section className="rounded-xl border border-app-brand/40 bg-app-elevated/70 p-5 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-app-brand">
                <Layers className="h-4 w-4 text-app-accent" />
                <span>Cetak Biru Arsitektur Sub-Bab {activeSub.code}</span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 text-xs leading-relaxed">
                <div className="rounded-lg border border-app-border bg-app-surface p-3.5">
                  <p className="font-mono text-[11px] font-semibold uppercase text-app-brand">
                    1. Apa yang Kita Bangun?
                  </p>
                  <p className="mt-1 text-app-body">{subBlueprint.whatWeBuild}</p>
                </div>
                <div className="rounded-lg border border-app-border bg-app-surface p-3.5">
                  <p className="font-mono text-[11px] font-semibold uppercase text-app-accent">
                    2. Kenapa Harus Dibuat Begitu?
                  </p>
                  <p className="mt-1 text-app-body">{subBlueprint.whyArchitecturally}</p>
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg border border-app-border bg-app-surface">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-app-border bg-app-elevated font-mono text-app-ink">
                    <tr>
                      <th className="px-3.5 py-2 font-semibold">
                        3. Komponen / Alat yang Dibutuhkan
                      </th>
                      <th className="px-3.5 py-2 font-semibold">Fungsi &amp; Peran Arsitekturnya</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-app-border">
                    {subBlueprint.componentsNeeded.map((item, idx) => (
                      <tr key={idx}>
                        <td className="px-3.5 py-2 align-top font-mono font-semibold text-app-brand">
                          {item.component}
                        </td>
                        <td className="px-3.5 py-2 align-top leading-relaxed text-app-body">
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
            <div className="rounded-xl border border-app-accent/45 bg-app-accent-soft p-4 text-xs leading-relaxed text-app-body">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-app-accent">
                <Terminal className="h-3.5 w-3.5" />
                Catatan Praktis Pengguna Windows PowerShell &amp; Terminal IDE
              </p>
              <p className="mt-1.5">{activeSub.windowsPowerShellNote}</p>
            </div>
          )}

          <div className="space-y-4">
            {activeSub.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-[15px] leading-[1.82] text-app-body">
                {paragraph}
              </p>
            ))}
          </div>

          {activeSub.analogy && (
            <div className="rounded-xl border-l-4 border-app-accent bg-app-accent-soft p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
                Analogi Dunia Nyata (Model Mental)
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-app-body">
                {activeSub.analogy}
              </p>
            </div>
          )}

          {activeSub.bullets && activeSub.bullets.length > 0 && (
            <div className="rounded-xl border border-app-border bg-app-elevated/60 p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-app-brand">
                Aturan Teknis &amp; Poin Wajib Ingat
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-app-body">
                {activeSub.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-app-accent">
                      —
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeSub.table && (
            <div className="overflow-x-auto rounded-md border border-app-border">
              {activeSub.table.caption && (
                <div className="border-b border-app-border bg-app-elevated px-4 py-2.5 font-mono text-xs font-semibold text-app-brand">
                  {activeSub.table.caption}
                </div>
              )}
              <table className="w-full text-left text-xs">
                <thead className="border-b border-app-rule bg-app-elevated font-mono text-app-ink">
                  <tr>
                    {activeSub.table.headers.map((header, idx) => (
                      <th key={idx} className="px-3.5 py-2.5 font-semibold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-border bg-app-surface">
                  {activeSub.table.rows.map((row, rowIdx) => (
                    <tr key={rowIdx} className="hover:bg-app-elevated/70">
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

          {activeSub.pitfalls && activeSub.pitfalls.length > 0 && (
            <section className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-app-danger">
                Jebakan Umum &amp; Solusi Standar Industri
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activeSub.pitfalls.map((pitfall, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-app-border bg-app-elevated/55 p-4 text-xs leading-relaxed"
                  >
                    <h4 className="font-serif text-sm font-semibold text-app-ink">
                      {pitfall.title}
                    </h4>
                    <p className="mt-2 text-app-danger">
                      <span className="font-mono font-semibold uppercase">Kesalahan:</span>{' '}
                      {pitfall.mistake}
                    </p>
                    <p className="mt-2 text-app-success">
                      <span className="font-mono font-semibold uppercase">Standar Industri:</span>{' '}
                      {pitfall.industryFix}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {showSimulatorHere && (
            <section className="rounded-xl border border-app-brand/40 bg-app-elevated/75 p-5">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-app-border pb-3.5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
                    Laboratorium Interaktif Fase {String(phase.id).padStart(2, '0')} · Bobot{' '}
                    {SCORE_WEIGHTS.simulator} Poin
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl font-semibold text-app-ink">
                    {phase.simulatorTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-app-muted">
                    {phase.simulatorSubtitle}
                  </p>
                </div>
                <span
                  className={`font-mono text-xs font-semibold ${
                    progress.simulatorExplored ? 'text-app-success' : 'text-app-accent'
                  }`}
                >
                  {progress.simulatorExplored ? '[x] TEREKSPLORASI' : '[ ] UJI SIMULATOR'}
                </span>
              </div>
              <PhaseSimulatorHost phaseId={phase.id} onInteract={onSimulatorInteract} />
            </section>
          )}

          {primaryPitfall && (
            <section className="rounded-xl border border-app-border-strong bg-app-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-app-accent">
                  <HelpCircle className="h-3.5 w-3.5" />
                  Cek Pemahaman Cepat · Sub-Modul {activeSub.code}
                </p>
                {microChoice && (
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      microChoice === 'fix' ? 'text-app-success' : 'text-app-danger'
                    }`}
                  >
                    {microChoice === 'fix' ? 'TEPAT!' : 'KURANG TEPAT'}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm font-semibold text-app-ink">
                Untuk kasus &quot;{primaryPitfall.title}&quot;, pendekatan mana yang benar secara
                standar industri?
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                      className={`rounded-lg border p-3.5 text-left text-xs leading-relaxed transition-all ${
                        selected
                          ? isCorrect
                            ? 'border-app-success-border bg-app-success-soft text-app-ink'
                            : 'border-app-danger bg-app-danger/10 text-app-ink'
                          : 'border-app-border bg-app-elevated/50 text-app-body hover:border-app-brand'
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

          <footer className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-app-rule pt-5">
            <div className="flex items-center gap-2">
              {prevSub ? (
                <button
                  type="button"
                  onClick={() => handleSelectAndScroll(prevSub.id)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-app-border-strong bg-app-surface px-3.5 py-2 text-xs font-medium text-app-body hover:bg-app-hover"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Sub-Modul {prevSub.code}
                </button>
              ) : (
                <span className="font-mono text-xs text-app-muted">Awal Fase {phase.id}</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onToggleSubmoduleComplete(activeSub.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium transition-colors ${
                  isCurrentDone
                    ? 'border border-app-success-border bg-app-success-soft text-app-success hover:bg-app-hover'
                    : 'bg-app-primary text-white hover:bg-app-primary-hover'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                {isCurrentDone
                  ? `Sub-Modul ${activeSub.code} Tuntas`
                  : `Tandai Sub-Modul ${activeSub.code} Selesai`}
              </button>

              {nextSub ? (
                <button
                  type="button"
                  onClick={() => {
                    if (!isCurrentDone) onToggleSubmoduleComplete(activeSub.id);
                    handleSelectAndScroll(nextSub.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-app-brand bg-app-surface px-4 py-2 text-xs font-medium text-app-brand hover:bg-app-primary hover:text-white"
                >
                  Lanjut Sub-Modul {nextSub.code}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (!isCurrentDone) onToggleSubmoduleComplete(activeSub.id);
                    onGoToChallenge();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-app-accent bg-app-accent-soft px-4 py-2 text-xs font-semibold text-app-accent hover:bg-app-hover"
                >
                  Lanjut ke Tantangan Kode
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}
