export const PHASE_ID_PREFIX = 'f';
export const LEGACY_PHASE_ID_PREFIX = 'p';

export const NEW_SUBMODULE_ID_REGEX = /^f(\d{2})-m(\d+)$/;
export const LEGACY_SUBMODULE_ID_REGEX = /^p(\d+)-m(\d+)$/;
export const NEW_QUIZ_ID_REGEX = /^f(\d{2})-q(\d+)$/;
export const LEGACY_QUIZ_ID_REGEX = /^p(\d+)-q(\d+)$/;

export type CurriculumIdFormat = 'new' | 'legacy';

export interface ParsedSubmoduleId {
  format: CurriculumIdFormat;
  phaseId: number;
  submoduleNumber: number;
}

export interface ParsedQuizId {
  format: CurriculumIdFormat;
  phaseId: number;
  questionNumber: number;
}

export function formatPhaseCode(phaseId: number): string {
  return String(phaseId).padStart(2, '0');
}

export function formatPhaseId(phaseId: number): string {
  return `${PHASE_ID_PREFIX}${formatPhaseCode(phaseId)}`;
}

export function formatSubmoduleId(phaseId: number, submoduleNumber: number): string {
  return `${formatPhaseId(phaseId)}-m${submoduleNumber}`;
}

export function formatQuizId(phaseId: number, questionNumber: number): string {
  return `${formatPhaseId(phaseId)}-q${questionNumber}`;
}

export function formatLegacySubmoduleId(phaseId: number, submoduleNumber: number): string {
  return `${LEGACY_PHASE_ID_PREFIX}${phaseId}-m${submoduleNumber}`;
}

export function formatLegacyQuizId(phaseId: number, questionNumber: number): string {
  return `${LEGACY_PHASE_ID_PREFIX}${phaseId}-q${questionNumber}`;
}

export function isNewSubmoduleId(id: string): boolean {
  return NEW_SUBMODULE_ID_REGEX.test(id);
}

export function isLegacySubmoduleId(id: string): boolean {
  return LEGACY_SUBMODULE_ID_REGEX.test(id);
}

export function isValidSubmoduleId(id: string): boolean {
  return isNewSubmoduleId(id) || isLegacySubmoduleId(id);
}

export function isNewQuizId(id: string): boolean {
  return NEW_QUIZ_ID_REGEX.test(id);
}

export function isLegacyQuizId(id: string): boolean {
  return LEGACY_QUIZ_ID_REGEX.test(id);
}

export function isValidQuizId(id: string): boolean {
  return isNewQuizId(id) || isLegacyQuizId(id);
}

export function parseSubmoduleId(id: string): ParsedSubmoduleId | null {
  const newMatch = NEW_SUBMODULE_ID_REGEX.exec(id);
  if (newMatch) {
    return {
      format: 'new',
      phaseId: Number(newMatch[1]),
      submoduleNumber: Number(newMatch[2]),
    };
  }
  const legacyMatch = LEGACY_SUBMODULE_ID_REGEX.exec(id);
  if (legacyMatch) {
    return {
      format: 'legacy',
      phaseId: Number(legacyMatch[1]),
      submoduleNumber: Number(legacyMatch[2]),
    };
  }
  return null;
}

export function parseQuizId(id: string): ParsedQuizId | null {
  const newMatch = NEW_QUIZ_ID_REGEX.exec(id);
  if (newMatch) {
    return {
      format: 'new',
      phaseId: Number(newMatch[1]),
      questionNumber: Number(newMatch[2]),
    };
  }
  const legacyMatch = LEGACY_QUIZ_ID_REGEX.exec(id);
  if (legacyMatch) {
    return {
      format: 'legacy',
      phaseId: Number(legacyMatch[1]),
      questionNumber: Number(legacyMatch[2]),
    };
  }
  return null;
}
