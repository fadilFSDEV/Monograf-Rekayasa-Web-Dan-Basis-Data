import { HANDS_ON_LABS } from '../data/handsOnLabs';
import type { MasteryProgressState, PhaseId, PhaseProgress, WorkspaceTab } from '../types';

const STORAGE_KEY = 'web_db_mastery_tokokarsa_v2';
const LEGACY_STORAGE_KEY = 'web_db_mastery_tokokarsa_v1';

export const PHASE_IDS: PhaseId[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
export const TOTAL_PHASES = PHASE_IDS.length;
export const SUBMODULES_PER_PHASE = 6;
export const TOTAL_SUBMODULES = TOTAL_PHASES * SUBMODULES_PER_PHASE;
export const QUIZ_QUESTIONS_PER_PHASE = 8;
export const TOTAL_QUIZ_QUESTIONS = TOTAL_PHASES * QUIZ_QUESTIONS_PER_PHASE;

export const SCORE_WEIGHTS = {
  lesson: 10,
  simulator: 10,
  challenge: 15,
  scratch: 20,
  lab: 20,
  quiz: 25,
} as const;

export interface MasteryTier {
  code: string;
  label: string;
  range: string;
  tone: 'master' | 'proficient' | 'developing' | 'novice';
}

export const MASTERY_SCALE: MasteryTier[] = [
  { code: 'S', label: 'Siap Arsitektur Produksi', range: '90 – 100', tone: 'master' },
  { code: 'A', label: 'Kuat & Mandiri', range: '80 – 89', tone: 'master' },
  { code: 'B+', label: 'Paham Menyeluruh', range: '70 – 79', tone: 'proficient' },
  { code: 'B', label: 'Fondasi Baik', range: '60 – 69', tone: 'proficient' },
  { code: 'C', label: 'Perlu Latihan Lanjutan', range: '40 – 59', tone: 'developing' },
  { code: 'D', label: 'Tahap Awal', range: '0 – 39', tone: 'novice' },
];

export function getMasteryTier(score: number): MasteryTier {
  if (score >= 90) return MASTERY_SCALE[0];
  if (score >= 80) return MASTERY_SCALE[1];
  if (score >= 70) return MASTERY_SCALE[2];
  if (score >= 60) return MASTERY_SCALE[3];
  if (score >= 40) return MASTERY_SCALE[4];
  return MASTERY_SCALE[5];
}

export function createEmptyPhaseProgress(): PhaseProgress {
  return {
    lessonRead: false,
    completedSubmodules: [],
    simulatorExplored: false,
    challenge: { answers: {}, score: 0, passed: false },
    scratch: { code: '', score: 0, passed: false },
    completedLabSteps: [],
    quiz: { bestScore: 0, completed: false, lastAnswers: {} },
    notes: '',
  };
}

export function createDefaultProgress(): MasteryProgressState {
  const phases = {} as Record<PhaseId, PhaseProgress>;
  for (const id of PHASE_IDS) {
    phases[id] = createEmptyPhaseProgress();
  }
  return {
    version: 3,
    activePhaseId: 0,
    activeSubmoduleId: 'p0-m1',
    activeTab: 'lesson',
    phases,
  };
}

export interface PhaseScoreBreakdown {
  lesson: number;
  simulator: number;
  challenge: number;
  scratch: number;
  lab: number;
  quiz: number;
  total: number;
  grade: string;
  completedSubmoduleCount: number;
  completedLabStepCount: number;
}

export function calculatePhaseBreakdown(
  phase: PhaseProgress,
  totalLabSteps = 4
): PhaseScoreBreakdown {
  const uniqueSubCount = Math.min(SUBMODULES_PER_PHASE, phase.completedSubmodules.length);
  const lesson =
    uniqueSubCount > 0
      ? Math.round((uniqueSubCount / SUBMODULES_PER_PHASE) * SCORE_WEIGHTS.lesson)
      : phase.lessonRead
        ? SCORE_WEIGHTS.lesson
        : 0;
  const simulator = phase.simulatorExplored ? SCORE_WEIGHTS.simulator : 0;
  const challenge = Math.round((phase.challenge.score / 100) * SCORE_WEIGHTS.challenge);
  const scratch = Math.round((phase.scratch.score / 100) * SCORE_WEIGHTS.scratch);
  const safeTotalLabSteps = Math.max(1, totalLabSteps);
  const completedLabStepCount = Math.min(safeTotalLabSteps, phase.completedLabSteps.length);
  const lab = Math.round((completedLabStepCount / safeTotalLabSteps) * SCORE_WEIGHTS.lab);
  const quiz = Math.round((phase.quiz.bestScore / 100) * SCORE_WEIGHTS.quiz);
  const total = Math.min(100, lesson + simulator + challenge + scratch + lab + quiz);
  return {
    lesson,
    simulator,
    challenge,
    scratch,
    lab,
    quiz,
    total,
    grade: getMasteryTier(total).code,
    completedSubmoduleCount: uniqueSubCount,
    completedLabStepCount,
  };
}

export function calculatePhaseScore(phase: PhaseProgress, totalLabSteps = 4): number {
  return calculatePhaseBreakdown(phase, totalLabSteps).total;
}

export function calculateOverallAverage(state: MasteryProgressState): number {
  const total = PHASE_IDS.reduce<number>(
    (sum, id) => sum + calculatePhaseScore(state.phases[id], HANDS_ON_LABS[id].steps.length),
    0
  );
  return Math.round(total / PHASE_IDS.length);
}

export function countCompletedPhases(state: MasteryProgressState): number {
  return PHASE_IDS.filter(
    (id) => calculatePhaseScore(state.phases[id], HANDS_ON_LABS[id].steps.length) >= 70
  ).length;
}

export function countCompletedSubmodules(state: MasteryProgressState): number {
  return PHASE_IDS.reduce<number>(
    (sum, id) => sum + Math.min(SUBMODULES_PER_PHASE, state.phases[id].completedSubmodules.length),
    0
  );
}

export function countCompletedLabs(state: MasteryProgressState): number {
  return PHASE_IDS.filter(
    (id) => state.phases[id].completedLabSteps.length >= HANDS_ON_LABS[id].steps.length
  ).length;
}

function isValidPhaseId(val: unknown): val is PhaseId {
  return typeof val === 'number' && PHASE_IDS.includes(val as PhaseId);
}

function isValidTab(val: unknown): val is WorkspaceTab {
  return (
    val === 'lesson' ||
    val === 'challenge' ||
    val === 'scratch' ||
    val === 'lab' ||
    val === 'quiz'
  );
}

function sanitizePhaseProgress(raw: unknown, phaseId: PhaseId): PhaseProgress {
  const base = createEmptyPhaseProgress();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;

  const challengeRaw = obj.challenge as Record<string, unknown> | undefined;
  const scratchRaw = obj.scratch as Record<string, unknown> | undefined;
  const quizRaw = obj.quiz as Record<string, unknown> | undefined;

  const rawCompleted = Array.isArray(obj.completedSubmodules)
    ? Array.from(new Set(obj.completedSubmodules.filter((x): x is string => typeof x === 'string')))
    : [];

  const completedSubmodules =
    rawCompleted.length > 0
      ? rawCompleted
      : obj.lessonRead
        ? Array.from({ length: SUBMODULES_PER_PHASE }, (_, idx) => `p${phaseId}-m${idx + 1}`)
        : [];

  const completedLabSteps = Array.isArray(obj.completedLabSteps)
    ? Array.from(new Set(obj.completedLabSteps.filter((x): x is string => typeof x === 'string')))
    : [];

  return {
    lessonRead: Boolean(obj.lessonRead) || completedSubmodules.length >= SUBMODULES_PER_PHASE,
    completedSubmodules,
    simulatorExplored: Boolean(obj.simulatorExplored),
    challenge: {
      answers:
        challengeRaw?.answers && typeof challengeRaw.answers === 'object'
          ? (challengeRaw.answers as Record<string, string>)
          : {},
      score:
        typeof challengeRaw?.score === 'number'
          ? Math.max(0, Math.min(100, challengeRaw.score))
          : 0,
      passed: Boolean(challengeRaw?.passed),
    },
    scratch: {
      code: typeof scratchRaw?.code === 'string' ? scratchRaw.code : '',
      score:
        typeof scratchRaw?.score === 'number' ? Math.max(0, Math.min(100, scratchRaw.score)) : 0,
      passed: Boolean(scratchRaw?.passed),
    },
    completedLabSteps,
    quiz: {
      bestScore:
        typeof quizRaw?.bestScore === 'number'
          ? Math.max(0, Math.min(100, quizRaw.bestScore))
          : 0,
      completed: Boolean(quizRaw?.completed),
      lastAnswers:
        quizRaw?.lastAnswers && typeof quizRaw.lastAnswers === 'object'
          ? (quizRaw.lastAnswers as Record<string, number>)
          : {},
    },
    notes: typeof obj.notes === 'string' ? obj.notes : '',
  };
}

export function parseImportedProgress(raw: string): MasteryProgressState | null {
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object' || !parsed.phases || typeof parsed.phases !== 'object') {
      return null;
    }
    const base = createDefaultProgress();
    const rawPhases = parsed.phases as Record<string, unknown>;
    const isLegacyEightPhase = parsed.version === 2 || (!('0' in rawPhases) && !('9' in rawPhases));

    if (isLegacyEightPhase) {
      for (const id of [1, 2, 3, 4, 5, 6] as PhaseId[]) {
        base.phases[id] = sanitizePhaseProgress(rawPhases[String(id)], id);
      }
      base.phases[8] = sanitizePhaseProgress(rawPhases['7'], 8);
      base.phases[9] = sanitizePhaseProgress(rawPhases['8'], 9);
    } else {
      for (const id of PHASE_IDS) {
        base.phases[id] = sanitizePhaseProgress(rawPhases[String(id)], id);
      }
    }

    if (isValidPhaseId(parsed.activePhaseId)) {
      base.activePhaseId = isLegacyEightPhase
        ? parsed.activePhaseId === 7
          ? 8
          : parsed.activePhaseId === 8
            ? 9
            : parsed.activePhaseId
        : parsed.activePhaseId;
    }
    if (typeof parsed.activeSubmoduleId === 'string' && parsed.activeSubmoduleId.startsWith('p')) {
      base.activeSubmoduleId = parsed.activeSubmoduleId;
    } else {
      base.activeSubmoduleId = `p${base.activePhaseId}-m1`;
    }
    if (isValidTab(parsed.activeTab)) {
      base.activeTab = parsed.activeTab;
    }
    return base;
  } catch {
    return null;
  }
}

export function loadProgress(): MasteryProgressState {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    return parseImportedProgress(raw) || createDefaultProgress();
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(state: MasteryProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function exportProgressJson(state: MasteryProgressState): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      curriculum: `Monograf Web & Database — TokoKarsa POS (${TOTAL_PHASES} Fase · ${TOTAL_SUBMODULES} Sub-Modul)`,
      ...state,
    },
    null,
    2
  );
}
