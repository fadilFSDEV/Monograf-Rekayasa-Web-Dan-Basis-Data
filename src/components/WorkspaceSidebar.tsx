import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { CURRICULUM_BLOCKS, PHASE_META } from '../data/curriculum';
import type { PhaseId, PhaseProgress } from '../types';
import {
  calculatePhaseBreakdown,
  createEmptyPhaseProgress,
  TOTAL_PHASES,
} from '../utils/storage';

type BlockId = (typeof CURRICULUM_BLOCKS)[number]['id'];

interface WorkspaceSidebarProps {
  activePhaseId: PhaseId;
  activeSubmoduleId: string;
  allPhasesProgress: Record<PhaseId, PhaseProgress>;
  onSelectPhase: (id: PhaseId) => void;
  onSelectSubmoduleInPhase: (phaseId: PhaseId, submoduleId: string) => void;
  onBackHome: () => void;
  className?: string;
}

export function WorkspaceSidebar({
  activePhaseId,
  activeSubmoduleId,
  allPhasesProgress,
  onSelectPhase,
  onSelectSubmoduleInPhase,
  onBackHome,
  className = '',
}: WorkspaceSidebarProps) {
  const activeBlockId =
    PHASE_META.find((p) => p.id === activePhaseId)?.blockId ?? CURRICULUM_BLOCKS[0].id;

  const [expandedBlocks, setExpandedBlocks] = useState<Record<string, boolean>>(() => ({
    [activeBlockId]: true,
  }));

  useEffect(() => {
    setExpandedBlocks((prev) => ({ ...prev, [activeBlockId]: true }));
  }, [activeBlockId]);

  const toggleBlock = (id: BlockId) => {
    setExpandedBlocks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <nav
      aria-label="Navigasi Blok, Fase, dan Sub-Modul"
      className={`space-y-4 ${className}`}
    >
      <div className="flex items-center justify-between border-b border-app-border pb-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-app-muted transition-colors hover:text-app-brand"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          Beranda
        </button>
        <span className="font-mono text-[10px] tabular-nums text-app-muted">
          {CURRICULUM_BLOCKS.length} Blok · {TOTAL_PHASES} Fase
        </span>
      </div>

      <div className="space-y-1.5">
        {CURRICULUM_BLOCKS.map((block) => {
          const blockPhases = PHASE_META.filter((p) => p.blockId === block.id);
          const isOpen = Boolean(expandedBlocks[block.id]);
          const hasActivePhase = blockPhases.some((p) => p.id === activePhaseId);
          const passedInBlock = blockPhases.filter((p) => {
            const score = calculatePhaseBreakdown(
              allPhasesProgress[p.id] ?? createEmptyPhaseProgress(),
              {
                totalLabSteps: p.labStepCount,
                totalSubmodules: p.submoduleCount,
                hasSimulator: p.hasSimulator,
                validSubmoduleIds: p.submodules.map((s) => s.id),
              }
            ).total;
            return score >= 70;
          }).length;

          return (
            <div key={block.id} className="space-y-1">
              <button
                type="button"
                onClick={() => toggleBlock(block.id)}
                aria-expanded={isOpen}
                className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-200 ${
                  hasActivePhase
                    ? 'border-app-border-strong bg-app-surface text-app-ink'
                    : 'border-transparent text-app-body hover:bg-app-surface/70 hover:text-app-ink'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <ChevronRight
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-90 text-app-brand' : 'text-app-muted'
                    }`}
                    strokeWidth={1.5}
                  />
                  <span className="truncate text-xs font-semibold">
                    <span className="mr-1.5 font-mono text-[11px] text-app-brand">
                      Blok {block.id}
                    </span>
                    {block.title}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-[10px] tabular-nums text-app-muted">
                  {passedInBlock}/{blockPhases.length}
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="ml-3 space-y-1 border-l border-app-border py-1 pl-2.5">
                    {blockPhases.map((phase) => {
                      const pProgress =
                        allPhasesProgress[phase.id] ?? createEmptyPhaseProgress();
                      const pScore = calculatePhaseBreakdown(pProgress, {
                        totalLabSteps: phase.labStepCount,
                        totalSubmodules: phase.submoduleCount,
                        hasSimulator: phase.hasSimulator,
                        validSubmoduleIds: phase.submodules.map((s) => s.id),
                      }).total;
                      const isPhaseActive = phase.id === activePhaseId;
                      const isPassed = pScore >= 70;
                      const completedSubSet = new Set(pProgress.completedSubmodules);

                      return (
                        <div key={phase.id}>
                          <button
                            type="button"
                            onClick={() => onSelectPhase(phase.id)}
                            aria-current={isPhaseActive ? 'true' : undefined}
                            className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs transition-all duration-200 ${
                              isPhaseActive
                                ? 'border-app-brand/35 bg-app-accent-soft font-semibold text-app-ink'
                                : 'border-transparent text-app-muted hover:bg-app-surface/70 hover:text-app-ink'
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <span
                                className={`font-mono text-[11px] tabular-nums ${
                                  isPhaseActive
                                    ? 'text-app-brand'
                                    : isPassed
                                      ? 'text-app-success'
                                      : 'text-app-muted'
                                }`}
                              >
                                F{String(phase.id).padStart(2, '0')}
                              </span>
                              <span className="truncate">{phase.shortTitle}</span>
                            </span>
                            {isPassed ? (
                              <CheckCircle2
                                className="h-3.5 w-3.5 shrink-0 text-app-success"
                                strokeWidth={1.5}
                              />
                            ) : phase.status === 'draft' ? (
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-app-border-strong" />
                            ) : pScore > 0 ? (
                              <span className="shrink-0 font-mono text-[10px] tabular-nums text-app-muted">
                                {pScore}%
                              </span>
                            ) : null}
                          </button>

                          {isPhaseActive && phase.submodules.length > 0 && (
                            <div className="ml-3 mt-1 space-y-0.5 border-l border-app-border-strong pl-3">
                              {phase.submodules.map((sub) => {
                                const isSubActive = sub.id === activeSubmoduleId;
                                const isSubDone = completedSubSet.has(sub.id);
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => onSelectSubmoduleInPhase(phase.id, sub.id)}
                                    aria-current={isSubActive ? 'page' : undefined}
                                    className={`flex w-full items-start gap-2 rounded-r-md py-1.5 pr-2 text-left text-[11.5px] leading-snug transition-all duration-150 ${
                                      isSubActive
                                        ? '-ml-[13px] border-l-2 border-app-brand bg-app-accent-soft pl-[11px] font-medium text-app-ink'
                                        : 'text-app-muted hover:text-app-ink'
                                    }`}
                                  >
                                    {isSubDone ? (
                                      <CheckCircle2
                                        className="mt-0.5 h-3 w-3 shrink-0 text-app-success"
                                        strokeWidth={1.5}
                                      />
                                    ) : (
                                      <span
                                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                          isSubActive ? 'bg-app-brand' : 'bg-app-border-strong'
                                        }`}
                                      />
                                    )}
                                    <span className="min-w-0">
                                      <span
                                        className={`mr-1 font-mono text-[10px] tabular-nums ${
                                          isSubActive ? 'text-app-brand' : 'opacity-80'
                                        }`}
                                      >
                                        {sub.code}
                                      </span>
                                      {sub.title}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
