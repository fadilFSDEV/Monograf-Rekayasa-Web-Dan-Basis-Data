import { useEffect, useState } from 'react';
import { Layers, Palette } from 'lucide-react';
import { getPhaseById } from './data/curriculum';
import type { AppView, MasteryProgressState, PhaseId, WorkspaceTab } from './types';
import {
  createDefaultProgress,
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

  useEffect(() => {
    saveProgress(state);
  }, [state]);

  useEffect(() => {
    applyUiTheme(theme);
  }, [theme]);

  const activePhase = getPhaseById(state.activePhaseId);
  const activePhaseProgress = state.phases[state.activePhaseId];

  const openPhase = (
    phaseId: PhaseId,
    tab: WorkspaceTab = 'lesson',
    submoduleId?: string
  ) => {
    const targetPhase = getPhaseById(phaseId);
    const firstSubId = targetPhase.submodules[0]?.id ?? `p${phaseId}-m1`;
    const resolvedSubId =
      submoduleId && targetPhase.submodules.some((s) => s.id === submoduleId)
        ? submoduleId
        : state.activePhaseId === phaseId &&
            targetPhase.submodules.some((s) => s.id === state.activeSubmoduleId)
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
        [prev.activePhaseId]: updater(prev.phases[prev.activePhaseId]),
      },
    }));
  };

  const toggleSubmoduleComplete = (submoduleId: string) => {
    updateCurrentPhase((prev) => {
      const exists = prev.completedSubmodules.includes(submoduleId);
      const nextCompleted = exists
        ? prev.completedSubmodules.filter((id) => id !== submoduleId)
        : [...prev.completedSubmodules, submoduleId];
      const allDone = nextCompleted.length >= activePhase.submodules.length;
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

  return (
    <div className="min-h-screen text-app-ink antialiased">
      <header className="sticky top-0 z-30 border-b border-app-border bg-app-surface/85 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-2.5 sm:px-8">
          <button
            type="button"
            onClick={() => setView('home')}
            className="group flex items-center gap-3 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-app-border-strong bg-app-elevated text-app-brand transition-colors group-hover:border-app-brand">
              <Layers className="h-4 w-4" />
            </span>
            <div>
              <span className="block font-serif text-base font-semibold tracking-tight text-app-ink sm:text-lg">
                Monograf Web &amp; DB
              </span>
              <span className="block font-mono text-[11px] text-app-muted">
                Studi Kasus TokoKarsa POS
              </span>
            </div>
          </button>

          <nav
            aria-label="Navigasi Utama"
            className="flex items-center gap-1 rounded-lg border border-app-border bg-app-elevated/80 p-1"
          >
            {(
              [
                ['home', 'Daftar Fase'],
                ['workspace', 'Ruang Belajar'],
                ['transcript', 'Transkrip'],
              ] as const
            ).map(([id, label]) => {
              const active = view === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setView(id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? 'bg-app-surface text-app-brand shadow-sm ring-1 ring-app-border-strong'
                      : 'text-app-muted hover:text-app-ink'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Pilih Tema Tampilan"
              className="flex items-center gap-1 rounded-lg border border-app-border bg-app-elevated/80 p-1"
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
                    className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] transition-all ${
                      isSelected
                        ? 'bg-app-surface font-semibold text-app-ink ring-1 ring-app-border-strong'
                        : 'text-app-muted hover:text-app-ink'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: option.swatch }}
                    />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                openPhase(state.activePhaseId, state.activeTab, state.activeSubmoduleId)
              }
              className="hidden rounded-lg bg-app-primary px-3 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-app-primary-hover md:inline-flex"
            >
              Fase {String(state.activePhaseId).padStart(2, '0')}
            </button>
          </div>
        </div>
      </header>

      <main>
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
            phase={activePhase}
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

      <footer className="mt-16 border-t border-app-border bg-app-surface/75">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-app-muted sm:px-8">
          <p>
            Monograf Penguasaan Web &amp; Basis Data — {TOTAL_PHASES} Fase · {TOTAL_SUBMODULES}{' '}
            Sub-Modul · Jalur Praktik Laptop Nyata · Studi Kasus TokoKarsa POS
          </p>
          <p className="font-mono text-[11px]">
            Progres, Tema &amp; Catatan Tersimpan Otomatis di Browser Lokal
          </p>
        </div>
      </footer>
    </div>
  );
}
