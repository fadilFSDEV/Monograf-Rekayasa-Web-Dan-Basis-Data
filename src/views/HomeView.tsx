import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Laptop,
  Sparkles,
  Square,
} from 'lucide-react';
import { CURRICULUM_BLOCKS, PHASE_META } from '../data/curriculum';
import type { MasteryProgressState, PhaseId, WorkspaceTab } from '../types';
import { formatPhaseCode } from '../utils/curriculumIds';
import {
  calculateBlockProgressSummaries,
  calculateOverallAverage,
  calculatePhaseBreakdown,
  countCompletedLabs,
  countCompletedPhases,
  countCompletedSubmodules,
  getPhaseProgress,
  TOTAL_PHASES,
  TOTAL_QUIZ_QUESTIONS,
  TOTAL_SUBMODULES,
} from '../utils/storage';
import { HeroCodePreview } from '../components/HeroCodePreview';

interface HomeViewProps {
  state: MasteryProgressState;
  onOpenPhase: (phaseId: PhaseId, submoduleId?: string, tab?: WorkspaceTab) => void;
  onOpenTranscript: () => void;
}

export function HomeView({ state, onOpenPhase, onOpenTranscript }: HomeViewProps) {
  const [showBeginnerGuide, setShowBeginnerGuide] = useState(false);
  const [checkedTools, setCheckedTools] = useState<Record<string, boolean>>({});
  const overallAvg = calculateOverallAverage(state);
  const completedCount = countCompletedPhases(state);
  const completedSubmodules = countCompletedSubmodules(state);
  const activePhase = PHASE_META.find((p) => p.id === state.activePhaseId) ?? PHASE_META[0];
  const blockSummaries = calculateBlockProgressSummaries(state);
  const completedLabPhases = countCompletedLabs(state);
  const activePhaseCode = String(activePhase.id).padStart(2, '0');
  const firstPhaseCode = PHASE_META.length > 0 ? formatPhaseCode(PHASE_META[0].id) : '00';
  const lastPhaseCode =
    PHASE_META.length > 0 ? formatPhaseCode(PHASE_META[PHASE_META.length - 1].id) : '00';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <section className="grid grid-cols-1 gap-10 pb-14 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-app-brand/30 bg-app-brand/10 px-3 py-1 font-mono text-[11px] font-medium text-app-brand">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {CURRICULUM_BLOCKS.length} Blok · {TOTAL_PHASES} Fase · {TOTAL_SUBMODULES} Sub-Modul
              · TokoKarsa POS
            </span>
          </div>

          <h1 className="devdocs-hero-gradient mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Belajar Web Full-Stack &amp; PostgreSQL dari Nol Sampai Jalan
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-app-body">
            Panduan belajar modern untuk merakit aplikasi kasir{' '}
            <strong className="font-semibold text-app-ink">TokoKarsa POS</strong> langsung di
            laptop sendiri: mulai dari terminal &amp; folder, HTML/CSS, JavaScript, React, Express,
            PostgreSQL, keamanan, hingga testing dan Docker.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenPhase(activePhase.id, state.activeSubmoduleId)}
              className="devdocs-cta-pill inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all"
            >
              {overallAvg > 0 ? `Lanjut ke Fase ${activePhaseCode}` : `Mulai dari Fase ${activePhaseCode}`}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenPhase(activePhase.id, undefined, 'lab')}
              className="inline-flex items-center gap-2 rounded-full border border-app-border-strong bg-app-surface/80 px-5 py-2.5 text-sm font-medium text-app-ink transition-all hover:border-app-brand/50 hover:bg-app-hover"
            >
              <Laptop className="h-4 w-4 text-app-brand" />
              Praktik di Laptop
            </button>
            <button
              type="button"
              onClick={onOpenTranscript}
              className="rounded-full px-4 py-2.5 text-sm font-medium text-app-muted transition-colors hover:text-app-brand"
            >
              Lihat Progres
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroCodePreview
            overallAvg={overallAvg}
            completedSubmodules={completedSubmodules}
            totalSubmodules={TOTAL_SUBMODULES}
            completedLabPhases={completedLabPhases}
            totalPhases={TOTAL_PHASES}
            completedPhases={completedCount}
            totalQuizQuestions={TOTAL_QUIZ_QUESTIONS}
            activePhaseCode={activePhaseCode}
          />
        </div>
      </section>

      <section className="mb-12 rounded-xl border border-app-border bg-app-surface/80 px-5 py-4 backdrop-blur-sm">
        <button
          type="button"
          onClick={() => setShowBeginnerGuide((prev) => !prev)}
          className="flex w-full items-center justify-between gap-4 text-left"
        >
          <div>
            <p className="text-sm font-semibold text-app-ink">
              Baru mulai ngoding? Buka panduan singkat dulu
            </p>
            <p className="mt-0.5 text-xs text-app-muted">
              Cek aplikasi yang perlu dipasang di laptop &amp; cara pakai 5 tab belajar
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-app-border bg-app-elevated p-1.5 text-app-brand">
            {showBeginnerGuide ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </span>
        </button>

        {showBeginnerGuide && (
          <div className="mt-5 grid grid-cols-1 gap-6 border-t border-app-border pt-5 md:grid-cols-2">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-app-brand">
                1. Cek aplikasi di laptop dulu
              </p>
              <p className="text-xs leading-relaxed text-app-muted">
                Centang yang sudah terpasang sebelum mulai tab{' '}
                <strong className="font-medium text-app-ink">Praktik di Laptop</strong>:
              </p>
              <ul className="space-y-2 text-xs">
                {[
                  { id: 'vscode', label: 'VS Code (Editor kode utama)' },
                  { id: 'node', label: 'Node.js LTS v20+ (Menjalankan JS/TS & npm)' },
                  { id: 'git', label: 'Git (Simpan riwayat kode agar aman bereksperimen)' },
                  { id: 'pg', label: 'PostgreSQL 16 / Docker (Boleh menyusul di Blok D · Fase 14)' },
                ].map((tool) => {
                  const done = Boolean(checkedTools[tool.id]);
                  return (
                    <li key={tool.id}>
                      <button
                        type="button"
                        onClick={() =>
                          setCheckedTools((prev) => ({ ...prev, [tool.id]: !prev[tool.id] }))
                        }
                        className="flex items-center gap-2.5 text-left text-app-body transition-colors hover:text-app-ink"
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-app-success" />
                        ) : (
                          <Square className="h-4 w-4 shrink-0 text-app-muted" />
                        )}
                        <span className={done ? 'text-app-muted line-through' : ''}>
                          {tool.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <p className="text-xs font-semibold text-app-brand">
                2. Cara pakai 5 tab di tiap fase
              </p>
              <ol className="space-y-1.5 text-app-body">
                <li>
                  <strong className="font-medium text-app-ink">01 Materi:</strong> Baca konsepnya
                  dengan bahasa santai, lalu klik baris kode untuk lihat fungsi tiap bagian.
                </li>
                <li>
                  <strong className="font-medium text-app-ink">02 Latihan Kode:</strong> Isi bagian
                  yang kosong biar sintaksnya makin nempel.
                </li>
                <li>
                  <strong className="font-medium text-app-ink">03 Buat dari Nol:</strong> Coba tulis
                  sendiri ikuti langkahnya, lalu tes langsung di sandbox browser (khusus JS/TS).
                </li>
                <li>
                  <strong className="font-medium text-app-ink">04 Praktik di Laptop:</strong> Ketik
                  dan jalankan langsung di folder proyek TokoKarsa POS di komputermu.
                </li>
                <li>
                  <strong className="font-medium text-app-ink">05 Kuis &amp; Catatan:</strong> Cek
                  pemahaman akhir sebelum lanjut ke fase berikutnya.
                </li>
              </ol>
              <p className="rounded-lg border border-app-brand/25 bg-app-brand/[0.06] px-3 py-2 text-[11px] text-app-body">
                Kalau Docker atau PostgreSQL masih terasa asing, nggak masalah. Kamu baru
                membutuhkannya saat masuk Blok D (Backend &amp; Database, mulai Fase 14).
              </p>
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-app-border pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-app-brand">
              Peta Kurikulum
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-app-ink sm:text-3xl">
              6 Blok &amp; {TOTAL_PHASES} Fase Belajar
            </h2>
            <p className="mt-1.5 text-sm text-app-muted">
              Fase {firstPhaseCode} sampai {lastPhaseCode} dikelompokkan dalam{' '}
              {CURRICULUM_BLOCKS.length} blok — kerjakan berurutan agar setiap konsep saling
              terhubung.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pb-10 sm:grid-cols-3 lg:grid-cols-6">
          {blockSummaries.map((summary) => {
            const isBlockActive = summary.phases.some((p) => p.id === state.activePhaseId);
            return (
              <a
                key={summary.block.id}
                href={`#blok-${summary.block.id}`}
                className={`rounded-xl border p-3.5 transition-all ${
                  isBlockActive
                    ? 'border-app-brand/60 bg-app-brand/[0.07] ring-1 ring-app-brand/20'
                    : 'border-app-border bg-app-surface/75 hover:border-app-brand/40 hover:bg-app-surface'
                }`}
              >
                <div className="flex items-baseline justify-between gap-1 font-mono text-[11px]">
                  <span className="font-semibold text-app-brand">Blok {summary.block.id}</span>
                  <span className="tabular-nums text-app-muted">{summary.averageScore}%</span>
                </div>
                <p className="mt-1.5 text-xs font-semibold leading-snug text-app-ink">
                  {summary.block.title}
                </p>
                <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-app-elevated">
                  <div
                    className="h-full rounded-full bg-app-brand transition-all"
                    style={{ width: `${summary.averageScore}%` }}
                  />
                </div>
                <p className="mt-2 font-mono text-[10px] tabular-nums text-app-muted">
                  {summary.completedSubmodules}/{summary.totalSubmodules} materi ·{' '}
                  {summary.phaseRangeLabel}
                </p>
              </a>
            );
          })}
        </div>

        <div className="space-y-12">
          {blockSummaries.map((summary) => (
            <div key={summary.block.id} id={`blok-${summary.block.id}`} className="scroll-mt-24">
              <div className="flex flex-col gap-4 border-b border-app-border pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
                    Blok {summary.block.id} · {summary.phaseRangeLabel} · {summary.phaseCount} fase
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-app-ink sm:text-2xl">
                    {summary.block.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-app-muted sm:text-sm">
                    {summary.block.subtitle}
                  </p>
                </div>

                <div className="sm:min-w-[220px] sm:text-right">
                  <div className="flex items-baseline justify-between gap-3 sm:justify-end">
                    <span className="text-[11px] text-app-muted">Rata-rata blok</span>
                    <span className="font-mono text-sm font-semibold tabular-nums text-app-brand">
                      {summary.averageScore}/100
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-app-elevated">
                    <div
                      className="h-full rounded-full bg-app-brand transition-all"
                      style={{ width: `${summary.averageScore}%` }}
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-[11px] tabular-nums text-app-muted">
                    {summary.completedSubmodules}/{summary.totalSubmodules} materi ·{' '}
                    {summary.completedPhases}/{summary.phaseCount} fase lulus
                  </p>
                </div>
              </div>

              {summary.phases.length === 0 ? (
                <p className="py-6 text-xs text-app-muted">
                  Materi untuk blok ini sedang disiapkan.
                </p>
              ) : (
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {summary.phases.map((phase) => {
                    const pProgress = getPhaseProgress(state, phase.id);
                    const totalLabSteps = phase.labStepCount;
                    const totalSubmodules = phase.submoduleCount;
                    const score = calculatePhaseBreakdown(pProgress, {
                      totalLabSteps,
                      totalSubmodules,
                      hasSimulator: phase.hasSimulator,
                      validSubmoduleIds: phase.submodules.map((s) => s.id),
                    });
                    const completedSet = new Set(pProgress.completedSubmodules);
                    const hasNotes = pProgress.notes.trim().length > 0;
                    const isCurrentActive = state.activePhaseId === phase.id;

                    return (
                      <article
                        key={phase.id}
                        className={`flex flex-col justify-between rounded-xl border bg-app-surface/85 p-5 transition-all hover:border-app-brand/45 ${
                          isCurrentActive
                            ? 'border-app-brand/60 ring-1 ring-app-brand/20'
                            : 'border-app-border'
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center rounded-full border border-app-brand/30 bg-app-brand/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-app-brand">
                                Fase {String(phase.id).padStart(2, '0')}
                              </span>
                              {phase.status === 'draft' && (
                                <span className="rounded-full border border-dashed border-app-border-strong bg-app-elevated/50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-app-muted">
                                  Segera hadir
                                </span>
                              )}
                              {phase.status === 'partial' && (
                                <span className="rounded-full border border-app-brand/30 bg-app-brand/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-app-accent">
                                  Materi awal
                                </span>
                              )}
                              {phase.status === 'ready' && phase.edition === 'new' && (
                                <span className="rounded-full border border-app-success-border bg-app-success-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-app-success">
                                  Kurikulum baru
                                </span>
                              )}
                              {phase.status === 'ready' && phase.edition === 'migrated' && (
                                <span className="rounded-full border border-app-border bg-app-elevated/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-app-muted">
                                  Materi pindahan
                                </span>
                              )}
                            </div>

                            <span className="font-mono text-xs font-semibold tabular-nums text-app-ink">
                              {score.total}
                              <span className="font-normal text-app-muted">/100 ({score.grade})</span>
                            </span>
                          </div>

                          <h4 className="mt-3 text-lg font-bold tracking-tight text-app-ink">
                            {phase.title}
                          </h4>
                          <p className="mt-0.5 font-mono text-[11px] text-app-muted">
                            {phase.layer} · ~{phase.estimatedMinutes} menit
                          </p>
                          <p className="mt-2.5 text-xs leading-relaxed text-app-body">
                            <span className="text-app-muted">Hasil akhir:</span>{' '}
                            {phase.posMilestone}
                          </p>

                          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-app-elevated">
                            <div
                              className="h-full rounded-full bg-app-brand transition-all"
                              style={{ width: `${score.total}%` }}
                            />
                          </div>

                          <div className="mt-3.5 flex flex-wrap gap-1.5 font-mono text-[10.5px]">
                            <span
                              className={`rounded-md border px-2 py-0.5 ${
                                score.completedSubmoduleCount >= totalSubmodules
                                  ? 'border-app-success-border bg-app-success-soft text-app-success'
                                  : 'border-app-border bg-app-elevated/70 text-app-muted'
                              }`}
                            >
                              Materi {score.completedSubmoduleCount}/{totalSubmodules}
                            </span>
                            {phase.hasSimulator && (
                              <span
                                className={`rounded-md border px-2 py-0.5 ${
                                  pProgress.simulatorExplored
                                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                                    : 'border-app-border bg-app-elevated/70 text-app-muted'
                                }`}
                              >
                                Simulator
                              </span>
                            )}
                            <span
                              className={`rounded-md border px-2 py-0.5 ${
                                pProgress.challenge.passed
                                  ? 'border-app-success-border bg-app-success-soft text-app-success'
                                  : 'border-app-border bg-app-elevated/70 text-app-muted'
                              }`}
                            >
                              Tantangan
                            </span>
                            <span
                              className={`rounded-md border px-2 py-0.5 ${
                                pProgress.scratch.passed
                                  ? 'border-app-success-border bg-app-success-soft text-app-success'
                                  : 'border-app-border bg-app-elevated/70 text-app-muted'
                              }`}
                            >
                              Dari Nol
                            </span>
                            <span
                              className={`rounded-md border px-2 py-0.5 ${
                                score.completedLabStepCount >= totalLabSteps
                                  ? 'border-app-success-border bg-app-success-soft text-app-success'
                                  : 'border-app-border bg-app-elevated/70 text-app-muted'
                              }`}
                            >
                              Laptop {score.completedLabStepCount}/{totalLabSteps}
                            </span>
                            <span
                              className={`rounded-md border px-2 py-0.5 ${
                                pProgress.quiz.completed
                                  ? 'border-app-success-border bg-app-success-soft text-app-success'
                                  : 'border-app-border bg-app-elevated/70 text-app-muted'
                              }`}
                            >
                              Kuis
                            </span>
                            {hasNotes && (
                              <span className="rounded-md border border-app-brand/35 bg-app-brand/10 px-2 py-0.5 text-app-brand">
                                Catatan
                              </span>
                            )}
                          </div>

                          <details open={isCurrentActive} className="group mt-4">
                            <summary className="cursor-pointer list-none font-mono text-[11px] font-medium text-app-muted transition-colors hover:text-app-brand">
                              <span className="inline-flex items-center gap-1">
                                <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
                                Lihat daftar sub-modul ({phase.submodules.length})
                              </span>
                            </summary>
                            <div className="mt-2.5 grid grid-cols-1 gap-1.5 border-t border-app-border pt-2.5">
                              {phase.submodules.map((sub) => {
                                const isDone = completedSet.has(sub.id);
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => onOpenPhase(phase.id, sub.id)}
                                    className="flex items-start gap-2 rounded-lg border border-transparent bg-app-elevated/45 px-2.5 py-1.5 text-left transition-colors hover:border-app-border hover:bg-app-elevated"
                                  >
                                    {isDone ? (
                                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-app-success" />
                                    ) : (
                                      <span className="mt-0.5 shrink-0 font-mono text-[10.5px] font-semibold text-app-brand">
                                        {sub.code}
                                      </span>
                                    )}
                                    <span className="text-xs leading-snug text-app-body hover:text-app-ink">
                                      {isDone && (
                                        <span className="mr-1.5 font-mono text-[10.5px] font-semibold text-app-success">
                                          {sub.code}
                                        </span>
                                      )}
                                      {sub.title}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </details>
                        </div>

                        <div className="mt-5 flex items-center justify-end gap-2 border-t border-app-border pt-3.5">
                          <button
                            type="button"
                            onClick={() => onOpenPhase(phase.id, undefined, 'lab')}
                            className="inline-flex items-center gap-1.5 rounded-full border border-app-border-strong bg-app-elevated/70 px-3.5 py-1.5 text-xs font-medium text-app-ink transition-colors hover:border-app-brand/50 hover:bg-app-hover"
                          >
                            <Laptop className="h-3.5 w-3.5 text-app-brand" />
                            Praktik
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenPhase(phase.id)}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                              score.total > 0
                                ? 'border border-app-brand/40 bg-app-brand/10 text-app-brand hover:bg-app-primary hover:text-white'
                                : 'bg-app-primary text-white hover:bg-app-primary-hover'
                            }`}
                          >
                            {score.total > 0 ? 'Buka Fase' : 'Mulai Fase'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
