import { type PointerEvent, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Laptop,
  Pause,
  Play,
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
import type { UiThemeId } from '../utils/theme';
import { AmbientHeroCanvas, type HeroPointerState } from '../components/AmbientHeroCanvas';
import { ArcticSnowscapeHero } from '../components/ArcticSnowscapeHero';
import { HeroCodePreview } from '../components/HeroCodePreview';
import { SpotlightCard } from '../components/SpotlightCard';

interface HomeViewProps {
  state: MasteryProgressState;
  theme: UiThemeId;
  onOpenPhase: (phaseId: PhaseId, submoduleId?: string, tab?: WorkspaceTab) => void;
  onOpenTranscript: () => void;
}

export function HomeView({ state, theme, onOpenPhase, onOpenTranscript }: HomeViewProps) {
  const [showBeginnerGuide, setShowBeginnerGuide] = useState(false);
  const [checkedTools, setCheckedTools] = useState<Record<string, boolean>>({});
  const [isCanvasPaused, setIsCanvasPaused] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const heroPointerRef = useRef<HeroPointerState>({ x: 0.5, y: 0.5, active: false });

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

  const totalMinutes = PHASE_META.reduce((sum, p) => sum + p.estimatedMinutes, 0);
  const totalHours = Math.max(1, Math.round(totalMinutes / 60));

  const handleHeroPointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    heroPointerRef.current = {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
      active: true,
    };
  };

  const handleHeroPointerLeave = () => {
    heroPointerRef.current = {
      ...heroPointerRef.current,
      active: false,
    };
  };

  return (
    <div>
      <section
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative overflow-hidden border-b border-app-border bg-app-canvas-alt"
      >
        {theme === 'ice-light' ? (
          <ArcticSnowscapeHero
            isPaused={isCanvasPaused}
            pointerRef={heroPointerRef}
          />
        ) : (
          <AmbientHeroCanvas
            theme={theme}
            isPaused={isCanvasPaused}
            pointerRef={heroPointerRef}
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-app-canvas to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-0 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
          {theme === 'ice-light' ? (
            <div className="max-w-xl pb-10 sm:pb-14 lg:max-w-[54%] lg:pb-16">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-app-subtle">
                <span className="h-1.5 w-1.5 rounded-full bg-app-brand" />
                <span>
                  Studio Kurikulum · {CURRICULUM_BLOCKS.length} Blok · {TOTAL_PHASES} Fase · F
                  {firstPhaseCode}—F{lastPhaseCode}
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-app-ink sm:text-5xl lg:text-[3.5rem]">
                Rekayasa Web Full-Stack &amp; PostgreSQL{' '}
                <span className="font-editorial italic font-normal text-app-brand">dari nol</span>{' '}
                sampai produksi.
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-7 text-app-body sm:text-[15px]">
                Panduan terstruktur untuk merakit aplikasi kasir{' '}
                <strong className="font-semibold text-app-ink">TokoKarsa POS</strong> langsung di
                laptop sendiri: mulai dari terminal, HTML/CSS, JavaScript, React, Express,
                PostgreSQL, keamanan, hingga testing dan Docker.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenPhase(activePhase.id, state.activeSubmoduleId)}
                  className="inline-flex items-center gap-2 rounded-full bg-app-cta-bg px-6 py-2.5 text-sm font-semibold text-app-cta-ink transition-all duration-200 hover:bg-app-cta-hover"
                >
                  <span>
                    {overallAvg > 0
                      ? `Lanjutkan Fase F${activePhaseCode}`
                      : `Mulai Fase F${activePhaseCode}`}
                  </span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>

                <a
                  href="#peta-kurikulum"
                  className="inline-flex items-center gap-2 rounded-full border border-app-border-strong bg-app-surface/75 px-5 py-2.5 text-sm font-medium text-app-ink backdrop-blur-sm transition-all duration-200 hover:border-app-brand/50 hover:bg-app-surface"
                >
                  Lihat Peta {TOTAL_PHASES} Fase
                </a>

                <button
                  type="button"
                  onClick={() => onOpenPhase(activePhase.id, undefined, 'lab')}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-app-subtle transition-colors hover:text-app-ink"
                >
                  <Laptop className="h-3.5 w-3.5 text-app-brand" strokeWidth={1.5} />
                  Praktik Laptop
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-app-subtle">
                    <span className="h-1.5 w-1.5 rounded-full bg-app-brand" />
                    <span>
                      Studio Kurikulum · {CURRICULUM_BLOCKS.length} Blok · {TOTAL_PHASES} Fase · F
                      {firstPhaseCode}—F{lastPhaseCode}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-app-body sm:text-[15px]">
                    Panduan terstruktur untuk merakit aplikasi kasir{' '}
                    <strong className="font-semibold text-app-ink">TokoKarsa POS</strong> langsung
                    di laptop sendiri: mulai dari terminal, HTML/CSS, JavaScript, React, Express,
                    PostgreSQL, keamanan, hingga testing dan Docker.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenPhase(activePhase.id, state.activeSubmoduleId)}
                    className="inline-flex items-center gap-2 rounded-full bg-app-cta-bg px-6 py-2.5 text-sm font-semibold text-app-cta-ink transition-all duration-200 hover:bg-app-cta-hover"
                  >
                    <span>
                      {overallAvg > 0
                        ? `Lanjutkan Fase F${activePhaseCode}`
                        : `Mulai Fase F${activePhaseCode}`}
                    </span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>

                  <a
                    href="#peta-kurikulum"
                    className="inline-flex items-center gap-2 rounded-full border border-app-border-strong bg-transparent px-5 py-2.5 text-sm font-medium text-app-ink transition-all duration-200 hover:border-app-brand/50 hover:bg-app-surface/40"
                  >
                    Lihat Peta {TOTAL_PHASES} Fase
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenPhase(activePhase.id, undefined, 'lab')}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-app-subtle transition-colors hover:text-app-ink"
                  >
                    <Laptop className="h-3.5 w-3.5 text-app-brand" strokeWidth={1.5} />
                    Praktik Laptop
                  </button>
                </div>
              </div>

              <h1 className="mt-10 max-w-5xl text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-app-ink sm:mt-12 sm:text-6xl lg:text-[4.25rem]">
                Rekayasa Web Full-Stack &amp; PostgreSQL{' '}
                <span className="font-editorial italic font-normal text-app-brand">dari nol</span>{' '}
                sampai produksi.
              </h1>
            </>
          )}

          {/* Tactile Media-Style Control Bar */}
          <div className="mt-10 flex flex-wrap items-center gap-4 pb-8 sm:mt-12">
            <button
              type="button"
              onClick={() => setIsCanvasPaused((prev) => !prev)}
              aria-label={isCanvasPaused ? 'Putar animasi latar' : 'Jeda animasi latar'}
              aria-pressed={isCanvasPaused}
              title={isCanvasPaused ? 'Putar animasi latar' : 'Jeda animasi latar'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-app-border-strong bg-app-surface/80 text-app-ink backdrop-blur-sm transition-all duration-200 hover:border-app-brand/50 hover:text-app-brand"
            >
              {isCanvasPaused ? (
                <Play className="ml-0.5 h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Pause className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>

            <div className="min-w-[240px] flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="font-medium text-app-body">
                    Penguasaan Kurikulum ·{' '}
                    <span className="font-mono tabular-nums text-app-ink">
                      {completedSubmodules}/{TOTAL_SUBMODULES}
                    </span>{' '}
                    sub-modul
                  </span>
                  <button
                    type="button"
                    onClick={onOpenTranscript}
                    className="hidden font-mono text-[11px] text-app-muted underline-offset-4 transition-colors hover:text-app-brand hover:underline sm:inline"
                  >
                    Buka Transkrip
                  </button>
                </div>

                <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums">
                  <span className="font-semibold text-app-brand">{overallAvg}%</span>
                  <span className="hidden text-app-muted sm:inline">
                    Animasi: {isCanvasPaused ? 'Dijeda' : 'Aktif'}
                  </span>
                </div>
              </div>

              <div
                role="progressbar"
                aria-label="Persentase penguasaan kurikulum"
                aria-valuenow={overallAvg}
                aria-valuemin={0}
                aria-valuemax={100}
                className="relative mt-2.5 h-1.5 w-full rounded-full bg-app-border-strong/50"
              >
                <div
                  className="h-full rounded-full bg-app-brand transition-all duration-300"
                  style={{ width: `${Math.max(overallAvg, 0)}%` }}
                />
                {CURRICULUM_BLOCKS.slice(1).map((_, idx) => (
                  <span
                    key={idx}
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 w-px bg-app-canvas/80"
                    style={{ left: `${((idx + 1) / CURRICULUM_BLOCKS.length) * 100}%` }}
                  />
                ))}
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-app-canvas bg-app-ink transition-all duration-300"
                  style={{ left: `${Math.min(100, Math.max(0, overallAvg))}%` }}
                />
              </div>
            </div>
          </div>

          {/* 4-Column Hairline Metrics Strip */}
          <dl className="grid grid-cols-2 divide-y divide-app-border border-t border-app-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="py-5 pr-4 sm:px-5 sm:first:pl-0">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-app-muted">
                Total Kurikulum
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-app-ink">
                {TOTAL_PHASES} Fase
              </dd>
              <p className="mt-0.5 font-mono text-[11px] text-app-subtle">
                Blok A–F · F{firstPhaseCode}–F{lastPhaseCode}
              </p>
            </div>
            <div className="py-5 pl-4 sm:px-5">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-app-muted">
                Jam Belajar
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-app-ink">
                ~{totalHours} Jam
              </dd>
              <p className="mt-0.5 font-mono text-[11px] tabular-nums text-app-subtle">
                {totalMinutes.toLocaleString('id-ID')} menit estimasi
              </p>
            </div>
            <div className="py-5 pr-4 sm:px-5">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-app-muted">
                Sub-Modul Selesai
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-app-ink">
                {completedSubmodules}
                <span className="text-sm font-normal text-app-muted">/{TOTAL_SUBMODULES}</span>
              </dd>
              <p className="mt-0.5 font-mono text-[11px] tabular-nums text-app-subtle">
                {completedLabPhases}/{TOTAL_PHASES} lab laptop
              </p>
            </div>
            <div className="py-5 pl-4 sm:px-5 sm:last:pr-0">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-app-muted">
                Skor Rata-Rata
              </dt>
              <dd className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-app-brand">
                {overallAvg}
                <span className="text-sm font-normal text-app-muted">/100</span>
              </dd>
              <p className="mt-0.5 font-mono text-[11px] tabular-nums text-app-subtle">
                {completedCount}/{TOTAL_PHASES} fase lulus
              </p>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Compact Studio Preview + Beginner Checklist */}
        <section className="grid grid-cols-1 gap-8 pb-14 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-app-brand">
              Alur Kerja Praktik
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-app-ink sm:text-[1.75rem]">
              Satu Proyek Nyata, Dirakit Bertahap dari Terminal hingga Docker
            </h2>
            <p className="text-sm leading-7 text-app-body">
              Setiap fase menggabungkan konsep terstruktur, bedah kode baris demi baris, latihan
              sandbox di browser, panduan praktik lokal di laptop, serta kuis evaluatif.
            </p>

            <div className="rounded-xl border border-app-border bg-app-surface p-4">
              <button
                type="button"
                onClick={() => setShowBeginnerGuide((prev) => !prev)}
                aria-expanded={showBeginnerGuide}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <div>
                  <p className="text-sm font-semibold text-app-ink">
                    Baru mulai ngoding? Buka panduan singkat dulu
                  </p>
                  <p className="mt-0.5 text-xs text-app-muted">
                    Cek aplikasi di laptop &amp; cara pakai 5 tab belajar
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-app-border-strong bg-app-elevated p-1.5 text-app-brand">
                  {showBeginnerGuide ? (
                    <ChevronUp className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </span>
              </button>

              {showBeginnerGuide && (
                <div className="mt-4 space-y-5 border-t border-app-border pt-4">
                  <div className="space-y-2.5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
                      1. Cek aplikasi di laptop
                    </p>
                    <p className="text-xs leading-relaxed text-app-muted">
                      Centang yang sudah terpasang sebelum membuka tab{' '}
                      <strong className="font-medium text-app-ink">Praktik di Laptop</strong>:
                    </p>
                    <ul className="space-y-2 text-xs">
                      {[
                        { id: 'vscode', label: 'VS Code (Editor kode utama)' },
                        { id: 'node', label: 'Node.js LTS v20+ (Menjalankan JS/TS & npm)' },
                        { id: 'git', label: 'Git (Simpan riwayat kode agar aman bereksperimen)' },
                        {
                          id: 'pg',
                          label: 'PostgreSQL 16 / Docker (Boleh menyusul di Blok D · F14)',
                        },
                      ].map((tool) => {
                        const done = Boolean(checkedTools[tool.id]);
                        return (
                          <li key={tool.id}>
                            <button
                              type="button"
                              onClick={() =>
                                setCheckedTools((prev) => ({
                                  ...prev,
                                  [tool.id]: !prev[tool.id],
                                }))
                              }
                              className="flex items-center gap-2.5 text-left text-app-body transition-colors hover:text-app-ink"
                            >
                              {done ? (
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0 text-app-success"
                                  strokeWidth={1.5}
                                />
                              ) : (
                                <Square
                                  className="h-4 w-4 shrink-0 text-app-muted"
                                  strokeWidth={1.5}
                                />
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

                  <div className="space-y-2 text-xs leading-relaxed">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-app-brand">
                      2. Cara pakai 5 tab di tiap fase
                    </p>
                    <ol className="space-y-1.5 text-app-body">
                      <li>
                        <strong className="font-medium text-app-ink">01 Materi:</strong> Baca
                        konsepnya dengan bahasa tenang, lalu klik baris kode untuk melihat fungsi
                        tiap bagian.
                      </li>
                      <li>
                        <strong className="font-medium text-app-ink">02 Latihan Kode:</strong> Isi
                        bagian kosong agar sintaks makin terbiasa.
                      </li>
                      <li>
                        <strong className="font-medium text-app-ink">03 Buat dari Nol:</strong>{' '}
                        Tulis sendiri mengikuti langkah panduan, lalu uji di sandbox browser
                        (JS/TS).
                      </li>
                      <li>
                        <strong className="font-medium text-app-ink">04 Praktik di Laptop:</strong>{' '}
                        Ketik dan jalankan langsung di folder proyek TokoKarsa POS.
                      </li>
                      <li>
                        <strong className="font-medium text-app-ink">05 Kuis &amp; Catatan:</strong>{' '}
                        Evaluasi pemahaman akhir sebelum melangkah ke fase berikutnya.
                      </li>
                    </ol>
                    <p className="rounded-lg border border-app-border bg-app-elevated px-3 py-2 text-[11px] text-app-body">
                      Docker atau PostgreSQL baru dibutuhkan saat masuk Blok D (Backend &amp;
                      Database, mulai F14).
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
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

        {/* Peta Kurikulum 6 Blok & 24 Fase */}
        <section id="peta-kurikulum" className="scroll-mt-20 border-t border-app-border pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-app-brand">
                Peta Kurikulum
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-app-ink sm:text-3xl">
                {CURRICULUM_BLOCKS.length} Blok &amp; {TOTAL_PHASES} Fase Belajar
              </h2>
              <p className="mt-1.5 text-sm text-app-muted">
                Fase F{firstPhaseCode} sampai F{lastPhaseCode} disusun berurutan agar setiap
                konsep saling menguatkan.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenTranscript}
              className="rounded-full border border-app-border-strong bg-app-surface px-4 py-1.5 font-mono text-xs text-app-body transition-colors hover:border-app-brand/45 hover:text-app-ink"
            >
              Lihat Transkrip Lengkap
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pb-12 sm:grid-cols-3 lg:grid-cols-6">
            {blockSummaries.map((summary) => {
              const isBlockActive = summary.phases.some((p) => p.id === state.activePhaseId);
              return (
                <SpotlightCard
                  key={summary.block.id}
                  as="a"
                  href={`#blok-${summary.block.id}`}
                  className={`block rounded-xl border p-4 ${
                    isBlockActive
                      ? 'border-app-brand/50 bg-app-elevated'
                      : 'border-app-border bg-app-surface'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-1 font-mono text-[11px]">
                    <span className="font-semibold tracking-wide text-app-brand">
                      BLOK {summary.block.id}
                    </span>
                    <span className="tabular-nums text-app-muted">{summary.averageScore}%</span>
                  </div>
                  <p className="mt-2 text-xs font-semibold leading-snug text-app-ink">
                    {summary.block.title}
                  </p>
                  <div className="mt-3 h-px w-full overflow-hidden bg-app-border-strong">
                    <div
                      className="h-full bg-app-brand transition-all duration-300"
                      style={{ width: `${summary.averageScore}%` }}
                    />
                  </div>
                  <p className="mt-2.5 font-mono text-[10.5px] tabular-nums text-app-muted">
                    {summary.completedSubmodules}/{summary.totalSubmodules} materi ·{' '}
                    {summary.phaseRangeLabel}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>

          <div className="space-y-14">
            {blockSummaries.map((summary) => (
              <div key={summary.block.id} id={`blok-${summary.block.id}`} className="scroll-mt-20">
                <div className="flex flex-col gap-4 border-b border-app-border pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-app-brand">
                      Blok {summary.block.id} · {summary.phaseRangeLabel} · {summary.phaseCount}{' '}
                      fase
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-app-ink sm:text-2xl">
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
                    <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-app-elevated">
                      <div
                        className="h-full rounded-full bg-app-brand transition-all duration-300"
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
                      const phaseCode = String(phase.id).padStart(2, '0');

                      return (
                        <SpotlightCard
                          key={phase.id}
                          as="article"
                          className={`flex flex-col justify-between rounded-xl border p-5 ${
                            isCurrentActive
                              ? 'border-app-brand/55 bg-app-elevated'
                              : 'border-app-border bg-app-surface'
                          }`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="inline-flex items-center rounded-full border border-app-border-strong bg-app-canvas px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-app-brand">
                                F{phaseCode}
                              </span>

                              <span className="font-mono text-xs font-semibold tabular-nums text-app-ink">
                                {score.total}
                                <span className="font-normal text-app-muted">
                                  /100 ({score.grade})
                                </span>
                              </span>
                            </div>

                            <h4 className="mt-3 text-lg font-semibold tracking-tight text-app-ink">
                              {phase.title}
                            </h4>
                            <p className="mt-0.5 font-mono text-[11px] tabular-nums text-app-muted">
                              {phase.layer} · ~{phase.estimatedMinutes} menit
                            </p>
                            <p className="mt-2.5 text-xs leading-relaxed text-app-body">
                              <span className="text-app-muted">Hasil akhir:</span>{' '}
                              {phase.posMilestone}
                            </p>

                            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-app-border-strong/50">
                              <div
                                className="h-full rounded-full bg-app-brand transition-all duration-300"
                                style={{ width: `${score.total}%` }}
                              />
                            </div>

                            <div className="mt-3.5 flex flex-wrap gap-1.5 font-mono text-[10.5px]">
                              <span
                                className={`rounded-md border px-2 py-0.5 tabular-nums ${
                                  score.completedSubmoduleCount >= totalSubmodules
                                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                                    : 'border-app-border bg-app-canvas/60 text-app-muted'
                                }`}
                              >
                                Materi {score.completedSubmoduleCount}/{totalSubmodules}
                              </span>
                              {phase.hasSimulator && (
                                <span
                                  className={`rounded-md border px-2 py-0.5 ${
                                    pProgress.simulatorExplored
                                      ? 'border-app-success-border bg-app-success-soft text-app-success'
                                      : 'border-app-border bg-app-canvas/60 text-app-muted'
                                  }`}
                                >
                                  Simulator
                                </span>
                              )}
                              <span
                                className={`rounded-md border px-2 py-0.5 ${
                                  pProgress.challenge.passed
                                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                                    : 'border-app-border bg-app-canvas/60 text-app-muted'
                                }`}
                              >
                                Tantangan
                              </span>
                              <span
                                className={`rounded-md border px-2 py-0.5 ${
                                  pProgress.scratch.passed
                                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                                    : 'border-app-border bg-app-canvas/60 text-app-muted'
                                }`}
                              >
                                Dari Nol
                              </span>
                              <span
                                className={`rounded-md border px-2 py-0.5 tabular-nums ${
                                  score.completedLabStepCount >= totalLabSteps
                                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                                    : 'border-app-border bg-app-canvas/60 text-app-muted'
                                }`}
                              >
                                Laptop {score.completedLabStepCount}/{totalLabSteps}
                              </span>
                              <span
                                className={`rounded-md border px-2 py-0.5 ${
                                  pProgress.quiz.completed
                                    ? 'border-app-success-border bg-app-success-soft text-app-success'
                                    : 'border-app-border bg-app-canvas/60 text-app-muted'
                                }`}
                              >
                                Kuis
                              </span>
                              {hasNotes && (
                                <span className="rounded-md border border-app-brand/30 bg-app-accent-soft px-2 py-0.5 text-app-brand">
                                  Catatan
                                </span>
                              )}
                            </div>

                            <details open={isCurrentActive} className="group mt-4">
                              <summary className="cursor-pointer list-none font-mono text-[11px] font-medium text-app-muted transition-colors hover:text-app-brand">
                                <span className="inline-flex items-center gap-1">
                                  <ChevronDown
                                    className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-180"
                                    strokeWidth={1.5}
                                  />
                                  Daftar sub-modul ({phase.submodules.length})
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
                                      className="flex items-start gap-2 rounded-lg border border-transparent px-2.5 py-1.5 text-left transition-colors hover:border-app-border hover:bg-app-canvas/50"
                                    >
                                      {isDone ? (
                                        <CheckCircle2
                                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-app-success"
                                          strokeWidth={1.5}
                                        />
                                      ) : (
                                        <span className="mt-0.5 shrink-0 font-mono text-[10.5px] font-semibold tabular-nums text-app-brand">
                                          {sub.code}
                                        </span>
                                      )}
                                      <span className="text-xs leading-snug text-app-body hover:text-app-ink">
                                        {isDone && (
                                          <span className="mr-1.5 font-mono text-[10.5px] font-semibold tabular-nums text-app-success">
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
                              className="inline-flex items-center gap-1.5 rounded-full border border-app-border-strong bg-transparent px-3.5 py-1.5 text-xs font-medium text-app-ink transition-colors hover:border-app-brand/45 hover:bg-app-hover/50"
                            >
                              <Laptop className="h-3.5 w-3.5 text-app-brand" strokeWidth={1.5} />
                              Praktik
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenPhase(phase.id)}
                              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                                score.total > 0
                                  ? 'border border-app-brand/40 bg-app-accent-soft text-app-brand hover:bg-app-primary hover:text-app-primary-ink'
                                  : 'bg-app-cta-bg text-app-cta-ink hover:bg-app-cta-hover'
                              }`}
                            >
                              {score.total > 0 ? 'Buka Fase' : 'Mulai Fase'}
                            </button>
                          </div>
                        </SpotlightCard>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
