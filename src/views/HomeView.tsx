import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Laptop,
  Square,
} from 'lucide-react';
import { PHASES } from '../data/curriculum';
import type { MasteryProgressState, PhaseId, WorkspaceTab } from '../types';
import {
  calculateOverallAverage,
  calculatePhaseBreakdown,
  countCompletedPhases,
  countCompletedSubmodules,
  SUBMODULES_PER_PHASE,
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
  const activePhase = PHASES.find((p) => p.id === state.activePhaseId) ?? PHASES[0];

  const completedLabPhases = PHASES.filter(
    (p) => state.phases[p.id].completedLabSteps.length >= p.handsOnLab.steps.length
  ).length;

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <section className="grid grid-cols-1 gap-10 pb-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <p className="font-mono text-xs text-app-muted">
            {TOTAL_PHASES} fase · {TOTAL_SUBMODULES} sub-modul · studi kasus TokoKarsa POS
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
                  { id: 'pg', label: 'PostgreSQL 16 / Docker (Boleh menyusul di Fase 00.2)' },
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
                Kalau Docker atau PostgreSQL masih terasa asing di Fase 00, nggak masalah. Targetnya
                di awal cuma sampai bisa nyala dulu — detailnya dibahas lagi di Fase 04 &amp; 05.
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
              Fase 00 sampai 09 — idealnya dikerjakan berurutan supaya konsepnya nyambung.
            </p>
          </div>
        </div>

        <div className="divide-y divide-app-border border-t border-b border-app-border">
          {PHASES.map((phase) => {
            const pProgress = state.phases[phase.id];
            const totalLabSteps = phase.handsOnLab.steps.length;
            const score = calculatePhaseBreakdown(pProgress, totalLabSteps);
            const completedSet = new Set(pProgress.completedSubmodules);
            const hasNotes = pProgress.notes.trim().length > 0;
            const isCurrentActive = state.activePhaseId === phase.id;

            return (
              <article
                key={phase.id}
                className={`py-6 transition-colors ${isCurrentActive ? 'bg-app-surface/55 -mx-4 px-4 rounded-lg' : ''}`}
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-1">
                    <span className="font-mono text-sm font-semibold tabular-nums text-app-accent">
                      {String(phase.id).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="md:col-span-7">
                    <p className="font-mono text-[11px] text-app-muted">
                      {phase.layer} · ~{phase.estimatedMinutes} menit
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-app-ink">
                      {phase.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-app-body">
                      <span className="text-app-muted">Hasil akhir:</span> {phase.posMilestone}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px]">
                      <span
                        className={`rounded-md border px-2 py-0.5 ${
                          score.completedSubmoduleCount >= SUBMODULES_PER_PHASE
                            ? 'border-app-success-border bg-app-success-soft text-app-success'
                            : 'border-app-border bg-app-elevated text-app-muted'
                        }`}
                      >
                        Materi {score.completedSubmoduleCount}/{SUBMODULES_PER_PHASE}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 ${
                          pProgress.simulatorExplored
                            ? 'border-app-success-border bg-app-success-soft text-app-success'
                            : 'border-app-border bg-app-elevated text-app-muted'
                        }`}
                      >
                        Simulator
                      </span>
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
                          ? 'border border-app-brand bg-app-elevated text-app-brand hover:bg-app-primary hover:border-app-primary hover:text-white'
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
          })}
        </div>
      </section>
    </div>
  );
}
