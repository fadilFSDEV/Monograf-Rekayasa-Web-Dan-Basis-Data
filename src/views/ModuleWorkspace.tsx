import { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Loader2,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  X,
} from 'lucide-react';
import { CodelabWorkspace } from '../components/CodelabWorkspace';
import { HandsOnLabWorkspace } from '../components/HandsOnLabWorkspace';
import { LessonWorkspace } from '../components/LessonWorkspace';
import { QuizWorkspace } from '../components/QuizWorkspace';
import { WorkspaceSidebar } from '../components/WorkspaceSidebar';
import { CURRICULUM_BLOCKS, getPhaseMetaById, PHASE_META } from '../data/curriculum';
import type {
  PhaseId,
  PhaseModule,
  PhaseProgress,
  PracticeExerciseProgress,
  WorkspaceTab,
} from '../types';
import {
  calculatePhaseBreakdown,
  createEmptyPhaseProgress,
} from '../utils/storage';

interface ModuleWorkspaceProps {
  phaseId: PhaseId;
  phase: PhaseModule | null;
  isLoading: boolean;
  loadError: string | null;
  onRetryLoad: () => void;
  progress: PhaseProgress;
  allPhasesProgress: Record<PhaseId, PhaseProgress>;
  activeTab: WorkspaceTab;
  activeSubmoduleId: string;
  onSelectPhase: (id: PhaseId) => void;
  onSelectTab: (tab: WorkspaceTab) => void;
  onSelectSubmodule: (submoduleId: string) => void;
  onToggleSubmoduleComplete: (submoduleId: string) => void;
  onToggleLabStep: (stepId: string) => void;
  onBackHome: () => void;
  onSimulatorInteract: () => void;
  onSaveChallenge: (answers: Record<string, string>, score: number, passed: boolean) => void;
  onSaveScratch: (code: string, score: number, passed: boolean) => void;
  onSaveExerciseProgress: (exerciseId: string, next: PracticeExerciseProgress) => void;
  onSubmitQuiz: (score: number, answers: Record<string, number>) => void;
  onUpdateNotes: (notes: string) => void;
}

const TABS: Array<{ id: WorkspaceTab; index: string; label: string }> = [
  { id: 'lesson', index: '01', label: 'Materi' },
  { id: 'challenge', index: '02', label: 'Latihan Kode' },
  { id: 'scratch', index: '03', label: 'Buat dari Nol' },
  { id: 'lab', index: '04', label: 'Praktik di Laptop' },
  { id: 'quiz', index: '05', label: 'Kuis & Catatan' },
];

function isStaleChunkLoadError(message: string | null): boolean {
  if (!message) return false;
  return /dynamically imported module|loading chunk|loading css chunk|importing a module script failed/i.test(
    message
  );
}

export function ModuleWorkspace({
  phaseId,
  phase,
  isLoading,
  loadError,
  onRetryLoad,
  progress,
  allPhasesProgress,
  activeTab,
  activeSubmoduleId,
  onSelectPhase,
  onSelectTab,
  onSelectSubmodule,
  onToggleSubmoduleComplete,
  onToggleLabStep,
  onBackHome,
  onSimulatorInteract,
  onSaveChallenge,
  onSaveScratch,
  onSaveExerciseProgress,
  onSubmitQuiz,
  onUpdateNotes,
}: ModuleWorkspaceProps) {
  const [focusMode, setFocusMode] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const currentMeta = getPhaseMetaById(phaseId);
  const currentBlock =
    CURRICULUM_BLOCKS.find((b) => b.id === currentMeta.blockId) ?? CURRICULUM_BLOCKS[0];
  const currentMetaIndex = PHASE_META.findIndex((p) => p.id === phaseId);
  const nextPhaseObj =
    currentMetaIndex >= 0 && currentMetaIndex < PHASE_META.length - 1
      ? PHASE_META[currentMetaIndex + 1]
      : null;
  const nextPhaseId = nextPhaseObj ? nextPhaseObj.id : null;
  const prevPhaseObj = currentMetaIndex > 0 ? PHASE_META[currentMetaIndex - 1] : null;
  const prevPhaseScore = prevPhaseObj
    ? calculatePhaseBreakdown(
        allPhasesProgress[prevPhaseObj.id] ?? createEmptyPhaseProgress(),
        {
          totalLabSteps: prevPhaseObj.labStepCount,
          totalSubmodules: prevPhaseObj.submoduleCount,
          hasSimulator: prevPhaseObj.hasSimulator,
          validSubmoduleIds: prevPhaseObj.submodules.map((s) => s.id),
        }
      ).total
    : 100;
  const showPrereqTip = Boolean(prevPhaseObj && prevPhaseScore < 50);
  const isPhaseReady = Boolean(phase && phase.id === phaseId && !isLoading && !loadError);
  const breakdown = calculatePhaseBreakdown(progress, {
    totalLabSteps: currentMeta.labStepCount,
    totalSubmodules: currentMeta.submoduleCount,
    hasSimulator: currentMeta.hasSimulator,
    validSubmoduleIds: currentMeta.submodules.map((s) => s.id),
  });

  const handleSelectPhaseFromSidebar = (targetPhaseId: PhaseId) => {
    setMobileSidebarOpen(false);
    onSelectPhase(targetPhaseId);
  };

  const handleSelectSubmoduleFromSidebar = (targetPhaseId: PhaseId, subId: string) => {
    setMobileSidebarOpen(false);
    if (targetPhaseId === phaseId) {
      onSelectSubmodule(subId);
      onSelectTab('lesson');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onSelectPhase(targetPhaseId);
    }
  };

  const isReadingTab = activeTab === 'lesson';
  const contentWidthClass = isReadingTab
    ? focusMode
      ? 'mx-auto max-w-3xl'
      : 'max-w-3xl'
    : focusMode
      ? 'mx-auto max-w-6xl'
      : 'max-w-5xl';

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-app-border pb-4">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-app-border-strong bg-app-surface px-3 py-1.5 font-medium text-app-ink transition-colors hover:border-app-brand/50 lg:hidden"
          >
            {mobileSidebarOpen ? (
              <X className="h-3.5 w-3.5 text-app-brand" strokeWidth={1.5} />
            ) : (
              <BookOpen className="h-3.5 w-3.5 text-app-brand" strokeWidth={1.5} />
            )}
            Daftar Blok &amp; Materi
          </button>

          <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={onBackHome}
              className="text-app-muted transition-colors hover:text-app-brand"
            >
              Beranda
            </button>
            <span className="text-app-border-strong">/</span>
            <span className="font-mono text-app-brand">Blok {currentBlock.id}</span>
            <span className="text-app-border-strong">/</span>
            <span className="font-medium text-app-ink">
              <span className="font-mono tabular-nums text-app-subtle">
                F{String(phaseId).padStart(2, '0')}
              </span>{' '}
              · {currentMeta.shortTitle}
            </span>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFocusMode((prev) => !prev)}
            aria-pressed={focusMode}
            className={`hidden items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 lg:inline-flex ${
              focusMode
                ? 'border-app-brand/45 bg-app-accent-soft text-app-brand'
                : 'border-app-border-strong bg-app-surface text-app-body hover:border-app-brand/45 hover:text-app-ink'
            }`}
          >
            {focusMode ? (
              <>
                <PanelLeftOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
                Keluar Mode Fokus
              </>
            ) : (
              <>
                <PanelLeftClose className="h-3.5 w-3.5" strokeWidth={1.5} />
                Mode Fokus
              </>
            )}
          </button>
        </div>
      </div>

      {mobileSidebarOpen && (
        <div className="studio-enter mb-6 rounded-xl border border-app-border bg-app-surface p-4 lg:hidden">
          <WorkspaceSidebar
            activePhaseId={phaseId}
            activeSubmoduleId={activeSubmoduleId}
            allPhasesProgress={allPhasesProgress}
            onSelectPhase={handleSelectPhaseFromSidebar}
            onSelectSubmoduleInPhase={handleSelectSubmoduleFromSidebar}
            onBackHome={onBackHome}
          />
        </div>
      )}

      <div className="flex items-start">
        <aside
          aria-hidden={focusMode}
          className={`devdocs-scroll hidden shrink-0 transition-[width,opacity,margin] duration-300 ease-out lg:sticky lg:top-20 lg:block lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto ${
            focusMode
              ? 'pointer-events-none mr-0 w-0 opacity-0'
              : 'mr-8 w-72 border-r border-app-border pr-4 opacity-100'
          }`}
        >
          <div className="w-[272px]">
            <WorkspaceSidebar
              activePhaseId={phaseId}
              activeSubmoduleId={activeSubmoduleId}
              allPhasesProgress={allPhasesProgress}
              onSelectPhase={handleSelectPhaseFromSidebar}
              onSelectSubmoduleInPhase={handleSelectSubmoduleFromSidebar}
              onBackHome={onBackHome}
            />
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className={`w-full transition-all duration-300 ease-out ${contentWidthClass}`}>
            {showPrereqTip && prevPhaseObj && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-app-border-strong bg-app-surface px-4 py-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-app-brand" strokeWidth={1.5} />
                  <p className="leading-relaxed text-app-body">
                    <strong className="text-app-ink">Tips Urutan Pemula:</strong> Penguasaan{' '}
                    <strong>
                      F{String(prevPhaseObj.id).padStart(2, '0')} ({prevPhaseObj.shortTitle})
                    </strong>{' '}
                    baru <span className="font-mono tabular-nums">{prevPhaseScore}/100</span>. Kamu
                    tetap boleh lanjut, tetapi menuntaskan fase sebelumnya akan membuat materi ini
                    jauh lebih mudah dipahami.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPhase(prevPhaseObj.id)}
                  className="shrink-0 rounded-full border border-app-brand/40 bg-app-accent-soft px-3 py-1 font-mono text-[11px] font-semibold tabular-nums text-app-brand transition-colors hover:border-app-brand"
                >
                  Buka F{String(prevPhaseObj.id).padStart(2, '0')}
                </button>
              </div>
            )}

            {loadError ? (
              <section
                role="alert"
                className="rounded-xl border border-app-danger-border bg-app-danger-soft p-6 text-sm"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-app-danger" strokeWidth={1.5} />
                  <div className="space-y-2">
                    <h2 className="text-lg font-semibold text-app-ink">
                      Gagal memuat materi F{String(phaseId).padStart(2, '0')} —{' '}
                      {currentMeta.shortTitle}
                    </h2>
                    <p className="text-xs leading-relaxed text-app-body">
                      File materi belum berhasil diambil oleh browser. Pastikan koneksi atau server
                      lokal masih menyala, lalu coba muat ulang.
                    </p>
                    <p className="rounded-lg border border-app-danger-border/60 bg-app-surface px-3 py-2 font-mono text-[11px] text-app-danger">
                      {loadError}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (isStaleChunkLoadError(loadError)) {
                            window.location.reload();
                          } else {
                            onRetryLoad();
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-app-primary px-4 py-2 text-xs font-semibold text-app-primary-ink transition-colors hover:bg-app-primary-hover"
                      >
                        <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Coba Muat Ulang
                      </button>
                      <button
                        type="button"
                        onClick={onBackHome}
                        className="rounded-full border border-app-border-strong bg-app-surface px-4 py-2 text-xs font-medium text-app-ink transition-colors hover:bg-app-hover"
                      >
                        Kembali ke Beranda
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            ) : !isPhaseReady || !phase ? (
              <section
                aria-live="polite"
                aria-busy="true"
                className="rounded-xl border border-app-border bg-app-surface p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <Loader2 className="h-5 w-5 animate-spin text-app-brand" strokeWidth={1.5} />
                  <div>
                    <p className="font-mono text-xs tabular-nums text-app-brand">
                      Blok {currentBlock.id} · F{String(phaseId).padStart(2, '0')}
                    </p>
                    <h2 className="mt-1 text-xl font-semibold text-app-ink">
                      Memuat materi F{String(phaseId).padStart(2, '0')} —{' '}
                      {currentMeta.shortTitle}...
                    </h2>
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-app-elevated" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-app-elevated" />
                  <div className="mt-4 h-28 w-full animate-pulse rounded-lg bg-app-elevated/70" />
                </div>
              </section>
            ) : (
              <>
                <header className="rounded-xl border border-app-border bg-app-surface p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-app-brand">
                      Blok {currentBlock.id} · {currentBlock.title} · F
                      {String(phase.id).padStart(2, '0')}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tabular-nums text-app-muted">
                      <span>
                        Materi {breakdown.completedSubmoduleCount}/{phase.submodules.length}
                      </span>
                      <span>
                        Laptop {breakdown.completedLabStepCount}/{phase.handsOnLab.steps.length}
                      </span>
                      <span>~{phase.estimatedMinutes}m</span>
                      <span className="font-semibold text-app-brand">
                        {breakdown.total}/100 ({breakdown.grade})
                      </span>
                    </div>
                  </div>
                  <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-app-ink sm:text-3xl">
                    {phase.title}
                  </h1>
                  <p className="mt-2.5 text-sm leading-7 text-app-body">{phase.subtitle}</p>
                  <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-app-border-strong/50">
                    <div
                      className="h-full rounded-full bg-app-brand transition-all duration-300"
                      style={{ width: `${breakdown.total}%` }}
                    />
                  </div>
                  <p className="mt-3.5 border-l-2 border-app-brand/60 pl-3 text-xs leading-relaxed text-app-muted">
                    <span className="font-medium text-app-ink">Target akhir fase ini:</span>{' '}
                    {phase.posMilestone}
                  </p>
                </header>

                {phase.status === 'draft' && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-app-border-strong bg-app-surface px-4 py-3 text-xs leading-relaxed text-app-body">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-app-brand" strokeWidth={1.5} />
                    <p>
                      <strong className="text-app-ink">Segera hadir:</strong> Fase ini masih berupa
                      placeholder sementara sambil menunggu penulisan materi barunya dari nol.
                      Sementara itu, kamu bisa membuka fase yang sudah siap seperti{' '}
                      <button
                        type="button"
                        onClick={() => onSelectPhase(5)}
                        className="font-mono font-semibold text-app-brand underline hover:text-app-ink"
                      >
                        F05 (Logika JS I)
                      </button>
                      ,{' '}
                      <button
                        type="button"
                        onClick={() => onSelectPhase(4)}
                        className="font-mono font-semibold text-app-brand underline hover:text-app-ink"
                      >
                        F04
                      </button>
                      ,{' '}
                      <button
                        type="button"
                        onClick={() => onSelectPhase(9)}
                        className="font-mono font-semibold text-app-brand underline hover:text-app-ink"
                      >
                        F09
                      </button>
                      , atau{' '}
                      <button
                        type="button"
                        onClick={() => onSelectPhase(11)}
                        className="font-mono font-semibold text-app-brand underline hover:text-app-ink"
                      >
                        F11
                      </button>
                      .
                    </p>
                  </div>
                )}

                {phase.status === 'ready' && currentMeta.edition === 'migrated' && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-app-border bg-app-elevated/60 px-4 py-3 text-xs leading-relaxed text-app-body">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-app-muted" strokeWidth={1.5} />
                    <p>
                      <strong className="text-app-ink">Materi pindahan:</strong> Fase ini berisi
                      materi inti yang dipindahkan dari kurikulum lama (lengkap dengan simulator,
                      tantangan, praktik laptop, dan kuis).
                    </p>
                  </div>
                )}

                {phase.status === 'partial' && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-app-border bg-app-elevated/60 px-4 py-3 text-xs leading-relaxed text-app-body">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-app-muted" strokeWidth={1.5} />
                    <p>
                      <strong className="text-app-ink">Materi awal tersedia:</strong> Sub-modul
                      dari kurikulum lama yang relevan sudah dipindahkan ke fase ini. Sub-modul
                      baru, latihan kode, praktik laptop, dan kuis lengkap akan dilengkapi pada sesi
                      berikutnya.
                    </p>
                  </div>
                )}

                <div
                  className="mt-6 flex flex-wrap gap-1 border-b border-app-border"
                  role="tablist"
                >
                  {TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onSelectTab(tab.id)}
                        className={`-mb-px border-b-2 px-3.5 py-2.5 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                          isActive
                            ? 'border-app-brand text-app-ink'
                            : 'border-transparent text-app-muted hover:text-app-ink'
                        }`}
                      >
                        <span
                          className={`mr-1.5 font-mono text-[11px] tabular-nums ${
                            isActive ? 'text-app-brand' : 'opacity-70'
                          }`}
                        >
                          {tab.index}
                        </span>
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div key={`${phaseId}-${activeTab}`} className="studio-enter pt-7">
                  {activeTab === 'lesson' && (
                    <LessonWorkspace
                      phase={phase}
                      progress={progress}
                      activeSubmoduleId={activeSubmoduleId}
                      onSelectSubmodule={onSelectSubmodule}
                      onToggleSubmoduleComplete={onToggleSubmoduleComplete}
                      onSimulatorInteract={onSimulatorInteract}
                      onSaveExerciseProgress={onSaveExerciseProgress}
                      onGoToChallenge={() => onSelectTab('challenge')}
                    />
                  )}
                  {activeTab === 'challenge' && (
                    <CodelabWorkspace
                      mode="challenge"
                      phase={phase}
                      progress={progress}
                      onSaveChallenge={onSaveChallenge}
                      onSaveScratch={onSaveScratch}
                      onNextStep={() => onSelectTab('scratch')}
                    />
                  )}
                  {activeTab === 'scratch' && (
                    <CodelabWorkspace
                      mode="scratch"
                      phase={phase}
                      progress={progress}
                      onSaveChallenge={onSaveChallenge}
                      onSaveScratch={onSaveScratch}
                      onNextStep={() => onSelectTab('lab')}
                    />
                  )}
                  {activeTab === 'lab' && (
                    <HandsOnLabWorkspace
                      phase={phase}
                      progress={progress}
                      onToggleLabStep={onToggleLabStep}
                      onNextStep={() => onSelectTab('quiz')}
                    />
                  )}
                  {activeTab === 'quiz' && (
                    <QuizWorkspace
                      phase={phase}
                      progress={progress}
                      hasNextPhase={nextPhaseId !== null}
                      onSubmitQuiz={onSubmitQuiz}
                      onUpdateNotes={onUpdateNotes}
                      onGoNextPhase={() => {
                        if (nextPhaseId !== null) {
                          onSelectPhase(nextPhaseId);
                          onSelectTab('lesson');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                    />
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
