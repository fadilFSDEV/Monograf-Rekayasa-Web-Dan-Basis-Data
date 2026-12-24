import { useEffect, useState } from 'react';
import { Palette, Terminal } from 'lucide-react';
import {
  getCachedPhase,
  getDefaultSubmoduleId,
  getPhaseMetaById,
  loadPhase,
} from './data/curriculum';
import type {
  AppView,
  MasteryProgressState,
  PhaseId,
  PhaseModule,
  PracticeExerciseProgress,
  WorkspaceTab,
} from './types';
import {
  createDefaultProgress,
  getPhaseProgress,
  loadProgress,
  saveProgress,
  TOTAL_PHASES,
  TOTAL_SUBMODULES,
} from './utils/storage';
import { applyUiTheme, loadUiTheme, UI_THEMES, type UiThemeId } from './utils/theme';
import { GradebookView } from './views/GradebookView';
import { HomeView } from './views/HomeView';
import { ModuleWorkspace } from './views/ModuleWorkspace';

export function App() {
  const [state, setState] = useState<MasteryProgressState>(() => loadProgress());
  const [view, setView] = useState<AppView>('home');
  const [theme, setTheme] = useState<UiThemeId>(() => loadUiTheme());

  const [loadedPhase, setLoadedPhase] = useState<PhaseModule | null>(
    () => getCachedPhase(state.activePhaseId) ?? null
  );
  const [isPhaseLoading, setIsPhaseLoading] = useState(false);
  const [phaseLoadError, setPhaseLoadError] = useState<string | null>(null);
  const [phaseLoadAttempt, setPhaseLoadAttempt] = useState(0);

  useEffect(() => {
    saveProgress(state);
  }, [state]);

  useEffect(() => {
    applyUiTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (view !== 'workspace') return;

    const cached = getCachedPhase(state.activePhaseId);
    if (cached) {
      setLoadedPhase(cached);
      setIsPhaseLoading(false);
      setPhaseLoadError(null);
      return;
    }

    let cancelled = false;
    setIsPhaseLoading(true);
    setPhaseLoadError(null);
    setLoadedPhase((prev) => (prev?.id === state.activePhaseId ? prev : null));

    loadPhase(state.activePhaseId)
      .then((mod) => {
        if (cancelled) return;
        setLoadedPhase(mod);
        setIsPhaseLoading(false);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message =
          error instanceof Error ? error.message : 'Terjadi kendala saat mengambil file materi.';
        setPhaseLoadError(message);
        setIsPhaseLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [view, state.activePhaseId, phaseLoadAttempt]);

  const activePhaseProgress = getPhaseProgress(state, state.activePhaseId);

  const openPhase = (
    phaseId: PhaseId,
    tab: WorkspaceTab = 'lesson',
    submoduleId?: string
  ) => {
    const targetMeta = getPhaseMetaById(phaseId);
    const firstSubId = getDefaultSubmoduleId(phaseId);
    const resolvedSubId =
      submoduleId && targetMeta.submodules.some((s) => s.id === submoduleId)
        ? submoduleId
        : state.activePhaseId === phaseId &&
            targetMeta.submodules.some((s) => s.id === state.activeSubmoduleId)
          ? state.activeSubmoduleId
          : firstSubId;

    setState((prev) => ({
      ...prev,
      activePhaseId: phaseId,
      activeSubmoduleId: resolvedSubId,
      activeTab: tab,
    }));
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectTab = (tab: WorkspaceTab) => {
    setState((prev) => ({ ...prev, activeTab: tab }));
  };

  const selectSubmodule = (submoduleId: string) => {
    setState((prev) => ({ ...prev, activeSubmoduleId: submoduleId }));
  };

  const updateCurrentPhase = (
    updater: (
      prev: MasteryProgressState['phases'][PhaseId]
    ) => MasteryProgressState['phases'][PhaseId]
  ) => {
    setState((prev) => ({
      ...prev,
      phases: {
        ...prev.phases,
        [prev.activePhaseId]: updater(getPhaseProgress(prev, prev.activePhaseId)),
      },
    }));
  };

  const toggleSubmoduleComplete = (submoduleId: string) => {
    updateCurrentPhase((prev) => {
      const exists = prev.completedSubmodules.includes(submoduleId);
      const nextCompleted = exists
        ? prev.completedSubmodules.filter((id) => id !== submoduleId)
        : [...prev.completedSubmodules, submoduleId];
      const totalSubs =
        loadedPhase?.id === state.activePhaseId
          ? loadedPhase.submodules.length
          : getPhaseMetaById(state.activePhaseId).submoduleCount;
      const allDone = nextCompleted.length >= totalSubs;
      return {
        ...prev,
        completedSubmodules: nextCompleted,
        lessonRead: allDone,
      };
    });
  };

  const toggleLabStepComplete = (stepId: string) => {
    updateCurrentPhase((prev) => {
      const exists = prev.completedLabSteps.includes(stepId);
      const nextSteps = exists
        ? prev.completedLabSteps.filter((id) => id !== stepId)
        : [...prev.completedLabSteps, stepId];
      return {
        ...prev,
        completedLabSteps: nextSteps,
      };
    });
  };

  const saveExerciseProgress = (
    exerciseId: string,
    next: PracticeExerciseProgress
  ) => {
    updateCurrentPhase((prev) => ({
      ...prev,
      exercises: {
        ...(prev.exercises ?? {}),
        [exerciseId]: next,
      },
    }));
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-app-canvas text-app-ink antialiased">
      <div
        aria-hidden="true"
        className="devdocs-backdrop-glow pointer-events-none fixed inset-x-0 top-0 z-0 h-[560px]"
      />

      <header className="sticky top-0 z-40 border-b border-app-border bg-app-canvas/80 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setView('home')}
            className="group flex items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-app-brand/30 bg-app-brand/10 text-app-brand transition-all group-hover:border-app-brand/60 group-hover:bg-app-brand/15">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight text-app-ink transition-colors group-hover:text-app-brand sm:text-base">
                TokoKarsa POS
              </span>
              <span className="hidden rounded-full border border-app-border bg-app-surface px-2 py-0.5 font-mono text-[10px] font-medium text-app-brand sm:inline-flex">
                Dev-Docs
              </span>
            </span>
          </button>

          <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            <nav aria-label="Navigasi Utama" className="flex items-center gap-1">
              {(
                [
                  ['home', 'Beranda'],
                  ['workspace', 'Materi'],
                  ['transcript', 'Progres/Transkrip'],
                ] as const
              ).map(([id, label]) => {
                const active = view === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setView(id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                      active
                        ? 'bg-app-brand/12 text-app-brand ring-1 ring-app-brand/30'
                        : 'text-app-muted hover:bg-app-hover/70 hover:text-app-ink'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </nav>

            <div className="hidden h-5 w-px bg-app-border md:block" />

            <div
              role="group"
              aria-label="Pilih Tema Tampilan"
              className="flex items-center gap-0.5 rounded-full border border-app-border bg-app-surface/90 p-1"
            >
              <Palette className="ml-1.5 hidden h-3.5 w-3.5 text-app-muted sm:inline" />
              {UI_THEMES.map((option) => {
                const isSelected = theme === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setTheme(option.id)}
                    title={`Tema ${option.label}`}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-mono text-[10px] transition-all ${
                      isSelected
                        ? 'bg-app-elevated font-semibold text-app-ink ring-1 ring-app-border-strong'
                        : 'text-app-muted hover:text-app-ink'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: option.swatch }}
                    />
                    <span className="hidden sm:inline">{option.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                openPhase(state.activePhaseId, state.activeTab, state.activeSubmoduleId)
              }
              className="hidden rounded-full border border-app-brand/35 bg-app-brand/10 px-3 py-1.5 font-mono text-xs font-semibold text-app-brand transition-all hover:bg-app-brand/20 lg:inline-flex"
            >
              Fase {String(state.activePhaseId).padStart(2, '0')}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {view === 'home' && (
          <HomeView
            state={state}
            onOpenPhase={(id, subId, tab = 'lesson') => openPhase(id, tab, subId)}
            onOpenTranscript={() => {
              setView('transcript');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'workspace' && (
          <ModuleWorkspace
            phaseId={state.activePhaseId}
            phase={loadedPhase}
            isLoading={isPhaseLoading}
            loadError={phaseLoadError}
            onRetryLoad={() => setPhaseLoadAttempt((n) => n + 1)}
            progress={activePhaseProgress}
            allPhasesProgress={state.phases}
            activeTab={state.activeTab}
            activeSubmoduleId={state.activeSubmoduleId}
            onSelectPhase={(id) => openPhase(id, 'lesson')}
            onSelectTab={selectTab}
            onSelectSubmodule={selectSubmodule}
            onToggleSubmoduleComplete={toggleSubmoduleComplete}
            onToggleLabStep={toggleLabStepComplete}
            onBackHome={() => setView('home')}
            onSimulatorInteract={() =>
              updateCurrentPhase((prev) =>
                prev.simulatorExplored ? prev : { ...prev, simulatorExplored: true }
              )
            }
            onSaveChallenge={(answers, score, passed) =>
              updateCurrentPhase((prev) => ({
                ...prev,
                challenge: {
                  answers,
                  score: Math.max(prev.challenge.score, score),
                  passed: prev.challenge.passed || passed,
                },
              }))
            }
            onSaveScratch={(code, score, passed) =>
              updateCurrentPhase((prev) => ({
                ...prev,
                scratch: {
                  code,
                  score: Math.max(prev.scratch.score, score),
                  passed: prev.scratch.passed || passed,
                },
              }))
            }
            onSaveExerciseProgress={saveExerciseProgress}
            onSubmitQuiz={(score, lastAnswers) =>
              updateCurrentPhase((prev) => ({
                ...prev,
                quiz: {
                  bestScore: Math.max(prev.quiz.bestScore, score),
                  completed: true,
                  lastAnswers,
                },
              }))
            }
            onUpdateNotes={(notes) => updateCurrentPhase((prev) => ({ ...prev, notes }))}
          />
        )}

        {view === 'transcript' && (
          <GradebookView
            state={state}
            onOpenPhase={(id) => openPhase(id, 'lesson')}
            onBackHome={() => setView('home')}
            onImportState={(next) => setState(next)}
            onResetAll={() => setState(createDefaultProgress())}
          />
        )}
      </main>

      <footer className="relative z-10 mt-20 border-t border-app-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-app-muted sm:px-6 lg:px-8">
          <p>
            TokoKarsa POS Dev-Docs · {TOTAL_PHASES} fase, {TOTAL_SUBMODULES} sub-modul · Rekayasa
            Web &amp; PostgreSQL
          </p>
          <p className="font-mono text-[11px]">Progres tersimpan otomatis di browser ini</p>
        </div>
      </footer>
    </div>
  );
}
