import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Laptop,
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
  const firstPhaseCode = PHASE_META.length > 0 ? formatPhaseCode(PHASE_META[0].id) : '00';
  const lastPhaseCode =
    PHASE_META.length > 0 ? formatPhaseCode(PHASE_META[PHASE_META.length - 1].id) : '00';

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <section className="grid grid-cols-1 gap-10 pb-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <p className="font-mono text-xs text-app-muted">
            {CURRICULUM_BLOCKS.length} blok · {TOTAL_PHASES} fase · {TOTAL_SUBMODULES} sub-modul ·
            studi kasus TokoKarsa POS
          </p>

          <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.18] tracking-tight text-app-ink sm:text-[42px]">
            Belajar bikin web &amp; PostgreSQL dari nol sampai jalan
          </h1>

          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-app-body">
            Catatan belajar dan latihan bertahap membangun aplikasi kasir sederhana{' '}
            <strong className="font-medium text-app-ink">TokoKarsa POS</strong> di laptop sendiri:
            mulai dari setup folder dan terminal, HTML/CSS, JavaScript, React, Express, PostgreSQL,
            login aman, sampai testing dan Docker.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenPhase(activePhase.id, state.activeSubmoduleId)}
              className="inline-flex items-center gap-2 rounded-md bg-app-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-app-primary-hover"
            >
              Lanjut ke Fase {String(activePhase.id).padStart(2, '0')}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenPhase(activePhase.id, undefined, 'lab')}
              className="inline-flex items-center gap-2 rounded-md border border-app-border-strong bg-app-surface px-4 py-2 text-sm font-medium text-app-ink transition-colors hover:bg-app-hover"
            >
              <Laptop className="h-4 w-4 text-app-muted" />
              Praktik di laptop
            </button>
            <button
              type="button"
              onClick={onOpenTranscript}
              className="rounded-md px-3 py-2 text-sm font-medium text-app-muted transition-colors hover:text-app-ink"
            >
              Rekap nilai
            </button>
          </div>
        </div>

        <aside className="rounded-lg border border-app-border bg-app-surface p-5 lg:col-span-4">
          <div className="flex items-baseline justify-between border-b border-app-border pb-3">
            <span className="text-xs font-medium text-app-ink">Ringkasan progres</span>
            <span className="font-mono text-xs tabular-nums text-app-accent">
              {overallAvg}/100
            </span>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-app-elevated">
            <div
              className="h-full rounded-full bg-app-primary transition-all"
              style={{ width: `${Math.max(overallAvg, 2)}%` }}
            />
          </div>

          <dl className="mt-4 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <dt className="text-app-muted">Materi dibaca</dt>
              <dd className="font-mono tabular-nums text-app-ink">
                {completedSubmodules}/{TOTAL_SUBMODULES}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-app-muted">Praktik laptop</dt>
              <dd className="font-mono tabular-nums text-app-ink">
                {completedLabPhases}/{TOTAL_PHASES} fase
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-app-muted">Fase lulus (&ge; 70)</dt>
              <dd className="font-mono tabular-nums text-app-ink">
                {completedCount}/{TOTAL_PHASES} fase
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-app-muted">Total soal kuis</dt>
              <dd className="font-mono tabular-nums text-app-ink">{TOTAL_QUIZ_QUESTIONS} soal</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="mb-10 rounded-lg border border-app-border bg-app-surface px-5 py-4">
        <button
          type="button"
          onClick={() => setShowBeginnerGuide((prev) => !prev)}
          className="flex w-full items-center justify-between gap-4 text-left"
        >
          <div>
            <p className="text-sm font-medium text-app-ink">
              Baru mulai ngoding? Buka panduan singkat dulu
            </p>
            <p className="mt-0.5 text-xs text-app-muted">
              Cek aplikasi yang perlu dipasang di laptop &amp; cara pakai 5 tab belajar
            </p>
          </div>
          <span className="shrink-0 text-app-muted">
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
              <p className="text-xs font-medium text-app-ink">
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
                        className="flex items-center gap-2.5 text-left text-app-body hover:text-app-ink"
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-app-success" />
                        ) : (
                          <Square className="h-4 w-4 shrink-0 text-app-muted" />
                        )}
                        <span className={done ? 'line-through text-app-muted' : ''}>
                          {tool.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <p className="text-xs font-medium text-app-ink">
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
              <p className="border-l-2 border-app-border-strong pl-3 text-[11px] text-app-muted">
                Kalau Docker atau PostgreSQL masih terasa asing, nggak masalah. Kamu baru
                membutuhkannya saat masuk Blok D (Backend &amp; Database, mulai Fase 14).
              </p>
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-app-border pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-app-ink">Urutan belajar</h2>
            <p className="mt-1 text-xs text-app-muted">
              Fase {firstPhaseCode} sampai {lastPhaseCode} dikelompokkan dalam{' '}
              {CURRICULUM_BLOCKS.length} blok — idealnya dikerjakan berurutan supaya konsepnya
              nyambung.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pb-8 sm:grid-cols-3 lg:grid-cols-6">
          {blockSummaries.map((summary) => {
            const isBlockActive = summary.phases.some((p) => p.id === state.activePhaseId);
            return (
              <a
                key={summary.block.id}
                href={`#blok-${summary.block.id}`}
                className={`rounded-lg border p-3 transition-colors ${
                  isBlockActive
                    ? 'border-app-brand bg-app-surface'
                    : 'border-app-border bg-app-surface/70 hover:border-app-border-strong hover:bg-app-surface'
                }`}
              >
                <div className="flex items-baseline justify-between gap-1 font-mono text-[11px]">
                  <span className="font-semibold text-app-accent">Blok {summary.block.id}</span>
                  <span className="tabular-nums text-app-muted">{summary.averageScore}/100</span>
                </div>
                <p className="mt-1 text-xs font-semibold leading-snug text-app-ink">
                  {summary.block.title}
                </p>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-app-elevated">
                  <div
                    className="h-full rounded-full bg-app-brand transition-all"
                    style={{ width: `${summary.averageScore}%` }}
                  />
                </div>
                <p className="mt-1.5 font-mono text-[10px] text-app-muted tabular-nums">
                  {summary.completedSubmodules}/{summary.totalSubmodules} materi ·{' '}
                  {summary.phaseRangeLabel}
                </p>
              </a>
            );
          })}
        </div>

        <div className="space-y-10">
          {blockSummaries.map((summary) => (
            <div key={summary.block.id} id={`blok-${summary.block.id}`} className="scroll-mt-20">
              <div className="rounded-t-xl border border-app-border bg-app-surface px-5 py-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
                      Blok {summary.block.id} · {summary.phaseRangeLabel} · {summary.phaseCount} fase
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-app-ink">
                      {summary.block.title}
                    </h3>
                    <p className="mt-1 max-w-2xl text-xs leading-relaxed text-app-muted">
                      {summary.block.subtitle}
                    </p>
                  </div>

                  <div className="sm:min-w-[210px] sm:text-right">
                    <div className="flex items-baseline justify-between gap-3 sm:justify-end">
                      <span className="text-[11px] text-app-muted">Rata-rata blok</span>
                      <span className="font-mono text-sm font-semibold tabular-nums text-app-ink">
                        {summary.averageScore}/100
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-app-elevated">
                      <div
                        className="h-full rounded-full bg-app-primary transition-all"
                        style={{ width: `${summary.averageScore}%` }}
                      />
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] tabular-nums text-app-muted">
                      {summary.completedSubmodules}/{summary.totalSubmodules} materi ·{' '}
                      {summary.completedPhases}/{summary.phaseCount} fase lulus
                    </p>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-app-border rounded-b-xl border-x border-b border-app-border px-4 sm:px-5">
                {summary.phases.length === 0 ? (
                  <p className="py-6 text-xs text-app-muted">
                    Materi untuk blok ini sedang disiapkan.
                  </p>
                ) : (
                  summary.phases.map((phase) => {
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
                        className={`py-6 transition-colors ${
                          isCurrentActive ? '-mx-4 bg-app-surface/55 px-4 sm:-mx-5 sm:px-5' : ''
                        }`}
                      >
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start">
                          <div className="md:col-span-1">
                            <span className="font-mono text-sm font-semibold tabular-nums text-app-accent">
                              {String(phase.id).padStart(2, '0')}
                            </span>
                          </div>

                          <div className="md:col-span-7">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-mono text-[11px] text-app-muted">
                                {phase.layer} · ~{phase.estimatedMinutes} menit
                              </p>
                              {phase.status === 'draft' && (
                                <span className="rounded-md border border-app-accent/40 bg-app-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-app-accent">
                                  Segera hadir
                                </span>
                              )}
                              {phase.status === 'partial' && (
                                <span className="rounded-md border border-app-border-strong bg-app-elevated px-2 py-0.5 font-mono text-[10px] font-medium text-app-body">
                                  Materi awal tersedia
                                </span>
                              )}
                              {phase.status === 'ready' && phase.edition === 'new' && (
                                <span className="rounded-md border border-app-success-border bg-app-success-soft px-2 py-0.5 font-mono text-[10px] font-medium text-app-success">
                                  Kurikulum baru
                                </span>
                              )}
                              {phase.status === 'ready' && phase.edition === 'migrated' && (
                                <span className="rounded-md border border-app-border bg-app-elevated/70 px-2 py-0.5 font-mono text-[10px] font-medium text-app-muted">
                                  Materi pindahan
                                </span>
                              )}
                            </div>
                            <h3 className="mt-1 font-serif text-xl font-semibold text-app-ink">
                              {phase.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-app-body">
                              <span className="text-app-muted">Hasil akhir:</span>{' '}
                              {phase.posMilestone}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px]">
                              <span
                                className={`rounded-md border px-2 py-0.5 ${
                                  score.completedSubmoduleCount >= totalSubmodules
                                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                                    : 'border-app-border bg-app-elevated text-app-muted'
                                }`}
                              >
                                Materi {score.completedSubmoduleCount}/{totalSubmodules}
                              </span>
                              {phase.hasSimulator && (
                                <span
                                  className={`rounded-md border px-2 py-0.5 ${
                                    pProgress.simulatorExplored
                                      ? 'border-app-success-border bg-app-success-soft text-app-success'
                                      : 'border-app-border bg-app-elevated text-app-muted'
                                  }`}
                                >
                                  Simulator
                                </span>
                              )}
                              <span
                                className={`rounded-md border px-2 py-0.5 ${
                                  pProgress.challenge.passed
                                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                                    : 'border-app-border bg-app-elevated text-app-muted'
                                }`}
                              >
                                Tantangan
                              </span>
                              <span
                                className={`rounded-md border px-2 py-0.5 ${
                                  pProgress.scratch.passed
                                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                                    : 'border-app-border bg-app-elevated text-app-muted'
                                }`}
                              >
                                Dari Nol
                              </span>
                              <span
                                className={`rounded-md border px-2 py-0.5 ${
                                  score.completedLabStepCount >= totalLabSteps
                                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                                    : 'border-app-border bg-app-elevated text-app-muted'
                                }`}
                              >
                                Laptop {score.completedLabStepCount}/{totalLabSteps}
                              </span>
                              <span
                                className={`rounded-md border px-2 py-0.5 ${
                                  pProgress.quiz.completed
                                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                                    : 'border-app-border bg-app-elevated text-app-muted'
                                }`}
                              >
                                Kuis
                              </span>
                              {hasNotes && (
                                <span className="rounded-md border border-app-border-strong bg-app-elevated px-2 py-0.5 text-app-brand">
                                  Catatan
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2.5 md:col-span-4 md:justify-end">
                            <div className="mr-2 text-left md:text-right">
                              <p className="font-mono text-base font-semibold tabular-nums text-app-ink">
                                {score.total}
                                <span className="text-xs font-normal text-app-muted">/100</span>
                              </p>
                              <p className="font-mono text-[11px] text-app-muted">
                                Nilai {score.grade}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onOpenPhase(phase.id, undefined, 'lab')}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-app-border-strong bg-app-elevated px-3 py-2 text-xs font-medium text-app-ink transition-colors hover:border-app-brand hover:bg-app-hover"
                            >
                              <Laptop className="h-3.5 w-3.5 text-app-accent" />
                              Praktik
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenPhase(phase.id)}
                              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                                score.total > 0
                                  ? 'border border-app-brand bg-app-elevated text-app-brand hover:border-app-primary hover:bg-app-primary hover:text-white'
                                  : 'bg-app-primary text-white hover:bg-app-primary-hover'
                              }`}
                            >
                              {score.total > 0 ? 'Buka Fase' : 'Mulai Fase'}
                            </button>
                          </div>
                        </div>

                        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-app-elevated">
                          <div
                            className="h-full rounded-full bg-app-brand transition-all"
                            style={{ width: `${score.total}%` }}
                          />
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                          {phase.submodules.map((sub) => {
                            const isDone = completedSet.has(sub.id);
                            return (
                              <button
                                key={sub.id}
                                type="button"
                                onClick={() => onOpenPhase(phase.id, sub.id)}
                                className="group flex items-start gap-2 rounded-md border border-transparent bg-app-surface/70 px-3 py-2 text-left transition-colors hover:border-app-border hover:bg-app-elevated"
                              >
                                {isDone ? (
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-app-success" />
                                ) : (
                                  <span className="mt-0.5 shrink-0 font-mono text-[11px] font-semibold text-app-accent">
                                    {sub.code}
                                  </span>
                                )}
                                <span className="text-xs leading-snug text-app-body group-hover:text-app-ink">
                                  {isDone && (
                                    <span className="mr-1.5 font-mono text-[11px] font-semibold text-app-success">
                                      {sub.code}
                                    </span>
                                  )}
                                  {sub.title}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
