import { AlertCircle, ArrowLeft, Loader2, RotateCcw } from 'lucide-react';
import { CodelabWorkspace } from '../components/CodelabWorkspace';
import { HandsOnLabWorkspace } from '../components/HandsOnLabWorkspace';
import { LessonWorkspace } from '../components/LessonWorkspace';
import { QuizWorkspace } from '../components/QuizWorkspace';
import { getPhaseMetaById, PHASE_META } from '../data/curriculum';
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
  TOTAL_PHASES,
  TOTAL_SUBMODULES,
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
  const currentMeta = getPhaseMetaById(phaseId);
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

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-app-border pb-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-app-muted transition-colors hover:text-app-brand"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Daftar {TOTAL_PHASES} Fase &amp; {TOTAL_SUBMODULES} Sub-Modul
        </button>

        <nav aria-label="Pindah Fase" className="flex flex-wrap items-center gap-1.5">
          {PHASE_META.map((item) => {
            const itemScore = calculatePhaseBreakdown(
              allPhasesProgress[item.id] ?? createEmptyPhaseProgress(),
              {
                totalLabSteps: item.labStepCount,
                totalSubmodules: item.submoduleCount,
                hasSimulator: item.hasSimulator,
                validSubmoduleIds: item.submodules.map((s) => s.id),
              }
            ).total;
            const active = item.id === phaseId;
            return (
              <button
                key={item.id}
                type="button"
                title={`Fase ${String(item.id).padStart(2, '0')}: ${item.shortTitle} (${itemScore}/100)${item.status === 'draft' ? ' · Segera hadir' : item.status === 'partial' ? ' · Materi awal tersedia' : ''}`}
                onClick={() => onSelectPhase(item.id)}
                className={`rounded-lg px-2.5 py-1 font-mono text-xs transition-all ${
                  active
                    ? 'bg-app-primary font-semibold text-white shadow-sm'
                    : itemScore >= 70
                      ? 'border border-app-success-border bg-app-success-soft text-app-success hover:brightness-110'
                      : item.status === 'draft'
                        ? 'border border-dashed border-app-border-strong bg-app-surface text-app-muted opacity-65 hover:opacity-100 hover:text-app-ink'
                        : 'border border-app-border bg-app-surface text-app-muted hover:border-app-border-strong hover:text-app-ink'
                }`}
              >
                {String(item.id).padStart(2, '0')}
              </button>
            );
          })}
        </nav>
      </div>

      {showPrereqTip && prevPhaseObj && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-app-accent/40 bg-app-accent-soft px-4 py-3 text-xs">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-app-accent" />
            <p className="leading-relaxed text-app-body">
              <strong className="text-app-ink">Tips Urutan Pemula:</strong> Penguasaan{' '}
              <strong>
                Fase {String(prevPhaseObj.id).padStart(2, '0')} ({prevPhaseObj.shortTitle})
              </strong>{' '}
              baru {prevPhaseScore}/100. Anda tetap boleh lanjut, tetapi menuntaskan fase
              sebelumnya akan membuat materi ini jauh lebih mudah dipahami.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectPhase(prevPhaseObj.id)}
            className="shrink-0 rounded-md border border-app-accent bg-app-surface px-3 py-1.5 font-mono text-[11px] font-semibold text-app-accent hover:bg-app-hover"
          >
            Buka Fase {String(prevPhaseObj.id).padStart(2, '0')}
          </button>
        </div>
      )}

      {loadError ? (
        <section
          role="alert"
          className="mt-6 rounded-lg border border-app-danger-border bg-app-danger-soft p-6 text-sm"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-app-danger" />
            <div className="space-y-2">
              <h2 className="font-serif text-lg font-semibold text-app-ink">
                Gagal memuat materi Fase {String(phaseId).padStart(2, '0')} —{' '}
                {currentMeta.shortTitle}
              </h2>
              <p className="text-xs leading-relaxed text-app-body">
                File materi belum berhasil diambil oleh browser. Pastikan koneksi atau server lokal
                masih menyala, lalu coba muat ulang.
              </p>
              <p className="rounded-md border border-app-danger-border/60 bg-app-surface px-3 py-2 font-mono text-[11px] text-app-danger">
                {loadError}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={onRetryLoad}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-app-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-app-primary-hover"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Coba Muat Ulang
                </button>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="rounded-lg border border-app-border-strong bg-app-surface px-4 py-2 text-xs font-medium text-app-ink transition-colors hover:bg-app-hover"
                >
                  Kembali ke Daftar Fase
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : !isPhaseReady || !phase ? (
        <section
          aria-live="polite"
          aria-busy="true"
          className="mt-6 rounded-lg border border-app-border bg-app-surface p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <Loader2 className="h-5 w-5 animate-spin text-app-accent" />
            <div>
              <p className="font-mono text-xs text-app-accent">
                Fase {String(phaseId).padStart(2, '0')} · {currentMeta.layer}
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold text-app-ink">
                Memuat materi Fase {String(phaseId).padStart(2, '0')} — {currentMeta.shortTitle}...
              </h2>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            <div className="h-4 w-3/4 animate-pulse rounded bg-app-elevated" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-app-elevated" />
            <div className="mt-4 h-28 w-full animate-pulse rounded-md bg-app-elevated/70" />
          </div>
        </section>
      ) : (
        <>
          <header className="mt-6 rounded-lg border border-app-border bg-app-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="font-mono text-xs text-app-accent">
                Fase {String(phase.id).padStart(2, '0')} · {phase.layer}
              </p>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-app-muted">
                <span>
                  Materi {breakdown.completedSubmoduleCount}/{phase.submodules.length}
                </span>
                <span>
                  Laptop {breakdown.completedLabStepCount}/{phase.handsOnLab.steps.length}
                </span>
                <span>~{phase.estimatedMinutes} menit</span>
                <span className="font-semibold text-app-ink tabular-nums">
                  {breakdown.total}/100 ({breakdown.grade})
                </span>
              </div>
            </div>
            <h1 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-app-ink sm:text-3xl">
              {phase.title}
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-app-body">
              {phase.subtitle}
            </p>
            <p className="mt-3 border-l-2 border-app-accent/60 pl-3 text-xs text-app-muted">
              <span className="font-medium text-app-ink">Target akhir fase ini:</span>{' '}
              {phase.posMilestone}
            </p>
          </header>

          {phase.status === 'draft' && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-app-accent/40 bg-app-accent-soft px-4 py-3 text-xs leading-relaxed text-app-body">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-app-accent" />
              <p>
                <strong className="text-app-ink">Segera hadir:</strong> Fase ini masih berupa
                placeholder sementara sambil menunggu penulisan materi barunya dari nol. Sementara
                itu, Anda bisa membuka fase yang sudah siap seperti{' '}
                <button
                  type="button"
                  onClick={() => onSelectPhase(5)}
                  className="font-mono font-semibold text-app-accent underline hover:text-app-ink"
                >
                  Fase 05 (Logika JS I)
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onSelectPhase(4)}
                  className="font-mono font-semibold text-app-accent underline hover:text-app-ink"
                >
                  Fase 04
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onSelectPhase(9)}
                  className="font-mono font-semibold text-app-accent underline hover:text-app-ink"
                >
                  Fase 09
                </button>
                , atau{' '}
                <button
                  type="button"
                  onClick={() => onSelectPhase(11)}
                  className="font-mono font-semibold text-app-accent underline hover:text-app-ink"
                >
                  Fase 11
                </button>
                .
              </p>
            </div>
          )}

          {phase.status === 'ready' && currentMeta.edition === 'migrated' && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-app-border-strong bg-app-elevated/60 px-4 py-3 text-xs leading-relaxed text-app-body">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-app-muted" />
              <p>
                <strong className="text-app-ink">Materi pindahan:</strong> Fase ini berisi materi
                inti yang dipindahkan dari kurikulum lama (lengkap dengan simulator, tantangan,
                praktik laptop, dan kuis). Sub-modul tambahan ramah pemula serta penyelarasan nomor
                fase di dalam teks akan dilengkapi pada sesi berikutnya.
              </p>
            </div>
          )}

          {phase.status === 'partial' && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-app-border-strong bg-app-elevated/70 px-4 py-3 text-xs leading-relaxed text-app-body">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-app-muted" />
              <p>
                <strong className="text-app-ink">Materi awal tersedia:</strong> Sub-modul dari
                kurikulum lama yang relevan sudah dipindahkan ke fase ini. Sub-modul baru, latihan
                kode, praktik laptop, dan kuis lengkap akan dilengkapi pada sesi berikutnya.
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
                  className={`-mb-px border-b-2 px-3.5 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? 'border-app-accent text-app-ink'
                      : 'border-transparent text-app-muted hover:text-app-ink'
                  }`}
                >
                  <span className="mr-1.5 font-mono text-[11px] text-app-muted">{tab.index}</span>
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="pt-7">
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
  );
}
