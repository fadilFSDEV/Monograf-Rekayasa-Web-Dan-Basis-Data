import { useEffect, useState } from 'react';
import { Moon, Snowflake, Terminal } from 'lucide-react';
import { ReadingProgressBar } from './components/ReadingProgressBar';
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
import { applyUiTheme, loadUiTheme, type UiThemeId } from './utils/theme';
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

  const activePhaseCode = String(state.activePhaseId).padStart(2, '0');

  return (
    <div className="relative min-h-screen overflow-x-clip bg-app-canvas text-app-ink antialiased">
      <header className="app-navbar sticky top-0 z-40 border-b border-app-border bg-app-canvas/75 backdrop-blur-md">
        <div className="mx-auto flex min-h-14 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setView('home')}
            className="group flex items-center gap-2.5 text-left"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-app-border-strong bg-app-surface text-app-ink transition-colors duration-200 group-hover:border-app-brand/60 group-hover:text-app-brand">
              <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} />
            </span>
            <span className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-tight text-app-ink transition-colors group-hover:text-app-brand">
                TokoKarsa POS
              </span>
              <span className="hidden rounded-full border border-app-border bg-app-surface px-2 py-0.5 font-mono text-[10px] font-medium tabular-nums text-app-muted sm:inline-flex">
                F00–F23
              </span>
            </span>
          </button>

          <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-2.5">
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
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 sm:text-[13px] ${
                      active
                        ? 'border border-app-border-strong bg-app-surface text-app-ink'
                        : 'border border-transparent text-app-subtle hover:text-app-ink'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </nav>

            <div className="hidden h-4 w-px bg-app-border md:block" />

            <div
              role="group"
              aria-label="Pilih mode tampilan"
              className="inline-flex items-center rounded-full border border-app-border bg-app-surface p-0.5"
            >
              <button
                type="button"
                onClick={() => setTheme('midnight')}
                aria-pressed={theme === 'midnight'}
                title="Mode gelap Midnight"
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-all duration-200 ${
                  theme === 'midnight'
                    ? 'bg-app-accent-soft text-app-ink ring-1 ring-app-brand/40'
                    : 'text-app-muted hover:text-app-ink'
                }`}
              >
                <Moon className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span className="hidden sm:inline">Midnight</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('ice-light')}
                aria-pressed={theme === 'ice-light'}
                title="Mode terang Arctic Ice"
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-all duration-200 ${
                  theme === 'ice-light'
                    ? 'bg-app-accent-soft text-app-brand ring-1 ring-app-brand/40'
                    : 'text-app-muted hover:text-app-ink'
                }`}
              >
                <Snowflake className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span className="hidden sm:inline">Arctic</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                openPhase(state.activePhaseId, state.activeTab, state.activeSubmoduleId)
              }
              className="hidden rounded-full border border-app-border-strong bg-app-surface px-3 py-1.5 font-mono text-[11px] font-medium tabular-nums text-app-brand transition-all duration-200 hover:border-app-brand/60 hover:bg-app-accent-soft lg:inline-flex"
            >
              F{activePhaseCode}
            </button>
          </div>
        </div>

        {view === 'workspace' && (
          <ReadingProgressBar
            resetKey={`${state.activePhaseId}-${state.activeSubmoduleId}-${state.activeTab}`}
          />
        )}
      </header>

      <main className="relative z-10">
        {view === 'home' && (
          <HomeView
            state={state}
            theme={theme}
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
            TokoKarsa POS · {TOTAL_PHASES} fase, {TOTAL_SUBMODULES} sub-modul · Rekayasa Web &amp;
            PostgreSQL
          </p>
          <p className="font-mono text-[11px]">Progres tersimpan otomatis di browser ini</p>
        </div>
      </footer>
    </div>
  );
}
