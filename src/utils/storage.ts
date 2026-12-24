import {
  CURRICULUM_BLOCKS,
  getDefaultSubmoduleId,
  getPhaseMetaById,
  isNewCurriculumActive,
  PHASE_META,
} from '../data/curriculum';
import {
  ALL_NEW_PHASE_IDS,
  LEGACY_PRIMARY_SUBMODULE_MAP,
  LEGACY_SUBMODULE_MAP,
  mapLegacyExerciseId,
  mapLegacyLabStepId,
  mapLegacyPhaseId,
} from '../data/legacyIdMap';
import type {
  CurriculumBlockMeta,
  MasteryProgressState,
  PhaseId,
  PhaseMeta,
  PhaseProgress,
  PracticeExerciseProgress,
  WorkspaceTab,
} from '../types';
import {
  formatLegacySubmoduleId,
  formatPhaseCode,
  formatQuizId,
  formatSubmoduleId,
  isLegacyQuizId,
  isLegacySubmoduleId,
  isNewSubmoduleId,
  isValidSubmoduleId,
  parseQuizId,
  parseSubmoduleId,
} from './curriculumIds';

const STORAGE_KEY = 'web_db_mastery_tokokarsa_v2';
const LEGACY_STORAGE_KEY = 'web_db_mastery_tokokarsa_v1';

export const CURRENT_STORAGE_VERSION = 5;

export const PHASE_IDS: PhaseId[] = PHASE_META.map((phase) => phase.id);
export const TOTAL_PHASES = PHASE_IDS.length;
export const SUBMODULES_PER_PHASE = 6;
export const TOTAL_SUBMODULES = PHASE_META.reduce((sum, phase) => sum + phase.submoduleCount, 0);
export const QUIZ_QUESTIONS_PER_PHASE = 8;
export const TOTAL_QUIZ_QUESTIONS = PHASE_META.reduce((sum, phase) => sum + phase.quizCount, 0);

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
    exercises: {},
    completedLabSteps: [],
    quiz: { bestScore: 0, completed: false, lastAnswers: {} },
    notes: '',
  };
}

export function createDefaultProgress(
  phaseIds: readonly PhaseId[] = PHASE_IDS
): MasteryProgressState {
  const phases = {} as Record<PhaseId, PhaseProgress>;
  for (const id of phaseIds) {
    phases[id] = createEmptyPhaseProgress();
  }
  const initialPhaseId = phaseIds[0] ?? 0;
  return {
    version: CURRENT_STORAGE_VERSION,
    activePhaseId: initialPhaseId,
    activeSubmoduleId: PHASE_META.some((p) => p.id === initialPhaseId)
      ? getDefaultSubmoduleId(initialPhaseId)
      : formatSubmoduleId(initialPhaseId, 1),
    activeTab: 'lesson',
    phases,
  };
}

export function getPhaseProgress(
  state: MasteryProgressState,
  phaseId: PhaseId
): PhaseProgress {
  return state.phases[phaseId] ?? createEmptyPhaseProgress();
}

export interface PhaseScoreOptions {
  totalLabSteps?: number;
  totalSubmodules?: number;
  hasSimulator?: boolean;
  validSubmoduleIds?: readonly string[];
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
  totalLabStepsOrOptions: number | PhaseScoreOptions = 4
): PhaseScoreBreakdown {
  const options: PhaseScoreOptions =
    typeof totalLabStepsOrOptions === 'number'
      ? { totalLabSteps: totalLabStepsOrOptions }
      : totalLabStepsOrOptions;

  const safeTotalLabSteps = Math.max(1, options.totalLabSteps ?? 4);
  const safeTotalSubmodules = Math.max(1, options.totalSubmodules ?? SUBMODULES_PER_PHASE);
  const hasSimulator = options.hasSimulator ?? true;
  const lessonWeight = hasSimulator
    ? SCORE_WEIGHTS.lesson
    : SCORE_WEIGHTS.lesson + SCORE_WEIGHTS.simulator;

  const uniqueCompleted = new Set(phase.completedSubmodules);
  const validSubCount = options.validSubmoduleIds
    ? (() => {
        const validSet = new Set(options.validSubmoduleIds);
        let count = 0;
        for (const id of uniqueCompleted) {
          if (validSet.has(id)) count += 1;
        }
        return count;
      })()
    : uniqueCompleted.size;
  const uniqueSubCount = Math.min(safeTotalSubmodules, validSubCount);
  const lesson =
    uniqueSubCount > 0
      ? Math.round((uniqueSubCount / safeTotalSubmodules) * lessonWeight)
      : phase.lessonRead
        ? lessonWeight
        : 0;
  const simulator = hasSimulator && phase.simulatorExplored ? SCORE_WEIGHTS.simulator : 0;
  const challenge = Math.round((phase.challenge.score / 100) * SCORE_WEIGHTS.challenge);
  const scratch = Math.round((phase.scratch.score / 100) * SCORE_WEIGHTS.scratch);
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

export function calculatePhaseScore(
  phase: PhaseProgress,
  totalLabStepsOrOptions: number | PhaseScoreOptions = 4
): number {
  return calculatePhaseBreakdown(phase, totalLabStepsOrOptions).total;
}

export function calculateOverallAverage(state: MasteryProgressState): number {
  if (PHASE_META.length === 0) return 0;
  const total = PHASE_META.reduce<number>((sum, meta) => {
    const score = calculatePhaseScore(getPhaseProgress(state, meta.id), {
      totalLabSteps: meta.labStepCount,
      totalSubmodules: meta.submoduleCount,
      hasSimulator: meta.hasSimulator,
      validSubmoduleIds: meta.submodules.map((s) => s.id),
    });
    return sum + score;
  }, 0);
  return Math.round(total / PHASE_META.length);
}

export function countCompletedPhases(state: MasteryProgressState): number {
  return PHASE_META.filter((meta) => {
    const score = calculatePhaseScore(getPhaseProgress(state, meta.id), {
      totalLabSteps: meta.labStepCount,
      totalSubmodules: meta.submoduleCount,
      hasSimulator: meta.hasSimulator,
      validSubmoduleIds: meta.submodules.map((s) => s.id),
    });
    return score >= 70;
  }).length;
}

export function countCompletedSubmodules(state: MasteryProgressState): number {
  return PHASE_META.reduce<number>((sum, meta) => {
    const progress = getPhaseProgress(state, meta.id);
    const validSet = new Set(meta.submodules.map((s) => s.id));
    let count = 0;
    for (const id of new Set(progress.completedSubmodules)) {
      if (validSet.has(id)) count += 1;
    }
    return sum + Math.min(meta.submoduleCount, count);
  }, 0);
}

export function countCompletedLabs(state: MasteryProgressState): number {
  return PHASE_META.filter(
    (meta) => getPhaseProgress(state, meta.id).completedLabSteps.length >= meta.labStepCount
  ).length;
}

export interface BlockProgressSummary {
  block: CurriculumBlockMeta;
  phases: PhaseMeta[];
  phaseRangeLabel: string;
  phaseCount: number;
  completedPhases: number;
  totalSubmodules: number;
  completedSubmodules: number;
  completedLabs: number;
  averageScore: number;
}

export function formatBlockPhaseRange(phases: readonly PhaseMeta[]): string {
  if (phases.length === 0) return 'Segera hadir';
  if (phases.length === 1) return `Fase ${formatPhaseCode(phases[0].id)}`;
  return `Fase ${formatPhaseCode(phases[0].id)}–${formatPhaseCode(phases[phases.length - 1].id)}`;
}

export function calculateBlockProgressSummaries(
  state: MasteryProgressState,
  blocks: readonly CurriculumBlockMeta[] = CURRICULUM_BLOCKS,
  phases: readonly PhaseMeta[] = PHASE_META
): BlockProgressSummary[] {
  return blocks.map((block) => {
    const blockPhases = phases.filter((phase) => phase.blockId === block.id);
    const phaseCount = blockPhases.length;
    let scoreSum = 0;
    let completedPhases = 0;
    let totalSubmodules = 0;
    let completedSubmodules = 0;
    let completedLabs = 0;

    for (const meta of blockPhases) {
      const progress = getPhaseProgress(state, meta.id);
      const breakdown = calculatePhaseBreakdown(progress, {
        totalLabSteps: meta.labStepCount,
        totalSubmodules: meta.submoduleCount,
        hasSimulator: meta.hasSimulator,
        validSubmoduleIds: meta.submodules.map((s) => s.id),
      });
      scoreSum += breakdown.total;
      if (breakdown.total >= 70) completedPhases += 1;
      totalSubmodules += meta.submoduleCount;
      completedSubmodules += breakdown.completedSubmoduleCount;
      if (progress.completedLabSteps.length >= meta.labStepCount) {
        completedLabs += 1;
      }
    }

    return {
      block,
      phases: blockPhases,
      phaseRangeLabel: formatBlockPhaseRange(blockPhases),
      phaseCount,
      completedPhases,
      totalSubmodules,
      completedSubmodules,
      completedLabs,
      averageScore: phaseCount > 0 ? Math.round(scoreSum / phaseCount) : 0,
    };
  });
}

function isValidPhaseId(val: unknown, validIds: readonly PhaseId[] = PHASE_IDS): val is PhaseId {
  return typeof val === 'number' && Number.isInteger(val) && validIds.includes(val);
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

function sanitizeExerciseProgressMap(
  raw: unknown
): Record<string, PracticeExerciseProgress> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, PracticeExerciseProgress> = {};
  for (const [exerciseId, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!val || typeof val !== 'object' || Array.isArray(val)) continue;
    const v = val as Record<string, unknown>;
    const sanitized: PracticeExerciseProgress = {
      code: typeof v.code === 'string' ? v.code : '',
      attempts:
        typeof v.attempts === 'number' && Number.isFinite(v.attempts)
          ? Math.max(0, Math.floor(v.attempts))
          : 0,
      passed: Boolean(v.passed),
    };
    if (Array.isArray(v.lastOutput)) {
      sanitized.lastOutput = v.lastOutput.filter((item): item is string => typeof item === 'string');
    }
    result[exerciseId] = sanitized;
  }
  return result;
}

function sanitizePhaseProgress(
  raw: unknown,
  fallbackSubmoduleIds: readonly string[] = []
): PhaseProgress {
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
        ? [...fallbackSubmoduleIds]
        : [];

  const completedLabSteps = Array.isArray(obj.completedLabSteps)
    ? Array.from(new Set(obj.completedLabSteps.filter((x): x is string => typeof x === 'string')))
    : [];

  return {
    lessonRead: Boolean(obj.lessonRead),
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
    exercises: sanitizeExerciseProgressMap(obj.exercises),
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

function getLegacySubmoduleIdsForPhase(phaseId: number): string[] {
  return Array.from({ length: SUBMODULES_PER_PHASE }, (_, idx) =>
    formatLegacySubmoduleId(phaseId, idx + 1)
  );
}

function mergePhaseProgress(target: PhaseProgress, incoming: PhaseProgress): PhaseProgress {
  const mergedSubmodules = Array.from(
    new Set([...target.completedSubmodules, ...incoming.completedSubmodules])
  );
  const mergedLabSteps = Array.from(
    new Set([...target.completedLabSteps, ...incoming.completedLabSteps])
  );
  const incomingScratchWins =
    incoming.scratch.score > target.scratch.score ||
    (!target.scratch.code && Boolean(incoming.scratch.code));

  const targetNote = target.notes.trim();
  const incomingNote = incoming.notes.trim();
  let mergedNotes = target.notes;
  if (!targetNote && incomingNote) {
    mergedNotes = incoming.notes;
  } else if (targetNote && incomingNote && targetNote !== incomingNote) {
    mergedNotes = `${targetNote}\n\n${incomingNote}`;
  }

  const mergedExercises: Record<string, PracticeExerciseProgress> = {
    ...(target.exercises ?? {}),
  };
  for (const [exerciseId, incomingEx] of Object.entries(incoming.exercises ?? {})) {
    const existingEx = mergedExercises[exerciseId];
    if (!existingEx) {
      mergedExercises[exerciseId] = incomingEx;
      continue;
    }
    const useIncomingCode =
      (!existingEx.passed && incomingEx.passed) ||
      (!existingEx.code && Boolean(incomingEx.code)) ||
      (existingEx.passed === incomingEx.passed && incomingEx.attempts > existingEx.attempts);
    mergedExercises[exerciseId] = {
      code: useIncomingCode ? incomingEx.code : existingEx.code,
      attempts: Math.max(existingEx.attempts, incomingEx.attempts),
      passed: existingEx.passed || incomingEx.passed,
      ...(useIncomingCode && incomingEx.lastOutput
        ? { lastOutput: incomingEx.lastOutput }
        : existingEx.lastOutput
          ? { lastOutput: existingEx.lastOutput }
          : {}),
    };
  }

  return {
    lessonRead: target.lessonRead || incoming.lessonRead,
    completedSubmodules: mergedSubmodules,
    simulatorExplored: target.simulatorExplored || incoming.simulatorExplored,
    challenge: {
      answers: { ...target.challenge.answers, ...incoming.challenge.answers },
      score: Math.max(target.challenge.score, incoming.challenge.score),
      passed: target.challenge.passed || incoming.challenge.passed,
    },
    scratch: {
      code: incomingScratchWins ? incoming.scratch.code : target.scratch.code,
      score: Math.max(target.scratch.score, incoming.scratch.score),
      passed: target.scratch.passed || incoming.scratch.passed,
    },
    exercises: mergedExercises,
    completedLabSteps: mergedLabSteps,
    quiz: {
      bestScore: Math.max(target.quiz.bestScore, incoming.quiz.bestScore),
      completed: target.quiz.completed || incoming.quiz.completed,
      lastAnswers: { ...target.quiz.lastAnswers, ...incoming.quiz.lastAnswers },
    },
    notes: mergedNotes,
  };
}

function remapLegacyQuizAnswers(
  lastAnswers: Record<string, number>,
  targetPhaseId: PhaseId
): Record<string, number> {
  const remapped: Record<string, number> = {};
  for (const [key, value] of Object.entries(lastAnswers)) {
    const parsedQuiz = parseQuizId(key);
    if (parsedQuiz && parsedQuiz.format === 'legacy') {
      remapped[formatQuizId(targetPhaseId, parsedQuiz.questionNumber)] = value;
    } else {
      remapped[key] = value;
    }
  }
  return remapped;
}

const LEGACY_LAB_STEP_REGEX = /^p\d+-lab-\d+$/;
const LEGACY_EXERCISE_ID_REGEX = /^p\d+-m\d+-ex\d+$/;

function resolveDefaultSubmoduleForPhase(phaseId: PhaseId): string {
  return PHASE_META.some((p) => p.id === phaseId)
    ? getDefaultSubmoduleId(phaseId)
    : formatSubmoduleId(phaseId, 1);
}

function hasLegacySignals(
  parsed: Record<string, unknown>,
  rawPhases: Record<string, unknown>
): boolean {
  if (
    typeof parsed.activeSubmoduleId === 'string' &&
    (parsed.activeSubmoduleId in LEGACY_SUBMODULE_MAP ||
      isLegacySubmoduleId(parsed.activeSubmoduleId))
  ) {
    return true;
  }

  return Object.values(rawPhases).some((phaseRaw) => {
    if (!phaseRaw || typeof phaseRaw !== 'object' || Array.isArray(phaseRaw)) return false;
    const p = phaseRaw as Record<string, unknown>;

    const completed = p.completedSubmodules;
    if (
      Array.isArray(completed) &&
      completed.some(
        (id) => typeof id === 'string' && (id in LEGACY_SUBMODULE_MAP || isLegacySubmoduleId(id))
      )
    ) {
      return true;
    }

    const labSteps = p.completedLabSteps;
    if (
      Array.isArray(labSteps) &&
      labSteps.some((id) => typeof id === 'string' && LEGACY_LAB_STEP_REGEX.test(id))
    ) {
      return true;
    }

    const exercises = p.exercises;
    if (exercises && typeof exercises === 'object' && !Array.isArray(exercises)) {
      if (Object.keys(exercises).some((key) => LEGACY_EXERCISE_ID_REGEX.test(key))) {
        return true;
      }
    }

    const quiz = p.quiz;
    if (quiz && typeof quiz === 'object' && !Array.isArray(quiz)) {
      const lastAnswers = (quiz as Record<string, unknown>).lastAnswers;
      if (lastAnswers && typeof lastAnswers === 'object' && !Array.isArray(lastAnswers)) {
        if (Object.keys(lastAnswers).some((key) => isLegacyQuizId(key))) {
          return true;
        }
      }
    }

    return false;
  });
}

function hasNewSubmoduleFormat(rawPhases: Record<string, unknown>): boolean {
  return Object.values(rawPhases).some((phaseRaw) => {
    if (!phaseRaw || typeof phaseRaw !== 'object') return false;
    const completed = (phaseRaw as Record<string, unknown>).completedSubmodules;
    return (
      Array.isArray(completed) &&
      completed.some((id) => typeof id === 'string' && isNewSubmoduleId(id))
    );
  });
}

function normalizeToLegacyTenPhases(
  parsed: Record<string, unknown>,
  rawPhases: Record<string, unknown>
): Record<number, PhaseProgress> {
  const isLegacyEightPhase =
    parsed.version === 2 ||
    (!('0' in rawPhases) &&
      !('9' in rawPhases) &&
      Object.keys(rawPhases).every((k) => {
        const num = Number(k);
        return Number.isInteger(num) && num <= 8;
      }));

  const normalized: Record<number, PhaseProgress> = {};
  for (let id = 0; id <= 9; id++) {
    normalized[id] = createEmptyPhaseProgress();
  }

  if (isLegacyEightPhase) {
    for (const id of [1, 2, 3, 4, 5, 6]) {
      normalized[id] = sanitizePhaseProgress(
        rawPhases[String(id)],
        getLegacySubmoduleIdsForPhase(id)
      );
    }
    normalized[8] = sanitizePhaseProgress(rawPhases['7'], getLegacySubmoduleIdsForPhase(8));
    normalized[9] = sanitizePhaseProgress(rawPhases['8'], getLegacySubmoduleIdsForPhase(9));
  } else {
    for (let id = 0; id <= 9; id++) {
      normalized[id] = sanitizePhaseProgress(
        rawPhases[String(id)],
        getLegacySubmoduleIdsForPhase(id)
      );
    }
  }

  return normalized;
}

export interface MigrateProgressOptions {
  targetSchema?: 'auto' | 'legacy-10' | 'curriculum-24';
}

export function migrateProgress(
  raw: unknown,
  options: MigrateProgressOptions = {}
): MasteryProgressState | null {
  if (!raw || typeof raw !== 'object') return null;
  const parsed = raw as Record<string, unknown>;
  if (!parsed.phases || typeof parsed.phases !== 'object') return null;

  const rawPhases = parsed.phases as Record<string, unknown>;
  const targetSchema = options.targetSchema ?? 'auto';
  const effectiveTarget: 'legacy-10' | 'curriculum-24' =
    targetSchema === 'auto'
      ? isNewCurriculumActive()
        ? 'curriculum-24'
        : 'legacy-10'
      : targetSchema;

  const containsNewSubIds = hasNewSubmoduleFormat(rawPhases);
  const containsExtendedPhaseKeys = Object.keys(rawPhases).some((k) => {
    const num = Number(k);
    return Number.isInteger(num) && num >= 10;
  });

  if (effectiveTarget === 'legacy-10') {
    const base = createDefaultProgress(PHASE_IDS);
    const normalized = normalizeToLegacyTenPhases(parsed, rawPhases);
    const isLegacyEightPhase =
      parsed.version === 2 ||
      (!('0' in rawPhases) &&
        !('9' in rawPhases) &&
        !containsNewSubIds &&
        Object.keys(rawPhases).every((k) => {
          const num = Number(k);
          return Number.isInteger(num) && num <= 8;
        }));

    for (const id of PHASE_IDS) {
      base.phases[id] = normalized[id] ?? createEmptyPhaseProgress();
    }

    if (isValidPhaseId(parsed.activePhaseId, PHASE_IDS)) {
      base.activePhaseId = isLegacyEightPhase
        ? parsed.activePhaseId === 7
          ? 8
          : parsed.activePhaseId === 8
            ? 9
            : parsed.activePhaseId
        : parsed.activePhaseId;
    }

    if (
      typeof parsed.activeSubmoduleId === 'string' &&
      isValidSubmoduleId(parsed.activeSubmoduleId)
    ) {
      base.activeSubmoduleId = parsed.activeSubmoduleId;
    } else {
      base.activeSubmoduleId = PHASE_META.some((p) => p.id === base.activePhaseId)
        ? getDefaultSubmoduleId(base.activePhaseId)
        : formatSubmoduleId(base.activePhaseId, 1);
    }

    if (isValidTab(parsed.activeTab)) {
      base.activeTab = parsed.activeTab;
    }
    return base;
  }

  // Target: kurikulum baru 24 fase (F00–F23)
  const base = createDefaultProgress(ALL_NEW_PHASE_IDS);
  const hasLegacyData = hasLegacySignals(parsed, rawPhases);
  const isAlreadyNewSchema =
    !hasLegacyData &&
    (containsNewSubIds ||
      containsExtendedPhaseKeys ||
      (typeof parsed.version === 'number' && parsed.version >= CURRENT_STORAGE_VERSION));

  if (isAlreadyNewSchema) {
    for (const id of ALL_NEW_PHASE_IDS) {
      base.phases[id] = sanitizePhaseProgress(rawPhases[String(id)]);
    }
    if (isValidPhaseId(parsed.activePhaseId, ALL_NEW_PHASE_IDS)) {
      base.activePhaseId = parsed.activePhaseId;
    }
    const activePhaseExistsInMeta = PHASE_META.some((p) => p.id === base.activePhaseId);
    const isSubmoduleValidForActive =
      typeof parsed.activeSubmoduleId === 'string' &&
      isNewSubmoduleId(parsed.activeSubmoduleId) &&
      (!activePhaseExistsInMeta ||
        getPhaseMetaById(base.activePhaseId).submodules.some(
          (sub) => sub.id === parsed.activeSubmoduleId
        ));
    if (isSubmoduleValidForActive) {
      base.activeSubmoduleId = parsed.activeSubmoduleId as string;
    } else {
      base.activeSubmoduleId = resolveDefaultSubmoduleForPhase(base.activePhaseId);
    }
    if (isValidTab(parsed.activeTab)) {
      base.activeTab = parsed.activeTab;
    }
    return base;
  }

  // Migrasi dari format lama (8-fase v2 atau 10-fase v3/v4) ke 24 fase
  const legacyTen = normalizeToLegacyTenPhases(parsed, rawPhases);
  const isLegacyEightPhase =
    parsed.version === 2 ||
    (!('0' in rawPhases) &&
      !('9' in rawPhases) &&
      Object.keys(rawPhases).every((k) => {
        const num = Number(k);
        return Number.isInteger(num) && num <= 8;
      }));

  for (let oldId = 0; oldId <= 9; oldId++) {
    const oldPhase = legacyTen[oldId];
    const targetPhaseId = mapLegacyPhaseId(oldId);

    // Petakan setiap sub-modul selesai ke seluruh target ID barunya
    for (const oldSubId of oldPhase.completedSubmodules) {
      const mappedTargets = LEGACY_SUBMODULE_MAP[oldSubId];
      if (!mappedTargets) continue;
      for (const newSubId of mappedTargets) {
        const parsedSub = parseSubmoduleId(newSubId);
        if (!parsedSub || parsedSub.format !== 'new') continue;
        const targetPhase = base.phases[parsedSub.phaseId];
        if (targetPhase && !targetPhase.completedSubmodules.includes(newSubId)) {
          targetPhase.completedSubmodules.push(newSubId);
        }
      }
    }

    // Pindahkan progres level fase ke fase tujuan utamanya tanpa menimpa data yang ada
    const targetPhase = base.phases[targetPhaseId];
    if (targetPhase) {
      const remappedExercises: Record<string, PracticeExerciseProgress> = {};
      for (const [exId, exProg] of Object.entries(oldPhase.exercises ?? {})) {
        remappedExercises[mapLegacyExerciseId(exId)] = exProg;
      }
      const remappedLabSteps = oldPhase.completedLabSteps.map(mapLegacyLabStepId);

      const phaseLevelIncoming: PhaseProgress = {
        ...oldPhase,
        completedSubmodules: [],
        exercises: remappedExercises,
        completedLabSteps: remappedLabSteps,
        quiz: {
          ...oldPhase.quiz,
          lastAnswers: remapLegacyQuizAnswers(oldPhase.quiz.lastAnswers, targetPhaseId),
        },
      };
      base.phases[targetPhaseId] = mergePhaseProgress(targetPhase, phaseLevelIncoming);
    }
  }

  // Petakan activePhaseId & activeSubmoduleId ke format baru
  if (
    typeof parsed.activeSubmoduleId === 'string' &&
    (parsed.activeSubmoduleId in LEGACY_PRIMARY_SUBMODULE_MAP ||
      parsed.activeSubmoduleId in LEGACY_SUBMODULE_MAP)
  ) {
    const primaryMappedSub =
      LEGACY_PRIMARY_SUBMODULE_MAP[parsed.activeSubmoduleId] ??
      LEGACY_SUBMODULE_MAP[parsed.activeSubmoduleId]?.[0];
    const parsedMapped = primaryMappedSub ? parseSubmoduleId(primaryMappedSub) : null;
    if (parsedMapped && parsedMapped.format === 'new') {
      base.activePhaseId = parsedMapped.phaseId;
      base.activeSubmoduleId = primaryMappedSub;
    }
  } else if (typeof parsed.activePhaseId === 'number' && Number.isInteger(parsed.activePhaseId)) {
    const normalizedOldActive = isLegacyEightPhase
      ? parsed.activePhaseId === 7
        ? 8
        : parsed.activePhaseId === 8
          ? 9
          : parsed.activePhaseId
      : parsed.activePhaseId;
    const mappedPhaseId = mapLegacyPhaseId(normalizedOldActive);
    if (isValidPhaseId(mappedPhaseId, ALL_NEW_PHASE_IDS)) {
      base.activePhaseId = mappedPhaseId;
      base.activeSubmoduleId = resolveDefaultSubmoduleForPhase(mappedPhaseId);
    }
  }

  if (isValidTab(parsed.activeTab)) {
    base.activeTab = parsed.activeTab;
  }

  return base;
}

export function parseImportedProgress(raw: string): MasteryProgressState | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    return migrateProgress(parsed);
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
