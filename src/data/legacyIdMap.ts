import type { PhaseId, SimulatorId } from '../types';
import { formatPhaseId } from '../utils/curriculumIds';

/**
 * Seluruh ID fase pada kurikulum baru 24 fase (F00–F23).
 */
export const ALL_NEW_PHASE_IDS: readonly PhaseId[] = Array.from(
  { length: 24 },
  (_, index) => index
);

/**
 * Pemetaan seluruh 60 sub-modul lama (`p0-m1` s.d. `p9-m6`) ke ID sub-modul
 * format baru (`f00-m1` s.d. `f23-m6`) sesuai Bagian 3 Roadmap Kurikulum.
 */
export const LEGACY_SUBMODULE_MAP: Record<string, readonly string[]> = {
  // Fase 0 lama
  'p0-m1': ['f00-m5', 'f09-m4', 'f16-m1'],
  'p0-m2': ['f14-m2'],
  'p0-m3': ['f16-m2', 'f16-m6'],
  'p0-m4': ['f15-m1', 'f16-m6'],
  'p0-m5': ['f07-m1', 'f07-m4'],
  'p0-m6': ['f01-m4', 'f16-m1'],

  // Fase 1 lama
  'p1-m1': ['f01-m1', 'f01-m2'],
  'p1-m2': ['f01-m3', 'f13-m1'],
  'p1-m3': ['f02-m3', 'f02-m5', 'f02-m6'],
  'p1-m4': ['f03-m3', 'f03-m4', 'f03-m5', 'f03-m7'],
  'p1-m5': ['f04-m1', 'f04-m2', 'f04-m3', 'f04-m4', 'f04-m5', 'f04-m6'],
  'p1-m6': ['f11-m8'],

  // Fase 2 lama
  'p2-m1': ['f09-m1'],
  'p2-m2': ['f09-m2'],
  'p2-m3': ['f06-m6', 'f06-m7', 'f09-m3'],
  'p2-m4': ['f09-m6'],
  'p2-m5': ['f09-m7'],
  'p2-m6': ['f10-m3', 'f10-m4', 'f10-m5'],

  // Fase 3 lama
  'p3-m1': ['f11-m1', 'f11-m2', 'f11-m3'],
  'p3-m2': ['f11-m4', 'f11-m7'],
  'p3-m3': ['f11-m5', 'f11-m6'],
  'p3-m4': ['f12-m1', 'f12-m2'],
  'p3-m5': ['f12-m6'],
  'p3-m6': ['f12-m4', 'f12-m5', 'f12-m9'],

  // Fase 4 lama
  'p4-m1': ['f13-m2'],
  'p4-m2': ['f16-m3'],
  'p4-m3': ['f13-m4', 'f13-m5'],
  'p4-m4': ['f16-m4'],
  'p4-m5': ['f16-m5'],
  'p4-m6': ['f16-m6'],

  // Fase 5 lama
  'p5-m1': ['f14-m1', 'f14-m7'],
  'p5-m2': ['f14-m3', 'f14-m5', 'f14-m9'],
  'p5-m3': ['f14-m9'],
  'p5-m4': ['f14-m6', 'f14-m8', 'f15-m2'],
  'p5-m5': ['f15-m5'],
  'p5-m6': ['f15-m6'],

  // Fase 6 lama
  'p6-m1': ['f17-m1'],
  'p6-m2': ['f17-m3'],
  'p6-m3': ['f17-m7'],
  'p6-m4': ['f17-m5'],
  'p6-m5': ['f17-m8'],
  'p6-m6': ['f17-m9'],

  // Fase 7 lama
  'p7-m1': ['f18-m1'],
  'p7-m2': ['f18-m2'],
  'p7-m3': ['f18-m3'],
  'p7-m4': ['f18-m4'],
  'p7-m5': ['f19-m1'],
  'p7-m6': ['f19-m2'],

  // Fase 8 lama
  'p8-m1': ['f08-m1', 'f08-m2', 'f08-m3', 'f08-m4', 'f08-m5', 'f08-m6'],
  'p8-m2': ['f20-m1'],
  'p8-m3': ['f20-m2', 'f20-m3'],
  'p8-m4': ['f21-m1'],
  'p8-m5': ['f21-m5', 'f21-m6'],
  'p8-m6': ['f21-m7', 'f21-m8'],

  // Fase 9 lama
  'p9-m1': ['f22-m1'],
  'p9-m2': ['f23-m1'],
  'p9-m3': ['f23-m2'],
  'p9-m4': ['f22-m2'],
  'p9-m5': ['f22-m3'],
  'p9-m6': ['f23-m3'],
};

/**
 * Fase tujuan utama untuk memindahkan progres level fase
 * (challenge, scratch, lab, kuis, simulator, catatan) dari struktur 10 fase lama
 * ke kurikulum 24 fase baru. Selaras dengan pemetaan simulator di Bagian 2 Roadmap.
 */
export const LEGACY_PHASE_PRIMARY_MAP: Record<number, PhaseId> = {
  0: 16,
  1: 4,
  2: 9,
  3: 11,
  4: 13,
  5: 15,
  6: 17,
  7: 19,
  8: 21,
  9: 22,
};

/**
 * Pemetaan simulator pada struktur lama (10 fase, 0–9).
 */
export const LEGACY_PHASE_SIMULATOR_MAP: Partial<Record<PhaseId, SimulatorId>> = {
  0: 'local-setup',
  1: 'http-layout',
  2: 'async-ts',
  3: 'react-state',
  4: 'rest-api',
  5: 'postgres-acid',
  6: 'auth-security',
  7: 'ecosystem-webhook',
  8: 'debug-deploy',
  9: 'ai-audit',
};

/**
 * Pemetaan simulator pada struktur baru (24 fase, F00–F23) sesuai Bagian 2 Roadmap.
 */
export const NEW_PHASE_SIMULATOR_MAP: Partial<Record<PhaseId, SimulatorId>> = {
  4: 'http-layout',
  9: 'async-ts',
  11: 'react-state',
  13: 'rest-api',
  15: 'postgres-acid',
  16: 'local-setup',
  17: 'auth-security',
  19: 'ecosystem-webhook',
  21: 'debug-deploy',
  22: 'ai-audit',
};

/**
 * Pemetaan 1-ke-1 seluruh 60 sub-modul lama ke ID final tunggalnya
 * pada file materi baru (`src/data/phases/f00.ts` s.d. `f23.ts`).
 * Setiap target wajib terdaftar di `LEGACY_SUBMODULE_MAP[legacyId]`.
 */
export const LEGACY_PRIMARY_SUBMODULE_MAP: Record<string, string> = {
  // Fase 0 lama
  'p0-m1': 'f16-m1',
  'p0-m2': 'f14-m2',
  'p0-m3': 'f16-m2',
  'p0-m4': 'f15-m1',
  'p0-m5': 'f07-m1',
  'p0-m6': 'f01-m4',

  // Fase 1 lama
  'p1-m1': 'f01-m1',
  'p1-m2': 'f13-m1',
  'p1-m3': 'f02-m3',
  'p1-m4': 'f03-m4',
  'p1-m5': 'f04-m1',
  'p1-m6': 'f11-m8',

  // Fase 2 lama
  'p2-m1': 'f09-m1',
  'p2-m2': 'f09-m2',
  'p2-m3': 'f09-m3',
  'p2-m4': 'f09-m6',
  'p2-m5': 'f09-m7',
  'p2-m6': 'f10-m3',

  // Fase 3 lama
  'p3-m1': 'f11-m1',
  'p3-m2': 'f11-m4',
  'p3-m3': 'f11-m5',
  'p3-m4': 'f12-m1',
  'p3-m5': 'f12-m6',
  'p3-m6': 'f12-m4',

  // Fase 4 lama
  'p4-m1': 'f13-m2',
  'p4-m2': 'f16-m3',
  'p4-m3': 'f13-m4',
  'p4-m4': 'f16-m4',
  'p4-m5': 'f16-m5',
  'p4-m6': 'f16-m6',

  // Fase 5 lama
  'p5-m1': 'f14-m1',
  'p5-m2': 'f14-m3',
  'p5-m3': 'f14-m9',
  'p5-m4': 'f14-m8',
  'p5-m5': 'f15-m5',
  'p5-m6': 'f15-m6',

  // Fase 6 lama
  'p6-m1': 'f17-m1',
  'p6-m2': 'f17-m3',
  'p6-m3': 'f17-m7',
  'p6-m4': 'f17-m5',
  'p6-m5': 'f17-m8',
  'p6-m6': 'f17-m9',

  // Fase 7 lama
  'p7-m1': 'f18-m1',
  'p7-m2': 'f18-m2',
  'p7-m3': 'f18-m3',
  'p7-m4': 'f18-m4',
  'p7-m5': 'f19-m1',
  'p7-m6': 'f19-m2',

  // Fase 8 lama
  'p8-m1': 'f08-m1',
  'p8-m2': 'f20-m1',
  'p8-m3': 'f20-m2',
  'p8-m4': 'f21-m1',
  'p8-m5': 'f21-m5',
  'p8-m6': 'f21-m7',

  // Fase 9 lama
  'p9-m1': 'f22-m1',
  'p9-m2': 'f23-m1',
  'p9-m3': 'f23-m2',
  'p9-m4': 'f22-m2',
  'p9-m5': 'f22-m3',
  'p9-m6': 'f23-m3',
};

export function mapLegacySubmoduleIds(legacyId: string): readonly string[] {
  return LEGACY_SUBMODULE_MAP[legacyId] ?? [];
}

export function mapLegacyPrimarySubmoduleId(legacyId: string): string | undefined {
  return LEGACY_PRIMARY_SUBMODULE_MAP[legacyId];
}

export function mapLegacyPhaseId(legacyPhaseId: PhaseId): PhaseId {
  return LEGACY_PHASE_PRIMARY_MAP[legacyPhaseId] ?? legacyPhaseId;
}

export function mapLegacyExerciseId(legacyExId: string): string {
  const match = /^(p\d+-m\d+)-(ex\d+)$/.exec(legacyExId);
  if (!match) return legacyExId;
  const primarySubId = LEGACY_PRIMARY_SUBMODULE_MAP[match[1]];
  return primarySubId ? `${primarySubId}-${match[2]}` : legacyExId;
}

export function mapLegacyLabStepId(legacyStepId: string): string {
  const match = /^p(\d+)-lab-(\d+)$/.exec(legacyStepId);
  if (!match) return legacyStepId;
  const oldPhaseId = Number(match[1]);
  const newPhaseId = LEGACY_PHASE_PRIMARY_MAP[oldPhaseId];
  if (newPhaseId === undefined) return legacyStepId;
  return `${formatPhaseId(newPhaseId)}-lab-${match[2]}`;
}
