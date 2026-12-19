import type { PhaseId, PhaseModule, RawPhaseModule, SubModule } from '../types';
import { HANDS_ON_LABS } from './handsOnLabs';
import { PHASE_0 } from './phase0';
import { PHASE_1 } from './phase1';
import { PHASE_2 } from './phase2';
import { PHASE_3 } from './phase3';
import { PHASE_4 } from './phase4';
import { PHASE_5 } from './phase5';
import { PHASE_6 } from './phase6';
import { PHASE_7 } from './phase7';
import { PHASE_8 } from './phase8';
import { PHASE_9 } from './phase9';

const RAW_PHASES: RawPhaseModule[] = [
  PHASE_0,
  PHASE_1,
  PHASE_2,
  PHASE_3,
  PHASE_4,
  PHASE_5,
  PHASE_6,
  PHASE_7,
  PHASE_8,
  PHASE_9,
];

export const PHASES: PhaseModule[] = RAW_PHASES.map((phase) => ({
  ...phase,
  handsOnLab: phase.handsOnLab ?? HANDS_ON_LABS[phase.id],
}));

export function getPhaseById(id: PhaseId): PhaseModule {
  return PHASES.find((phase) => phase.id === id) ?? PHASES[0];
}

export function getSubmoduleById(
  phase: PhaseModule,
  submoduleId: string
): SubModule {
  return (
    phase.submodules.find((sub) => sub.id === submoduleId) ??
    phase.submodules[0]
  );
}
