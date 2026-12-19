import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Compass, Laptop, Sparkles, Square } from 'lucide-react';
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
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
      <section className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-app-border-strong bg-app-surface px-3.5 py-1 font-mono text-xs text-app-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {TOTAL_PHASES} Fase · {TOTAL_SUBMODULES} Sub-Modul · 10 Lab Praktik Laptop
            </span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.14] tracking-tight text-app-ink sm:text-5xl">
            Rakit Aplikasi Web &amp; PostgreSQL dari Folder Kosong hingga Produksi
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-app-body">
            Kurikulum belajar mandiri standar industri mulai dari{' '}
            <strong className="font-semibold text-app-ink">
              Fase 00 (Setup Terminal, PostgreSQL Lokal, CORS &amp; DOM)
            </strong>
            , React, Express, ACID PostgreSQL, Keamanan OWASP,{' '}
            <strong className="font-semibold text-app-ink">
              Zod, TanStack Query, Upload S3 &amp; Webhook QRIS
            </strong>
            , hingga{' '}
            <strong className="font-semibold text-app-ink">
              Docker, CI/CD GitHub Actions &amp; Deploy
            </strong>
            . Setiap fase dilengkapi tab{' '}
            <strong className="font-semibold text-app-brand">Praktik di Laptop</strong> untuk
            membangun proyek nyata <strong>TokoKarsa POS</strong> di komputer Anda sendiri.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenPhase(activePhase.id, state.activeSubmoduleId)}
              className="inline-flex items-center gap-2 rounded-lg bg-app-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-app-primary-hover"
            >
              Lanjutkan Fase {String(activePhase.id).padStart(2, '0')} · {activePhase.shortTitle}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenPhase(activePhase.id, undefined, 'lab')}
              className="inline-flex items-center gap-2 rounded-lg border border-app-border-strong bg-app-surface px-4 py-2.5 text-sm font-medium text-app-ink transition-colors hover:border-app-brand hover:bg-app-elevated"
            >
              <Laptop className="h-4 w-4 text-app-accent" />
              Praktik Laptop Fase {String(activePhase.id).padStart(2, '0')}
            </button>
            <button
              type="button"
              onClick={onOpenTranscript}
              className="rounded-lg border border-app-border bg-app-elevated/70 px-4 py-2.5 text-sm font-medium text-app-body transition-colors hover:bg-app-hover hover:text-app-ink"
            >
              Transkrip &amp; Cadangan
            </button>
          </div>
        </div>

        <div className="app-card-shadow rounded-2xl border border-app-border-strong bg-app-surface p-6 lg:col-span-5">
          <div className="flex items-baseline justify-between border-b border-app-border pb-3.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
              Dasbor Penguasaan Pribadi
            </span>
            <span className="rounded-md bg-app-elevated px-2.5 py-0.5 font-mono text-xs font-semibold text-app-brand">
              TokoKarsa POS
            </span>
          </div>

          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <dt className="text-app-muted">Stack Lengkap</dt>
              <dd className="font-mono text-app-ink">TS · React · Express · Postgres · Docker</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-app-muted">Sub-Modul Dibaca</dt>
              <dd className="font-mono font-semibold text-app-ink">
                {completedSubmodules} / {TOTAL_SUBMODULES} Sub-Modul
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-app-muted">Praktik Laptop Tuntas</dt>
              <dd className="font-mono font-semibold text-app-success">
                {completedLabPhases} / {TOTAL_PHASES} Fase
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-app-muted">Fase Tuntas (&ge; 70)</dt>
              <dd className="font-mono font-semibold text-app-ink">
                {completedCount} / {TOTAL_PHASES} Fase
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-app-muted">Rata-Rata Penguasaan</dt>
              <dd className="font-mono text-sm font-semibold text-app-accent">{overallAvg} / 100</dd>
            </div>
          </dl>

          <div className="mt-4">
            <div className="h-2 w-full overflow-hidden rounded-full bg-app-elevated">
              <div
                className="h-full rounded-full bg-app-brand transition-all"
                style={{ width: `${Math.max(overallAvg, 2)}%` }}
              />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-4 gap-2 text-center font-mono text-[10px]">
            <div className="rounded-lg border border-app-border bg-app-elevated/70 p-2.5">
              <p className="text-sm font-semibold text-app-brand">{TOTAL_SUBMODULES}</p>
              <p className="mt-0.5 text-app-muted">Sub-Modul</p>
            </div>
            <div className="rounded-lg border border-app-border bg-app-elevated/70 p-2.5">
              <p className="text-sm font-semibold text-app-accent">{TOTAL_PHASES}</p>
              <p className="mt-0.5 text-app-muted">Lab Laptop</p>
            </div>
            <div className="rounded-lg border border-app-border bg-app-elevated/70 p-2.5">
              <p className="text-sm font-semibold text-app-success">{TOTAL_PHASES}</p>
              <p className="mt-0.5 text-app-muted">Simulator</p>
            </div>
            <div className="rounded-lg border border-app-border bg-app-elevated/70 p-2.5">
              <p className="text-sm font-semibold text-app-ink">{TOTAL_QUIZ_QUESTIONS}</p>
              <p className="mt-0.5 text-app-muted">Soal Kuis</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 rounded-2xl border border-app-border-strong bg-app-surface/90 p-5">
        <button
          type="button"
          onClick={() => setShowBeginnerGuide((prev) => !prev)}
          className="flex w-full items-center justify-between gap-4 text-left"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-app-border bg-app-elevated text-app-accent">
              <Compass className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-app-accent">
                Baru Pertama Kali Ngoding?
              </p>
              <h2 className="font-serif text-lg font-semibold text-app-ink">
                Panduan Orientasi Pemula: Cek Prasyarat Laptop &amp; Alur 5 Tab Belajar
              </h2>
            </div>
          </div>
          <span className="shrink-0 text-app-muted">
            {showBeginnerGuide ? (
              <ChevronUp className="h-5 w-5" />
            ) : (
              <ChevronDown className="h-5 w-5" />
            )}
          </span>
        </button>

        {showBeginnerGuide && (
          <div className="mt-5 grid grid-cols-1 gap-6 border-t border-app-border pt-5 md:grid-cols-2">
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-app-brand">
                1. Cek Perkakas Wajib di Laptop
              </p>
              <p className="text-xs leading-relaxed text-app-muted">
                Centang perkakas yang sudah terpasang di laptop Anda sebelum masuk ke tab{' '}
                <strong className="text-app-ink">Praktik di Laptop</strong>:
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
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-app-accent">
                2. Cara Belajar Efektif di Setiap Fase
              </p>
              <ol className="space-y-1.5 text-app-body">
                <li>
                  <strong className="text-app-ink">01 Materi &amp; Bedah Sintaks:</strong> Baca
                  penjelasan bahasa awam lalu klik setiap baris kode untuk melihat fungsi tiap kata.
                </li>
                <li>
                  <strong className="text-app-ink">02 Tantangan Kode:</strong> Lengkapi bagian kode
                  yang kosong untuk melatih ingatan sintaks.
                </li>
                <li>
                  <strong className="text-app-ink">03 Buat Dari Nol:</strong> Tulis kode mengikuti
                  langkah bertahap, lalu uji di <em>Sandbox Browser</em> (untuk JS/TS).
                </li>
                <li>
                  <strong className="text-app-ink">04 Praktik di Laptop:</strong> Terapkan langsung
                  di folder proyek TokoKarsa POS milik Anda.
                </li>
                <li>
                  <strong className="text-app-ink">05 Kuis &amp; Catatan:</strong> Uji pemahaman
                  akhir fase sebelum lanjut ke fase berikutnya.
                </li>
              </ol>
              <p className="rounded-lg border border-app-border bg-app-elevated/60 p-2.5 text-[11px] text-app-muted">
                <strong className="text-app-ink">Tips Fase 00:</strong> Jika Docker atau PostgreSQL
                terasa asing di hari pertama, fokus saja sampai server lokalnya menyala dulu —
                konsep mendalamnya akan dibahas tuntas di Fase 04 &amp; Fase 05.
              </p>
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-app-border pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-app-accent">
              Silabus Lengkap · Fase 00 s.d. Fase 09 ({TOTAL_PHASES} × {SUBMODULES_PER_PHASE}{' '}
              Sub-Modul)
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-app-ink sm:text-3xl">
              Peta Jalan Merakit Web Full-Stack &amp; PostgreSQL dari Nol
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-app-muted">
            Mulai dari <strong className="text-app-ink">Fase 00</strong> untuk merakit folder kosong
            di komputer Anda, lalu lanjutkan tiap fase secara berurutan hingga aplikasi siap
            produksi.
          </p>
        </div>

        <div className="space-y-5">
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
                className={`app-card-shadow rounded-2xl border bg-app-surface p-5 transition-all sm:p-6 ${
                  isCurrentActive
                    ? 'border-app-brand/60 ring-1 ring-app-brand/25'
                    : 'border-app-border hover:border-app-border-strong'
                }`}
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start">
                  <div className="flex items-center gap-3 md:col-span-1 md:flex-col md:items-start">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-app-border-strong bg-app-elevated font-mono text-base font-bold text-app-accent">
                      {String(phase.id).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="md:col-span-7">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-app-muted">
                      {phase.layer} · ~{phase.estimatedMinutes} mnt
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-app-ink">
                      {phase.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-app-body">
                      <span className="font-semibold text-app-brand">Milestone POS:</span>{' '}
                      {phase.posMilestone}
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
                      <p className="font-mono text-lg font-bold tabular-nums text-app-brand">
                        {score.total}
                        <span className="text-xs font-normal text-app-muted">/100</span>
                      </p>
                      <p className="font-mono text-[11px] text-app-muted">
                        Tingkat {score.grade}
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

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {phase.submodules.map((sub) => {
                    const isDone = completedSet.has(sub.id);
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => onOpenPhase(phase.id, sub.id)}
                        className="group flex items-start gap-2.5 rounded-xl border border-app-border bg-app-elevated/65 px-3.5 py-2.5 text-left transition-all hover:border-app-brand/70 hover:bg-app-hover"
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
