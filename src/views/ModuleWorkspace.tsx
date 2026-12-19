import { AlertCircle, ArrowLeft } from 'lucide-react';
import { CodelabWorkspace } from '../components/CodelabWorkspace';
import { HandsOnLabWorkspace } from '../components/HandsOnLabWorkspace';
import { LessonWorkspace } from '../components/LessonWorkspace';
import { QuizWorkspace } from '../components/QuizWorkspace';
import { PHASES } from '../data/curriculum';
import type { PhaseId, PhaseModule, PhaseProgress, WorkspaceTab } from '../types';
import {
  calculatePhaseBreakdown,
  SUBMODULES_PER_PHASE,
  TOTAL_PHASES,
  TOTAL_SUBMODULES,
} from '../utils/storage';

interface ModuleWorkspaceProps {
  phase: PhaseModule;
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
  phase,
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
  onSubmitQuiz,
  onUpdateNotes,
}: ModuleWorkspaceProps) {
  const breakdown = calculatePhaseBreakdown(progress, phase.handsOnLab.steps.length);
  const maxPhaseId = PHASES[PHASES.length - 1]?.id ?? 9;
  const nextPhaseId = phase.id < maxPhaseId ? ((phase.id + 1) as PhaseId) : null;
  const prevPhaseObj = phase.id > 0 ? PHASES.find((p) => p.id === phase.id - 1) : null;
  const prevPhaseScore = prevPhaseObj
    ? calculatePhaseBreakdown(
        allPhasesProgress[prevPhaseObj.id],
        prevPhaseObj.handsOnLab.steps.length
      ).total
    : 100;
  const showPrereqTip = Boolean(prevPhaseObj && prevPhaseScore < 50);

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
          {PHASES.map((item) => {
            const itemScore = calculatePhaseBreakdown(
              allPhasesProgress[item.id],
              item.handsOnLab.steps.length
            ).total;
            const active = item.id === phase.id;
            return (
              <button
                key={item.id}
                type="button"
                title={`Fase ${String(item.id).padStart(2, '0')}: ${item.shortTitle} (${itemScore}/100)`}
                onClick={() => onSelectPhase(item.id)}
                className={`rounded-lg px-2.5 py-1 font-mono text-xs transition-all ${
                  active
                    ? 'bg-app-primary font-semibold text-white shadow-sm'
                    : itemScore >= 70
                      ? 'border border-app-success-border bg-app-success-soft text-app-success hover:brightness-110'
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

      <header className="mt-6 rounded-lg border border-app-border bg-app-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <p className="font-mono text-xs text-app-accent">
            Fase {String(phase.id).padStart(2, '0')} · {phase.layer}
          </p>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-app-muted">
            <span>
              Materi {breakdown.completedSubmoduleCount}/{SUBMODULES_PER_PHASE}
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
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-app-body">{phase.subtitle}</p>
        <p className="mt-3 border-l-2 border-app-accent/60 pl-3 text-xs text-app-muted">
          <span className="font-medium text-app-ink">Target akhir fase ini:</span>{' '}
          {phase.posMilestone}
        </p>
      </header>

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
    </div>
  );
}
