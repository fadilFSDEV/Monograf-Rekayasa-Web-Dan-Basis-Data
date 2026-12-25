import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { BEGINNER_SUBMODULE_GUIDES } from '../src/data/beginnerGuides';
import {
  CURRICULUM_BLOCKS,
  getCachedPhase,
  getDefaultSubmoduleId,
  loadAllPhases,
  loadPhase,
  PHASE_META,
} from '../src/data/curriculum';
import { HANDS_ON_LABS } from '../src/data/handsOnLabs';
import {
  ALL_NEW_PHASE_IDS,
  LEGACY_PHASE_PRIMARY_MAP,
  LEGACY_PRIMARY_SUBMODULE_MAP,
  LEGACY_SUBMODULE_MAP,
  NEW_PHASE_SIMULATOR_MAP,
} from '../src/data/legacyIdMap';
import { PHASE_ARCHITECTURE_GUIDES } from '../src/data/phaseArchitectureGuides';
import {
  formatLegacyQuizId,
  formatLegacySubmoduleId,
  formatPhaseCode,
  formatPhaseId,
  formatQuizId,
  formatSubmoduleId,
  isLegacyQuizId,
  isLegacySubmoduleId,
  isNewQuizId,
  isNewSubmoduleId,
  isValidQuizId,
  isValidSubmoduleId,
  parseQuizId,
  parseSubmoduleId,
} from '../src/utils/curriculumIds';
import {
  buildSandboxWorkerSource,
  compareExpectedOutput,
  diagnoseChallengeMismatch,
  evaluateScratchRule,
  extractConsoleOutputLines,
  isRunnableJsFile,
  normalizeChallengeToken,
  stripBasicTypeScript,
  stripCommentsForRubric,
} from '../src/utils/codeSandbox';
import {
  calculateBlockProgressSummaries,
  calculatePhaseBreakdown,
  createDefaultProgress,
  createEmptyPhaseProgress,
  CURRENT_STORAGE_VERSION,
  formatBlockPhaseRange,
  migrateProgress,
  TOTAL_PHASES,
  TOTAL_SUBMODULES,
} from '../src/utils/storage';

test('curriculum phases load dynamically matching PHASE_META counts and lab steps', async () => {
  const phases = await loadAllPhases();
  assert.equal(phases.length, PHASE_META.length);
  assert.equal(PHASE_META.length, TOTAL_PHASES);
  assert.ok(phases.length >= 10, `Expected at least 10 phases, got ${phases.length}`);
  assert.equal(
    TOTAL_SUBMODULES,
    phases.reduce((sum, phase) => sum + phase.submodules.length, 0)
  );

  for (let i = 0; i < phases.length; i++) {
    const phase = phases[i];
    const meta = PHASE_META[i];
    assert.equal(phase.id, meta.id);
    assert.equal(phase.submodules.length, meta.submoduleCount);
    assert.ok(phase.submodules.length > 0, `Phase ${phase.id} must have submodules`);
    assert.equal(phase.handsOnLab.steps.length, meta.labStepCount);
    assert.ok(phase.handsOnLab.steps.length > 0, `Phase ${phase.id} should have lab steps`);
  }
});

test('PHASE_META matches dynamically loaded phase modules and loadPhase caches results', async () => {
  const phases = await loadAllPhases();
  assert.equal(PHASE_META.length, TOTAL_PHASES);
  assert.equal(phases.length, PHASE_META.length);

  for (let i = 0; i < TOTAL_PHASES; i++) {
    const meta = PHASE_META[i];
    const phase = phases[i];
    assert.equal(meta.id, phase.id);
    assert.equal(meta.status, phase.status);
    assert.equal(meta.layer, phase.layer);
    assert.equal(meta.title, phase.title);
    assert.equal(meta.shortTitle, phase.shortTitle);
    assert.equal(meta.subtitle, phase.subtitle);
    assert.equal(meta.estimatedMinutes, phase.estimatedMinutes);
    assert.equal(meta.posMilestone, phase.posMilestone);
    assert.equal(meta.submoduleCount, phase.submodules.length);
    assert.equal(meta.labStepCount, phase.handsOnLab.steps.length);
    assert.equal(meta.quizCount, phase.quiz.length);
    assert.deepEqual(
      meta.submodules,
      phase.submodules.map((sub) => ({ id: sub.id, code: sub.code, title: sub.title }))
    );
  }

  const firstLoaded = await loadPhase(0);
  const cached = getCachedPhase(0);
  assert.equal(firstLoaded, cached);
  assert.equal(await loadPhase(0), firstLoaded);
});

test('curriculum ID helpers format and validate new and legacy IDs', () => {
  assert.equal(formatPhaseCode(5), '05');
  assert.equal(formatPhaseCode(12), '12');
  assert.equal(formatPhaseId(5), 'f05');
  assert.equal(formatSubmoduleId(5, 3), 'f05-m3');
  assert.equal(formatQuizId(5, 1), 'f05-q1');
  assert.equal(formatLegacySubmoduleId(0, 1), 'p0-m1');
  assert.equal(formatLegacyQuizId(2, 4), 'p2-q4');

  assert.equal(isNewSubmoduleId('f05-m3'), true);
  assert.equal(isNewSubmoduleId('p0-m1'), false);
  assert.equal(isLegacySubmoduleId('p0-m1'), true);
  assert.equal(isLegacySubmoduleId('f05-m3'), false);
  assert.equal(isValidSubmoduleId('f05-m3'), true);
  assert.equal(isValidSubmoduleId('p0-m1'), true);
  assert.equal(isValidSubmoduleId('invalid'), false);

  assert.equal(isNewQuizId('f05-q1'), true);
  assert.equal(isLegacyQuizId('p0-q1'), true);
  assert.equal(isValidQuizId('f05-q1'), true);
  assert.equal(isValidQuizId('p0-q1'), true);
  assert.equal(isValidQuizId('f5-q1'), false);

  assert.deepEqual(parseSubmoduleId('f05-m3'), {
    format: 'new',
    phaseId: 5,
    submoduleNumber: 3,
  });
  assert.deepEqual(parseSubmoduleId('p0-m1'), {
    format: 'legacy',
    phaseId: 0,
    submoduleNumber: 1,
  });
  assert.equal(parseSubmoduleId('bad-id'), null);

  assert.deepEqual(parseQuizId('f12-q8'), {
    format: 'new',
    phaseId: 12,
    questionNumber: 8,
  });
  assert.deepEqual(parseQuizId('p9-q2'), {
    format: 'legacy',
    phaseId: 9,
    questionNumber: 2,
  });
  assert.equal(parseQuizId('bad-id'), null);

  assert.equal(getDefaultSubmoduleId(0), 'f00-m1');
});

test('all challenge blanks, scratch rules, and quiz answers are valid', async () => {
  const phases = await loadAllPhases();
  for (const phase of phases) {
    const blankIds = Object.keys(phase.challenge.blanks);
    assert.ok(blankIds.length > 0, `Phase ${phase.id} challenge must have blanks`);

    for (const id of blankIds) {
      assert.ok(
        phase.challenge.blanks[id].acceptedAnswers.length > 0,
        `Phase ${phase.id} blank ${id} must have acceptedAnswers`
      );
    }

    for (const line of phase.challenge.lines) {
      for (const part of line.parts) {
        if (part.type === 'blank') {
          assert.ok(
            phase.challenge.blanks[part.blankId],
            `Phase ${phase.id} references unknown blankId ${part.blankId}`
          );
        }
      }
    }

    const ruleIdSet = new Set(phase.scratchMission.rules.map((r) => r.id));
    for (const step of phase.scratchMission.guidedSteps) {
      for (const ruleId of step.ruleIds) {
        assert.ok(
          ruleIdSet.has(ruleId),
          `Phase ${phase.id} step ${step.stepNumber} references unknown ruleId ${ruleId}`
        );
      }
    }

    for (const q of phase.quiz) {
      assert.ok(
        q.correctIndex >= 0 && q.correctIndex < q.options.length,
        `Phase ${phase.id} quiz ${q.id} has out-of-range correctIndex`
      );
    }
  }
});

test('stripCommentsForRubric ignores comments while preserving string literals', () => {
  const sample = `
    // const fake = await fetch('/api');
    /* return res.status(200); */
    const url = "http://localhost:4000 // not a comment";
    const ok = true;
  `;
  const stripped = stripCommentsForRubric(sample);
  assert.equal(stripped.includes('fake'), false);
  assert.equal(stripped.includes('res.status'), false);
  assert.equal(stripped.includes('http://localhost:4000 // not a comment'), true);
  assert.equal(stripped.includes('const ok = true;'), true);
});

test('stripCommentsForRubric strips SQL -- and /* */ comments while preserving SQL strings', () => {
  const sample = `
    -- CREATE TABLE fake_line (id BIGINT);
    /* CREATE TABLE fake_block (id BIGINT);
       /* nested comment inside PostgreSQL */
       SELECT SUM(qty) FROM fake_nested;
    */
    INSERT INTO products (sku, name)
    VALUES ('KPI-01', '-- bukan komentar'),
           ('TEH-01', '/* bukan blok */'),
           ('ROT-01', 'Toko''s -- promo');
  `;
  const stripped = stripCommentsForRubric(sample, 'tokokarsa_schema_reports.sql');
  assert.equal(stripped.includes('fake_line'), false);
  assert.equal(stripped.includes('fake_block'), false);
  assert.equal(stripped.includes('fake_nested'), false);
  assert.equal(stripped.includes("'-- bukan komentar'"), true);
  assert.equal(stripped.includes("'/* bukan blok */'"), true);
  assert.equal(stripped.includes("'Toko''s -- promo'"), true);
});

test('challenge normalization and beginner diagnostics behave as expected', () => {
  assert.equal(normalizeChallengeToken(" 'hello' "), normalizeChallengeToken('"hello"'));
  assert.equal(
    normalizeChallengeToken('fetch( url )'),
    normalizeChallengeToken('fetch(url)')
  );

  const missingAwait = diagnoseChallengeMismatch('fetch("/api")', ['await fetch("/api")']);
  assert.ok(missingAwait && missingAwait.includes('await'));

  const assignVsCompare = diagnoseChallengeMismatch('x = 5', ['x === 5']);
  assert.ok(assignVsCompare && assignVsCompare.includes('==='));

  assert.equal(isRunnableJsFile('checkout.ts'), true);
  assert.equal(isRunnableJsFile('schema.sql'), false);
});

test('storage progress calculation handles empty and completed states', () => {
  const def = createDefaultProgress();
  assert.equal(def.activePhaseId, 0);

  const empty = createEmptyPhaseProgress();
  const emptyBreakdown = calculatePhaseBreakdown(empty, 4);
  assert.equal(emptyBreakdown.total, 0);

  const full = {
    lessonRead: true,
    completedSubmodules: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'],
    simulatorExplored: true,
    challenge: { answers: {}, score: 100, passed: true },
    scratch: { code: 'ok', score: 100, passed: true },
    completedLabSteps: ['s1', 's2', 's3', 's4'],
    quiz: { bestScore: 100, completed: true, lastAnswers: {} },
    notes: 'done',
  };
  const fullBreakdown = calculatePhaseBreakdown(full, 4);
  assert.equal(fullBreakdown.total, 100);
  assert.equal(fullBreakdown.grade, 'S');
});

test('hands-on labs keep PowerShell 5.1, typecheck, and naming invariants', async () => {
  const fs = await import('node:fs');
  const labsSource = fs.readFileSync('src/data/handsOnLabs.ts', 'utf8');
  assert.equal(/curl\.exe.*-d\s/.test(labsSource), false, 'Avoid inline curl.exe -d JSON in PS 5.1');
  assert.equal(labsSource.includes('npx --prefix client'), false, 'Avoid npx --prefix client');
  assert.equal(labsSource.includes('Bước'), false, 'No foreign typo word left in labs');
  assert.equal(labsSource.includes('"typecheck": "tsc --noEmit"'), true, 'Server/client package.json uses tsc --noEmit');
  assert.equal(labsSource.includes('tokokarsa-fullstack'), true, 'F16 lab uses tokokarsa-fullstack workspace');
  assert.equal(labsSource.includes('docker build -t tokokarsa-pos'), true, 'Phase 08 tests docker build');

  const phaseFiles = fs
    .readdirSync('src/data/phases')
    .filter((name) => /^f\d{2}\.ts$/.test(name))
    .map((name) => `src/data/phases/${name}`);
  assert.equal(phaseFiles.length, 24, 'Expected 24 phase files f00.ts..f23.ts');

  for (const file of [
    ...phaseFiles,
    'src/data/phaseArchitectureGuides.ts',
    'src/data/handsOnLabs.ts',
  ]) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(content.includes('unit_price_at_sale'), false, `${file} should use unit_price`);
    assert.equal(content.includes('invoice_no'), false, `${file} should use invoice_number`);
    assert.equal(content.includes('executeCheckoutSafe'), false, `${file} should use executePosCheckout`);
  }
});

test('all phases have valid blockId and simulator metadata matching PHASE_META', async () => {
  assert.deepEqual(
    CURRICULUM_BLOCKS.map((b) => b.id),
    ['A', 'B', 'C', 'D', 'E', 'F']
  );
  const validBlocks = new Set(CURRICULUM_BLOCKS.map((b) => b.id));
  const phases = await loadAllPhases();

  for (let i = 0; i < phases.length; i++) {
    const phase = phases[i];
    const meta = PHASE_META[i];
    assert.ok(validBlocks.has(meta.blockId), `PHASE_META[${i}] must have valid blockId`);
    assert.equal(meta.blockId, phase.blockId);
    assert.equal(meta.simulatorId, phase.simulatorId);
    assert.equal(meta.hasSimulator, Boolean(phase.simulatorId));
  }
});

test('LEGACY_SUBMODULE_MAP covers all 60 legacy submodules with valid new IDs', () => {
  const expectedLegacyIds: string[] = [];
  for (let p = 0; p <= 9; p++) {
    for (let m = 1; m <= 6; m++) {
      expectedLegacyIds.push(formatLegacySubmoduleId(p, m));
    }
  }

  assert.equal(Object.keys(LEGACY_SUBMODULE_MAP).length, 60);
  for (const legacyId of expectedLegacyIds) {
    const targets = LEGACY_SUBMODULE_MAP[legacyId];
    assert.ok(
      Array.isArray(targets) && targets.length > 0,
      `Missing mapping for legacy submodule ${legacyId}`
    );
    for (const target of targets) {
      assert.equal(
        isNewSubmoduleId(target),
        true,
        `Target ${target} for ${legacyId} must match new ID format`
      );
      const parsed = parseSubmoduleId(target);
      assert.ok(
        parsed && parsed.phaseId >= 0 && parsed.phaseId <= 23,
        `Target ${target} phaseId out of range 0..23`
      );
    }
  }

  for (let p = 0; p <= 9; p++) {
    const primary = LEGACY_PHASE_PRIMARY_MAP[p];
    assert.ok(primary >= 0 && primary <= 23);
    assert.ok(NEW_PHASE_SIMULATOR_MAP[primary], `Primary target ${primary} should have simulator`);
  }
});

test('migrateProgress maps legacy v3 (10-phase) progress into 24-phase schema losslessly', () => {
  const legacyV3 = {
    version: 3,
    activePhaseId: 2,
    activeSubmoduleId: 'p2-m3',
    activeTab: 'scratch',
    phases: {
      0: {
        lessonRead: false,
        completedSubmodules: ['p0-m1', 'p0-m2'],
        simulatorExplored: true,
        challenge: { answers: { b1: 'const' }, score: 80, passed: true },
        scratch: { code: 'console.log(1)', score: 90, passed: true },
        completedLabSteps: ['p0-lab-1', 'p0-lab-2'],
        quiz: { bestScore: 75, completed: true, lastAnswers: { 'p0-q1': 2 } },
        notes: 'Catatan fase 0',
      },
      1: {
        lessonRead: true,
        completedSubmodules: ['p1-m5'],
        simulatorExplored: true,
        challenge: { answers: {}, score: 100, passed: true },
        scratch: { code: '', score: 0, passed: false },
        completedLabSteps: ['p1-lab-1'],
        quiz: { bestScore: 88, completed: true, lastAnswers: { 'p1-q2': 1 } },
        notes: '',
      },
      2: {
        lessonRead: false,
        completedSubmodules: ['p2-m3'],
        simulatorExplored: false,
        challenge: { answers: {}, score: 50, passed: false },
        scratch: { code: 'const total = 10000;', score: 70, passed: true },
        completedLabSteps: [],
        quiz: { bestScore: 60, completed: true, lastAnswers: {} },
        notes: '',
      },
      5: {
        lessonRead: false,
        completedSubmodules: ['p5-m6'],
        simulatorExplored: true,
        challenge: { answers: { lock: 'FOR UPDATE' }, score: 95, passed: true },
        scratch: { code: 'BEGIN; COMMIT;', score: 85, passed: true },
        completedLabSteps: ['p5-lab-1', 'p5-lab-2', 'p5-lab-3'],
        quiz: { bestScore: 92, completed: true, lastAnswers: { 'p5-q4': 3 } },
        notes: 'ACID penting',
      },
      6: {
        lessonRead: false,
        completedSubmodules: ['p6-m1'],
        simulatorExplored: true,
        challenge: { answers: {}, score: 100, passed: true },
        scratch: { code: 'bcrypt.hash', score: 100, passed: true },
        completedLabSteps: ['p6-lab-1'],
        quiz: { bestScore: 100, completed: true, lastAnswers: {} },
        notes: 'Catatan keamanan',
      },
    },
  };

  const migrated = migrateProgress(legacyV3, { targetSchema: 'curriculum-24' });
  assert.ok(migrated);
  assert.equal(migrated.version, CURRENT_STORAGE_VERSION);
  assert.equal(CURRENT_STORAGE_VERSION, 5);
  assert.equal(Object.keys(migrated.phases).length, ALL_NEW_PHASE_IDS.length);

  // p0-m1 -> f00-m5, f09-m4, f16-m1
  assert.ok(migrated.phases[0].completedSubmodules.includes('f00-m5'));
  assert.ok(migrated.phases[9].completedSubmodules.includes('f09-m4'));
  assert.ok(migrated.phases[16].completedSubmodules.includes('f16-m1'));
  // p0-m2 -> f14-m2
  assert.ok(migrated.phases[14].completedSubmodules.includes('f14-m2'));
  // p1-m5 -> f04-m1..m6
  assert.deepEqual(migrated.phases[4].completedSubmodules, [
    'f04-m1',
    'f04-m2',
    'f04-m3',
    'f04-m4',
    'f04-m5',
    'f04-m6',
  ]);
  // p2-m3 -> f06-m6, f06-m7, f09-m3
  assert.ok(migrated.phases[6].completedSubmodules.includes('f06-m6'));
  assert.ok(migrated.phases[6].completedSubmodules.includes('f06-m7'));
  assert.ok(migrated.phases[9].completedSubmodules.includes('f09-m3'));
  // p6-m1 -> f17-m1
  assert.ok(migrated.phases[17].completedSubmodules.includes('f17-m1'));

  // No duplicate submodule IDs anywhere
  for (const id of ALL_NEW_PHASE_IDS) {
    const subs = migrated.phases[id].completedSubmodules;
    assert.equal(new Set(subs).size, subs.length, `Duplicate submodules in phase ${id}`);
  }

  // Phase-level progress preserved at primary target phases (including lab steps & exercise keys)
  assert.equal(migrated.phases[16].simulatorExplored, true);
  assert.equal(migrated.phases[16].challenge.score, 80);
  assert.equal(migrated.phases[16].scratch.score, 90);
  assert.deepEqual(migrated.phases[16].completedLabSteps, ['f16-lab-1', 'f16-lab-2']);
  assert.equal(migrated.phases[16].quiz.bestScore, 75);
  assert.equal(migrated.phases[16].quiz.lastAnswers['f16-q1'], 2);
  assert.equal(migrated.phases[16].notes, 'Catatan fase 0');

  assert.equal(migrated.phases[15].challenge.score, 95);
  assert.equal(migrated.phases[15].quiz.bestScore, 92);
  assert.equal(migrated.phases[15].quiz.lastAnswers['f15-q4'], 3);
  assert.equal(migrated.phases[15].notes, 'ACID penting');

  assert.equal(migrated.phases[17].quiz.bestScore, 100);
  assert.equal(migrated.phases[17].notes, 'Catatan keamanan');

  // Active pointer mapped cleanly to primary submodule ID (p2-m3 -> f09-m3)
  assert.equal(migrated.activePhaseId, 9);
  assert.equal(migrated.activeSubmoduleId, 'f09-m3');
  assert.equal(migrated.activeTab, 'scratch');

  // Idempotency: migrating v4 output again preserves exact state
  const remigrated = migrateProgress(migrated, { targetSchema: 'curriculum-24' });
  assert.deepEqual(remigrated, migrated);
});

test('migrateProgress supports legacy v2 (8-phase) and rejects invalid payloads', () => {
  assert.equal(migrateProgress(null), null);
  assert.equal(migrateProgress({}), null);

  const legacyV2 = {
    version: 2,
    activePhaseId: 8,
    activeSubmoduleId: 'p8-m1',
    activeTab: 'quiz',
    phases: {
      1: { lessonRead: true, completedSubmodules: [], quiz: { bestScore: 80, completed: true, lastAnswers: {} } },
      7: { lessonRead: false, completedSubmodules: ['p8-m1'], quiz: { bestScore: 70, completed: true, lastAnswers: {} } },
      8: { lessonRead: false, completedSubmodules: ['p9-m1'], notes: 'AI notes' },
    },
  };

  const toLegacy10 = migrateProgress(legacyV2, { targetSchema: 'legacy-10' });
  assert.ok(toLegacy10);
  assert.equal(toLegacy10.version, CURRENT_STORAGE_VERSION);
  assert.equal(toLegacy10.activePhaseId, 9);
  assert.equal(toLegacy10.phases[1].completedSubmodules.length, 6);
  assert.equal(toLegacy10.phases[8].quiz.bestScore, 70);
  assert.equal(toLegacy10.phases[9].notes, 'AI notes');

  const toNew24 = migrateProgress(legacyV2, { targetSchema: 'curriculum-24' });
  assert.ok(toNew24);
  assert.equal(toNew24.phases[21].quiz.bestScore, 70);
  assert.equal(toNew24.phases[22].notes, 'AI notes');
  assert.ok(toNew24.phases[8].completedSubmodules.includes('f08-m1'));
  assert.ok(toNew24.phases[22].completedSubmodules.includes('f22-m1'));
});

test('calculatePhaseBreakdown allows phases without simulator to reach 100/100', () => {
  const fullNoSim = {
    lessonRead: true,
    completedSubmodules: ['f02-m1', 'f02-m2', 'f02-m3', 'f02-m4', 'f02-m5', 'f02-m6'],
    simulatorExplored: false,
    challenge: { answers: {}, score: 100, passed: true },
    scratch: { code: 'ok', score: 100, passed: true },
    completedLabSteps: ['s1', 's2', 's3'],
    quiz: { bestScore: 100, completed: true, lastAnswers: {} },
    notes: '',
  };

  const breakdown = calculatePhaseBreakdown(fullNoSim, {
    totalLabSteps: 3,
    totalSubmodules: 6,
    hasSimulator: false,
  });
  assert.equal(breakdown.simulator, 0);
  assert.equal(breakdown.lesson, 20);
  assert.equal(breakdown.total, 100);
  assert.equal(breakdown.grade, 'S');
});

test('extractConsoleOutputLines and compareExpectedOutput validate exercise output accurately', () => {
  const logs = [
    { level: 'warn' as const, text: 'abaikan warning' },
    { level: 'log' as const, text: 'Harga asli: 45000\r\nHarga promo: 39000  ' },
    { level: 'error' as const, text: 'abaikan error' },
  ];

  assert.deepEqual(extractConsoleOutputLines(logs), ['Harga asli: 45000', 'Harga promo: 39000']);

  const okResult = compareExpectedOutput(logs, ['Harga asli: 45000', 'Harga promo: 39000']);
  assert.equal(okResult.passed, true);
  assert.equal(okResult.mismatchSummary, undefined);

  const emptyResult = compareExpectedOutput([], ['Baris 1']);
  assert.equal(emptyResult.passed, false);
  assert.equal(emptyResult.firstMismatchIndex, 0);
  assert.ok(emptyResult.mismatchSummary?.includes('console.log'));

  const mismatchResult = compareExpectedOutput(
    [
      { level: 'log', text: 'Harga asli: 39000' },
      { level: 'log', text: 'Harga promo: 39000' },
    ],
    ['Harga asli: 45000', 'Harga promo: 39000']
  );
  assert.equal(mismatchResult.passed, false);
  assert.equal(mismatchResult.firstMismatchIndex, 0);
  assert.ok(mismatchResult.mismatchSummary?.includes('Baris 1'));

  const tooFewResult = compareExpectedOutput(
    [{ level: 'log', text: 'Harga asli: 45000' }],
    ['Harga asli: 45000', 'Harga promo: 39000']
  );
  assert.equal(tooFewResult.passed, false);
  assert.equal(tooFewResult.firstMismatchIndex, 1);
  assert.ok(tooFewResult.mismatchSummary?.includes('kurang'));

  const tooManyResult = compareExpectedOutput(
    [
      { level: 'log', text: 'Harga asli: 45000' },
      { level: 'log', text: 'Harga promo: 39000' },
      { level: 'log', text: 'Tambahan' },
    ],
    ['Harga asli: 45000', 'Harga promo: 39000']
  );
  assert.equal(tooManyResult.passed, false);
  assert.equal(tooManyResult.firstMismatchIndex, 2);
  assert.ok(tooManyResult.mismatchSummary?.includes('kelebihan'));
});

test('stripBasicTypeScript preserves plain JS object literals and strips TS parameter types', () => {
  const objCode = 'const kopi = { name: "Arabika", price: 45000 };';
  const strippedObj = stripBasicTypeScript(objCode);
  assert.equal(strippedObj.includes('name: "Arabika"'), true);
  assert.equal(strippedObj.includes('price: 45000'), true);

  const ternaryCode = 'const label = isMember ? "Member" : "Umum";';
  const strippedTernary = stripBasicTypeScript(ternaryCode);
  assert.equal(strippedTernary, ternaryCode);

  const fnCode = 'function calc(price: number, qty: number): number { return price * qty; }';
  const strippedFn = stripBasicTypeScript(fnCode);
  assert.equal(strippedFn.includes(': number'), false);
  assert.equal(strippedFn.includes('function calc(price, qty) {'), true);

  const arrowCode = 'const add = (a: number, b: number): number => a + b;';
  const strippedArrow = stripBasicTypeScript(arrowCode);
  assert.equal(strippedArrow.includes(': number'), false);
  assert.equal(strippedArrow.includes('(a, b)'), true);

  const destructuredCode = 'const read = ({ name, price }: Product) => name + price;';
  const strippedDestructured = stripBasicTypeScript(destructuredCode);
  assert.equal(strippedDestructured.includes('{ name, price }'), true);
  assert.equal(strippedDestructured.includes(': Product'), false);

  const multiInterface = `export interface Product {
  readonly id: number;
  meta?: {
    cabang: string;
  };
}
type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };
const ambil = <T extends { id: number }>(list: readonly T[], id: number): T | undefined => list.find((x) => x.id === id);
const item = ambil([{ id: 1 }], 1) as { id: number };`;
  const strippedMulti = stripBasicTypeScript(multiInterface);
  assert.equal(strippedMulti.includes('interface Product'), false);
  assert.equal(strippedMulti.includes('type ApiResult'), false);
  assert.equal(strippedMulti.includes('readonly '), false);
  assert.equal(strippedMulti.includes(' as '), false);
  assert.equal(strippedMulti.includes('const item = ambil('), true);
});

function executeInTestVm(code: string): Array<{ level: 'log' | 'warn' | 'error'; text: string }> {
  const logs: Array<{ level: 'log' | 'warn' | 'error'; text: string }> = [];
  const formatArg = (arg: unknown): string => {
    if (typeof arg === 'string') return arg;
    if (arg === undefined) return 'undefined';
    if (typeof arg === 'number' && Number.isNaN(arg)) return 'NaN';
    try {
      return JSON.stringify(arg);
    } catch {
      return String(arg);
    }
  };
  const sandboxConsole = {
    log: (...args: unknown[]) => logs.push({ level: 'log', text: args.map(formatArg).join(' ') }),
    info: (...args: unknown[]) => logs.push({ level: 'log', text: args.map(formatArg).join(' ') }),
    warn: (...args: unknown[]) => logs.push({ level: 'warn', text: args.map(formatArg).join(' ') }),
    error: (...args: unknown[]) => logs.push({ level: 'error', text: args.map(formatArg).join(' ') }),
  };

  vm.runInNewContext(code, { console: sandboxConsole, Math, JSON, Number, String, Array, Object }, { timeout: 2000 });
  return logs;
}

async function executeInTestVmAsync(
  code: string,
  options: { stripTypeScript?: boolean } = {}
): Promise<Array<{ level: 'log' | 'warn' | 'error'; text: string }>> {
  const logs: Array<{ level: 'log' | 'warn' | 'error'; text: string }> = [];
  const formatArg = (arg: unknown): string => {
    if (typeof arg === 'string') return arg;
    if (arg === undefined) return 'undefined';
    if (typeof arg === 'number' && Number.isNaN(arg)) return 'NaN';
    try {
      return JSON.stringify(arg);
    } catch {
      return String(arg);
    }
  };
  const sandboxConsole = {
    log: (...args: unknown[]) => logs.push({ level: 'log', text: args.map(formatArg).join(' ') }),
    info: (...args: unknown[]) => logs.push({ level: 'log', text: args.map(formatArg).join(' ') }),
    warn: (...args: unknown[]) => logs.push({ level: 'warn', text: args.map(formatArg).join(' ') }),
    error: (...args: unknown[]) => logs.push({ level: 'error', text: args.map(formatArg).join(' ') }),
  };

  const pendingTimers = new Set<ReturnType<typeof setTimeout>>();
  let runtimeTimerError: unknown = null;
  let finishWaiters: Array<() => void> = [];
  const notifyIfIdle = () => {
    if (pendingTimers.size === 0 && finishWaiters.length > 0) {
      const waiters = finishWaiters;
      finishWaiters = [];
      for (const done of waiters) done();
    }
  };
  const trackedSetTimeout = (cb: (...args: unknown[]) => void, delay?: number, ...args: unknown[]) => {
    const id = setTimeout(() => {
      pendingTimers.delete(id);
      try {
        if (typeof cb === 'function') cb(...args);
      } catch (err) {
        if (!runtimeTimerError) runtimeTimerError = err;
      } finally {
        notifyIfIdle();
      }
    }, delay);
    pendingTimers.add(id);
    return id;
  };
  const trackedClearTimeout = (id: ReturnType<typeof setTimeout>) => {
    if (pendingTimers.delete(id)) notifyIfIdle();
    return clearTimeout(id);
  };
  const waitForPendingTimers = (maxMs: number) => {
    if (pendingTimers.size === 0 || maxMs <= 0) return Promise.resolve();
    return new Promise<void>((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(guardId);
        resolve();
      };
      const guardId = setTimeout(() => {
        for (const tid of pendingTimers) clearTimeout(tid);
        pendingTimers.clear();
        finish();
      }, maxMs);
      finishWaiters.push(finish);
    });
  };

  const transpiled = options.stripTypeScript ? stripBasicTypeScript(code) : code;
  const wrapped = `(async () => {\n${transpiled}\n})()`;
  const result = vm.runInNewContext(
    wrapped,
    {
      console: sandboxConsole,
      Math,
      JSON,
      Number,
      String,
      Array,
      Object,
      Error,
      TypeError,
      RangeError,
      Promise,
      Set,
      Map,
      URL,
      URLSearchParams,
      setTimeout: trackedSetTimeout,
      clearTimeout: trackedClearTimeout,
      AbortController,
    },
    { timeout: 2000 }
  );
  await result;
  await waitForPendingTimers(150);
  for (let tick = 0; tick < 5; tick++) {
    await Promise.resolve();
  }
  if (runtimeTimerError) {
    throw runtimeTimerError;
  }
  return logs;
}

test('all PracticeExercise solutions execute cleanly and match expectedOutput while starterCode does not pass', async () => {
  const phases = await loadAllPhases();
  const seenIds = new Set<string>();
  let totalExercises = 0;

  for (const phase of phases) {
    for (const sub of phase.submodules) {
      for (const ex of sub.exercises ?? []) {
        totalExercises++;
        assert.equal(seenIds.has(ex.id), false, `Duplicate exercise ID: ${ex.id}`);
        seenIds.add(ex.id);
        assert.ok([1, 2, 3].includes(ex.difficulty), `${ex.id} difficulty must be 1, 2, or 3`);
        assert.ok(ex.hints.length >= 1, `${ex.id} must have at least 1 hint`);
        assert.ok(ex.expectedOutput.length >= 1, `${ex.id} must have expectedOutput`);

        const solutionLogs = await executeInTestVmAsync(ex.solution, {
          stripTypeScript: ex.language === 'typescript',
        });
        const solutionCmp = compareExpectedOutput(solutionLogs, ex.expectedOutput);
        assert.equal(
          solutionCmp.passed,
          true,
          `${ex.id} solution output mismatch: ${solutionCmp.mismatchSummary ?? 'unknown'}`
        );

        const starterLogs = await executeInTestVmAsync(ex.starterCode, {
          stripTypeScript: ex.language === 'typescript',
        });
        const starterCmp = compareExpectedOutput(starterLogs, ex.expectedOutput);
        assert.equal(
          starterCmp.passed,
          false,
          `${ex.id} starterCode should not already pass expectedOutput`
        );
      }
    }
  }

  assert.ok(totalExercises >= 2, `Expected at least 2 exercises, got ${totalExercises}`);
});

test('migrateProgress preserves and sanitizes exercise progress across schemas', () => {
  const payload = {
    version: 4,
    activePhaseId: 2,
    activeSubmoduleId: 'p2-m1',
    activeTab: 'lesson',
    phases: {
      2: {
        completedSubmodules: ['p2-m1'],
        exercises: {
          'p2-m1-ex1': {
            code: 'const x = 1;',
            attempts: 2.9,
            passed: true,
            lastOutput: ['Harga asli: 45000', 123 as unknown as string, 'Harga promo: 39000'],
          },
          'p2-m1-ex2': {
            code: 'const y = 2;',
            attempts: -5,
            passed: false,
          },
          badEntry: 'not-an-object',
        },
      },
    },
  };

  const legacy = migrateProgress(payload, { targetSchema: 'legacy-10' });
  assert.ok(legacy);
  assert.deepEqual(legacy.phases[2].exercises, {
    'p2-m1-ex1': {
      code: 'const x = 1;',
      attempts: 2,
      passed: true,
      lastOutput: ['Harga asli: 45000', 'Harga promo: 39000'],
    },
    'p2-m1-ex2': {
      code: 'const y = 2;',
      attempts: 0,
      passed: false,
    },
  });

  const newSchema = migrateProgress(payload, { targetSchema: 'curriculum-24' });
  assert.ok(newSchema);
  assert.deepEqual(newSchema.phases[9].exercises, {
    'f09-m1-ex1': legacy.phases[2].exercises!['p2-m1-ex1'],
    'f09-m1-ex2': legacy.phases[2].exercises!['p2-m1-ex2'],
  });
});

test('all phase, submodule, quiz, lab step, and exercise IDs are globally unique and valid', async () => {
  const phases = await loadAllPhases();
  const phaseIds = new Set<number>();
  const submoduleIds = new Set<string>();
  const quizIds = new Set<string>();
  const labStepIds = new Set<string>();
  const exerciseIds = new Set<string>();

  for (const phase of phases) {
    assert.equal(phaseIds.has(phase.id), false, `Duplicate phase ID: ${phase.id}`);
    phaseIds.add(phase.id);

    for (const sub of phase.submodules) {
      assert.equal(isValidSubmoduleId(sub.id), true, `Invalid submodule ID: ${sub.id}`);
      assert.equal(submoduleIds.has(sub.id), false, `Duplicate submodule ID: ${sub.id}`);
      submoduleIds.add(sub.id);

      for (const ex of sub.exercises ?? []) {
        assert.equal(exerciseIds.has(ex.id), false, `Duplicate exercise ID: ${ex.id}`);
        exerciseIds.add(ex.id);
      }
    }

    for (const q of phase.quiz) {
      assert.equal(isValidQuizId(q.id), true, `Invalid quiz ID: ${q.id}`);
      assert.equal(quizIds.has(q.id), false, `Duplicate quiz ID: ${q.id}`);
      quizIds.add(q.id);
    }

    for (const step of phase.handsOnLab.steps) {
      assert.equal(labStepIds.has(step.id), false, `Duplicate lab step ID: ${step.id}`);
      labStepIds.add(step.id);
    }
  }

  assert.equal(phaseIds.size, phases.length);
  assert.equal(submoduleIds.size, TOTAL_SUBMODULES);
});

test('every phase belongs to a valid block A-F in monotonic block order', async () => {
  const blockOrder = new Map(CURRICULUM_BLOCKS.map((block, idx) => [block.id, idx]));
  const phases = await loadAllPhases();
  let prevOrder = -1;

  for (let i = 0; i < phases.length; i++) {
    const phase = phases[i];
    const meta = PHASE_META[i];
    assert.equal(phase.blockId, meta.blockId);
    const currentOrder = blockOrder.get(phase.blockId);
    assert.notEqual(currentOrder, undefined, `Phase ${phase.id} has unknown blockId ${phase.blockId}`);
    assert.ok(
      (currentOrder as number) >= prevOrder,
      `Phase ${phase.id} (block ${phase.blockId}) appears out of block order`
    );
    prevOrder = currentOrder as number;
  }

  const summaries = calculateBlockProgressSummaries(createDefaultProgress());
  assert.equal(
    summaries.reduce((sum, s) => sum + s.phaseCount, 0),
    TOTAL_PHASES
  );
  assert.equal(
    summaries.reduce((sum, s) => sum + s.totalSubmodules, 0),
    TOTAL_SUBMODULES
  );
});

test('calculateBlockProgressSummaries aggregates block scores, submodules, labs, and handles empty blocks', () => {
  const state = createDefaultProgress();
  const emptySummaries = calculateBlockProgressSummaries(state);
  assert.equal(emptySummaries.length, CURRICULUM_BLOCKS.length);
  for (const s of emptySummaries) {
    assert.equal(s.averageScore, 0);
    assert.equal(s.completedPhases, 0);
    assert.equal(s.completedSubmodules, 0);
    assert.equal(s.completedLabs, 0);
    assert.ok(s.phaseRangeLabel.length > 0);
  }

  const phase9Meta = PHASE_META.find((m) => m.id === 9)!;
  const phase10Meta = PHASE_META.find((m) => m.id === 10)!;
  const phase11Meta = PHASE_META.find((m) => m.id === 11)!;
  const phase12Meta = PHASE_META.find((m) => m.id === 12)!;
  state.phases[9] = {
    lessonRead: true,
    completedSubmodules: phase9Meta.submodules.map((s) => s.id),
    simulatorExplored: phase9Meta.hasSimulator,
    challenge: { answers: {}, score: 100, passed: true },
    scratch: { code: 'done', score: 100, passed: true },
    completedLabSteps: Array.from({ length: phase9Meta.labStepCount }, (_, idx) => `lab-${idx}`),
    quiz: { bestScore: 100, completed: true, lastAnswers: {} },
    notes: '',
  };

  const updatedSummaries = calculateBlockProgressSummaries(state);
  const blockC = updatedSummaries.find((s) => s.block.id === 'C')!;
  assert.equal(blockC.phaseCount, 4);
  assert.equal(blockC.completedPhases, 1);
  assert.equal(blockC.completedSubmodules, phase9Meta.submoduleCount);
  assert.equal(
    blockC.totalSubmodules,
    phase9Meta.submoduleCount +
      phase10Meta.submoduleCount +
      phase11Meta.submoduleCount +
      phase12Meta.submoduleCount
  );
  assert.equal(blockC.completedLabs, 1);
  assert.equal(blockC.averageScore, 25);
  assert.equal(blockC.phaseRangeLabel, 'Fase 09–12');

  const syntheticEmpty = calculateBlockProgressSummaries(state, CURRICULUM_BLOCKS, []);
  for (const s of syntheticEmpty) {
    assert.equal(s.phaseCount, 0);
    assert.equal(s.averageScore, 0);
    assert.equal(s.phaseRangeLabel, 'Segera hadir');
  }

  assert.equal(formatBlockPhaseRange([]), 'Segera hadir');
  assert.equal(formatBlockPhaseRange([phase9Meta]), 'Fase 09');
  assert.equal(formatBlockPhaseRange([phase9Meta, phase12Meta]), 'Fase 09–12');
});

test('S05 renumbering yields 24 phases with all new IDs, 60 mapped submodules, guides, labs, and simulators', async () => {
  const phases = await loadAllPhases();
  assert.equal(phases.length, 24);
  assert.deepEqual(
    phases.map((p) => p.id),
    Array.from({ length: 24 }, (_, idx) => idx)
  );

  const allSubIds = new Set<string>();
  let readyCount = 0;
  let partialCount = 0;
  let draftCount = 0;

  for (const phase of phases) {
    if (phase.status === 'ready') {
      readyCount++;
      if (NEW_PHASE_SIMULATOR_MAP[phase.id]) {
        assert.ok(phase.simulatorId, `Ready phase ${phase.id} must have simulatorId`);
      }
      assert.ok(HANDS_ON_LABS[phase.id], `Ready phase ${phase.id} must exist in HANDS_ON_LABS`);
      assert.ok(
        PHASE_ARCHITECTURE_GUIDES[phase.id],
        `Ready phase ${phase.id} must exist in PHASE_ARCHITECTURE_GUIDES`
      );
      assert.ok(phase.quiz.length >= 8, `Ready phase ${phase.id} must have at least 8 quiz questions`);
    } else {
      if (phase.status === 'partial') partialCount++;
      if (phase.status === 'draft') draftCount++;
      assert.equal(phase.simulatorId, undefined, `Non-ready phase ${phase.id} should not have simulatorId`);
    }

    for (const sub of phase.submodules) {
      assert.equal(isNewSubmoduleId(sub.id), true, `Submodule ${sub.id} must use new fXX-mY format`);
      allSubIds.add(sub.id);
    }
    for (const q of phase.quiz) {
      assert.equal(isNewQuizId(q.id), true, `Quiz ${q.id} must use new fXX-qN format`);
    }
  }

  assert.equal(readyCount, 21);
  assert.equal(partialCount, 3);
  assert.equal(draftCount, 0);

  const primaryTargets = Object.values(LEGACY_PRIMARY_SUBMODULE_MAP);
  assert.equal(primaryTargets.length, 60);
  for (const targetSubId of primaryTargets) {
    assert.equal(allSubIds.has(targetSubId), true, `Missing migrated submodule ${targetSubId}`);
    assert.ok(
      BEGINNER_SUBMODULE_GUIDES[targetSubId],
      `Missing beginner guide for migrated submodule ${targetSubId}`
    );
  }
});

test('F05 (S06) meets Definition of Done: 7 submodules, 30 runnable exercises, beginner guides, lab, scratch mission, and 10 quiz questions', async () => {
  const phase5 = await loadPhase(5);
  assert.equal(phase5.status, 'ready');
  assert.equal(phase5.blockId, 'B');
  assert.equal(phase5.submodules.length, 7);
  assert.equal(phase5.handsOnLab.steps.length, 4);
  assert.equal(phase5.quiz.length, 10);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[5]);

  let f05ExerciseCount = 0;
  const forbiddenPatterns = [/\bfunction\s+/, /=>/, /\bdocument\./, /\bfetch\s*\(/, /\basync\s+/];

  for (const sub of phase5.submodules) {
    assert.ok(
      BEGINNER_SUBMODULE_GUIDES[sub.id],
      `Missing beginner guide for F05 submodule ${sub.id}`
    );
    assert.ok(
      (sub.pitfalls?.length ?? 0) >= 2,
      `F05 submodule ${sub.id} must have at least 2 pitfalls`
    );
    assert.ok(
      (sub.exercises?.length ?? 0) >= 3,
      `F05 submodule ${sub.id} must have at least 3 exercises`
    );

    const snippet = sub.dissectedCode.lines.map((line) => line.code).join('\n');
    for (const pattern of forbiddenPatterns) {
      assert.equal(
        pattern.test(snippet),
        false,
        `F05 ${sub.id} dissectedCode should not use advanced syntax ${pattern}`
      );
    }
    const dissectedLogs = executeInTestVm(snippet);
    assert.ok(dissectedLogs.length >= 1, `F05 ${sub.id} dissectedCode should produce console output`);

    for (const ex of sub.exercises ?? []) {
      f05ExerciseCount++;
      for (const pattern of forbiddenPatterns) {
        assert.equal(
          pattern.test(ex.solution),
          false,
          `F05 ${ex.id} solution should not use advanced syntax ${pattern}`
        );
        assert.equal(
          pattern.test(ex.starterCode),
          false,
          `F05 ${ex.id} starterCode should not use advanced syntax ${pattern}`
        );
      }
    }
  }

  assert.equal(f05ExerciseCount, 30);

  for (const pattern of forbiddenPatterns) {
    assert.equal(
      pattern.test(phase5.scratchMission.solutionCode),
      false,
      `F05 scratchMission solution should not use advanced syntax ${pattern}`
    );
  }
  const scratchLogs = executeInTestVm(phase5.scratchMission.solutionCode);
  const scratchCmp = compareExpectedOutput(scratchLogs, phase5.scratchMission.expectedOutput);
  assert.equal(
    scratchCmp.passed,
    true,
    `F05 scratchMission output mismatch: ${scratchCmp.mismatchSummary ?? 'unknown'}`
  );

  const strippedScratch = stripCommentsForRubric(phase5.scratchMission.solutionCode).toLowerCase();
  for (const rule of phase5.scratchMission.rules) {
    assert.equal(
      evaluateScratchRule(strippedScratch, rule),
      true,
      `F05 scratchMission solution must satisfy rule ${rule.id} (${rule.label})`
    );
  }

  const labSnippet2 = phase5.handsOnLab.steps[1].fileSnippets?.[0]?.code ?? '';
  const labSnippet3 = phase5.handsOnLab.steps[2].fileSnippets?.[0]?.code ?? '';
  assert.ok(executeInTestVm(labSnippet2).length >= 6);
  assert.ok(executeInTestVm(labSnippet3).some((entry) => entry.text.includes('Rp 99900')));

  // Anti-cheat: f05-m4-ex3 must FAIL if Math.round() is removed
  const ex43 = phase5.submodules[3].exercises?.find((e) => e.id === 'f05-m4-ex3');
  assert.ok(ex43);
  const withoutRound = ex43.solution.replace('Math.round(harga * 0.11)', 'harga * 0.11');
  const withoutRoundLogs = executeInTestVm(withoutRound);
  assert.equal(
    compareExpectedOutput(withoutRoundLogs, ex43.expectedOutput).passed,
    false,
    'f05-m4-ex3 must fail without Math.round()'
  );
  // Anti-cheat: scratchMission r5 must not pass on subtotal >= 100000 alone, and r6 requires backtick
  const r5 = phase5.scratchMission.rules.find((r) => r.id === 'r5');
  const r6 = phase5.scratchMission.rules.find((r) => r.id === 'r6');
  assert.ok(r5 && r6);
  assert.equal(
    r5.anyPatterns.some((pat) => 'if (subtotal >= 100000) {}'.includes(pat.toLowerCase())),
    false,
    'r5 must not falsely match subtotal >= 100000'
  );
  assert.equal(
    r6.anyPatterns.some((pat) => 'console.log("Total: Rp ${total}");'.includes(pat.toLowerCase())),
    false,
    'r6 must not falsely match plain double-quoted string with ${...}'
  );
});

test('S06-fix: legacy v4 (10-phase) progress without completedSubmodules migrates cleanly and filters phantom submodule counts', () => {
  const legacyV4NoSubs = {
    version: 4,
    activePhaseId: 2,
    activeSubmoduleId: 'p2-m1',
    activeTab: 'quiz',
    phases: {
      2: {
        lessonRead: false,
        completedSubmodules: [],
        simulatorExplored: true,
        challenge: { answers: {}, score: 100, passed: true },
        scratch: { code: 'const x = 1;', score: 100, passed: true },
        exercises: { 'p2-m1-ex1': { code: 'sol', attempts: 1, passed: true } },
        completedLabSteps: ['p2-lab-1'],
        quiz: { bestScore: 100, completed: true, lastAnswers: { 'p2-q1': 0 } },
        notes: 'Catatan JS lama',
      },
    },
  };

  const mig = migrateProgress(legacyV4NoSubs, { targetSchema: 'curriculum-24' });
  assert.ok(mig);
  assert.equal(mig.version, 5);
  assert.equal(mig.activePhaseId, 9);
  assert.equal(mig.activeSubmoduleId, 'f09-m1');
  assert.equal(mig.phases[2].quiz.bestScore, 0);
  assert.equal(mig.phases[9].quiz.bestScore, 100);
  assert.equal(mig.phases[9].quiz.lastAnswers['f09-q1'], 0);
  assert.deepEqual(mig.phases[9].completedLabSteps, ['f09-lab-1']);
  assert.deepEqual(mig.phases[2].exercises, {});
  assert.ok(mig.phases[9].exercises?.['f09-m1-ex1']);

  // Fallback activeSubmoduleId for phases whose first submodule isn't m1 (or invalid ID)
  const fallbackF02 = migrateProgress(
    { version: 5, activePhaseId: 2, activeSubmoduleId: 'f02-m99', phases: {} },
    { targetSchema: 'curriculum-24' }
  );
  assert.equal(fallbackF02?.activeSubmoduleId, 'f02-m1');
  const fallbackF03 = migrateProgress(
    { version: 5, activePhaseId: 3, activeSubmoduleId: 'f03-m99', phases: {} },
    { targetSchema: 'curriculum-24' }
  );
  assert.equal(fallbackF03?.activeSubmoduleId, 'f03-m1');
  const fallbackF04 = migrateProgress(
    { version: 5, activePhaseId: 4, activeSubmoduleId: 'f04-m99', phases: {} },
    { targetSchema: 'curriculum-24' }
  );
  assert.equal(fallbackF04?.activeSubmoduleId, 'f04-m1');
  const fallbackF07 = migrateProgress(
    { version: 5, activePhaseId: 7, activeSubmoduleId: 'f07-m99', phases: {} },
    { targetSchema: 'curriculum-24' }
  );
  assert.equal(fallbackF07?.activeSubmoduleId, 'f07-m1');
  const fallbackF08 = migrateProgress(
    { version: 5, activePhaseId: 8, activeSubmoduleId: 'f08-m99', phases: {} },
    { targetSchema: 'curriculum-24' }
  );
  assert.equal(fallbackF08?.activeSubmoduleId, 'f08-m1');
  const fallbackF10 = migrateProgress(
    { version: 5, activePhaseId: 10, activeSubmoduleId: 'f10-m99', phases: {} },
    { targetSchema: 'curriculum-24' }
  );
  assert.equal(fallbackF10?.activeSubmoduleId, 'f10-m1');
  const fallbackF12 = migrateProgress(
    { version: 5, activePhaseId: 12, activeSubmoduleId: 'f12-m99', phases: {} },
    { targetSchema: 'curriculum-24' }
  );
  assert.equal(fallbackF12?.activeSubmoduleId, 'f12-m1');
  const fallbackF14 = migrateProgress(
    { version: 5, activePhaseId: 14, activeSubmoduleId: 'f14-m99', phases: {} },
    { targetSchema: 'curriculum-24' }
  );
  assert.equal(fallbackF14?.activeSubmoduleId, 'f14-m1');
  const fallbackF15 = migrateProgress(
    { version: 5, activePhaseId: 15, activeSubmoduleId: 'f15-m99', phases: {} },
    { targetSchema: 'curriculum-24' }
  );
  assert.equal(fallbackF15?.activeSubmoduleId, 'f15-m1');
  const fallbackF16 = migrateProgress(
    { version: 5, activePhaseId: 16, activeSubmoduleId: 'f16-m99', phases: {} },
    { targetSchema: 'curriculum-24' }
  );
  assert.equal(fallbackF16?.activeSubmoduleId, 'f16-m1');

  // calculatePhaseBreakdown ignores phantom migrated submodule IDs not in phase metadata
  const f00Meta = PHASE_META.find((m) => m.id === 0)!;
  const phantomProgress = {
    ...createEmptyPhaseProgress(),
    completedSubmodules: ['f00-m99'],
  };
  const breakdown = calculatePhaseBreakdown(phantomProgress, {
    totalLabSteps: f00Meta.labStepCount,
    totalSubmodules: f00Meta.submoduleCount,
    hasSimulator: f00Meta.hasSimulator,
    validSubmoduleIds: f00Meta.submodules.map((s) => s.id),
  });
  assert.equal(breakdown.completedSubmoduleCount, 0);
  assert.equal(breakdown.lesson, 0);
});

test('F06 (S07) meets Definition of Done: 8 submodules, 32 runnable exercises, beginner guides, lab, challenge, scratch mission, and 10 quiz questions', async () => {
  const phase6 = await loadPhase(6);
  assert.equal(phase6.status, 'ready');
  assert.equal(phase6.blockId, 'B');
  assert.equal(phase6.submodules.length, 8);
  assert.equal(phase6.handsOnLab.steps.length, 4);
  assert.equal(phase6.quiz.length, 10);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[6]);

  const forbiddenGlobalPatterns = [
    /\bdocument\./,
    /\bwindow\./,
    /\blocalStorage\b/,
    /\bJSON\.stringify\b/,
    /\bJSON\.parse\b/,
    /\bfetch\s*\(/,
    /\basync\s+/,
    /\bawait\s+/,
    /\bimport\s+/,
    /\bexport\s+/,
    /\?\./,
    /\?\?/,
    /\[\s*\.\.\./,
    /\{\s*\.\.\./,
    /\(\s*\.\.\./,
    /\bMath\.max\s*\(\s*\.\.\./,
    /\bconst\s*\{/,
    /\bconst\s*\[/,
  ];
  const arrayCallbackMethodPattern = /\.(map|filter|reduce|find|forEach|some|every)\s*\(/;

  let f06ExerciseCount = 0;

  for (let idx = 0; idx < phase6.submodules.length; idx++) {
    const sub = phase6.submodules[idx];
    assert.ok(
      BEGINNER_SUBMODULE_GUIDES[sub.id],
      `Missing beginner guide for F06 submodule ${sub.id}`
    );
    assert.ok(
      (sub.pitfalls?.length ?? 0) >= 2,
      `F06 submodule ${sub.id} must have at least 2 pitfalls`
    );
    assert.ok(
      (sub.exercises?.length ?? 0) >= 3,
      `F06 submodule ${sub.id} must have at least 3 exercises`
    );

    const snippet = sub.dissectedCode.lines.map((line) => line.code).join('\n');
    const codeOnlySnippet = stripCommentsForRubric(snippet);
    for (const pattern of forbiddenGlobalPatterns) {
      assert.equal(
        pattern.test(codeOnlySnippet),
        false,
        `F06 ${sub.id} dissectedCode should not use forbidden syntax ${pattern}`
      );
    }
    if (idx === 0) {
      assert.equal(/=>/.test(codeOnlySnippet), false, 'f06-m1 dissectedCode must not use arrow =>');
      assert.equal(/\[/.test(codeOnlySnippet), false, 'f06-m1 dissectedCode must not use arrays');
    }
    if (idx <= 4) {
      assert.equal(
        arrayCallbackMethodPattern.test(codeOnlySnippet),
        false,
        `F06 ${sub.id} dissectedCode must not use array callback methods before 06.6`
      );
    }

    const dissectedLogs = executeInTestVm(snippet);
    assert.ok(dissectedLogs.length >= 1, `F06 ${sub.id} dissectedCode should produce console output`);

    for (const ex of sub.exercises ?? []) {
      f06ExerciseCount++;
      const solOnly = stripCommentsForRubric(ex.solution);
      const startOnly = stripCommentsForRubric(ex.starterCode);

      for (const pattern of forbiddenGlobalPatterns) {
        assert.equal(
          pattern.test(solOnly),
          false,
          `F06 ${ex.id} solution should not use forbidden syntax ${pattern}`
        );
        assert.equal(
          pattern.test(startOnly),
          false,
          `F06 ${ex.id} starterCode should not use forbidden syntax ${pattern}`
        );
      }

      if (idx === 0) {
        assert.equal(/=>/.test(solOnly), false, `F06 ${ex.id} must not use arrow =>`);
        assert.equal(/\[/.test(solOnly), false, `F06 ${ex.id} must not use arrays`);
      }
      if (idx <= 4) {
        assert.equal(
          arrayCallbackMethodPattern.test(solOnly),
          false,
          `F06 ${ex.id} must not use array callback methods before 06.6`
        );
      }

      // Ensure stripBasicTypeScript (used in browser sandbox) keeps solution working
      const strippedLogs = executeInTestVm(stripBasicTypeScript(ex.solution));
      const strippedCmp = compareExpectedOutput(strippedLogs, ex.expectedOutput);
      assert.equal(
        strippedCmp.passed,
        true,
        `F06 ${ex.id} failed after stripBasicTypeScript: ${strippedCmp.mismatchSummary ?? 'unknown'}`
      );
    }
  }

  assert.equal(f06ExerciseCount, 32);

  // Verify challenge assembly executes and matches expectedOutput
  const assembledChallenge = phase6.challenge.lines
    .map((line) =>
      line.parts
        .map((part) =>
          part.type === 'text'
            ? part.value
            : phase6.challenge.blanks[part.blankId].acceptedAnswers[0]
        )
        .join('')
    )
    .join('\n');
  const challengeOnly = stripCommentsForRubric(assembledChallenge);
  for (const pattern of forbiddenGlobalPatterns) {
    assert.equal(
      pattern.test(challengeOnly),
      false,
      `F06 challenge should not use forbidden syntax ${pattern}`
    );
  }
  const challengeCmp = compareExpectedOutput(
    executeInTestVm(assembledChallenge),
    phase6.challenge.expectedOutput
  );
  assert.equal(
    challengeCmp.passed,
    true,
    `F06 challenge output mismatch: ${challengeCmp.mismatchSummary ?? 'unknown'}`
  );

  // Verify scratchMission solution, forbidden syntax, and rubric rules
  const scratchOnly = stripCommentsForRubric(phase6.scratchMission.solutionCode);
  for (const pattern of forbiddenGlobalPatterns) {
    assert.equal(
      pattern.test(scratchOnly),
      false,
      `F06 scratchMission should not use forbidden syntax ${pattern}`
    );
  }
  const scratchLogs = executeInTestVm(phase6.scratchMission.solutionCode);
  const scratchCmp = compareExpectedOutput(scratchLogs, phase6.scratchMission.expectedOutput);
  assert.equal(
    scratchCmp.passed,
    true,
    `F06 scratchMission output mismatch: ${scratchCmp.mismatchSummary ?? 'unknown'}`
  );
  const lowerScratch = scratchOnly.toLowerCase();
  for (const rule of phase6.scratchMission.rules) {
    assert.equal(
      evaluateScratchRule(lowerScratch, rule),
      true,
      `F06 scratchMission solution must satisfy rule ${rule.id} (${rule.label})`
    );
  }

  // Verify lab snippets (steps 1, 2, 3) run cleanly and contain no forbidden syntax
  for (const stepIdx of [0, 1, 2]) {
    const labCode = phase6.handsOnLab.steps[stepIdx].fileSnippets?.[0]?.code ?? '';
    const labOnly = stripCommentsForRubric(labCode);
    for (const pattern of forbiddenGlobalPatterns) {
      assert.equal(
        pattern.test(labOnly),
        false,
        `F06 lab step ${stepIdx + 1} should not use forbidden syntax ${pattern}`
      );
    }
  }
  const lab1Logs = executeInTestVm(phase6.handsOnLab.steps[0].fileSnippets?.[0]?.code ?? '');
  const lab2Logs = executeInTestVm(phase6.handsOnLab.steps[1].fileSnippets?.[0]?.code ?? '');
  const lab3Logs = executeInTestVm(phase6.handsOnLab.steps[2].fileSnippets?.[0]?.code ?? '');
  assert.equal(lab1Logs.length, 4);
  assert.ok(lab2Logs.some((e) => e.text.includes('Total stok toko: 34')));
  assert.ok(lab3Logs.some((e) => e.text.includes('Total stok: 34')));
  assert.ok(lab3Logs.some((e) => e.text.includes('Terlaris: Teh Melati')));
  assert.ok(lab3Logs.some((e) => e.text.includes('Perlu restock: Roti Gandum')));
  assert.ok(lab3Logs.some((e) => e.text.includes('Total keranjang: Rp 68000')));
  assert.ok(lab3Logs.some((e) => e.text.includes('Urutan asli indeks 0 tetap: Kopi Arabika')));

  // Verify quiz code snippets contain no forbidden syntax
  for (const q of phase6.quiz) {
    if (q.codeSnippet) {
      const qOnly = stripCommentsForRubric(q.codeSnippet);
      for (const pattern of forbiddenGlobalPatterns) {
        assert.equal(
          pattern.test(qOnly),
          false,
          `F06 quiz ${q.id} codeSnippet should not use forbidden syntax ${pattern}`
        );
      }
    }
  }

  // Anti-cheat checks: mutating sort without slice fails f06-m7-ex2 & f06-m7-ex4
  const ex72 = phase6.submodules[6].exercises?.find((e) => e.id === 'f06-m7-ex2');
  const ex74 = phase6.submodules[6].exercises?.find((e) => e.id === 'f06-m7-ex4');
  assert.ok(ex72 && ex74);
  const ex72Mutate = ex72.solution.replace('harga.slice().sort', 'harga.sort');
  assert.equal(
    compareExpectedOutput(executeInTestVm(ex72Mutate), ex72.expectedOutput).passed,
    false,
    'f06-m7-ex2 must fail if .slice() is removed (original array mutated)'
  );
  const ex74Mutate = ex74.solution.replace('daftar.slice().sort', 'daftar.sort');
  assert.equal(
    compareExpectedOutput(executeInTestVm(ex74Mutate), ex74.expectedOutput).passed,
    false,
    'f06-m7-ex4 must fail if .slice() is removed (original array mutated)'
  );

  // Anti-cheat: scratchMission r5 accepts single-line, multi-line, and 2-step .slice() + .sort(), but rejects .sort() without .slice()
  const r5 = phase6.scratchMission.rules.find((r) => r.id === 'r5');
  assert.ok(r5);
  assert.equal(
    evaluateScratchRule('daftar.sort((a, b) => b.terjual - a.terjual)', r5),
    false,
    'r5 must reject .sort() without .slice()'
  );
  assert.equal(
    evaluateScratchRule('daftar.slice().sort((a, b) => b.terjual - a.terjual)', r5),
    true,
    'r5 must accept single-line .slice().sort('
  );
  assert.equal(
    evaluateScratchRule('daftar\n  .slice()\n  .sort((a, b) => b.terjual - a.terjual)', r5),
    true,
    'r5 must accept multi-line .slice() and .sort('
  );
  assert.equal(
    evaluateScratchRule('const salin = daftar.slice(); salin.sort((a, b) => b.terjual - a.terjual);', r5),
    true,
    'r5 must accept 2-step .slice() then .sort('
  );

  // Anti-cheat: f06-m1-ex3 and f06-m3-ex4 require Math.round(); f06-m8-ex2 requires guard for unknown SKU
  const ex13 = phase6.submodules[0].exercises?.find((e) => e.id === 'f06-m1-ex3');
  const ex34 = phase6.submodules[2].exercises?.find((e) => e.id === 'f06-m3-ex4');
  const ex82 = phase6.submodules[7].exercises?.find((e) => e.id === 'f06-m8-ex2');
  assert.ok(ex13 && ex34 && ex82);
  assert.equal(
    compareExpectedOutput(
      executeInTestVm(ex13.solution.replace('Math.round(nominal * (pajakPersen / 100))', 'nominal * (pajakPersen / 100)')),
      ex13.expectedOutput
    ).passed,
    false,
    'f06-m1-ex3 must fail without Math.round()'
  );
  assert.equal(
    compareExpectedOutput(
      executeInTestVm(ex34.solution.replace('Math.round(total / hargaItem.length)', 'total / hargaItem.length')),
      ex34.expectedOutput
    ).passed,
    false,
    'f06-m3-ex4 must fail without Math.round()'
  );
  assert.throws(
    () => executeInTestVm(ex82.solution.replace('if (!produk) {\n      return acc;\n    }', '')),
    /TypeError/,
    'f06-m8-ex2 must throw TypeError without unknown SKU guard'
  );

  // Anti-cheat: verify reduce without initial value throws TypeError on empty array
  assert.throws(
    () => executeInTestVm('[].reduce((acc, n) => acc + n);'),
    /TypeError/,
    'reduce without initial value must throw TypeError on empty array'
  );
  // Verify numeric sort trap explanation is accurate
  const lexSort = executeInTestVm('console.log([10, 2, 100].sort().join(", "));');
  assert.equal(lexSort[0].text, '10, 100, 2');
});

test('F00 (S08) meets Definition of Done: 6 submodules, 18 beginner-safe exercises, beginner guides, Node.js LTS setup, lab, challenge, scratch mission, and 10 quiz questions', async () => {
  const phase0 = await loadPhase(0);
  const meta0 = PHASE_META.find((m) => m.id === 0)!;
  assert.equal(phase0.status, 'ready');
  assert.equal(meta0.edition, 'new');
  assert.equal(phase0.blockId, 'A');
  assert.equal(phase0.submodules.length, 6);
  assert.equal(phase0.handsOnLab.steps.length, 4);
  assert.equal(phase0.quiz.length, 10);
  assert.equal(phase0.simulatorId, undefined);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[0]);
  assert.ok(HANDS_ON_LABS[0]);

  // No programming syntax should appear in F00 exercises (only comments + console.log)
  const forbiddenJsSyntax = [
    /\bconst\s+/,
    /\blet\s+/,
    /\bvar\s+/,
    /\bfunction\s+/,
    /=>/,
    /\bif\s*\(/,
    /\bfor\s*\(/,
    /\bwhile\s*\(/,
    /\bdocument\./,
    /\bfetch\s*\(/,
  ];

  let f00ExerciseCount = 0;
  for (const sub of phase0.submodules) {
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F00 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F00 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F00 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F00 ${sub.id} must have >= 3 exercises`);

    for (const ex of sub.exercises ?? []) {
      f00ExerciseCount++;
      const solOnly = stripCommentsForRubric(ex.solution);
      const startOnly = stripCommentsForRubric(ex.starterCode);
      for (const pattern of forbiddenJsSyntax) {
        assert.equal(
          pattern.test(solOnly),
          false,
          `F00 ${ex.id} solution should not use programming syntax ${pattern}`
        );
        assert.equal(
          pattern.test(startOnly),
          false,
          `F00 ${ex.id} starterCode should not use programming syntax ${pattern}`
        );
      }
    }
  }
  assert.equal(f00ExerciseCount, 18);

  // S08 requirement: submodule 00.4 and F00 lab must teach Node.js LTS & node -v
  const sub04Text = [
    phase0.submodules[3].summary,
    ...phase0.submodules[3].paragraphs,
    phase0.submodules[3].dissectedCode.lines.map((l) => l.code).join('\n'),
  ].join('\n');
  assert.ok(sub04Text.includes('LTS'), 'Submodule 00.4 must mention Node.js LTS');
  assert.ok(sub04Text.includes('node -v'), 'Submodule 00.4 must verify with node -v');

  const labAllCommands = phase0.handsOnLab.steps
    .flatMap((step) => step.terminalBlocks ?? [])
    .map((block) => block.command)
    .join('\n');
  assert.ok(labAllCommands.includes('node -v'), 'F00 lab must include node -v verification');
  assert.equal(
    labAllCommands.includes('&&'),
    false,
    'F00 PowerShell lab terminalBlocks must not chain commands with &&'
  );

  // Challenge validation: >= 5 blanks, all referenced and acceptedAnswers normalized cleanly
  const blankIds = Object.keys(phase0.challenge.blanks);
  assert.ok(blankIds.length >= 5, 'F00 challenge must have >= 5 blanks');
  for (const id of blankIds) {
    const first = phase0.challenge.blanks[id].acceptedAnswers[0];
    assert.ok(normalizeChallengeToken(first).length > 0);
  }

  // Scratch mission validation: non-JS file, starter satisfies 0 rules, solution satisfies 100%
  assert.equal(isRunnableJsFile(phase0.scratchMission.fileName), false);
  const starterLower = phase0.scratchMission.starterCode.toLowerCase();
  const solutionLower = phase0.scratchMission.solutionCode.toLowerCase();
  for (const rule of phase0.scratchMission.rules) {
    assert.equal(
      rule.anyPatterns.some((pat) => starterLower.includes(pat.toLowerCase())),
      false,
      `F00 scratch starterCode must not prematurely match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      rule.anyPatterns.some((pat) => solutionLower.includes(pat.toLowerCase())),
      true,
      `F00 scratch solutionCode must match rule ${rule.id} (${rule.label})`
    );
  }
});

test('F01 (S09) meets Definition of Done: 5 submodules, 18 beginner-safe exercises, beginner guides, DevTools mini-project lab, challenge, scratch mission, and 10 quiz questions', async () => {
  const phase1 = await loadPhase(1);
  const meta1 = PHASE_META.find((m) => m.id === 1)!;
  assert.equal(phase1.status, 'ready');
  assert.equal(meta1.edition, 'new');
  assert.equal(phase1.blockId, 'A');
  assert.equal(phase1.submodules.length, 5);
  assert.equal(phase1.handsOnLab.steps.length, 4);
  assert.equal(phase1.quiz.length, 10);
  assert.equal(phase1.simulatorId, undefined);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[1]);
  assert.ok(HANDS_ON_LABS[1]);

  // No programming syntax should appear in F01 exercises (only comments + console.log)
  const forbiddenJsSyntax = [
    /\bconst\s+/,
    /\blet\s+/,
    /\bvar\s+/,
    /\bfunction\s+/,
    /=>/,
    /\bif\s*\(/,
    /\bfor\s*\(/,
    /\bwhile\s*\(/,
    /\bdocument\./,
    /\bfetch\s*\(/,
  ];

  // No premature backend/DB/security jargon in F01 submodules or quiz
  const forbiddenJargon = [
    /\bPostgreSQL\b/i,
    /\bExpress\b/i,
    /\bconcurrently\b/i,
    /\bdocker compose\b/i,
    /\breq\.query\b/i,
    /\bexpress\.json\b/i,
    /\bHttpOnly\b/i,
    /\bBearer\b/i,
    /\bJWT\b/i,
    /\bidempoten\b/i,
    /\bCORS\b/i,
    /\bTLS_AES_256_GCM_SHA384\b/i,
    /\bSYN-ACK\b/i,
    /\bA\s*\/\s*AAAA\s*\/\s*CNAME\b/i,
    /\b(401|403|409)\b/,
    /\b(PUT|PATCH|DELETE)\b/,
  ];

  let f01ExerciseCount = 0;
  for (const sub of phase1.submodules) {
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F01 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F01 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F01 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F01 ${sub.id} must have >= 3 exercises`);

    const subText = [
      sub.title,
      sub.summary,
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
    ].join('\n');
    for (const pattern of forbiddenJargon) {
      assert.equal(
        pattern.test(subText),
        false,
        `F01 ${sub.id} should not leak premature jargon ${pattern}`
      );
    }

    for (const ex of sub.exercises ?? []) {
      f01ExerciseCount++;
      const solOnly = stripCommentsForRubric(ex.solution);
      const startOnly = stripCommentsForRubric(ex.starterCode);
      for (const pattern of forbiddenJsSyntax) {
        assert.equal(
          pattern.test(solOnly),
          false,
          `F01 ${ex.id} solution should not use programming syntax ${pattern}`
        );
        assert.equal(
          pattern.test(startOnly),
          false,
          `F01 ${ex.id} starterCode should not use programming syntax ${pattern}`
        );
      }
      const strippedCmp = compareExpectedOutput(
        executeInTestVm(stripBasicTypeScript(ex.solution)),
        ex.expectedOutput
      );
      assert.equal(
        strippedCmp.passed,
        true,
        `F01 ${ex.id} failed after stripBasicTypeScript: ${strippedCmp.mismatchSummary ?? 'unknown'}`
      );
    }
  }
  assert.equal(f01ExerciseCount, 18);

  for (const q of phase1.quiz) {
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenJargon) {
      assert.equal(
        pattern.test(qText),
        false,
        `F01 quiz ${q.id} should not leak premature jargon ${pattern}`
      );
    }
  }

  // Lab invariants: mentions DevTools, Network, 404, no && in PowerShell commands
  const labAllText = JSON.stringify(phase1.handsOnLab);
  assert.ok(labAllText.includes('DevTools'), 'F01 lab must mention DevTools');
  assert.ok(labAllText.includes('Network'), 'F01 lab must mention Network');
  assert.ok(labAllText.includes('404'), 'F01 lab must include 404 check');
  const labAllCommands = phase1.handsOnLab.steps
    .flatMap((step) => step.terminalBlocks ?? [])
    .map((block) => block.command)
    .join('\n');
  assert.equal(
    labAllCommands.includes('&&'),
    false,
    'F01 PowerShell lab terminalBlocks must not chain commands with &&'
  );

  // Challenge validation: >= 5 blanks, all normalized cleanly
  const blankIds = Object.keys(phase1.challenge.blanks);
  assert.ok(blankIds.length >= 5, 'F01 challenge must have >= 5 blanks');
  for (const id of blankIds) {
    const first = phase1.challenge.blanks[id].acceptedAnswers[0];
    assert.ok(normalizeChallengeToken(first).length > 0);
  }

  // Scratch mission validation: non-JS file, starter satisfies 0 rules, solution satisfies 100% raw & stripped
  assert.equal(isRunnableJsFile(phase1.scratchMission.fileName), false);
  const starterLower = phase1.scratchMission.starterCode.toLowerCase();
  const solutionRawLower = phase1.scratchMission.solutionCode.toLowerCase();
  const solutionStrippedLower = stripCommentsForRubric(
    phase1.scratchMission.solutionCode
  ).toLowerCase();
  for (const rule of phase1.scratchMission.rules) {
    assert.equal(
      rule.anyPatterns.some((pat) => starterLower.includes(pat.toLowerCase())),
      false,
      `F01 scratch starterCode must not prematurely match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      rule.anyPatterns.some((pat) => solutionRawLower.includes(pat.toLowerCase())),
      true,
      `F01 scratch solutionCode (raw) must match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      rule.anyPatterns.some((pat) => solutionStrippedLower.includes(pat.toLowerCase())),
      true,
      `F01 scratch solutionCode (stripped) must match rule ${rule.id} (${rule.label})`
    );
  }
});

test('F02 (S10) meets Definition of Done: 6 submodules, 18 beginner-safe exercises, beginner guides, Toko Karsa static site lab, challenge, scratch mission, and 10 quiz questions', async () => {
  const phase2 = await loadPhase(2);
  const meta2 = PHASE_META.find((m) => m.id === 2)!;
  assert.equal(phase2.status, 'ready');
  assert.equal(meta2.edition, 'new');
  assert.equal(phase2.blockId, 'B');
  assert.equal(phase2.submodules.length, 6);
  assert.equal(phase2.handsOnLab.steps.length, 4);
  assert.equal(phase2.quiz.length, 10);
  assert.equal(phase2.simulatorId, undefined);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[2]);
  assert.ok(HANDS_ON_LABS[2]);

  // No programming syntax should appear in F02 exercises (only comments + console.log)
  const forbiddenJsSyntax = [
    /\bconst\s+/,
    /\blet\s+/,
    /\bvar\s+/,
    /\bfunction\s+/,
    /=>/,
    /\bif\s*\(/,
    /\bfor\s*\(/,
    /\bwhile\s*\(/,
    /\bdocument\./,
    /\bfetch\s*\(/,
  ];

  // No premature CSS/React/JS/Backend jargon in F02 submodules, quiz, or scratch solution
  const forbiddenJargon = [
    /\bhtmlFor\b/,
    /\bclassName\b/,
    /\bonClick\b/,
    /\bonSubmit\b/,
    /\buseState\b/,
    /\bbox-sizing\b/,
    /display:\s*(grid|flex)/i,
    /\bTailwind\b/i,
    /\bPostgreSQL\b/i,
    /\bExpress\b/i,
    /\blocalStorage\b/,
    /\baddEventListener\b/,
    /<style\b/i,
    /<script\b/i,
  ];

  let f02ExerciseCount = 0;
  for (const sub of phase2.submodules) {
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F02 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F02 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F02 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F02 ${sub.id} must have >= 3 exercises`);

    const subText = [
      sub.title,
      sub.summary,
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
    ].join('\n');
    for (const pattern of forbiddenJargon) {
      assert.equal(
        pattern.test(subText),
        false,
        `F02 ${sub.id} should not leak premature jargon ${pattern}`
      );
    }

    for (const ex of sub.exercises ?? []) {
      f02ExerciseCount++;
      const solOnly = stripCommentsForRubric(ex.solution);
      const startOnly = stripCommentsForRubric(ex.starterCode);
      for (const pattern of forbiddenJsSyntax) {
        assert.equal(
          pattern.test(solOnly),
          false,
          `F02 ${ex.id} solution should not use programming syntax ${pattern}`
        );
        assert.equal(
          pattern.test(startOnly),
          false,
          `F02 ${ex.id} starterCode should not use programming syntax ${pattern}`
        );
      }
      const strippedCmp = compareExpectedOutput(
        executeInTestVm(stripBasicTypeScript(ex.solution)),
        ex.expectedOutput
      );
      assert.equal(
        strippedCmp.passed,
        true,
        `F02 ${ex.id} failed after stripBasicTypeScript: ${strippedCmp.mismatchSummary ?? 'unknown'}`
      );
    }
  }
  assert.equal(f02ExerciseCount, 18);

  for (const q of phase2.quiz) {
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenJargon) {
      assert.equal(
        pattern.test(qText),
        false,
        `F02 quiz ${q.id} should not leak premature jargon ${pattern}`
      );
    }
  }

  for (const pattern of forbiddenJargon) {
    assert.equal(
      pattern.test(phase2.scratchMission.solutionCode),
      false,
      `F02 scratchMission solutionCode should not leak premature jargon ${pattern}`
    );
  }

  // Lab invariants: mentions Live Server, DevTools, toko-karsa, ./gambar/, colspan, required, no &&
  const labAllText = JSON.stringify(phase2.handsOnLab);
  assert.ok(labAllText.includes('Live Server'), 'F02 lab must mention Live Server');
  assert.ok(labAllText.includes('DevTools'), 'F02 lab must mention DevTools');
  assert.ok(labAllText.includes('toko-karsa'), 'F02 lab must mention toko-karsa');
  assert.ok(labAllText.includes('./gambar/'), 'F02 lab must use relative path ./gambar/');
  assert.ok(labAllText.includes('colspan'), 'F02 lab must demonstrate colspan');
  assert.ok(labAllText.includes('required'), 'F02 lab must demonstrate required');
  const labAllCommands = phase2.handsOnLab.steps
    .flatMap((step) => step.terminalBlocks ?? [])
    .map((block) => block.command)
    .join('\n');
  assert.equal(
    labAllCommands.includes('&&'),
    false,
    'F02 PowerShell lab terminalBlocks must not chain commands with &&'
  );

  // Challenge validation: >= 5 blanks, all referenced in lines and normalized cleanly
  const blankIds = Object.keys(phase2.challenge.blanks);
  assert.ok(blankIds.length >= 5, 'F02 challenge must have >= 5 blanks');
  const referencedBlankIds = new Set(
    phase2.challenge.lines.flatMap((line) =>
      line.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
    )
  );
  for (const id of blankIds) {
    assert.equal(referencedBlankIds.has(id), true, `F02 challenge blank ${id} is not referenced in lines`);
    const first = phase2.challenge.blanks[id].acceptedAnswers[0];
    assert.ok(normalizeChallengeToken(first).length > 0);
  }

  // Scratch mission validation: non-JS file, starter satisfies 0 rules, solution satisfies 100% raw & stripped
  assert.equal(isRunnableJsFile(phase2.scratchMission.fileName), false);
  const starterLower = phase2.scratchMission.starterCode.toLowerCase();
  const solutionRawLower = phase2.scratchMission.solutionCode.toLowerCase();
  const solutionStrippedLower = stripCommentsForRubric(
    phase2.scratchMission.solutionCode
  ).toLowerCase();
  for (const rule of phase2.scratchMission.rules) {
    assert.equal(
      rule.anyPatterns.some((pat) => starterLower.includes(pat.toLowerCase())),
      false,
      `F02 scratch starterCode must not prematurely match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      rule.anyPatterns.some((pat) => solutionRawLower.includes(pat.toLowerCase())),
      true,
      `F02 scratch solutionCode (raw) must match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      rule.anyPatterns.some((pat) => solutionStrippedLower.includes(pat.toLowerCase())),
      true,
      `F02 scratch solutionCode (stripped) must match rule ${rule.id} (${rule.label})`
    );
  }
});

test('F03 (S11) meets Definition of Done: 7 submodules, 21 beginner-safe exercises, beginner guides, Toko Karsa CSS lab, challenge, scratch mission, and 10 quiz questions', async () => {
  const phase3 = await loadPhase(3);
  const meta3 = PHASE_META.find((m) => m.id === 3)!;
  assert.equal(phase3.status, 'ready');
  assert.equal(meta3.edition, 'new');
  assert.equal(phase3.blockId, 'B');
  assert.equal(phase3.submodules.length, 7);
  assert.equal(phase3.handsOnLab.steps.length, 4);
  assert.equal(phase3.quiz.length, 10);
  assert.equal(phase3.simulatorId, undefined);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[3]);
  assert.ok(HANDS_ON_LABS[3]);

  // No programming syntax should appear in F03 exercises (only comments + console.log)
  const forbiddenJsSyntax = [
    /\bconst\s+/,
    /\blet\s+/,
    /\bvar\s+/,
    /\bfunction\s+/,
    /=>/,
    /\bif\s*\(/,
    /\bfor\s*\(/,
    /\bwhile\s*\(/,
    /\bdocument\./,
    /\bfetch\s*\(/,
  ];

  // No Flexbox/Grid/Media Query/Tailwind/React/Backend/JS DOM script concepts in F03
  const forbiddenJargon = [
    /display:\s*(flex|grid)/i,
    /\bjustify-content\b/i,
    /\balign-items\b/i,
    /\bgrid-template\b/i,
    /@media\b/i,
    /\bTailwind\b/i,
    /\bhtmlFor\b/,
    /\bclassName\b/,
    /\bonClick\b/,
    /\bonSubmit\b/,
    /\buseState\b/,
    /\bPostgreSQL\b/,
    /\bExpress\b/,
    /\blocalStorage\b/,
    /\baddEventListener\b/,
    /<script\b/i,
  ];

  let f03ExerciseCount = 0;
  for (const sub of phase3.submodules) {
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F03 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F03 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F03 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F03 ${sub.id} must have >= 3 exercises`);

    const subText = [
      sub.title,
      sub.summary,
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
    ].join('\n');
    for (const pattern of forbiddenJargon) {
      assert.equal(
        pattern.test(subText),
        false,
        `F03 ${sub.id} should not leak premature concept ${pattern}`
      );
    }

    for (const ex of sub.exercises ?? []) {
      f03ExerciseCount++;
      const solOnly = stripCommentsForRubric(ex.solution);
      const startOnly = stripCommentsForRubric(ex.starterCode);
      for (const pattern of forbiddenJsSyntax) {
        assert.equal(
          pattern.test(solOnly),
          false,
          `F03 ${ex.id} solution should not use programming syntax ${pattern}`
        );
        assert.equal(
          pattern.test(startOnly),
          false,
          `F03 ${ex.id} starterCode should not use programming syntax ${pattern}`
        );
      }
      const strippedCmp = compareExpectedOutput(
        executeInTestVm(stripBasicTypeScript(ex.solution)),
        ex.expectedOutput
      );
      assert.equal(
        strippedCmp.passed,
        true,
        `F03 ${ex.id} failed after stripBasicTypeScript: ${strippedCmp.mismatchSummary ?? 'unknown'}`
      );
    }
  }
  assert.equal(f03ExerciseCount, 21);

  for (const q of phase3.quiz) {
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenJargon) {
      assert.equal(
        pattern.test(qText),
        false,
        `F03 quiz ${q.id} should not leak premature concept ${pattern}`
      );
    }
  }

  for (const pattern of forbiddenJargon) {
    assert.equal(
      pattern.test(phase3.scratchMission.solutionCode),
      false,
      `F03 scratchMission solutionCode should not leak premature concept ${pattern}`
    );
  }

  // Verify lab CSS/HTML snippets contain no forbidden concepts
  for (const step of phase3.handsOnLab.steps) {
    for (const snippet of step.fileSnippets ?? []) {
      for (const pattern of forbiddenJargon) {
        assert.equal(
          pattern.test(snippet.code),
          false,
          `F03 lab ${step.id} (${snippet.filePath}) should not leak premature concept ${pattern}`
        );
      }
    }
  }

  // Lab invariants: Live Server, DevTools, toko-karsa, styles.css, border-box, :root, sticky, :focus-visible, no &&
  const labAllText = JSON.stringify(phase3.handsOnLab);
  for (const keyword of [
    'Live Server',
    'DevTools',
    'toko-karsa',
    'styles.css',
    'border-box',
    ':root',
    'sticky',
    ':focus-visible',
  ]) {
    assert.ok(labAllText.includes(keyword), `F03 lab must mention ${keyword}`);
  }
  const labAllCommands = phase3.handsOnLab.steps
    .flatMap((step) => step.terminalBlocks ?? [])
    .map((block) => block.command)
    .join('\n');
  assert.equal(
    labAllCommands.includes('&&'),
    false,
    'F03 PowerShell lab terminalBlocks must not chain commands with &&'
  );

  // Challenge validation: >= 5 blanks, all referenced in lines and normalized cleanly
  const blankIds = Object.keys(phase3.challenge.blanks);
  assert.ok(blankIds.length >= 5, 'F03 challenge must have >= 5 blanks');
  const referencedBlankIds = new Set(
    phase3.challenge.lines.flatMap((line) =>
      line.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
    )
  );
  for (const id of blankIds) {
    assert.equal(referencedBlankIds.has(id), true, `F03 challenge blank ${id} is not referenced in lines`);
    const first = phase3.challenge.blanks[id].acceptedAnswers[0];
    assert.ok(normalizeChallengeToken(first).length > 0);
  }

  // Scratch mission validation: non-JS file, starter satisfies 0 rules, solution satisfies 100% raw & stripped
  assert.equal(isRunnableJsFile(phase3.scratchMission.fileName), false);
  const starterLower = phase3.scratchMission.starterCode.toLowerCase();
  const solutionRawLower = phase3.scratchMission.solutionCode.toLowerCase();
  const solutionStrippedLower = stripCommentsForRubric(
    phase3.scratchMission.solutionCode
  ).toLowerCase();
  for (const rule of phase3.scratchMission.rules) {
    assert.equal(
      rule.anyPatterns.some((pat) => starterLower.includes(pat.toLowerCase())),
      false,
      `F03 scratch starterCode must not prematurely match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      rule.anyPatterns.some((pat) => solutionRawLower.includes(pat.toLowerCase())),
      true,
      `F03 scratch solutionCode (raw) must match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      rule.anyPatterns.some((pat) => solutionStrippedLower.includes(pat.toLowerCase())),
      true,
      `F03 scratch solutionCode (stripped) must match rule ${rule.id} (${rule.label})`
    );
  }
});

test('F04 (S12) meets Definition of Done: 6 submodules, 18 beginner-safe exercises, beginner guides, responsive Toko Karsa lab, challenge, scratch mission, simulator on 04.6, and 10 quiz questions', async () => {
  const phase4 = await loadPhase(4);
  const meta4 = PHASE_META.find((m) => m.id === 4)!;
  assert.equal(phase4.status, 'ready');
  assert.equal(meta4.edition, 'new');
  assert.equal(phase4.blockId, 'B');
  assert.equal(phase4.submodules.length, 6);
  assert.equal(phase4.handsOnLab.steps.length, 4);
  assert.equal(phase4.quiz.length, 10);
  assert.equal(phase4.simulatorId, 'http-layout');
  assert.equal(phase4.submodules[5].includeSimulator, true);
  for (let i = 0; i < 5; i++) {
    assert.equal(Boolean(phase4.submodules[i].includeSimulator), false);
  }
  assert.ok(PHASE_ARCHITECTURE_GUIDES[4]);
  assert.ok(HANDS_ON_LABS[4]);

  // No programming syntax should appear in F04 exercises (only comments + console.log)
  const forbiddenJsSyntax = [
    /\bconst\s+/,
    /\blet\s+/,
    /\bvar\s+/,
    /\bfunction\s+/,
    /=>/,
    /\bif\s*\(/,
    /\bfor\s*\(/,
    /\bwhile\s*\(/,
    /\bdocument\./,
    /\bfetch\s*\(/,
  ];

  // No premature frameworks/backend/JS concepts in F04
  const forbiddenJargon = [
    /\bTailwind\b/i,
    /\bhtmlFor\b/,
    /\bclassName\b/,
    /\bonClick\b/,
    /\bonSubmit\b/,
    /\buseState\b/,
    /\bPostgreSQL\b/i,
    /\bExpress\b/i,
    /\blocalStorage\b/,
    /\baddEventListener\b/,
    /<script\b/i,
    /POST\s+\/api/i,
    /\b(401|403|409)\b/,
    /\bBearer\b/i,
    /\bJWT\b/i,
  ];

  let f04ExerciseCount = 0;
  for (let idx = 0; idx < phase4.submodules.length; idx++) {
    const sub = phase4.submodules[idx];
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F04 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F04 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F04 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F04 ${sub.id} must have >= 3 exercises`);

    const subText = [
      sub.title,
      sub.summary,
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
    ].join('\n');
    for (const pattern of forbiddenJargon) {
      assert.equal(
        pattern.test(subText),
        false,
        `F04 ${sub.id} should not leak premature concept ${pattern}`
      );
    }

    // Internal progression checks
    if (idx <= 1) {
      assert.equal(
        /display:\s*grid|grid-template/i.test(subText),
        false,
        `F04 ${sub.id} should not introduce CSS Grid before 04.3`
      );
    }
    if (idx === 0) {
      assert.equal(
        /flex-wrap|flex-grow|flex-shrink|flex-basis/i.test(subText),
        false,
        `F04 ${sub.id} should not introduce Flexbox II properties before 04.2`
      );
    }
    if (idx === 2) {
      assert.equal(
        /grid-template-areas|auto-fit|auto-fill/i.test(subText),
        false,
        `F04 ${sub.id} should not introduce CSS Grid II properties before 04.4`
      );
    }
    if (idx <= 3) {
      assert.equal(
        /@media\b/i.test(subText),
        false,
        `F04 ${sub.id} should not introduce @media before 04.5`
      );
    }

    for (const ex of sub.exercises ?? []) {
      f04ExerciseCount++;
      const solOnly = stripCommentsForRubric(ex.solution);
      const startOnly = stripCommentsForRubric(ex.starterCode);
      for (const pattern of forbiddenJsSyntax) {
        assert.equal(
          pattern.test(solOnly),
          false,
          `F04 ${ex.id} solution should not use programming syntax ${pattern}`
        );
        assert.equal(
          pattern.test(startOnly),
          false,
          `F04 ${ex.id} starterCode should not use programming syntax ${pattern}`
        );
      }
      const strippedCmp = compareExpectedOutput(
        executeInTestVm(stripBasicTypeScript(ex.solution)),
        ex.expectedOutput
      );
      assert.equal(
        strippedCmp.passed,
        true,
        `F04 ${ex.id} failed after stripBasicTypeScript: ${strippedCmp.mismatchSummary ?? 'unknown'}`
      );
    }
  }
  assert.equal(f04ExerciseCount, 18);

  for (const q of phase4.quiz) {
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenJargon) {
      assert.equal(
        pattern.test(qText),
        false,
        `F04 quiz ${q.id} should not leak premature concept ${pattern}`
      );
    }
  }

  for (const pattern of forbiddenJargon) {
    assert.equal(
      pattern.test(phase4.scratchMission.solutionCode),
      false,
      `F04 scratchMission solutionCode should not leak premature concept ${pattern}`
    );
  }

  // Verify lab CSS/HTML snippets contain no forbidden concepts
  for (const step of phase4.handsOnLab.steps) {
    for (const snippet of step.fileSnippets ?? []) {
      for (const pattern of forbiddenJargon) {
        assert.equal(
          pattern.test(snippet.code),
          false,
          `F04 lab ${step.id} (${snippet.filePath}) should not leak premature concept ${pattern}`
        );
      }
    }
  }

  // Lab invariants
  const labAllText = JSON.stringify(phase4.handsOnLab);
  for (const keyword of [
    'Live Server',
    'DevTools',
    'toko-karsa',
    'styles.css',
    'kasir.html',
    'display: flex',
    'display: grid',
    'auto-fit',
    'grid-template-areas',
    '@media',
    'minmax(0, 1fr)',
  ]) {
    assert.ok(labAllText.includes(keyword), `F04 lab must mention ${keyword}`);
  }
  const labAllCommands = phase4.handsOnLab.steps
    .flatMap((step) => step.terminalBlocks ?? [])
    .map((block) => block.command)
    .join('\n');
  assert.equal(
    labAllCommands.includes('&&'),
    false,
    'F04 PowerShell lab terminalBlocks must not chain commands with &&'
  );

  // Challenge validation: >= 5 blanks, all referenced in lines and normalized cleanly
  const blankIds = Object.keys(phase4.challenge.blanks);
  assert.ok(blankIds.length >= 5, 'F04 challenge must have >= 5 blanks');
  const referencedBlankIds = new Set(
    phase4.challenge.lines.flatMap((line) =>
      line.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
    )
  );
  for (const id of blankIds) {
    assert.equal(referencedBlankIds.has(id), true, `F04 challenge blank ${id} is not referenced in lines`);
    const first = phase4.challenge.blanks[id].acceptedAnswers[0];
    assert.ok(normalizeChallengeToken(first).length > 0);
  }

  // Scratch mission validation: non-JS file, starter satisfies 0 rules, solution satisfies 100% raw & stripped
  assert.equal(isRunnableJsFile(phase4.scratchMission.fileName), false);
  const starterLower = phase4.scratchMission.starterCode.toLowerCase();
  const solutionRawLower = phase4.scratchMission.solutionCode.toLowerCase();
  const solutionStrippedLower = stripCommentsForRubric(
    phase4.scratchMission.solutionCode
  ).toLowerCase();
  for (const rule of phase4.scratchMission.rules) {
    assert.equal(
      rule.anyPatterns.some((pat) => starterLower.includes(pat.toLowerCase())),
      false,
      `F04 scratch starterCode must not prematurely match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      rule.anyPatterns.some((pat) => solutionRawLower.includes(pat.toLowerCase())),
      true,
      `F04 scratch solutionCode (raw) must match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      rule.anyPatterns.some((pat) => solutionStrippedLower.includes(pat.toLowerCase())),
      true,
      `F04 scratch solutionCode (stripped) must match rule ${rule.id} (${rule.label})`
    );
  }
});

test('S12-fix-A: stripCommentsForRubric preserves URLs and strips HTML/Shell comments accurately', () => {
  const txtSample = 'URL: https://tokokarsa.id/katalog?kategori=kopi | Metode: GET | Status: 200\n# Heading tetap ada';
  const txtStripped = stripCommentsForRubric(txtSample, 'laporan-investigasi-devtools.txt');
  assert.equal(txtStripped.includes('https://tokokarsa.id/katalog?kategori=kopi'), true);
  assert.equal(txtStripped.includes('Metode: GET | Status: 200'), true);
  assert.equal(txtStripped.includes('# Heading tetap ada'), true);

  const jsSample = 'const url = "https://example.com";\nconst unquoted = https://tokokarsa.id // komentar asli';
  const jsStripped = stripCommentsForRubric(jsSample, 'app.js');
  assert.equal(jsStripped.includes('https://example.com'), true);
  assert.equal(jsStripped.includes('https://tokokarsa.id'), true);
  assert.equal(jsStripped.includes('komentar asli'), false);

  const psSample = '# mkdir belajar-web\n<# komentar blok\ncd belajar-web\n#>\nmkdir catatan\nnode -v';
  const psStripped = stripCommentsForRubric(psSample, 'setup-belajar-web.ps1');
  assert.equal(psStripped.includes('mkdir belajar-web'), false);
  assert.equal(psStripped.includes('cd belajar-web'), false);
  assert.equal(psStripped.includes('mkdir catatan'), true);
  assert.equal(psStripped.includes('node -v'), true);

  const htmlSample = '<!-- <thead><tr><th>Palsu</th></tr></thead> -->\n<a href="https://tokokarsa.id">Toko</a>';
  const htmlStripped = stripCommentsForRubric(htmlSample, 'index.html');
  assert.equal(htmlStripped.includes('<thead>'), false);
  assert.equal(htmlStripped.includes('https://tokokarsa.id'), true);

  const cssSample = '/* warna utama */\n#header { color: #0F2942; }';
  const cssStripped = stripCommentsForRubric(cssSample, 'styles.css');
  assert.equal(cssStripped.includes('warna utama'), false);
  assert.equal(cssStripped.includes('#header'), true);
  assert.equal(cssStripped.includes('#0F2942'), true);
});

test('S12-fix-A: normalizeChallengeToken preserves terminal spaces and normalizes JS/CSS spacing', () => {
  assert.notEqual(normalizeChallengeToken('cd..'), normalizeChallengeToken('cd ..'));
  assert.notEqual(normalizeChallengeToken('code.'), normalizeChallengeToken('code .'));
  assert.notEqual(normalizeChallengeToken('node -v'), normalizeChallengeToken('node-v'));
  assert.equal(
    normalizeChallengeToken('a.harga-b.harga'),
    normalizeChallengeToken('a.harga - b.harga')
  );
  assert.equal(
    normalizeChallengeToken('box-sizing:border-box'),
    normalizeChallengeToken('box-sizing: border-box')
  );
  assert.equal(normalizeChallengeToken('a . harga'), normalizeChallengeToken('a.harga'));
});

test('S12-fix-A: F00/F01/F06 quiz distributions are balanced, F01 covers 500, and F00/F01 scratch rubrics reject shortcuts', async () => {
  for (const pid of [0, 1, 6]) {
    const phase = await loadPhase(pid);
    const counts = [0, 0, 0, 0];
    for (const q of phase.quiz) counts[q.correctIndex]++;
    for (let idx = 0; idx < 4; idx++) {
      assert.ok(counts[idx] >= 2, `F0${pid} quiz option ${idx} should appear >= 2 times, got ${JSON.stringify(counts)}`);
      assert.ok(counts[idx] <= 4, `F0${pid} quiz option ${idx} should appear <= 4 times, got ${JSON.stringify(counts)}`);
    }
  }

  const phase1 = await loadPhase(1);
  assert.ok(
    phase1.quiz.some((q) => q.question.includes('500') || q.options[q.correctIndex].includes('500')),
    'F01 quiz must explicitly cover status 500'
  );

  // F00 scratch rubric rejects PowerShell comments and checks dir/ls
  const phase0 = await loadPhase(0);
  const f00Fake = stripCommentsForRubric('# mkdir belajar-web\n# cd belajar-web', 'setup-belajar-web.ps1').toLowerCase();
  const f00r1 = phase0.scratchMission.rules.find((r) => r.id === 'r1')!;
  const f00r8 = phase0.scratchMission.rules.find((r) => r.id === 'r8')!;
  assert.equal(evaluateScratchRule(f00Fake, f00r1), false);
  assert.equal(evaluateScratchRule('dir\ncd ..', f00r8), true);
  assert.equal(evaluateScratchRule('ls\ncd ..', f00r8), true);

  // F01 scratch rubric: r3 accepts natural GET lines, r8 requires full flow (not just DNS)
  const f01r3 = phase1.scratchMission.rules.find((r) => r.id === 'r3')!;
  const f01r8 = phase1.scratchMission.rules.find((r) => r.id === 'r8')!;
  assert.equal(evaluateScratchRule('1. get index.html -> 200', f01r3), true);
  assert.equal(evaluateScratchRule('url: https://tokokarsa.id\ndns menerjemahkan domain ke ip', f01r8), false);
  assert.equal(
    evaluateScratchRule(
      stripCommentsForRubric(phase1.scratchMission.solutionCode, phase1.scratchMission.fileName).toLowerCase(),
      f01r8
    ),
    true
  );
  // Step 1 URL without quotes must not strip text after //
  const f01Unquoted = stripCommentsForRubric(
    'URL: https://tokokarsa.id/katalog | GET /katalog -> 200 | DNS ok',
    'laporan-investigasi-devtools.txt'
  ).toLowerCase();
  assert.equal(evaluateScratchRule(f01Unquoted, phase1.scratchMission.rules.find((r) => r.id === 'r2')!), true);
  assert.equal(evaluateScratchRule(f01Unquoted, f01r3), true);

  // F00 challenge blanks are wide enough for placeholders
  for (const blank of Object.values(phase0.challenge.blanks)) {
    assert.ok(
      (blank.widthCh ?? 0) >= blank.placeholder.length + 2,
      `F00 blank ${blank.id} widthCh (${blank.widthCh}) too narrow for placeholder "${blank.placeholder}"`
    );
  }
});

test('S12-fix-B: F02/F03/F04 exercise fixes, alternative outputs, challenge ordering, lab visuals, rubrics, and balanced quizzes', async () => {
  const [phase2, phase3, phase4] = await Promise.all([loadPhase(2), loadPhase(3), loadPhase(4)]);

  // 1. F02 quote-safe exercises accept raw honest HTML attributes inside single quotes without \"
  const f02m4e2 = phase2.submodules[3].exercises!.find((e) => e.id === 'f02-m4-ex2')!;
  const f02m5e1 = phase2.submodules[4].exercises!.find((e) => e.id === 'f02-m5-ex1')!;
  const f02m6e2 = phase2.submodules[5].exercises!.find((e) => e.id === 'f02-m6-ex2')!;
  for (const ex of [f02m4e2, f02m5e1, f02m6e2]) {
    assert.equal(ex.starterCode.includes("'???'"), true, `${ex.id} must wrap placeholder in single quotes`);
    assert.equal(ex.solution.includes('\\"'), false, `${ex.id} solution must not require backslash escaping`);
  }

  // 2. Alternative expected outputs (f02-m2-ex2 without ./, f03-m4-ex3 with semicolon)
  const f02m2e2 = phase2.submodules[1].exercises!.find((e) => e.id === 'f02-m2-ex2')!;
  const altPathCode = f02m2e2.solution.replace('./gambar/kopi.svg', 'gambar/kopi.svg').replace('./halaman/kontak.html', 'halaman/kontak.html');
  assert.equal(
    compareExpectedOutput(executeInTestVm(altPathCode), f02m2e2.expectedOutput, f02m2e2.alternativeExpectedOutputs).passed,
    true,
    'f02-m2-ex2 must accept valid relative paths without leading ./'
  );
  const f03m4e3 = phase3.submodules[3].exercises!.find((e) => e.id === 'f03-m4-ex3')!;
  const semiCode = f03m4e3.solution.replace('margin: 0 auto', 'margin: 0 auto;');
  assert.equal(
    compareExpectedOutput(executeInTestVm(semiCode), f03m4e3.expectedOutput, f03m4e3.alternativeExpectedOutputs).passed,
    true,
    'f03-m4-ex3 must accept margin: 0 auto; with trailing semicolon'
  );

  // 3. F02 challenge blank order b1..b6 monotonic, full HTML5 shell, and wide placeholders across F02/F03/F04
  const seenBlankOrder = phase2.challenge.lines.flatMap((l) =>
    l.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
  );
  assert.deepEqual(seenBlankOrder, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);
  const f02ChText = phase2.challenge.lines
    .map((l) => l.parts.map((p) => (p.type === 'text' ? p.value : '')).join(''))
    .join('\n');
  assert.ok(f02ChText.includes('<!DOCTYPE html>') && f02ChText.includes('<head>') && f02ChText.includes('<body>'));
  for (const [label, ph] of [
    ['F02', phase2],
    ['F03', phase3],
    ['F04', phase4],
  ] as const) {
    for (const blank of Object.values(ph.challenge.blanks)) {
      assert.ok(
        (blank.widthCh ?? 0) >= blank.placeholder.length + 2,
        `${label} blank ${blank.id} widthCh (${blank.widthCh}) too narrow for "${blank.placeholder}"`
      );
    }
  }

  // 4. F04 no double ??? traps in f04-m3-ex3 / f04-m5-ex1 & ascending difficulty in f04-m4
  for (const ex of [
    phase4.submodules[2].exercises!.find((e) => e.id === 'f04-m3-ex3')!,
    phase4.submodules[4].exercises!.find((e) => e.id === 'f04-m5-ex1')!,
  ]) {
    for (const line of ex.starterCode.split('\n')) {
      assert.ok((line.match(/\?\?\?/g) ?? []).length <= 1, `${ex.id} must not have multiple ??? in one line: ${line}`);
    }
    for (const eo of ex.expectedOutput) {
      assert.equal(eo.includes('???'), false, `${ex.id} expectedOutput must not contain literal ???`);
    }
  }
  const m4Diffs = (phase4.submodules[3].exercises ?? []).map((e) => e.difficulty);
  for (let i = 1; i < m4Diffs.length; i++) {
    assert.ok(m4Diffs[i] >= m4Diffs[i - 1], `f04-m4 difficulties must be non-decreasing: ${JSON.stringify(m4Diffs)}`);
  }

  // 5. Lab F04 keeps .header-toko h1 readable white & puts <main before <aside
  const f04LabIndex = phase4.handsOnLab.steps[0].fileSnippets![0].code;
  const f04LabCss = phase4.handsOnLab.steps[1].fileSnippets![0].code;
  assert.ok(/\.header-toko\s+h1\s*\{[^}]*color:\s*#ffffff/i.test(f04LabCss), 'F04 styles.css must keep .header-toko h1 white');
  assert.ok(f04LabIndex.indexOf('<main') < f04LabIndex.indexOf('<aside'), 'F04 index.html must place <main> before <aside>');

  // 6. Rubrics F02/F03/F04 strictly verify requirements with comment stripping
  const f02Stripped = stripCommentsForRubric(phase2.scratchMission.solutionCode, phase2.scratchMission.fileName).toLowerCase();
  for (const rule of phase2.scratchMission.rules) {
    assert.equal(evaluateScratchRule(f02Stripped, rule), true, `F02 scratch solution must satisfy ${rule.id}`);
  }
  const f02CommentOnly = stripCommentsForRubric('<!-- <thead><tbody><tfoot> colspan="3" -->', 'toko-karsa.html').toLowerCase();
  assert.equal(evaluateScratchRule(f02CommentOnly, phase2.scratchMission.rules.find((r) => r.id === 'r6')!), false);

  const f03r2 = phase3.scratchMission.rules.find((r) => r.id === 'r2')!;
  const f03r9 = phase3.scratchMission.rules.find((r) => r.id === 'r9')!;
  assert.equal(evaluateScratchRule('*{box-sizing:border-box;}', f03r2), true);
  assert.equal(evaluateScratchRule('.wadah{margin:0 auto;}', f03r9), true);
  const f03Stripped = stripCommentsForRubric(phase3.scratchMission.solutionCode, phase3.scratchMission.fileName).toLowerCase();
  for (const rule of phase3.scratchMission.rules) {
    assert.equal(evaluateScratchRule(f03Stripped, rule), true, `F03 scratch solution must satisfy ${rule.id}`);
  }

  const f04r7 = phase4.scratchMission.rules.find((r) => r.id === 'r7')!;
  const f04r9 = phase4.scratchMission.rules.find((r) => r.id === 'r9')!;
  assert.equal(evaluateScratchRule('@media screen and (min-width: 1024px) {}', f04r7), true);
  assert.equal(evaluateScratchRule('.navbar { display: flex; gap: 1rem; }', f04r9), true);
  const f04Stripped = stripCommentsForRubric(phase4.scratchMission.solutionCode, phase4.scratchMission.fileName).toLowerCase();
  for (const rule of phase4.scratchMission.rules) {
    assert.equal(evaluateScratchRule(f04Stripped, rule), true, `F04 scratch solution must satisfy ${rule.id}`);
  }

  // 7. Quiz distributions balanced for F02, F03, F04
  for (const [label, ph] of [
    ['F02', phase2],
    ['F03', phase3],
    ['F04', phase4],
  ] as const) {
    const counts = [0, 0, 0, 0];
    for (const q of ph.quiz) counts[q.correctIndex]++;
    for (let idx = 0; idx < 4; idx++) {
      assert.ok(counts[idx] >= 2 && counts[idx] <= 4, `${label} quiz distribution unbalanced: ${JSON.stringify(counts)}`);
    }
  }
});

test('F07 (S13) meets Definition of Done: 6 submodules, 18 runnable JS exercises, beginner guides, Toko Karsa DOM & localStorage lab, challenge, scratch mission, and 10 balanced quiz questions', async () => {
  const phase7 = await loadPhase(7);
  const meta7 = PHASE_META.find((m) => m.id === 7)!;
  assert.equal(phase7.status, 'ready');
  assert.equal(meta7.edition, 'new');
  assert.equal(phase7.blockId, 'B');
  assert.equal(phase7.submodules.length, 6);
  assert.equal(phase7.handsOnLab.steps.length, 4);
  assert.equal(phase7.quiz.length, 10);
  assert.equal(phase7.simulatorId, undefined);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[7]);
  assert.ok(HANDS_ON_LABS[7]);

  // No premature F09+/TS/React/Backend/Git syntax allowed in F07 code/snippets
  const forbiddenCodeSyntax = [
    /\?\./,
    /\?\?/,
    /\btry\s*\{/,
    /\bcatch\s*\(/,
    /\bfinally\s*\{/,
    /\bthrow\s+/,
    /\bimport\s+/,
    /\bexport\s+/,
    /\basync\s+/,
    /\bawait\s+/,
    /\bfetch\s*\(/,
    /\bconst\s*\{/,
    /\bconst\s*\[/,
    /\[\s*\.\.\./,
    /\{\s*\.\.\./,
    /<HTMLFormElement>/,
    /<HTMLInputElement>/,
    /:\s*SubmitEvent\b/,
    /:\s*KeyboardEvent\b/,
    /input!\.value/,
    /\binterface\s+[A-Z]/,
    /\buseState\b/,
    /\buseEffect\b/,
    /\bclassName\b/,
    /\bhtmlFor\b/,
    /\bonClick\b/,
    /\bonSubmit\b/,
    /\bTailwind\b/i,
    /\bExpress\b/,
    /\bPostgreSQL\b/i,
    /\bJWT\b/,
    /\bBearer\b/,
    /\bgit\s+(init|commit)\b/i,
  ];

  let f07ExerciseCount = 0;

  for (let idx = 0; idx < phase7.submodules.length; idx++) {
    const sub = phase7.submodules[idx];
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F07 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F07 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F07 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F07 ${sub.id} must have >= 3 exercises`);

    // Check internal progression in dissectedCode and exercises
    const dissectedCodeOnly = stripCommentsForRubric(
      sub.dissectedCode.lines.map((l) => l.code).join('\n')
    );
    for (const pattern of forbiddenCodeSyntax) {
      assert.equal(
        pattern.test(dissectedCodeOnly),
        false,
        `F07 ${sub.id} dissectedCode should not use forbidden syntax ${pattern}`
      );
    }
    if (idx < 2) {
      assert.equal(
        /createElement/.test(dissectedCodeOnly),
        false,
        `F07 ${sub.id} should not use createElement before 07.3`
      );
    }
    if (idx < 3) {
      assert.equal(
        /addEventListener/.test(dissectedCodeOnly),
        false,
        `F07 ${sub.id} should not use addEventListener before 07.4`
      );
    }
    if (idx < 5) {
      assert.equal(
        /localStorage|JSON\.stringify|JSON\.parse/.test(dissectedCodeOnly),
        false,
        `F07 ${sub.id} should not use localStorage/JSON before 07.6`
      );
    }

    const diffs = (sub.exercises ?? []).map((e) => e.difficulty);
    for (let i = 1; i < diffs.length; i++) {
      assert.ok(
        diffs[i] >= diffs[i - 1],
        `F07 ${sub.id} exercise difficulties must be non-decreasing: ${JSON.stringify(diffs)}`
      );
    }

    for (const ex of sub.exercises ?? []) {
      f07ExerciseCount++;
      assert.equal(
        ex.starterCode.includes('???'),
        false,
        `F07 ${ex.id} must be runnable JS without '???' placeholder`
      );

      const solOnly = stripCommentsForRubric(ex.solution);
      const startOnly = stripCommentsForRubric(ex.starterCode);
      for (const pattern of forbiddenCodeSyntax) {
        assert.equal(
          pattern.test(solOnly),
          false,
          `F07 ${ex.id} solution should not use forbidden syntax ${pattern}`
        );
        assert.equal(
          pattern.test(startOnly),
          false,
          `F07 ${ex.id} starterCode should not use forbidden syntax ${pattern}`
        );
      }

      if (idx < 2) {
        assert.equal(/createElement/.test(solOnly), false, `F07 ${ex.id} must not use createElement before 07.3`);
      }
      if (idx < 3) {
        assert.equal(/addEventListener/.test(solOnly), false, `F07 ${ex.id} must not use addEventListener before 07.4`);
      }
      if (idx < 5) {
        assert.equal(
          /localStorage|JSON\.stringify|JSON\.parse/.test(solOnly),
          false,
          `F07 ${ex.id} must not use localStorage/JSON before 07.6`
        );
      }

      // Must pass both direct VM execution and stripBasicTypeScript
      const strippedCmp = compareExpectedOutput(
        executeInTestVm(stripBasicTypeScript(ex.solution)),
        ex.expectedOutput
      );
      assert.equal(
        strippedCmp.passed,
        true,
        `F07 ${ex.id} failed after stripBasicTypeScript: ${strippedCmp.mismatchSummary ?? 'unknown'}`
      );
    }
  }
  assert.equal(f07ExerciseCount, 18);

  // Challenge validation: ordered b1..b6, wide placeholders, normalized answers
  const blankOrder = phase7.challenge.lines.flatMap((l) =>
    l.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
  );
  assert.deepEqual(blankOrder, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);
  for (const blank of Object.values(phase7.challenge.blanks)) {
    assert.ok(
      (blank.widthCh ?? 0) >= blank.placeholder.length + 2,
      `F07 blank ${blank.id} widthCh (${blank.widthCh}) too narrow for "${blank.placeholder}"`
    );
    assert.ok(normalizeChallengeToken(blank.acceptedAnswers[0]).length > 0);
  }

  // Scratch mission validation: HTML file (non-JS), starter satisfies 0 rules, solution satisfies 100% raw & stripped
  assert.equal(isRunnableJsFile(phase7.scratchMission.fileName), false);
  const starterStripped = stripCommentsForRubric(
    phase7.scratchMission.starterCode,
    phase7.scratchMission.fileName
  ).toLowerCase();
  const solutionRaw = phase7.scratchMission.solutionCode.toLowerCase();
  const solutionStripped = stripCommentsForRubric(
    phase7.scratchMission.solutionCode,
    phase7.scratchMission.fileName
  ).toLowerCase();
  for (const pattern of forbiddenCodeSyntax) {
    assert.equal(
      pattern.test(stripCommentsForRubric(phase7.scratchMission.solutionCode, phase7.scratchMission.fileName)),
      false,
      `F07 scratchMission solutionCode should not use forbidden syntax ${pattern}`
    );
  }
  for (const rule of phase7.scratchMission.rules) {
    assert.equal(
      evaluateScratchRule(starterStripped, rule),
      false,
      `F07 scratch starterCode must not match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      evaluateScratchRule(solutionRaw, rule),
      true,
      `F07 scratch solutionCode (raw) must match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      evaluateScratchRule(solutionStripped, rule),
      true,
      `F07 scratch solutionCode (stripped) must match rule ${rule.id} (${rule.label})`
    );
  }
  // Anti-cheat: HTML comments cannot satisfy rules
  const commentOnly = stripCommentsForRubric(
    '<!-- <form><ul> document.querySelector( document.createElement( .append( .textContent .addEventListener( .preventDefault() .closest( .dataset JSON.stringify( localStorage.setItem( localStorage.getItem( JSON.parse( -->',
    phase7.scratchMission.fileName
  ).toLowerCase();
  for (const rule of phase7.scratchMission.rules) {
    assert.equal(evaluateScratchRule(commentOnly, rule), false, `F07 comment-only must fail rule ${rule.id}`);
  }

  // Lab invariants: keywords, 0 && in PowerShell commands, and all .js snippets parse cleanly via vm.Script
  const labAllText = JSON.stringify(phase7.handsOnLab);
  for (const keyword of [
    'Live Server',
    'DevTools',
    'Application',
    'toko-karsa',
    'kasir.html',
    'kasir.js',
    '<script defer',
    'addEventListener',
    'preventDefault',
    'closest',
    'JSON.stringify',
    'localStorage',
  ]) {
    assert.ok(labAllText.includes(keyword), `F07 lab must mention ${keyword}`);
  }
  const labAllCommands = phase7.handsOnLab.steps
    .flatMap((step) => step.terminalBlocks ?? [])
    .map((block) => block.command)
    .join('\n');
  assert.equal(
    labAllCommands.includes('&&'),
    false,
    'F07 PowerShell lab terminalBlocks must not chain commands with &&'
  );
  for (const step of phase7.handsOnLab.steps) {
    for (const snippet of step.fileSnippets ?? []) {
      if (snippet.language === 'javascript') {
        assert.doesNotThrow(() => new vm.Script(snippet.code), `F07 lab JS syntax invalid in ${step.id}`);
        for (const pattern of forbiddenCodeSyntax) {
          assert.equal(
            pattern.test(stripCommentsForRubric(snippet.code, snippet.filePath)),
            false,
            `F07 lab ${step.id} (${snippet.filePath}) should not use forbidden syntax ${pattern}`
          );
        }
      }
    }
  }

  // Quiz validation: no forbidden syntax and balanced A-D distribution
  const quizCounts = [0, 0, 0, 0];
  for (const q of phase7.quiz) {
    quizCounts[q.correctIndex]++;
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenCodeSyntax) {
      assert.equal(
        pattern.test(qText),
        false,
        `F07 quiz ${q.id} should not leak forbidden syntax ${pattern}`
      );
    }
  }
  for (let idx = 0; idx < 4; idx++) {
    assert.ok(
      quizCounts[idx] >= 2 && quizCounts[idx] <= 4,
      `F07 quiz distribution unbalanced: ${JSON.stringify(quizCounts)}`
    );
  }
});

test('F08 (S14) meets Definition of Done: 6 submodules, 18 beginner-safe exercises, beginner guides, GitHub Pages deploy lab, challenge, scratch mission, and 10 balanced quiz questions', async () => {
  const phase8 = await loadPhase(8);
  const meta8 = PHASE_META.find((m) => m.id === 8)!;
  assert.equal(phase8.status, 'ready');
  assert.equal(meta8.edition, 'new');
  assert.equal(phase8.blockId, 'B');
  assert.equal(phase8.submodules.length, 6);
  assert.equal(phase8.handsOnLab.steps.length, 4);
  assert.equal(phase8.quiz.length, 10);
  assert.equal(phase8.simulatorId, undefined);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[8]);
  assert.ok(HANDS_ON_LABS[8]);

  // No JS programming syntax allowed in F08 concept-check exercises
  const forbiddenJsSyntax = [
    /\bconst\s+/,
    /\blet\s+/,
    /\bvar\s+/,
    /\bfunction\s+/,
    /=>/,
    /\bif\s*\(/,
    /\bfor\s*\(/,
    /\bwhile\s*\(/,
    /\bdocument\./,
    /\bfetch\s*\(/,
  ];

  // No premature F09-F23 jargon/syntax in F08 content, challenge, scratch, lab, or quiz
  const forbiddenJargon = [
    /\bPostgreSQL\b/i,
    /\bExpress\b/,
    /\bReact\b/,
    /\bTypeScript\b/,
    /\bVite\b/,
    /\bTailwind\b/i,
    /\bDocker\b/i,
    /\bCI\/CD\b/i,
    /\bGitHub Actions\b/i,
    /\bFOR UPDATE\b/i,
    /\bJWT\b/,
    /\bidempotency\b/i,
    /\bpackage\.json\b/i,
    /\bnpm run\b/i,
    /\bnpm test\b/i,
    /\bfetch\s*\(/,
    /\basync\s+/,
    /\bawait\s+/,
    /\btry\s*\{/,
  ];

  let f08ExerciseCount = 0;

  for (let idx = 0; idx < phase8.submodules.length; idx++) {
    const sub = phase8.submodules[idx];
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F08 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F08 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F08 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F08 ${sub.id} must have >= 3 exercises`);

    const subText = [
      sub.title,
      sub.summary,
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
    ].join('\n');
    for (const pattern of forbiddenJargon) {
      assert.equal(
        pattern.test(subText),
        false,
        `F08 ${sub.id} should not leak premature jargon ${pattern}`
      );
    }

    // Internal progression inside dissectedCode
    const dissectedCodeOnly = sub.dissectedCode.lines.map((l) => l.code).join('\n');
    if (idx === 0) {
      assert.equal(/git\s+(init|commit|merge|push)\b/.test(dissectedCodeOnly), false, 'F08 08.1 must not use init/commit/merge/push');
    }
    if (idx <= 2) {
      assert.equal(/git\s+merge\b/.test(dissectedCodeOnly), false, `F08 ${sub.id} must not use git merge before 08.4`);
    }
    if (idx <= 3) {
      assert.equal(/git\s+(push|clone)\b/.test(dissectedCodeOnly), false, `F08 ${sub.id} must not use git push/clone before 08.5`);
    }

    const diffs = (sub.exercises ?? []).map((e) => e.difficulty);
    for (let i = 1; i < diffs.length; i++) {
      assert.ok(
        diffs[i] >= diffs[i - 1],
        `F08 ${sub.id} exercise difficulties must be non-decreasing: ${JSON.stringify(diffs)}`
      );
    }

    for (const ex of sub.exercises ?? []) {
      f08ExerciseCount++;
      assert.equal(ex.hideExpectedOutput, true, `F08 ${ex.id} must set hideExpectedOutput: true`);
      const solOnly = stripCommentsForRubric(ex.solution);
      const startOnly = stripCommentsForRubric(ex.starterCode);
      for (const pattern of forbiddenJsSyntax) {
        assert.equal(pattern.test(solOnly), false, `F08 ${ex.id} solution should not use JS syntax ${pattern}`);
        assert.equal(pattern.test(startOnly), false, `F08 ${ex.id} starterCode should not use JS syntax ${pattern}`);
      }
      // Starter code must run cleanly and NOT pass
      const starterCmp = compareExpectedOutput(
        executeInTestVm(stripBasicTypeScript(ex.starterCode)),
        ex.expectedOutput,
        ex.alternativeExpectedOutputs
      );
      assert.equal(starterCmp.passed, false, `F08 ${ex.id} starterCode must not prematurely pass`);

      // Solution must pass VM + stripBasicTypeScript
      const solCmp = compareExpectedOutput(
        executeInTestVm(stripBasicTypeScript(ex.solution)),
        ex.expectedOutput,
        ex.alternativeExpectedOutputs
      );
      assert.equal(
        solCmp.passed,
        true,
        `F08 ${ex.id} failed after stripBasicTypeScript: ${solCmp.mismatchSummary ?? 'unknown'}`
      );
    }
  }
  assert.equal(f08ExerciseCount, 18);

  // Challenge validation: ordered b1..b6, wide placeholders, normalized answers, no premature jargon
  const blankOrder = phase8.challenge.lines.flatMap((l) =>
    l.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
  );
  assert.deepEqual(blankOrder, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);
  for (const blank of Object.values(phase8.challenge.blanks)) {
    assert.ok(
      (blank.widthCh ?? 0) >= blank.placeholder.length + 2,
      `F08 blank ${blank.id} widthCh (${blank.widthCh}) too narrow for "${blank.placeholder}"`
    );
    assert.ok(normalizeChallengeToken(blank.acceptedAnswers[0]).length > 0);
  }
  const challengeText = JSON.stringify(phase8.challenge);
  for (const pattern of forbiddenJargon) {
    assert.equal(pattern.test(challengeText), false, `F08 challenge should not leak premature jargon ${pattern}`);
  }

  // Scratch mission validation: non-JS PS1 file, starter 0/8, solution 8/8 raw & stripped, comment-only 0/8
  assert.equal(isRunnableJsFile(phase8.scratchMission.fileName), false);
  const scratchText = JSON.stringify(phase8.scratchMission);
  for (const pattern of forbiddenJargon) {
    assert.equal(pattern.test(scratchText), false, `F08 scratchMission should not leak premature jargon ${pattern}`);
  }
  const starterStripped = stripCommentsForRubric(
    phase8.scratchMission.starterCode,
    phase8.scratchMission.fileName
  ).toLowerCase();
  const solutionRaw = phase8.scratchMission.solutionCode.toLowerCase();
  const solutionStripped = stripCommentsForRubric(
    phase8.scratchMission.solutionCode,
    phase8.scratchMission.fileName
  ).toLowerCase();
  assert.equal(phase8.scratchMission.rules.length, 8);
  for (const rule of phase8.scratchMission.rules) {
    assert.equal(
      evaluateScratchRule(starterStripped, rule),
      false,
      `F08 scratch starterCode must not match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      evaluateScratchRule(solutionRaw, rule),
      true,
      `F08 scratch solutionCode (raw) must match rule ${rule.id} (${rule.label})`
    );
    assert.equal(
      evaluateScratchRule(solutionStripped, rule),
      true,
      `F08 scratch solutionCode (stripped) must match rule ${rule.id} (${rule.label})`
    );
  }
  const commentOnly = stripCommentsForRubric(
    '# git init git status git add index.html git commit -m "x" git switch -c feat/a git merge feat/a git remote add origin https://github.com/a/b.git git push -u origin main',
    phase8.scratchMission.fileName
  ).toLowerCase();
  for (const rule of phase8.scratchMission.rules) {
    assert.equal(evaluateScratchRule(commentOnly, rule), false, `F08 comment-only must fail rule ${rule.id}`);
  }

  // Lab invariants: keywords, 0 && in PowerShell commands, no premature jargon
  const labAllText = JSON.stringify(phase8.handsOnLab);
  for (const keyword of [
    'toko-karsa',
    'git init',
    'git status',
    'git add',
    'git commit',
    '.gitignore',
    'README.md',
    'git switch',
    'git merge',
    'git push',
    'GitHub Pages',
    './styles.css',
  ]) {
    assert.ok(labAllText.includes(keyword), `F08 lab must mention ${keyword}`);
  }
  for (const pattern of forbiddenJargon) {
    assert.equal(pattern.test(labAllText), false, `F08 lab should not leak premature jargon ${pattern}`);
  }
  const labAllCommands = phase8.handsOnLab.steps
    .flatMap((step) => step.terminalBlocks ?? [])
    .map((block) => block.command)
    .join('\n');
  assert.equal(
    labAllCommands.includes('&&'),
    false,
    'F08 PowerShell lab terminalBlocks must not chain commands with &&'
  );

  // Quiz validation: no premature jargon and balanced A-D distribution
  const quizCounts = [0, 0, 0, 0];
  for (const q of phase8.quiz) {
    quizCounts[q.correctIndex]++;
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenJargon) {
      assert.equal(pattern.test(qText), false, `F08 quiz ${q.id} should not leak premature jargon ${pattern}`);
    }
  }
  for (let idx = 0; idx < 4; idx++) {
    assert.ok(
      quizCounts[idx] >= 2 && quizCounts[idx] <= 4,
      `F08 quiz distribution unbalanced: ${JSON.stringify(quizCounts)}`
    );
  }
});

test('F09 (S15) meets Definition of Done: 7 submodules, 21 runnable JS/async exercises, zero TS/backend leaks, katalog API lab, challenge, scratch mission, and 10 balanced quiz questions', async () => {
  const phase9 = await loadPhase(9);
  const meta9 = PHASE_META.find((m) => m.id === 9)!;
  assert.equal(phase9.status, 'ready');
  assert.equal(meta9.edition, 'new');
  assert.equal(phase9.blockId, 'C');
  assert.equal(phase9.simulatorId, 'async-ts');
  assert.equal(phase9.submodules.length, 7);
  assert.equal(phase9.handsOnLab.steps.length, 4);
  assert.equal(phase9.quiz.length, 10);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[9]);
  assert.ok(HANDS_ON_LABS[9]);

  // Zero TypeScript / React / Express / PostgreSQL / Docker / JWT leaks in F09
  const forbiddenLeaks = [
    /\bTypeScript\b/i,
    /\binterface\s+[A-Z]/,
    /\buseState\b/,
    /\buseEffect\b/,
    /\bReact\b/,
    /\bExpress\b/,
    /\bPostgreSQL\b/i,
    /\bDocker\b/i,
    /\bJWT\b/,
    /\bBearer\b/,
  ];

  let f09ExerciseCount = 0;
  for (let idx = 0; idx < phase9.submodules.length; idx++) {
    const sub = phase9.submodules[idx];
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F09 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F09 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F09 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F09 ${sub.id} must have >= 3 exercises`);

    const subText = [
      sub.title,
      sub.summary,
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
    ].join('\n');
    for (const pattern of forbiddenLeaks) {
      assert.equal(
        pattern.test(subText),
        false,
        `F09 ${sub.id} should not leak ${pattern}`
      );
    }

    const diffs = (sub.exercises ?? []).map((e) => e.difficulty);
    for (let i = 1; i < diffs.length; i++) {
      assert.ok(
        diffs[i] >= diffs[i - 1],
        `F09 ${sub.id} exercise difficulties must be non-decreasing: ${JSON.stringify(diffs)}`
      );
    }

    const dissectedCodeOnly = stripCommentsForRubric(
      sub.dissectedCode.lines.map((l) => l.code).join('\n')
    );
    if (idx <= 3) {
      assert.equal(/\btry\s*\{/.test(dissectedCodeOnly), false, `F09 ${sub.id} should not use try/catch before 09.5`);
    }
    if (idx <= 4) {
      assert.equal(/\b(Promise|async|await|fetch)\b/.test(dissectedCodeOnly), false, `F09 ${sub.id} should not use Promise/async/await/fetch before 09.6`);
    }

    for (const ex of sub.exercises ?? []) {
      f09ExerciseCount++;
      const solOnly = stripCommentsForRubric(ex.solution);
      if (idx <= 3) {
        assert.equal(/\btry\s*\{/.test(solOnly), false, `F09 ${ex.id} should not use try/catch before 09.5`);
      }
      if (idx <= 4) {
        assert.equal(/\b(Promise|async|await|fetch)\b/.test(solOnly), false, `F09 ${ex.id} should not use Promise/async/await/fetch before 09.6`);
      }
      if (idx <= 5) {
        const startOnly = stripCommentsForRubric(ex.starterCode);
        assert.equal(/\b(async|await|fetch)\b/.test(solOnly), false, `F09 ${ex.id} solution should not use async/await/fetch before 09.7`);
        assert.equal(/\b(async|await|fetch)\b/.test(startOnly), false, `F09 ${ex.id} starterCode should not use async/await/fetch before 09.7`);
      }
      const solLogs = await executeInTestVmAsync(ex.solution, { stripTypeScript: false });
      const solCmp = compareExpectedOutput(solLogs, ex.expectedOutput);
      assert.equal(solCmp.passed, true, `F09 ${ex.id} solution mismatch: ${solCmp.mismatchSummary ?? 'unknown'}`);

      const strippedLogs = await executeInTestVmAsync(ex.solution, { stripTypeScript: true });
      const strippedCmp = compareExpectedOutput(strippedLogs, ex.expectedOutput);
      assert.equal(strippedCmp.passed, true, `F09 ${ex.id} failed after stripBasicTypeScript: ${strippedCmp.mismatchSummary ?? 'unknown'}`);

      const startLogs = await executeInTestVmAsync(ex.starterCode, { stripTypeScript: false });
      assert.equal(
        compareExpectedOutput(startLogs, ex.expectedOutput).passed,
        false,
        `F09 ${ex.id} starterCode must not pass`
      );
    }
  }
  assert.equal(f09ExerciseCount, 21);

  // Challenge validation: ordered b1..b6, wide widthCh, assembled JS parses cleanly
  const blankOrder = phase9.challenge.lines.flatMap((l) =>
    l.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
  );
  assert.deepEqual(blankOrder, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);
  for (const blank of Object.values(phase9.challenge.blanks)) {
    assert.ok(
      (blank.widthCh ?? 0) >= blank.placeholder.length + 2,
      `F09 blank ${blank.id} widthCh (${blank.widthCh}) too narrow for "${blank.placeholder}"`
    );
  }
  const assembledF09Challenge = phase9.challenge.lines
    .map((line) =>
      line.parts
        .map((part) =>
          part.type === 'text' ? part.value : phase9.challenge.blanks[part.blankId].acceptedAnswers[0]
        )
        .join('')
    )
    .join('\n');
  assert.doesNotThrow(() => new vm.Script(assembledF09Challenge), 'F09 assembled challenge JS syntax invalid');

  // Scratch mission validation: runnable JS + 8/8 rules raw & stripped + comment-only 0/8
  const starterStripped = stripCommentsForRubric(
    phase9.scratchMission.starterCode,
    phase9.scratchMission.fileName
  ).toLowerCase();
  const solutionRaw = phase9.scratchMission.solutionCode.toLowerCase();
  const solutionStripped = stripCommentsForRubric(
    phase9.scratchMission.solutionCode,
    phase9.scratchMission.fileName
  ).toLowerCase();
  assert.equal(phase9.scratchMission.rules.length, 8);
  for (const rule of phase9.scratchMission.rules) {
    assert.equal(evaluateScratchRule(starterStripped, rule), false, `F09 scratch starter must fail ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionRaw, rule), true, `F09 scratch solution raw must pass ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionStripped, rule), true, `F09 scratch solution stripped must pass ${rule.id}`);
  }
  const f09CommentOnly = stripCommentsForRubric(
    '// class ApiHttpError extends Error super( this.status .reduce( Math.round ?? async function muatKatalog await fetchFn !res.ok new ApiHttpError( try catch finally "empty" "ready" "error" "loading" AbortController AbortError',
    phase9.scratchMission.fileName
  ).toLowerCase();
  for (const rule of phase9.scratchMission.rules) {
    assert.equal(evaluateScratchRule(f09CommentOnly, rule), false, `F09 comment-only must fail ${rule.id}`);
  }
  const scratchLogs = await executeInTestVmAsync(phase9.scratchMission.solutionCode);
  const scratchCmp = compareExpectedOutput(scratchLogs, phase9.scratchMission.expectedOutput);
  assert.equal(scratchCmp.passed, true, `F09 scratch output mismatch: ${scratchCmp.mismatchSummary ?? 'unknown'}`);

  // Lab invariants: keywords, 0 && in PowerShell commands, zero TS/React/Express/Postgres leaks
  const labAllText = JSON.stringify(phase9.handsOnLab);
  const labFlatText = labAllText.replace(/\\"/g, '"');
  for (const kw of ['katalog-api-tokokarsa', '"type": "module"', '.gitignore', 'node_modules/', 'ApiHttpError', 'AbortController', 'dummyjson']) {
    assert.ok(labFlatText.includes(kw), `F09 lab must mention ${kw}`);
  }
  for (const pattern of forbiddenLeaks) {
    assert.equal(pattern.test(labAllText), false, `F09 lab should not leak ${pattern}`);
  }
  const labCmds = phase9.handsOnLab.steps
    .flatMap((s) => s.terminalBlocks ?? [])
    .map((b) => b.command)
    .join('\n');
  assert.equal(labCmds.includes('&&'), false, 'F09 lab PowerShell commands must not use &&');

  // Quiz validation: zero leaks & balanced A-D distribution
  const quizCounts = [0, 0, 0, 0];
  for (const q of phase9.quiz) {
    quizCounts[q.correctIndex]++;
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenLeaks) {
      assert.equal(pattern.test(qText), false, `F09 quiz ${q.id} should not leak ${pattern}`);
    }
  }
  assert.deepEqual(quizCounts, [2, 3, 3, 2], `F09 quiz distribution should be 2/3/3/2, got ${JSON.stringify(quizCounts)}`);
});

test('F10 (S15) meets Definition of Done: 6 submodules, 18 runnable TS exercises, zero any/leaks, TypeScript cart lab, challenge, scratch mission, and 10 balanced quiz questions', async () => {
  const phase10 = await loadPhase(10);
  const meta10 = PHASE_META.find((m) => m.id === 10)!;
  assert.equal(phase10.status, 'ready');
  assert.equal(meta10.edition, 'new');
  assert.equal(phase10.blockId, 'C');
  assert.equal(phase10.simulatorId, undefined);
  assert.equal(phase10.submodules.length, 6);
  assert.equal(phase10.handsOnLab.steps.length, 4);
  assert.equal(phase10.quiz.length, 10);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[10]);
  assert.ok(HANDS_ON_LABS[10]);

  const forbiddenLeaks = [
    /\buseState\b/,
    /\buseEffect\b/,
    /\bReact\b/,
    /\bExpress\b/,
    /\bPostgreSQL\b/i,
    /\bZod\b/i,
    /\bDocker\b/i,
    /\bJWT\b/,
  ];

  let f10ExerciseCount = 0;
  for (let idx = 0; idx < phase10.submodules.length; idx++) {
    const sub = phase10.submodules[idx];
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F10 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F10 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F10 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F10 ${sub.id} must have >= 3 exercises`);

    const subText = [
      sub.title,
      sub.summary,
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
    ].join('\n');
    for (const pattern of forbiddenLeaks) {
      assert.equal(pattern.test(subText), false, `F10 ${sub.id} should not leak ${pattern}`);
    }

    const dissectedCodeOnly = stripCommentsForRubric(
      sub.dissectedCode.lines.map((l) => l.code).join('\n')
    );
    assert.equal(/:\s*any\b|\bas\s+any\b/.test(dissectedCodeOnly), false, `F10 ${sub.id} dissectedCode must not use any`);
    if (idx <= 1) {
      assert.equal(/\b(Omit|Pick|Partial|Record)</.test(dissectedCodeOnly), false, `F10 ${sub.id} must not use utility types before 10.5`);
      assert.equal(/<T\b/.test(dissectedCodeOnly), false, `F10 ${sub.id} must not use generics before 10.4`);
    }
    if (idx <= 2) {
      assert.equal(/<T\b/.test(dissectedCodeOnly), false, `F10 ${sub.id} must not use generics before 10.4`);
    }
    if (idx <= 3) {
      assert.equal(/\b(Omit|Pick|Partial|Record)</.test(dissectedCodeOnly), false, `F10 ${sub.id} must not use utility types before 10.5`);
    }

    const diffs = (sub.exercises ?? []).map((e) => e.difficulty);
    for (let i = 1; i < diffs.length; i++) {
      assert.ok(diffs[i] >= diffs[i - 1], `F10 ${sub.id} difficulties must be non-decreasing: ${JSON.stringify(diffs)}`);
    }

    for (const ex of sub.exercises ?? []) {
      f10ExerciseCount++;
      assert.equal(ex.language, 'typescript', `F10 ${ex.id} must declare language: 'typescript'`);
      const solOnly = stripCommentsForRubric(ex.solution);
      assert.equal(/:\s*any\b|\bas\s+any\b/.test(solOnly), false, `F10 ${ex.id} must not use any`);

      if (idx <= 1) {
        assert.equal(/\b(Omit|Pick|Partial|Record)</.test(solOnly), false, `F10 ${ex.id} must not use utility types before 10.5`);
        assert.equal(/<T\b/.test(solOnly), false, `F10 ${ex.id} must not use generics before 10.4`);
      }
      if (idx <= 3) {
        assert.equal(/\b(Omit|Pick|Partial|Record)</.test(solOnly), false, `F10 ${ex.id} must not use utility types before 10.5`);
      }

      const solLogs = await executeInTestVmAsync(ex.solution, { stripTypeScript: true });
      const solCmp = compareExpectedOutput(solLogs, ex.expectedOutput);
      assert.equal(solCmp.passed, true, `F10 ${ex.id} solution mismatch: ${solCmp.mismatchSummary ?? 'unknown'}`);

      const startLogs = await executeInTestVmAsync(ex.starterCode, { stripTypeScript: true });
      assert.equal(
        compareExpectedOutput(startLogs, ex.expectedOutput).passed,
        false,
        `F10 ${ex.id} starterCode must not pass`
      );
    }
  }
  assert.equal(f10ExerciseCount, 18);

  // Challenge validation
  const blankOrder = phase10.challenge.lines.flatMap((l) =>
    l.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
  );
  assert.deepEqual(blankOrder, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);
  for (const blank of Object.values(phase10.challenge.blanks)) {
    assert.ok(
      (blank.widthCh ?? 0) >= blank.placeholder.length + 2,
      `F10 blank ${blank.id} widthCh (${blank.widthCh}) too narrow for "${blank.placeholder}"`
    );
  }

  // Scratch mission validation: TS code executes cleanly after stripBasicTypeScript, 0/8 starter, 8/8 solution
  const starterStripped = stripCommentsForRubric(
    phase10.scratchMission.starterCode,
    phase10.scratchMission.fileName
  ).toLowerCase();
  const solutionRaw = phase10.scratchMission.solutionCode.toLowerCase();
  const solutionStripped = stripCommentsForRubric(
    phase10.scratchMission.solutionCode,
    phase10.scratchMission.fileName
  ).toLowerCase();
  assert.equal(/:\s*any\b|\bas\s+any\b/.test(solutionStripped), false, 'F10 scratch solution must not use any');
  assert.equal(phase10.scratchMission.rules.length, 8);
  for (const rule of phase10.scratchMission.rules) {
    assert.equal(evaluateScratchRule(starterStripped, rule), false, `F10 scratch starter must fail ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionRaw, rule), true, `F10 scratch solution raw must pass ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionStripped, rule), true, `F10 scratch solution stripped must pass ${rule.id}`);
  }
  const f10CommentOnly = stripCommentsForRubric(
    '// interface Product PaymentMethod interface CartItem ApiResult<T> ok: true ok: false addCartItem readonly CartItem[] .map( ... calculateSummary .reduce( Math.round( parseSavedCart unknown Array.isArray( async function submitOrder !response.ok instanceof Error catch (err: unknown) readonly id: number',
    phase10.scratchMission.fileName
  ).toLowerCase();
  for (const rule of phase10.scratchMission.rules) {
    assert.equal(evaluateScratchRule(f10CommentOnly, rule), false, `F10 comment-only must fail ${rule.id}`);
  }
  const scratchLogs = await executeInTestVmAsync(phase10.scratchMission.solutionCode, { stripTypeScript: true });
  const scratchCmp = compareExpectedOutput(scratchLogs, phase10.scratchMission.expectedOutput);
  assert.equal(scratchCmp.passed, true, `F10 scratch output mismatch: ${scratchCmp.mismatchSummary ?? 'unknown'}`);

  // Lab invariants: keywords, 0 && in PowerShell, zero any in lab .ts snippets
  const labAllText = JSON.stringify(phase10.handsOnLab);
  const labFlatText = labAllText.replace(/\\"/g, '"');
  for (const kw of ['keranjang-ts-tokokarsa', 'tsconfig.json', '"strict": true', '"noEmit": true', 'parseSavedCart', 'ApiResult<T>', 'typecheck']) {
    assert.ok(labFlatText.includes(kw), `F10 lab must mention ${kw}`);
  }
  for (const pattern of forbiddenLeaks) {
    assert.equal(pattern.test(labAllText), false, `F10 lab should not leak ${pattern}`);
  }
  for (const step of phase10.handsOnLab.steps) {
    for (const snip of step.fileSnippets ?? []) {
      if (snip.language === 'ts') {
        assert.equal(
          /:\s*any\b|\bas\s+any\b/.test(stripCommentsForRubric(snip.code, snip.filePath)),
          false,
          `F10 lab ${step.id} (${snip.filePath}) must not use any`
        );
      }
    }
  }
  const labCmds = phase10.handsOnLab.steps
    .flatMap((s) => s.terminalBlocks ?? [])
    .map((b) => b.command)
    .join('\n');
  assert.equal(labCmds.includes('&&'), false, 'F10 lab PowerShell commands must not use &&');

  // Quiz validation: zero leaks & balanced A-D distribution
  const quizCounts = [0, 0, 0, 0];
  for (const q of phase10.quiz) {
    quizCounts[q.correctIndex]++;
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenLeaks) {
      assert.equal(pattern.test(qText), false, `F10 quiz ${q.id} should not leak ${pattern}`);
    }
  }
  assert.deepEqual(quizCounts, [2, 3, 3, 2], `F10 quiz distribution should be 2/3/3/2, got ${JSON.stringify(quizCounts)}`);
});

test('S15-fix-A regressions: sandbox TS/HTML/worker/forbiddenPatterns and F02/F05/F07/F08 fixes', async () => {
  // 1a. stripBasicTypeScript: type alias without semicolon does not swallow next line (single-line & multi-line)
  const tsNoSemi = [
    'type Status = "ok" | "gagal"',
    'const s: Status = "ok"',
    'type Ringkasan =',
    '  | "kosong"',
    '  | "siap"',
    'export type IdProduk = number | string',
    'const x = 42;',
    'console.log(s, x);',
  ].join('\n');
  const strippedNoSemi = stripBasicTypeScript(tsNoSemi);
  assert.deepEqual(
    executeInTestVm(strippedNoSemi).map((l) => l.text),
    ['ok 42']
  );

  // 1b. stripBasicTypeScript: let total: number; without initializer
  const tsUninit = [
    'let total: number;',
    'total = 15000;',
    'console.log(total);',
  ].join('\n');
  assert.deepEqual(
    executeInTestVm(stripBasicTypeScript(tsUninit)).map((l) => l.text),
    ['15000']
  );

  // 1c. stripBasicTypeScript: inline object type with semicolons inside braces
  const tsInlineObj = [
    'const item: { id: number; name: string } = { id: 1, name: "Kopi" };',
    'console.log(item.id, item.name);',
  ].join('\n');
  assert.deepEqual(
    executeInTestVm(stripBasicTypeScript(tsInlineObj)).map((l) => l.text),
    ['1 Kopi']
  );

  // 1d. stripCommentsForRubric for .html strips HTML and JS comments inside <script> while keeping URLs
  const htmlSample = [
    '<!-- komentar html -->',
    '<a href="https://contoh.id/toko">Link</a>',
    '<script>',
    '  // komentar satu baris document.querySelector(',
    '  /* komentar blok',
    '     localStorage.setItem( */',
    '  const url = "https://api.tokokarsa.id/v1";',
    '  const url2 = "http://localhost:5173";',
    '  console.log(url, url2);',
    '</script>',
  ].join('\n');
  const htmlCleaned = stripCommentsForRubric(htmlSample, 'kasir.html');
  assert.equal(htmlCleaned.includes('komentar html'), false);
  assert.equal(htmlCleaned.includes('document.querySelector('), false);
  assert.equal(htmlCleaned.includes('localStorage.setItem('), false);
  assert.ok(htmlCleaned.includes('https://contoh.id/toko'));
  assert.ok(htmlCleaned.includes('https://api.tokokarsa.id/v1'));
  assert.ok(htmlCleaned.includes('http://localhost:5173'));

  // 1e. evaluateScratchRule supports forbiddenPatterns
  const zeroAnyRule = {
    id: 'no-any',
    label: 'Tanpa any',
    anyPatterns: ['const '],
    forbiddenPatterns: [': any', 'as any'],
  };
  assert.equal(evaluateScratchRule('const x: any = 1;', zeroAnyRule), false);
  assert.equal(evaluateScratchRule('const x = y as any;', zeroAnyRule), false);
  assert.equal(evaluateScratchRule('const x: unknown = 1;', zeroAnyRule), true);

  // 1f. buildSandboxWorkerSource waits for short setTimeout(..., 0), fast for sync, bounded for long timers
  async function runWorkerSourceInVm(code: string, maxTimerWaitMs = 150) {
    const start = Date.now();
    return new Promise<{
      payload: { ok: boolean; logs: Array<{ level: string; text: string }>; errorMessage?: string };
      elapsedMs: number;
    }>((resolve) => {
      const mockSelf: {
        onmessage?: (e: { data: string }) => void;
        postMessage: (msg: {
          ok: boolean;
          logs: Array<{ level: string; text: string }>;
          errorMessage?: string;
        }) => void;
        setTimeout: typeof setTimeout;
        clearTimeout: typeof clearTimeout;
      } = {
        postMessage(msg) {
          resolve({ payload: msg, elapsedMs: Date.now() - start });
        },
        setTimeout,
        clearTimeout,
      };
      vm.runInNewContext(buildSandboxWorkerSource(maxTimerWaitMs), {
        self: mockSelf,
        setTimeout: (...args: Parameters<typeof setTimeout>) => mockSelf.setTimeout(...args),
        clearTimeout: (...args: Parameters<typeof clearTimeout>) => mockSelf.clearTimeout(...args),
        Promise,
        Set,
        JSON,
        String,
        Number,
        Object,
      });
      mockSelf.onmessage?.({ data: code });
    });
  }

  const asyncTimerRes = await runWorkerSourceInVm(
    [
      'console.log("1. sync");',
      'setTimeout(() => console.log("3. macro"), 0);',
      'Promise.resolve().then(() => console.log("2. micro"));',
    ].join('\n'),
    150
  );
  assert.equal(asyncTimerRes.payload.ok, true);
  assert.deepEqual(
    Array.from(asyncTimerRes.payload.logs, (l) => l.text),
    ['1. sync', '2. micro', '3. macro']
  );

  const syncFastRes = await runWorkerSourceInVm('console.log("instan");', 150);
  assert.equal(syncFastRes.payload.ok, true);
  assert.deepEqual(
    Array.from(syncFastRes.payload.logs, (l) => l.text),
    ['instan']
  );
  assert.ok(syncFastRes.elapsedMs < 100, `Expected sync worker run fast, got ${syncFastRes.elapsedMs}ms`);

  const longTimerRes = await runWorkerSourceInVm(
    'console.log("mulai"); setTimeout(() => console.log("terlalu lama"), 5000);',
    120
  );
  assert.equal(longTimerRes.payload.ok, true);
  assert.deepEqual(
    Array.from(longTimerRes.payload.logs, (l) => l.text),
    ['mulai']
  );
  assert.ok(longTimerRes.elapsedMs < 500, `Expected long timer bounded, got ${longTimerRes.elapsedMs}ms`);

  // 2. F02: no remaining action="/kontak" method="post"
  const phase2 = await loadPhase(2);
  const f02Raw = JSON.stringify(phase2);
  assert.equal(f02Raw.includes('action=\\"/kontak\\"'), false);
  assert.equal(f02Raw.includes('method=\\"post\\"'), true); // prose explanation referencing POST is fine
  assert.ok(phase2.submodules[4].dissectedCode.lines[0].code.includes('action="#kontak" method="get"'));
  assert.ok(phase2.scratchMission.solutionCode.includes('<form action="#kontak" method="get">'));
  assert.ok(phase2.scratchMission.guidedSteps[3].syntaxTip.includes('<form action="#kontak" method="get">'));

  // 3. F05: quiz balanced 2/3/3/2, wider challenge widthCh, strengthened scratch rubric
  const phase5 = await loadPhase(5);
  const f05Counts = [0, 0, 0, 0];
  for (const q of phase5.quiz) f05Counts[q.correctIndex]++;
  assert.deepEqual(f05Counts, [2, 3, 3, 2], `F05 quiz must be 2/3/3/2, got ${JSON.stringify(f05Counts)}`);

  for (const blank of Object.values(phase5.challenge.blanks)) {
    const minNeeded = Math.max(blank.placeholder.length, blank.acceptedAnswers[0].length) + 2;
    assert.ok(
      (blank.widthCh ?? 0) >= minNeeded,
      `F05 blank ${blank.id} widthCh (${blank.widthCh}) should be >= ${minNeeded}`
    );
  }
  const f05R3 = phase5.scratchMission.rules.find((r) => r.id === 'r3')!;
  const f05R5 = phase5.scratchMission.rules.find((r) => r.id === 'r5')!;
  const f05R6 = phase5.scratchMission.rules.find((r) => r.id === 'r6')!;
  const f05R7 = phase5.scratchMission.rules.find((r) => r.id === 'r7')!;
  assert.equal(evaluateScratchRule('const x = a && b;', f05R3), false);
  assert.equal(evaluateScratchRule('if (a && b) { x = 1; } else { x = 0; }', f05R3), true);
  assert.equal(evaluateScratchRule('if (uangbayar < totalakhir) {}', f05R5), true);
  assert.equal(evaluateScratchRule('const t = `halo`;', f05R6), false);
  assert.equal(evaluateScratchRule('console.log(`halo`);', f05R6), true);
  assert.equal(evaluateScratchRule('const t = `${x}`;', f05R7), false);
  assert.equal(evaluateScratchRule('console.log(`${x}`);', f05R7), true);

  // 4. F07: stricter mocks, .dataset rubric, lab badge & kosongkanKeranjang, caption, balanced quiz
  const phase7 = await loadPhase(7);
  const f07m1ex1 = phase7.submodules[0].exercises!.find((e) => e.id === 'f07-m1-ex1')!;
  const f07m1ex2 = phase7.submodules[0].exercises!.find((e) => e.id === 'f07-m1-ex2')!;
  const f07m1ex3 = phase7.submodules[0].exercises!.find((e) => e.id === 'f07-m1-ex3')!;
  assert.equal(
    compareExpectedOutput(
      executeInTestVm(f07m1ex1.solution.replace('"#judul-toko"', '"judul-toko"')),
      f07m1ex1.expectedOutput
    ).passed,
    false,
    'f07-m1-ex1 mock must fail when # prefix is omitted'
  );
  assert.equal(
    compareExpectedOutput(
      executeInTestVm(f07m1ex2.solution.replace('".kartu-produk"', '"kartu-produk"')),
      f07m1ex2.expectedOutput
    ).passed,
    false,
    'f07-m1-ex2 mock must fail when . prefix is omitted'
  );
  assert.equal(
    compareExpectedOutput(
      executeInTestVm(f07m1ex3.solution.replace('"#total-belanja"', '"total-belanja"')),
      f07m1ex3.expectedOutput
    ).passed,
    false,
    'f07-m1-ex3 mock must fail when # prefix is omitted'
  );

  const f07m2ex3 = phase7.submodules[1].exercises!.find((e) => e.id === 'f07-m2-ex3')!;
  assert.equal(
    compareExpectedOutput(
      executeInTestVm(f07m2ex3.solution.replace('setAttribute("disabled", "true")', 'setAttribute("disabled", "")')),
      f07m2ex3.expectedOutput
    ).passed,
    true,
    'f07-m2-ex3 mock hasAttribute must detect key presence even for empty string value'
  );

  const f07m3ex1 = phase7.submodules[2].exercises!.find((e) => e.id === 'f07-m3-ex1')!;
  const f07m3ex2 = phase7.submodules[2].exercises!.find((e) => e.id === 'f07-m3-ex2')!;
  assert.ok(f07m3ex1.solution.includes('dokumen.createElement("li")'));
  assert.ok(f07m3ex2.solution.includes('target.textContent = ""'));

  const f07m5ex3 = phase7.submodules[4].exercises!.find((e) => e.id === 'f07-m5-ex3')!;
  assert.equal(
    compareExpectedOutput(
      executeInTestVm(f07m5ex3.solution.replace('statusEl.classList.remove("error");', '')),
      f07m5ex3.expectedOutput
    ).passed,
    false,
    'f07-m5-ex3 must fail if classList.remove("error") is omitted'
  );

  assert.equal((phase7.submodules[3].dissectedCode.caption ?? '').includes('TypeScript'), false);
  const f07R6 = phase7.scratchMission.rules.find((r) => r.id === 'r6')!;
  assert.equal(evaluateScratchRule('el.closest("button"); const dataset = 1;', f07R6), false);
  assert.equal(evaluateScratchRule('el.closest("button").dataset.sku;', f07R6), true);

  // JS comments inside <script> cannot satisfy F07 HTML scratch mission
  const f07JsCommentOnly = stripCommentsForRubric(
    '<script>\n// document.querySelector( document.createElement( .append( .textContent .addEventListener( .preventDefault() .closest( .dataset JSON.stringify( localStorage.setItem( localStorage.getItem( JSON.parse(\n/* <form> <ul> */\n</script>',
    'keranjang-dom.html'
  ).toLowerCase();
  for (const rule of phase7.scratchMission.rules) {
    assert.equal(evaluateScratchRule(f07JsCommentOnly, rule), false, `F07 JS comment inside <script> must fail ${rule.id}`);
  }

  assert.equal(
    phase7.handsOnLab.steps[0].fileSnippets?.[1]?.actionLabel,
    'TAMBAHKAN DI BAGIAN BAWAH'
  );
  assert.ok(phase7.handsOnLab.steps[3].fileSnippets?.[0]?.code.includes('function kosongkanKeranjang()'));

  const f07Counts = [0, 0, 0, 0];
  for (const q of phase7.quiz) f07Counts[q.correctIndex]++;
  assert.deepEqual(f07Counts, [2, 3, 3, 2], `F07 quiz must remain 2/3/3/2, got ${JSON.stringify(f07Counts)}`);

  // 5. F08: revert syntax, alternative answers, non-leaky m5-ex1, styles.css m6-ex1, valid challenge order, lab commands & GCM/PAT troubleshooting
  const phase8 = await loadPhase(8);
  const f08m2ex2 = phase8.submodules[1].exercises!.find((e) => e.id === 'f08-m2-ex2')!;
  assert.equal(
    compareExpectedOutput(
      executeInTestVm(f08m2ex2.solution.replace('git diff --staged', 'git diff --cached')),
      f08m2ex2.expectedOutput,
      f08m2ex2.alternativeExpectedOutputs
    ).passed,
    true
  );
  const f08m3ex2 = phase8.submodules[2].exercises!.find((e) => e.id === 'f08-m3-ex2')!;
  assert.ok(f08m3ex2.expectedOutput[0].includes('git revert <kode-hash>'));
  assert.equal(
    compareExpectedOutput(
      executeInTestVm(f08m3ex2.solution.replace('git revert <kode-hash>', 'git revert <hash>')),
      f08m3ex2.expectedOutput,
      f08m3ex2.alternativeExpectedOutputs
    ).passed,
    true
  );
  const f08m4ex3 = phase8.submodules[3].exercises!.find((e) => e.id === 'f08-m4-ex3')!;
  assert.equal(
    compareExpectedOutput(
      executeInTestVm(f08m4ex3.solution.replace('"git commit"', '"git merge --continue"')),
      f08m4ex3.expectedOutput,
      f08m4ex3.alternativeExpectedOutputs
    ).passed,
    true
  );
  const f08m5ex1 = phase8.submodules[4].exercises!.find((e) => e.id === 'f08-m5-ex1')!;
  assert.equal(f08m5ex1.title.toLowerCase().includes('origin'), false);
  assert.equal(f08m5ex1.instruction.toLowerCase().includes('origin'), false);
  const f08m6ex1 = phase8.submodules[5].exercises!.find((e) => e.id === 'f08-m6-ex1')!;
  assert.ok(f08m6ex1.instruction.includes('styles.css'));

  // Challenge order: commit initial -> remote add origin -> switch -c -> diff -> add -> commit -> switch main -> merge -> push
  const assembledF08Challenge = phase8.challenge.lines
    .map((line) =>
      line.parts
        .map((part) => (part.type === 'text' ? part.value : phase8.challenge.blanks[part.blankId].acceptedAnswers[0]))
        .join('')
    )
    .join('\n');
  const idxInit = assembledF08Challenge.indexOf('git init');
  const idxFirstCommit = assembledF08Challenge.indexOf('git commit -m "feat: simpan versi awal');
  const idxRemote = assembledF08Challenge.indexOf('git remote add origin');
  const idxBranch = assembledF08Challenge.indexOf('git switch -c feat/banner-promo');
  const idxMerge = assembledF08Challenge.indexOf('git merge feat/banner-promo');
  const idxPush = assembledF08Challenge.indexOf('git push -u origin main');
  assert.ok(idxInit < idxFirstCommit && idxFirstCommit < idxRemote && idxRemote < idxBranch && idxBranch < idxMerge && idxMerge < idxPush);

  const f08R3 = phase8.scratchMission.rules.find((r) => r.id === 'r3')!;
  assert.equal(evaluateScratchRule('git add .gitignore readme.md index.html', f08R3), true);
  assert.ok(phase8.scratchMission.solutionCode.includes('gambar/kopi-arabika.svg'));

  const f08Lab1Cmds = (phase8.handsOnLab.steps[0].terminalBlocks ?? []).map((b) => b.command).join('\n');
  assert.ok(f08Lab1Cmds.includes('git add .gitignore README.md'));
  assert.ok(f08Lab1Cmds.includes('git commit -m "feat: simpan versi awal toko karsa"'));
  assert.ok(
    phase8.handsOnLab.troubleshooting.some(
      (item) => item.fix.includes('credential.helper') || item.fix.includes('Personal Access Token')
    )
  );
  assert.ok(phase8.submodules[4].paragraphs.join('\n').includes('Personal Access Token (PAT)'));
});

test('S15-fix-B regressions: F09 anti-false-pass/09.6 no await/r7 quotes, F10 Zero any/alignment/UTF-8 gitignore, and cross-phase SKU/CSS/tentang fixes', async () => {
  const [phase9, phase10] = await Promise.all([loadPhase(9), loadPhase(10)]);

  async function runWorkerSourceInVm(code: string, maxTimerWaitMs = 150) {
    return new Promise<{
      ok: boolean;
      logs: Array<{ level: string; text: string }>;
      errorMessage?: string;
    }>((resolve) => {
      const mockSelf: {
        onmessage?: (e: { data: string }) => void;
        postMessage: (msg: {
          ok: boolean;
          logs: Array<{ level: string; text: string }>;
          errorMessage?: string;
        }) => void;
        setTimeout: typeof setTimeout;
        clearTimeout: typeof clearTimeout;
      } = {
        postMessage(msg) {
          resolve(msg);
        },
        setTimeout,
        clearTimeout,
      };
      vm.runInNewContext(buildSandboxWorkerSource(maxTimerWaitMs), {
        self: mockSelf,
        setTimeout: (...args: Parameters<typeof setTimeout>) => mockSelf.setTimeout(...args),
        clearTimeout: (...args: Parameters<typeof clearTimeout>) => mockSelf.clearTimeout(...args),
        Promise,
        Set,
        JSON,
        String,
        Number,
        Object,
        Error,
      });
      mockSelf.onmessage?.({ data: code });
    });
  }

  // 1. F09: f09-m2-ex2 anti-false-pass (must use both ?. and ??)
  const f09m2ex2 = phase9.submodules[1].exercises!.find((e) => e.id === 'f09-m2-ex2')!;
  assert.equal(f09m2ex2.starterCode.includes('"Gudang Utama"'), false);
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(f09m2ex2.starterCode), f09m2ex2.expectedOutput).passed,
    false
  );
  const onlyStokFixed = f09m2ex2.starterCode.replace('item.stock || 5', 'item.stock ?? 5');
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(onlyStokFixed), f09m2ex2.expectedOutput).passed,
    false
  );
  const hardcodedLokasi = f09m2ex2.solution.replace('item.info?.lokasi ?? "Gudang Utama"', '"Gudang Utama"');
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(hardcodedLokasi), f09m2ex2.expectedOutput).passed,
    false
  );
  const missingOptionalChaining = f09m2ex2.solution.replace('item.info?.lokasi', 'item.info.lokasi');
  await assert.rejects(() => executeInTestVmAsync(missingOptionalChaining));
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(f09m2ex2.solution), f09m2ex2.expectedOutput).passed,
    true
  );

  // 2. F09: f09-m5-ex3 instruction aligns with starterCode
  const f09m5ex3 = phase9.submodules[4].exercises!.find((e) => e.id === 'f09-m5-ex3')!;
  assert.ok(f09m5ex3.instruction.includes('StokKurangError'));
  assert.ok(f09m5ex3.instruction.toLowerCase().includes('sudah disediakan'));

  // 3. F09: 09.6 exercises have zero premature await and pass in Worker source (including setTimeout(..., 0))
  for (const ex of phase9.submodules[5].exercises ?? []) {
    assert.equal(/\bawait\b/.test(stripCommentsForRubric(ex.starterCode)), false, `${ex.id} starter must not use await`);
    assert.equal(/\bawait\b/.test(stripCommentsForRubric(ex.solution)), false, `${ex.id} solution must not use await`);
    const workerRes = await runWorkerSourceInVm(ex.solution, 150);
    assert.equal(workerRes.ok, true, `${ex.id} worker execution failed: ${workerRes.errorMessage ?? ''}`);
    const cmp = compareExpectedOutput(
      Array.from(workerRes.logs, (l) => ({ level: l.level as 'log' | 'warn' | 'error', text: l.text })),
      ex.expectedOutput
    );
    assert.equal(cmp.passed, true, `${ex.id} worker output mismatch: ${cmp.mismatchSummary ?? ''}`);
  }

  // 4. F09 scratchMission r7 accepts single, double, and mixed quotes, and fails when any status is missing
  const f09R7 = phase9.scratchMission.rules.find((r) => r.id === 'r7')!;
  assert.equal(evaluateScratchRule("const a = 'loading'; const b = 'ready'; const c = 'empty'; const d = 'error';", f09R7), true);
  assert.equal(evaluateScratchRule('const a = "loading"; const b = "ready"; const c = "empty"; const d = "error";', f09R7), true);
  assert.equal(evaluateScratchRule("const a = 'loading'; const b = \"ready\"; const c = 'empty'; const d = \"error\";", f09R7), true);
  assert.equal(evaluateScratchRule("const a = 'loading'; const b = 'ready'; const c = 'empty';", f09R7), false);

  // 5. F10 scratchMission r6, r7, r8 (forbiddenPatterns Zero any)
  const f10R6 = phase10.scratchMission.rules.find((r) => r.id === 'r6')!;
  const f10R7 = phase10.scratchMission.rules.find((r) => r.id === 'r7')!;
  const f10R8 = phase10.scratchMission.rules.find((r) => r.id === 'r8')!;
  assert.equal(evaluateScratchRule('async function submitorder() { if (!response.ok) return; }', f10R6), true);
  assert.equal(evaluateScratchRule('async function submitorder() { if (!res.ok) return; }', f10R6), true);
  assert.equal(evaluateScratchRule('try {} catch (err: unknown) { if (err instanceof error) {} }', f10R7), true);
  assert.equal(evaluateScratchRule('try {} catch (error: unknown) { if (error instanceof error) {} }', f10R7), true);
  assert.equal(evaluateScratchRule('try {} catch (e: unknown) { if (e instanceof error) {} }', f10R7), true);
  assert.equal(evaluateScratchRule('interface product { readonly id: number; }', f10R8), true);
  assert.equal(evaluateScratchRule('interface product { readonly id: number; } const x: any = 1;', f10R8), false);
  assert.equal(evaluateScratchRule('interface product { readonly id: number; } const x:any = 1;', f10R8), false);
  assert.equal(evaluateScratchRule('interface product { readonly id: number; } const x = y as any;', f10R8), false);
  assert.equal(evaluateScratchRule('interface product { readonly id: number; } const x = <any>y;', f10R8), false);

  // 6. F10 exercise alignment & Custom Type Guard
  const f10m1ex1 = phase10.submodules[0].exercises!.find((e) => e.id === 'f10-m1-ex1')!;
  const f10m1ex2 = phase10.submodules[0].exercises!.find((e) => e.id === 'f10-m1-ex2')!;
  const f10m4ex1 = phase10.submodules[3].exercises!.find((e) => e.id === 'f10-m4-ex1')!;
  const f10m5ex3 = phase10.submodules[4].exercises!.find((e) => e.id === 'f10-m5-ex3')!;
  assert.equal(/:\s*(string|number|boolean)/.test(stripCommentsForRubric(f10m1ex1.starterCode)), false);
  assert.equal(f10m1ex2.instruction.includes('"25000"'), false);
  assert.equal(f10m4ex1.instruction.includes('hitungDiskon'), false);
  assert.ok(f10m5ex3.starterCode.includes('): data is Product'));
  assert.ok(f10m5ex3.solution.includes('): data is Product'));

  // 7. handsOnLabs.ts: safe UTF-8 .gitignore in F10, unified SKU KPI-01/TEH-01/ROT-01 across F02-F07, no double border F07, tentang.html F04
  const fs = await import('node:fs');
  const labsRaw = fs.readFileSync('src/data/handsOnLabs.ts', 'utf8');
  const f10LabCmds = (HANDS_ON_LABS[10]!.steps.flatMap((s) => s.terminalBlocks ?? []).map((b) => b.command)).join('\n');
  assert.equal(/echo\s+.*>\s*\.gitignore/i.test(f10LabCmds), false, 'F10 lab commands must not use echo ... > .gitignore');
  assert.ok(
    HANDS_ON_LABS[10]!.steps[3].fileSnippets?.some(
      (s) => s.filePath.endsWith('.gitignore') && s.code.includes('node_modules/')
    ),
    'F10 lab-4 must provide .gitignore via VS Code fileSnippets'
  );
  for (const phaseId of [2, 3, 4]) {
    const labText = JSON.stringify(HANDS_ON_LABS[phaseId]);
    assert.equal(/TK-0[123]/.test(labText), false, `F0${phaseId} lab must not contain legacy TK-0x SKUs`);
    assert.ok(labText.includes('KPI-01') && labText.includes('TEH-01') && labText.includes('ROT-01'));
  }
  const f02Raw = fs.readFileSync('src/data/phases/f02.ts', 'utf8');
  assert.equal(/TK-0[123]/.test(f02Raw), false, 'F02 phase data must not contain legacy TK-0x SKUs');
  assert.ok(labsRaw.includes('.item-keranjang .baris-struk'));
  assert.ok(/\.item-keranjang\s+\.baris-struk\s*\{[^}]*border-bottom:\s*none/i.test(labsRaw));
  assert.ok(/main\.wadah\s*>\s*\.kartu-bagian:first-child\s*\{[^}]*margin-top:/i.test(labsRaw));
  const f04Tentang = HANDS_ON_LABS[4]!.steps[2].fileSnippets?.find((s) => s.filePath.endsWith('tentang.html'));
  assert.ok(f04Tentang && f04Tentang.code.includes('href="./kasir.html"'));
});

test('F11 (S16a) meets Definition of Done: 8 submodules, 24 runnable TS exercises without JSX, zero F12+ leaks, Tailwind v4 lab, challenge, scratch mission, and 10 balanced quiz questions', async () => {
  const phase11 = await loadPhase(11);
  const meta11 = PHASE_META.find((m) => m.id === 11)!;
  assert.equal(phase11.status, 'ready');
  assert.equal(meta11.edition, 'new');
  assert.equal(phase11.blockId, 'C');
  assert.equal(phase11.simulatorId, 'react-state');
  assert.equal(phase11.submodules.length, 8);
  assert.equal(phase11.handsOnLab.steps.length, 4);
  assert.equal(phase11.quiz.length, 10);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[11]);
  assert.ok(HANDS_ON_LABS[11]);

  // Simulator only on 11.7 (index 6)
  for (let i = 0; i < phase11.submodules.length; i++) {
    assert.equal(Boolean(phase11.submodules[i].includeSimulator), i === 6);
  }

  const forbiddenF12Plus = [
    /\buseEffect\b/,
    /\bAbortController\b/,
    /\buseBarcodeShortcut\b/,
    /\buseProductSearch\b/,
    /\buseReducer\b/,
    /\buseRef\b/,
    /\buseMemo\b/,
    /\buseCallback\b/,
    /\bReact\.memo\b/,
    /\bSuspense\b/,
    /\bErrorBoundary\b/,
    /\bcreateContext\b/,
    /\buseContext\b/,
    /\bZustand\b/i,
    /\bReact Router\b/i,
    /\bBrowserRouter\b/,
    /\breact-hook-form\b/i,
    /\bNext\.js\b/i,
    /\bSSR\b/,
    /\bRSC\b/,
    /\bHydration\b/i,
    /\b4 Kondisi UI\b/i,
    /\bHTTP 503\b/i,
    /\bfetch\s*\(/,
    /\bisSubmitting\b/,
    /\bExpress\b/,
    /\bPostgreSQL\b/i,
    /\bZod\b/i,
    /\bDocker\b/i,
    /\bJWT\b/,
  ];

  // Check Phase Architecture Guide for F11
  const archText = JSON.stringify(PHASE_ARCHITECTURE_GUIDES[11]);
  for (const pattern of forbiddenF12Plus) {
    assert.equal(pattern.test(archText), false, `F11 architecture guide should not leak ${pattern}`);
  }

  let f11ExerciseCount = 0;
  for (let idx = 0; idx < phase11.submodules.length; idx++) {
    const sub = phase11.submodules[idx];
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F11 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F11 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F11 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F11 ${sub.id} must have >= 3 exercises`);

    const guideText = JSON.stringify(guide);
    for (const pattern of forbiddenF12Plus) {
      assert.equal(pattern.test(guideText), false, `F11 guide ${sub.id} should not leak ${pattern}`);
    }

    const subText = [
      sub.title,
      sub.summary,
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
    ].join('\n');
    for (const pattern of forbiddenF12Plus) {
      assert.equal(pattern.test(subText), false, `F11 ${sub.id} should not leak ${pattern}`);
    }

    // Internal progression checks: no useState before 11.4 (idx 3), no Tailwind before 11.8 (idx 7)
    const dissectedCodeOnly = stripCommentsForRubric(
      sub.dissectedCode.lines.map((l) => l.code).join('\n')
    );
    if (idx <= 2) {
      assert.equal(/\buseState\b/.test(dissectedCodeOnly), false, `F11 ${sub.id} must not use useState before 11.4`);
    }
    if (idx <= 6) {
      assert.equal(/\bTailwind\b/i.test(subText), false, `F11 ${sub.id} must not introduce Tailwind before 11.8`);
    }

    const diffs = (sub.exercises ?? []).map((e) => e.difficulty);
    for (let i = 1; i < diffs.length; i++) {
      assert.ok(diffs[i] >= diffs[i - 1], `F11 ${sub.id} difficulties must be non-decreasing: ${JSON.stringify(diffs)}`);
    }

    for (const ex of sub.exercises ?? []) {
      f11ExerciseCount++;
      assert.equal(ex.language, 'typescript', `F11 ${ex.id} must declare language: 'typescript'`);

      const solOnly = stripCommentsForRubric(ex.solution);
      const startOnly = stripCommentsForRubric(ex.starterCode);
      // No raw JSX tags in runnable sandbox exercises
      const rawJsxPattern = /<\/?(?:div|span|button|input|form|ul|li|p|h[1-6]|section|article|main|aside|header|label)\b|<>/i;
      assert.equal(rawJsxPattern.test(solOnly), false, `F11 ${ex.id} solution must not contain raw JSX`);
      assert.equal(rawJsxPattern.test(startOnly), false, `F11 ${ex.id} starterCode must not contain raw JSX`);
      assert.equal(/:\s*any\b|\bas\s+any\b|<any>/.test(solOnly), false, `F11 ${ex.id} must not use any`);

      for (const pattern of forbiddenF12Plus) {
        assert.equal(pattern.test(solOnly), false, `F11 ${ex.id} solution should not leak ${pattern}`);
      }

      const solLogs = await executeInTestVmAsync(ex.solution, { stripTypeScript: true });
      const solCmp = compareExpectedOutput(solLogs, ex.expectedOutput);
      assert.equal(solCmp.passed, true, `F11 ${ex.id} solution mismatch: ${solCmp.mismatchSummary ?? 'unknown'}`);

      const startLogs = await executeInTestVmAsync(ex.starterCode, { stripTypeScript: true });
      assert.equal(
        compareExpectedOutput(startLogs, ex.expectedOutput).passed,
        false,
        `F11 ${ex.id} starterCode must not pass`
      );
    }
  }
  assert.equal(f11ExerciseCount, 24);

  // Challenge validation: ordered b1..b6 & sufficient widthCh
  const blankOrder = phase11.challenge.lines.flatMap((l) =>
    l.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
  );
  assert.deepEqual(blankOrder, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);
  for (const blank of Object.values(phase11.challenge.blanks)) {
    const minNeeded = Math.max(blank.placeholder.length, blank.acceptedAnswers[0].length) + 2;
    assert.ok(
      (blank.widthCh ?? 0) >= minNeeded,
      `F11 blank ${blank.id} widthCh (${blank.widthCh}) should be >= ${minNeeded}`
    );
  }

  // Scratch mission validation: 8 rules, starter 0/8, solution raw & stripped 8/8, comment-only 0/8, flexible quotes/vars, anti-cheat
  const starterStripped = stripCommentsForRubric(
    phase11.scratchMission.starterCode,
    phase11.scratchMission.fileName
  ).toLowerCase();
  const solutionRaw = phase11.scratchMission.solutionCode.toLowerCase();
  const solutionStripped = stripCommentsForRubric(
    phase11.scratchMission.solutionCode,
    phase11.scratchMission.fileName
  ).toLowerCase();
  assert.equal(phase11.scratchMission.rules.length, 8);
  for (const rule of phase11.scratchMission.rules) {
    assert.equal(evaluateScratchRule(starterStripped, rule), false, `F11 scratch starter must fail ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionRaw, rule), true, `F11 scratch solution raw must pass ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionStripped, rule), true, `F11 scratch solution stripped must pass ${rule.id}`);
  }
  const f11CommentOnly = stripCommentsForRubric(
    '// const [cart, setCart] = useState([]); setCart((prev) => [...prev]); .filter( .reduce( value={q} onChange={(e) => setQ(e.target.value)} .map( key={item.sku} className="grid min-w-0 tabular-nums" interface CartItem {}',
    phase11.scratchMission.fileName
  ).toLowerCase();
  for (const rule of phase11.scratchMission.rules) {
    assert.equal(evaluateScratchRule(f11CommentOnly, rule), false, `F11 comment-only must fail ${rule.id}`);
  }
  const f11R2 = phase11.scratchMission.rules.find((r) => r.id === 'r2')!;
  const f11R6 = phase11.scratchMission.rules.find((r) => r.id === 'r6')!;
  const f11R8 = phase11.scratchMission.rules.find((r) => r.id === 'r8')!;
  assert.equal(evaluateScratchRule('setkeranjang((prev) => [...prev, item]);', f11R2), true);
  assert.equal(evaluateScratchRule('items.map((product) => <li key={product.id}></li>)', f11R6), true);
  assert.equal(evaluateScratchRule('interface product { sku: string; } const x: any = 1;', f11R8), false);
  assert.equal(evaluateScratchRule('interface product { sku: string; } useeffect(() => {}, []);', f11R8), false);
  for (const pattern of forbiddenF12Plus) {
    assert.equal(pattern.test(phase11.scratchMission.solutionCode), false, `F11 scratch should not leak ${pattern}`);
  }

  // Lab invariants: PS 5.1 safe, no echo >, has TAMBAHKAN DI BAGIAN BAWAH, consistent SKUs, zero F12+/any
  const labAllText = JSON.stringify(phase11.handsOnLab);
  const labFlatText = labAllText.replace(/\\"/g, '"');
  for (const kw of ['kasir-react-tokokarsa', '@tailwindcss/vite', '@import "tailwindcss";', 'KPI-01', 'TEH-01', 'ROT-01', 'SUS-01', 'tabular-nums', 'min-w-0']) {
    assert.ok(labFlatText.includes(kw), `F11 lab must mention ${kw}`);
  }
  for (const pattern of forbiddenF12Plus) {
    assert.equal(pattern.test(labAllText), false, `F11 lab should not leak ${pattern}`);
  }
  const labCmds = phase11.handsOnLab.steps
    .flatMap((s) => s.terminalBlocks ?? [])
    .map((b) => b.command)
    .join('\n');
  assert.equal(labCmds.includes('&&'), false, 'F11 lab PowerShell commands must not use &&');
  assert.equal(/echo\s+.*>/i.test(labCmds), false, 'F11 lab commands must not use echo ... >');
  assert.ok(
    phase11.handsOnLab.steps.some((s) =>
      (s.fileSnippets ?? []).some((sn) => sn.actionLabel === 'TAMBAHKAN DI BAGIAN BAWAH')
    ),
    'F11 lab must use TAMBAHKAN DI BAGIAN BAWAH badge when appending to existing file'
  );
  for (const step of phase11.handsOnLab.steps) {
    for (const snip of step.fileSnippets ?? []) {
      if (snip.language === 'ts' || snip.language === 'tsx') {
        assert.equal(
          /:\s*any\b|\bas\s+any\b|<any>/.test(stripCommentsForRubric(snip.code, snip.filePath)),
          false,
          `F11 lab ${step.id} (${snip.filePath}) must not use any`
        );
      }
    }
  }

  // Quiz validation: zero leaks, balanced 2/3/3/2, balanced option lengths
  const quizCounts = [0, 0, 0, 0];
  let correctIsStrictlyLongestCount = 0;
  for (const q of phase11.quiz) {
    quizCounts[q.correctIndex]++;
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenF12Plus) {
      assert.equal(pattern.test(qText), false, `F11 quiz ${q.id} should not leak ${pattern}`);
    }
    const correctLen = q.options[q.correctIndex].length;
    const otherMaxLen = Math.max(...q.options.filter((_, i) => i !== q.correctIndex).map((o) => o.length));
    if (correctLen > otherMaxLen) {
      correctIsStrictlyLongestCount++;
    }
  }
  assert.deepEqual(quizCounts, [2, 3, 3, 2], `F11 quiz distribution must be 2/3/3/2, got ${JSON.stringify(quizCounts)}`);
  assert.ok(
    correctIsStrictlyLongestCount <= 4,
    `F11 quiz correct option is strictly longest in ${correctIsStrictlyLongestCount}/10 questions (should be <= 4)`
  );
});

test('F12 (S16b) meets Definition of Done: 9 submodules, 27 runnable TS exercises without JSX, zero Blok D+ leaks, json-server lab, challenge, scratch mission, and 10 balanced quiz questions', async () => {
  const [phase11, phase12] = await Promise.all([loadPhase(11), loadPhase(12)]);
  const meta12 = PHASE_META.find((m) => m.id === 12)!;
  assert.equal(phase12.status, 'ready');
  assert.equal(meta12.edition, 'new');
  assert.equal(phase12.blockId, 'C');
  // Simulator React tetap di F11, tidak boleh dipindah ke F12
  assert.equal(phase11.simulatorId, 'react-state');
  assert.equal(phase12.simulatorId, undefined);
  assert.equal(meta12.hasSimulator, false);
  assert.equal(phase12.submodules.length, 9);
  assert.equal(phase12.handsOnLab.steps.length, 4);
  assert.equal(phase12.quiz.length, 10);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[12]);
  assert.ok(HANDS_ON_LABS[12]);

  for (const sub of phase12.submodules) {
    assert.equal(Boolean(sub.includeSimulator), false, `F12 ${sub.id} must not mount simulator`);
  }

  const forbiddenBlokDPlus = [
    /\bExpress\b/,
    /\bPostgreSQL\b/i,
    /\bPostgres\b/i,
    /\bSELECT\s+.+\s+FROM\b/i,
    /\bCREATE\s+TABLE\b/i,
    /\bSQL\b/,
    /\bJWT\b/,
    /\bbcrypt\b/i,
    /\bTanStack\s+Query\b/i,
    /\bZod\b/i,
    /\bDocker\b/i,
    /\bCI\/CD\b/i,
    /\bIdempotency\s+Key\b/i,
    /\bFase\s+4\b/i,
  ];

  const archText = JSON.stringify(PHASE_ARCHITECTURE_GUIDES[12]);
  for (const pattern of forbiddenBlokDPlus) {
    assert.equal(pattern.test(archText), false, `F12 architecture guide should not leak ${pattern}`);
  }

  let f12ExerciseCount = 0;
  for (const sub of phase12.submodules) {
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F12 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F12 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F12 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F12 ${sub.id} must have >= 3 exercises`);

    const guideText = JSON.stringify(guide);
    for (const pattern of forbiddenBlokDPlus) {
      assert.equal(pattern.test(guideText), false, `F12 guide ${sub.id} should not leak ${pattern}`);
    }

    const subText = [
      sub.title,
      sub.summary,
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
    ].join('\n');
    for (const pattern of forbiddenBlokDPlus) {
      assert.equal(pattern.test(subText), false, `F12 ${sub.id} should not leak ${pattern}`);
    }

    const diffs = (sub.exercises ?? []).map((e) => e.difficulty);
    for (let i = 1; i < diffs.length; i++) {
      assert.ok(diffs[i] >= diffs[i - 1], `F12 ${sub.id} difficulties must be non-decreasing: ${JSON.stringify(diffs)}`);
    }

    for (const ex of sub.exercises ?? []) {
      f12ExerciseCount++;
      assert.equal(ex.language, 'typescript', `F12 ${ex.id} must declare language: 'typescript'`);

      const solOnly = stripCommentsForRubric(ex.solution);
      const startOnly = stripCommentsForRubric(ex.starterCode);
      const rawJsxPattern = /<\/?(?:div|span|button|input|form|ul|li|p|h[1-6]|section|article|main|aside|header|label|nav|Route|Routes|Suspense)\b|<>/i;
      assert.equal(rawJsxPattern.test(solOnly), false, `F12 ${ex.id} solution must not contain raw JSX`);
      assert.equal(rawJsxPattern.test(startOnly), false, `F12 ${ex.id} starterCode must not contain raw JSX`);
      assert.equal(/:\s*any\b|\bas\s+any\b|<any>/.test(solOnly), false, `F12 ${ex.id} must not use any`);

      for (const pattern of forbiddenBlokDPlus) {
        assert.equal(pattern.test(solOnly), false, `F12 ${ex.id} solution should not leak ${pattern}`);
      }

      const solLogs = await executeInTestVmAsync(ex.solution, { stripTypeScript: true });
      const solCmp = compareExpectedOutput(solLogs, ex.expectedOutput);
      assert.equal(solCmp.passed, true, `F12 ${ex.id} solution mismatch: ${solCmp.mismatchSummary ?? 'unknown'}`);

      const startLogs = await executeInTestVmAsync(ex.starterCode, { stripTypeScript: true });
      assert.equal(
        compareExpectedOutput(startLogs, ex.expectedOutput).passed,
        false,
        `F12 ${ex.id} starterCode must not pass`
      );
    }
  }
  assert.equal(f12ExerciseCount, 27);

  // Challenge validation: ordered b1..b6 & sufficient widthCh
  const blankOrder = phase12.challenge.lines.flatMap((l) =>
    l.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
  );
  assert.deepEqual(blankOrder, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);
  for (const blank of Object.values(phase12.challenge.blanks)) {
    const minNeeded = Math.max(blank.placeholder.length, blank.acceptedAnswers[0].length) + 2;
    assert.ok(
      (blank.widthCh ?? 0) >= minNeeded,
      `F12 blank ${blank.id} widthCh (${blank.widthCh}) should be >= ${minNeeded}`
    );
  }

  // Scratch mission validation: 8 rules, starter 0/8, solution raw & stripped 8/8, comment-only 0/8, flexible quotes, anti-cheat
  const starterStripped = stripCommentsForRubric(
    phase12.scratchMission.starterCode,
    phase12.scratchMission.fileName
  ).toLowerCase();
  const solutionRaw = phase12.scratchMission.solutionCode.toLowerCase();
  const solutionStripped = stripCommentsForRubric(
    phase12.scratchMission.solutionCode,
    phase12.scratchMission.fileName
  ).toLowerCase();
  assert.equal(phase12.scratchMission.rules.length, 8);
  for (const rule of phase12.scratchMission.rules) {
    assert.equal(evaluateScratchRule(starterStripped, rule), false, `F12 scratch starter must fail ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionRaw, rule), true, `F12 scratch solution raw must pass ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionStripped, rule), true, `F12 scratch solution stripped must pass ${rule.id}`);
  }
  const f12CommentOnly = stripCommentsForRubric(
    '// useEffect AbortController return () => controller.abort() useReducer dispatch switch ( case "loading" "error" "empty" "success" isSubmitting disabled={ finally <Routes <Route path="*" function useCatalog !res.ok AbortError interface Product {}',
    phase12.scratchMission.fileName
  ).toLowerCase();
  for (const rule of phase12.scratchMission.rules) {
    assert.equal(evaluateScratchRule(f12CommentOnly, rule), false, `F12 comment-only must fail ${rule.id}`);
  }
  const f12R3 = phase12.scratchMission.rules.find((r) => r.id === 'r3')!;
  const f12R5 = phase12.scratchMission.rules.find((r) => r.id === 'r5')!;
  const f12R8 = phase12.scratchMission.rules.find((r) => r.id === 'r8')!;
  assert.equal(evaluateScratchRule('const a="loading"; const b=\'error\'; const c="empty"; const d=\'success\';', f12R3), true);
  assert.equal(evaluateScratchRule("<routes><route path='*' /></routes>", f12R5), true);
  assert.equal(evaluateScratchRule('interface product { sku: string; } const x: any = 1;', f12R8), false);
  for (const pattern of forbiddenBlokDPlus) {
    assert.equal(pattern.test(phase12.scratchMission.solutionCode), false, `F12 scratch should not leak ${pattern}`);
  }

  // Lab invariants: PS 5.1 safe, no echo >, has TAMBAHKAN DI BAGIAN BAWAH, json-server@0.17.4, consistent SKUs, zero Blok D+ / any
  const labAllText = JSON.stringify(phase12.handsOnLab);
  const labFlatText = labAllText.replace(/\\"/g, '"');
  for (const kw of ['kasir-react-lanjut', 'json-server@0.17.4', 'KPI-01', 'TEH-01', 'ROT-01', 'SUS-01', 'db.json', 'http://localhost:4000']) {
    assert.ok(labFlatText.includes(kw), `F12 lab must mention ${kw}`);
  }
  for (const pattern of forbiddenBlokDPlus) {
    assert.equal(pattern.test(labAllText), false, `F12 lab should not leak ${pattern}`);
  }
  const labCmds = phase12.handsOnLab.steps
    .flatMap((s) => s.terminalBlocks ?? [])
    .map((b) => b.command)
    .join('\n');
  assert.equal(labCmds.includes('&&'), false, 'F12 lab PowerShell commands must not use &&');
  assert.equal(/echo\s+.*>/i.test(labCmds), false, 'F12 lab commands must not use echo ... >');
  assert.ok(
    phase12.handsOnLab.steps.some((s) =>
      (s.fileSnippets ?? []).some((sn) => sn.actionLabel === 'TAMBAHKAN DI BAGIAN BAWAH')
    ),
    'F12 lab must use TAMBAHKAN DI BAGIAN BAWAH badge when appending to existing file'
  );
  for (const step of phase12.handsOnLab.steps) {
    for (const snip of step.fileSnippets ?? []) {
      if (snip.language === 'ts' || snip.language === 'tsx') {
        assert.equal(
          /:\s*any\b|\bas\s+any\b|<any>/.test(stripCommentsForRubric(snip.code, snip.filePath)),
          false,
          `F12 lab ${step.id} (${snip.filePath}) must not use any`
        );
      }
    }
  }

  // Quiz validation: zero Blok D+ leaks, balanced 2/3/3/2, balanced option lengths
  const quizCounts = [0, 0, 0, 0];
  let correctIsStrictlyLongestCount = 0;
  for (const q of phase12.quiz) {
    quizCounts[q.correctIndex]++;
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenBlokDPlus) {
      assert.equal(pattern.test(qText), false, `F12 quiz ${q.id} should not leak ${pattern}`);
    }
    const correctLen = q.options[q.correctIndex].length;
    const otherMaxLen = Math.max(...q.options.filter((_, i) => i !== q.correctIndex).map((o) => o.length));
    if (correctLen > otherMaxLen) {
      correctIsStrictlyLongestCount++;
    }
  }
  assert.deepEqual(quizCounts, [2, 3, 3, 2], `F12 quiz distribution must be 2/3/3/2, got ${JSON.stringify(quizCounts)}`);
  assert.ok(
    correctIsStrictlyLongestCount <= 4,
    `F12 quiz correct option is strictly longest in ${correctIsStrictlyLongestCount}/10 questions (should be <= 4)`
  );
});

test('S16-fix-A regressions: stripBasicTypeScript edge cases, simulator stock guard, F11 alignment/anti-mutation/rubric/quiz balance, and f11-lab-4 macOS/Linux track', async () => {
  const fs = await import('node:fs');

  // 1. stripBasicTypeScript edge cases
  assert.equal(stripBasicTypeScript('const y = x as number + 1;'), 'const y = x + 1;');
  assert.equal(stripBasicTypeScript("const s = true ? x as string : 'no';"), "const s = true ? x : 'no';");
  assert.equal(stripBasicTypeScript('const t = `${x as string}`;'), 'const t = `${x}`;');
  assert.equal(stripBasicTypeScript('const cmp = a<b && c>(0);'), 'const cmp = a<b && c>(0);');
  assert.equal(
    stripBasicTypeScript('const b = box<{ id: number }>({ id: 1 });'),
    'const b = box({ id: 1 });'
  );
  assert.equal(
    stripBasicTypeScript('const res = ok ? getA(x) : { id: 1 };'),
    'const res = ok ? getA(x) : { id: 1 };'
  );

  // Runtime execution checks for all new TS patterns
  const tsEdgeProgram = `
    const x: unknown = 5;
    const y = x as number + 1;
    console.log('y:' + y);

    const label = true ? x as string : 'no';
    console.log('label:' + label);

    const tpl = \`nilai:\${x as number + 2}\`;
    console.log(tpl);

    const a = 1;
    const b = 2;
    const c = 3;
    console.log('cmp:' + (a<b && c>(0)));

    function box<T>(val: T): T {
      return val;
    }
    const boxed = box<{ id: number }>({ id: 1 });
    console.log('boxed:' + boxed.id);

    const svc = {
      hitung(n: number): number {
        return n * 3;
      },
      async load(id: number): Promise<number> {
        return id + 10;
      },
    };
    console.log('hitung:' + svc.hitung(4));
    console.log('load:' + (await svc.load(5)));

    const obj = { p: 7, q: 8 };
    const { p, q }: { p: number; q: number } = obj;
    const [k, v]: [string, number] = ['sku', 9];
    console.log('destr:' + (p + q) + ':' + k + ':' + v);

    class Kasir {
      count: number = 0;
      private items: string[] = [];
      constructor(public sku: string, private readonly label: string) {
        this.items.push(sku);
      }
      add(n: number): void {
        this.count += n;
      }
      info(): string {
        return this.sku + ':' + this.label + ':' + this.count + ':' + this.items.length;
      }
    }
    const kasir = new Kasir('KPI-01', 'Kopi');
    kasir.add(2);
    console.log('class:' + kasir.info());

    interface Config {
      mode: string;
    }
    const cfg = { mode: 'kasir' } satisfies Config;
    console.log('satisfies:' + cfg.mode);

    export default function salam(nama: string): string {
      return 'halo:' + nama;
    }
    console.log(salam('Karsa'));

    const arr: Array<{ qty: number } | undefined> = [{ qty: 4 }];
    console.log('nonNull:' + arr.find((item) => item !== undefined)!.qty);

    const flag = false;
    console.log('neg1:' + (!flag));
    console.log('neg2:' + (!!flag));
    console.log('neq1:' + (1 != 2));
    console.log('neq2:' + (1 !== 1));
    const invert = (f: boolean): boolean => {
      return !f;
    };
    console.log('neg3:' + invert(false));
    console.log('regex:' + /ok!/.test('ok!'));
  `;
  const edgeLogs = await executeInTestVmAsync(tsEdgeProgram, { stripTypeScript: true });
  const edgeCmp = compareExpectedOutput(edgeLogs, [
    'y:6',
    'label:5',
    'nilai:7',
    'cmp:true',
    'boxed:1',
    'hitung:12',
    'load:15',
    'destr:15:sku:9',
    'class:KPI-01:Kopi:2:1',
    'satisfies:kasir',
    'halo:Karsa',
    'nonNull:4',
    'neg1:true',
    'neg2:false',
    'neq1:true',
    'neq2:false',
    'neg3:true',
    'regex:true',
  ]);
  assert.equal(edgeCmp.passed, true, `stripBasicTypeScript edge cases failed: ${edgeCmp.mismatchSummary ?? ''}`);

  // 2. Phase3ReactStateSimulator basicStateOnly stock limit guard
  const simRaw = fs.readFileSync('src/components/simulators/Phase3ReactStateSimulator.tsx', 'utf8');
  assert.ok(simRaw.includes('disabled={item.qty >= maxStock}'), 'Simulator basic cart + button must disable at maxStock');
  assert.ok(
    simRaw.includes('if (!current || (delta > 0 && current.qty >= maxStock)) return;'),
    'Simulator changeBasicQty must guard before calling setBasicCart/setRenderCount'
  );

  // 3. F11 exercises: alignment & anti-false-pass / anti-mutation
  const phase11 = await loadPhase(11);
  const f11m1ex2 = phase11.submodules[0].exercises!.find((e) => e.id === 'f11-m1-ex2')!;
  assert.equal(f11m1ex2.instruction.includes('toLocaleString'), false);
  assert.equal(f11m1ex2.instruction.includes('<itemCount> item | Total Rp'), false);
  assert.ok(f11m1ex2.instruction.includes('item: <itemCount> | total: <total>'));

  const f11m4ex1 = phase11.submodules[3].exercises!.find((e) => e.id === 'f11-m4-ex1')!;
  assert.equal(f11m4ex1.instruction.includes('simulateBatch'), false);
  assert.ok(f11m4ex1.instruction.includes('runQueue'));
  const hardcodeNum = f11m4ex1.starterCode.replace('[initial + 1]', '[3]');
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(hardcodeNum, { stripTypeScript: true }), f11m4ex1.expectedOutput).passed,
    false,
    'f11-m4-ex1 must reject hardcoded [3]'
  );
  const hardcodeFn = f11m4ex1.starterCode.replace('[initial + 1]', '[() => 3]');
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(hardcodeFn, { stripTypeScript: true }), f11m4ex1.expectedOutput).passed,
    false,
    'f11-m4-ex1 must reject hardcoded [() => 3]'
  );

  const f11m4ex3 = phase11.submodules[3].exercises!.find((e) => e.id === 'f11-m4-ex3')!;
  const m4ex3Mutated = f11m4ex3.solution.replace(
    'item.sku === sku ? { ...item, qty: Math.min(item.qty + delta, maxStock) } : item',
    'item.sku === sku ? ((item.qty = Math.min(item.qty + delta, maxStock)), item) : item'
  );
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m4ex3Mutated, { stripTypeScript: true }), f11m4ex3.expectedOutput).passed,
    false,
    'f11-m4-ex3 must reject in-place item mutation'
  );

  const f11m7ex3 = phase11.submodules[6].exercises!.find((e) => e.id === 'f11-m7-ex3')!;
  const m7ex3MutatedPush = f11m7ex3.solution
    .replace(
      'cart = cart.map((item) =>\n        item.sku === sku ? { ...item, qty: item.qty + 1 } : item\n      );',
      'existing.qty += 1;'
    )
    .replace(
      'cart = [...cart, { sku: product.sku, price: product.price, qty: 1 }];',
      'cart.push({ sku: product.sku, price: product.price, qty: 1 });'
    )
    .replace(
      'cart = cart.filter((item) => item.sku !== sku);',
      'const idx = cart.findIndex((i) => i.sku === sku); if (idx >= 0) cart.splice(idx, 1);'
    );
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m7ex3MutatedPush, { stripTypeScript: true }), f11m7ex3.expectedOutput).passed,
    false,
    'f11-m7-ex3 must reject in-place push/qty/splice mutations'
  );

  // 4. F11 scratchMission rubric flexibility & strictness
  const f11R2 = phase11.scratchMission.rules.find((r) => r.id === 'r2')!;
  const f11R6 = phase11.scratchMission.rules.find((r) => r.id === 'r6')!;
  const f11R8 = phase11.scratchMission.rules.find((r) => r.id === 'r8')!;
  assert.equal(evaluateScratchRule('setcart((old) => [...old, item]);', f11R2), true);
  assert.equal(evaluateScratchRule('setdaftar((prev) => prev.map((x) => x));', f11R2), true);
  assert.equal(evaluateScratchRule('setcart([...cart, item]);', f11R2), false);

  assert.equal(evaluateScratchRule('items.map((barang) => <li key={barang.sku} />)', f11R6), true);
  assert.equal(evaluateScratchRule('items.map((menu) => <li key={menu.id} />)', f11R6), true);
  assert.equal(evaluateScratchRule('items.map((barang, index) => <li key={index} />)', f11R6), false);

  assert.equal(evaluateScratchRule('type payload = record<string, any>;', f11R8), false);
  assert.equal(evaluateScratchRule('type payload = any[];', f11R8), false);
  assert.equal(evaluateScratchRule('type payload = array<any>;', f11R8), false);
  assert.equal(evaluateScratchRule('interface product { name: string; } const note = "banyak company";', f11R8), true);

  // 5. F11 quiz length balance (neither strictly longest nor strictly shortest biased)
  const counts = [0, 0, 0, 0];
  let longestCount = 0;
  let shortestCount = 0;
  for (const q of phase11.quiz) {
    counts[q.correctIndex]++;
    const correctLen = q.options[q.correctIndex].length;
    const otherLens = q.options.filter((_, i) => i !== q.correctIndex).map((o) => o.length);
    if (correctLen > Math.max(...otherLens)) longestCount++;
    if (correctLen < Math.min(...otherLens)) shortestCount++;
  }
  assert.deepEqual(counts, [2, 3, 3, 2]);
  assert.ok(longestCount <= 4, `F11 quiz correct answer strictly longest in ${longestCount}/10 (must be <= 4)`);
  assert.ok(shortestCount <= 4, `F11 quiz correct answer strictly shortest in ${shortestCount}/10 (must be <= 4)`);

  // 6. Lab F11 f11-lab-4 macOS/Linux alternativeTrack
  const lab4 = HANDS_ON_LABS[11]!.steps.find((s) => s.id === 'f11-lab-4')!;
  assert.ok(lab4.alternativeTrack, 'f11-lab-4 must provide alternativeTrack');
  assert.equal(lab4.alternativeTrack!.secondaryLabel, 'macOS / Linux');
  const altCmds = lab4.alternativeTrack!.secondaryTerminalBlocks.map((b) => b.command).join('\n');
  assert.ok(altCmds.includes('npx tsc --noEmit'));
  assert.ok(altCmds.includes('npm run dev'));
});

test('S16-fix-B regressions: F12 instructions, anti-mutation, try/finally, challenge b6, scratch rubrics, quiz balance, AddProductPage, CartContext, Zustand v5 currying, and Lab F12 fixes', async () => {
  const phase12 = await loadPhase(12);

  // 1. Exact error messages & output format in instructions
  const f12m7ex2 = phase12.submodules[6].exercises!.find((e) => e.id === 'f12-m7-ex2')!;
  for (const msg of [
    '"Format SKU harus ABC-01"',
    '"Nama minimal 3 huruf"',
    '"Harga harus lebih dari 0"',
    '"Stok tidak boleh negatif"',
  ]) {
    assert.ok(f12m7ex2.instruction.includes(msg), `f12-m7-ex2 instruction must include ${msg}`);
  }
  const f12m6ex2 = phase12.submodules[5].exercises!.find((e) => e.id === 'f12-m6-ex2')!;
  const f12m6ex3 = phase12.submodules[5].exercises!.find((e) => e.id === 'f12-m6-ex3')!;
  assert.ok(f12m6ex2.instruction.includes("'BLOCKED'"), 'f12-m6-ex2 instruction must specify BLOCKED');
  assert.ok(
    f12m6ex3.instruction.includes("'ERROR:' + err.message"),
    "f12-m6-ex3 instruction must specify 'ERROR:' + err.message"
  );

  // 2. Anti-mutation checks on f12-m3-ex1, f12-m3-ex2, f12-m4-ex2
  const f12m3ex1 = phase12.submodules[2].exercises!.find((e) => e.id === 'f12-m3-ex1')!;
  const m3ex1Mutated = f12m3ex1.starterCode
    .replace(
      "case 'ADD_ITEM':\n      // TODO: tambah baru atau naikkan qty sampai maxStock\n      return state;",
      `case 'ADD_ITEM': {
        const arr = state as CartItem[];
        const found = arr.find((i) => i.sku === action.sku);
        if (found) {
          if (found.qty < found.maxStock) found.qty += 1;
          return arr;
        }
        arr.push({ sku: action.sku, price: action.price, qty: 1, maxStock: action.maxStock });
        return arr;
      }`
    )
    .replace(
      "case 'CLEAR_CART':\n      // TODO: kembalikan array kosong\n      return state;",
      "case 'CLEAR_CART': (state as CartItem[]).length = 0; return state;"
    );
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m3ex1Mutated, { stripTypeScript: true }), f12m3ex1.expectedOutput).passed,
    false,
    'f12-m3-ex1 must reject direct push/qty/length mutation'
  );

  const f12m3ex2 = phase12.submodules[2].exercises!.find((e) => e.id === 'f12-m3-ex2')!;
  const m3ex2Mutated = f12m3ex2.solution.replace(
    'i.sku === action.sku ? { ...i, qty: Math.min(action.qty, i.maxStock) } : i',
    'i.sku === action.sku ? (((i as { qty: number }).qty = Math.min(action.qty, i.maxStock)), i) : i'
  );
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m3ex2Mutated, { stripTypeScript: true }), f12m3ex2.expectedOutput).passed,
    false,
    'f12-m3-ex2 must reject in-place qty mutation'
  );

  const f12m4ex2 = phase12.submodules[3].exercises!.find((e) => e.id === 'f12-m4-ex2')!;
  const m4ex2Mutated = f12m4ex2.solution.replace(
    'state = { ...state, ...updater(state) };',
    'Object.assign(state, updater(state));'
  );
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m4ex2Mutated, { stripTypeScript: true }), f12m4ex2.expectedOutput).passed,
    false,
    'f12-m4-ex2 must reject Object.assign in-place state mutation'
  );

  // 3. Anti-false-pass on f12-m6-ex2 without try/finally
  const m6ex2NoFinally = f12m6ex2.solution.replace(
    `try {
      sentCount++;
      await sendOrder();
      return 'OK';
    } finally {
      isSubmitting = false;
    }`,
    `sentCount++;
    await sendOrder();
    isSubmitting = false;
    return 'OK';`
  );
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m6ex2NoFinally, { stripTypeScript: true }), f12m6ex2.expectedOutput).passed,
    false,
    'f12-m6-ex2 must fail when lock is not released inside finally'
  );

  // 4. Challenge PosAdvancedFlow.tsx line 6 (b6) does not leak </Suspense>
  const challengeText = phase12.challenge.lines
    .map((l) => l.parts.map((p) => (p.type === 'text' ? p.value : '')).join(''))
    .join('\n');
  assert.equal(challengeText.includes('</Suspense>'), false, 'F12 challenge line 6 must not leak </Suspense>');

  // 5. Scratch mission F12 rubrics: r1, r2, r6, r8
  const r1 = phase12.scratchMission.rules.find((r) => r.id === 'r1')!;
  const r2 = phase12.scratchMission.rules.find((r) => r.id === 'r2')!;
  const r6 = phase12.scratchMission.rules.find((r) => r.id === 'r6')!;
  const r8 = phase12.scratchMission.rules.find((r) => r.id === 'r8')!;

  assert.equal(evaluateScratchRule('useeffect(() => { const c = new abortcontroller(); return () => c.abort(); }, []);', r1), true);
  assert.equal(evaluateScratchRule('useeffect(() => { const c = new abortcontroller(); return (): void => { c.abort(); }; }, []);', r1), true);
  assert.equal(evaluateScratchRule('useeffect(() => { const c = new abortcontroller(); return function () { c.abort(); }; }, []);', r1), true);
  assert.equal(evaluateScratchRule('useeffect(() => { const c = new abortcontroller(); return c.abort(); }, []);', r1), false);

  assert.equal(evaluateScratchRule('const [s, dispatch] = usereducer(r, []); switch(a.type) { case "x": return s; }', r2), true);
  assert.equal(evaluateScratchRule('const [s, dispatch] = usereducer(r, []); switch (a.type) { case "x": return s; }', r2), true);

  assert.equal(evaluateScratchRule('const user = "budi";', r6), false);
  assert.equal(evaluateScratchRule('const user = { name: "budi" };', r6), false);
  assert.equal(evaluateScratchRule('function user() { return "budi"; }', r6), false);
  assert.equal(evaluateScratchRule('function usecatalog(q: string) { return q; }', r6), true);
  assert.equal(evaluateScratchRule('const usecatalog = (q: string) => ({ q });', r6), true);
  assert.equal(evaluateScratchRule('const ctx = createcontext(null);', r6), true);
  assert.equal(evaluateScratchRule('const val = usecontext(ctx);', r6), true);

  assert.equal(evaluateScratchRule('type payload = record<string, any>;', r8), false);
  assert.equal(evaluateScratchRule('type payload = record<string,any>;', r8), false);
  assert.equal(evaluateScratchRule('type payload = any[];', r8), false);
  assert.equal(evaluateScratchRule('type payload = array<any>;', r8), false);
  assert.equal(evaluateScratchRule('interface product { name: string; }', r8), true);

  // 6. Quiz F12 length balance (A-D exact 2/3/3/2, neither longest nor shortest biased)
  const qCounts = [0, 0, 0, 0];
  let qLongest = 0;
  let qShortest = 0;
  for (const q of phase12.quiz) {
    qCounts[q.correctIndex]++;
    const cLen = q.options[q.correctIndex].length;
    const otherLens = q.options.filter((_, i) => i !== q.correctIndex).map((o) => o.length);
    if (cLen > Math.max(...otherLens)) qLongest++;
    if (cLen < Math.min(...otherLens)) qShortest++;
  }
  assert.deepEqual(qCounts, [2, 3, 3, 2]);
  assert.ok(qLongest <= 4, `F12 quiz correct answer strictly longest in ${qLongest}/10 (must be <= 4)`);
  assert.ok(qShortest <= 4, `F12 quiz correct answer strictly shortest in ${qShortest}/10 (must be <= 4)`);

  // 7. Dissected code checks (f12-m3, f12-m4 Zustand v5 currying, f12-m7 AddProductForm)
  const m3Code = phase12.submodules[2].dissectedCode.lines.map((l) => l.code).join('\n');
  assert.ok(m3Code.includes('if (action.maxStock <= 0) return state;'));
  assert.ok(m3Code.includes('const nextQty = Math.min(action.qty, target.maxStock);'));
  assert.ok(m3Code.includes('if (nextQty <= 0)'));

  const m4Code = phase12.submodules[3].dissectedCode.lines.map((l) => l.code).join('\n');
  assert.ok(m4Code.includes('create<PosStore>()((set) =>'), 'f12-m4 must use Zustand v5 currying syntax');

  const m7Code = phase12.submodules[6].dissectedCode.lines.map((l) => l.code).join('\n');
  for (const token of ['Number.isNaN', 'required:', 'validate:', 'try {', '} catch (err: unknown) {']) {
    assert.ok(m7Code.includes(token), `f12-m7 dissectedCode must include ${token}`);
  }

  // 8. Lab F12 checks
  const lab1 = HANDS_ON_LABS[12]!.steps.find((s) => s.id === 'f12-lab-1')!;
  const lab2 = HANDS_ON_LABS[12]!.steps.find((s) => s.id === 'f12-lab-2')!;
  const lab3 = HANDS_ON_LABS[12]!.steps.find((s) => s.id === 'f12-lab-3')!;
  const lab4 = HANDS_ON_LABS[12]!.steps.find((s) => s.id === 'f12-lab-4')!;

  const lab1Cmds = (lab1.terminalBlocks ?? []).map((b) => b.command).join('\n');
  assert.equal(lab1Cmds.includes('zustand@5'), false, 'f12-lab-1 must not install unused zustand@5');
  assert.ok(
    (lab1.fileSnippets ?? []).some(
      (s) =>
        s.filePath.includes('package.json') &&
        s.code.includes('"api": "json-server --watch db.json --port 4000"')
    ),
    'f12-lab-1 must include dedicated package.json scripts snippet with api script'
  );

  const cashierCode = lab3.fileSnippets!.find((s) => s.filePath.endsWith('CashierPage.tsx'))!.code;
  assert.ok(cashierCode.includes('disabled={product.stock <= 0}'));

  const addProductCode = lab3.fileSnippets!.find((s) => s.filePath.endsWith('AddProductPage.tsx'))!.code;
  for (const token of ['Number.isNaN', 'required:', 'validate:', 'try {', '} catch (err: unknown) {']) {
    assert.ok(addProductCode.includes(token), `AddProductPage.tsx must include ${token}`);
  }

  // Execute extracted cartReducer from CartContext.tsx to verify zero-stock guard & no ghost qty: 0
  const cartCtxCode = lab2.fileSnippets!.find((s) => s.filePath.endsWith('CartContext.tsx'))!.code;
  const reducerStart = cartCtxCode.indexOf('export type CartAction =');
  const reducerEnd = cartCtxCode.indexOf('interface CartContextValue');
  assert.ok(reducerStart >= 0 && reducerEnd > reducerStart);
  const reducerSlice = cartCtxCode.slice(reducerStart, reducerEnd);
  const reducerTestProgram = `
    interface Product { readonly id: number; readonly sku: string; readonly name: string; readonly price: number; readonly stock: number; }
    interface CartItem { readonly id: number; readonly sku: string; readonly name: string; readonly unitPrice: number; readonly qty: number; readonly maxStock: number; }
    ${reducerSlice}
    const zeroStock = cartReducer([], { type: 'ADD_ITEM', product: { id: 9, sku: 'HAB-01', name: 'Habis', price: 10000, stock: 0 } });
    const withZeroMax: readonly CartItem[] = [{ id: 1, sku: 'KPI-01', name: 'Kopi', unitPrice: 45000, qty: 1, maxStock: 0 }];
    const afterClampZero = cartReducer(withZeroMax, { type: 'UPDATE_QTY', sku: 'KPI-01', qty: 5 });
    const afterZeroQty = cartReducer([{ id: 2, sku: 'TEH-01', name: 'Teh', unitPrice: 22000, qty: 2, maxStock: 5 }], { type: 'UPDATE_QTY', sku: 'TEH-01', qty: 0 });
    console.log('zeroStockLen:' + zeroStock.length);
    console.log('clampZeroLen:' + afterClampZero.length);
    console.log('zeroQtyLen:' + afterZeroQty.length);
  `;
  const reducerLogs = await executeInTestVmAsync(reducerTestProgram, { stripTypeScript: true });
  const reducerCmp = compareExpectedOutput(reducerLogs, [
    'zeroStockLen:0',
    'clampZeroLen:0',
    'zeroQtyLen:0',
  ]);
  assert.equal(reducerCmp.passed, true, `CartContext cartReducer regression failed: ${reducerCmp.mismatchSummary ?? ''}`);

  // lab 4 macOS / Linux alternativeTrack
  assert.ok(lab4.alternativeTrack, 'f12-lab-4 must provide alternativeTrack');
  assert.equal(lab4.alternativeTrack!.secondaryLabel, 'macOS / Linux');
  const lab4AltCmds = lab4.alternativeTrack!.secondaryTerminalBlocks.map((b) => b.command).join('\n');
  assert.ok(lab4AltCmds.includes('npx tsc --noEmit'));
  assert.ok(lab4AltCmds.includes('npm run api'));
  assert.ok(lab4AltCmds.includes('npm run dev'));
});

test('F13 (S17) meets Definition of Done: 6 submodules, 18 runnable TS exercises, isolated simulator, zero F14+ leaks, in-memory CRUD lab with PS 5.1 safety + macOS/Linux track, challenge, scratch mission, and 10 balanced quiz questions', async () => {
  const fs = await import('node:fs');
  const phase13 = await loadPhase(13);
  const meta13 = PHASE_META.find((m) => m.id === 13)!;

  assert.equal(phase13.status, 'ready');
  assert.equal(meta13.edition, 'new');
  assert.equal(phase13.blockId, 'D');
  assert.equal(phase13.simulatorId, 'rest-api');
  assert.equal(meta13.hasSimulator, true);
  assert.equal(phase13.submodules.length, 6);
  assert.equal(phase13.handsOnLab.steps.length, 4);
  assert.equal(phase13.quiz.length, 10);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[13]);
  assert.ok(HANDS_ON_LABS[13]);

  // Simulator hanya terpasang pada 13.5 (f13-m5)
  for (let i = 0; i < phase13.submodules.length; i++) {
    assert.equal(
      Boolean(phase13.submodules[i].includeSimulator),
      phase13.submodules[i].id === 'f13-m5',
      `Only f13-m5 should include simulator, got mismatch on ${phase13.submodules[i].id}`
    );
  }

  // Isolasi simulator di Phase4RestApiSimulator & PhaseSimulatorHost
  const simRaw = fs.readFileSync('src/components/simulators/Phase4RestApiSimulator.tsx', 'utf8');
  const hostRaw = fs.readFileSync('src/components/simulators/PhaseSimulatorHost.tsx', 'utf8');
  assert.ok(simRaw.includes('expressInMemoryOnly'), 'Phase4RestApiSimulator must support expressInMemoryOnly');
  assert.ok(
    hostRaw.includes('expressInMemoryOnly={phaseId === 13}'),
    'PhaseSimulatorHost must pass expressInMemoryOnly={phaseId === 13}'
  );

  // Ekstrak blok EXPRESS_IN_MEMORY_SCENARIOS dan pastikan bebas F14+
  const exprStart = simRaw.indexOf('const EXPRESS_IN_MEMORY_SCENARIOS');
  const exprEnd = simRaw.indexOf('const API_SCENARIOS');
  assert.ok(exprStart >= 0 && exprEnd > exprStart);
  const exprSimText = simRaw.slice(exprStart, exprEnd);

  const forbiddenF14Plus = [
    /\bPostgreSQL\b/i,
    /\bPostgres\b/i,
    /\bpg\b/,
    /CREATE\s+TABLE/i,
    /SELECT\s+.+\s+FROM/i,
    /\bSQL\b/,
    /\bZod\b/,
    /\bRepository\b/i,
    /\bCLIENT_ORIGIN\b/,
    /\bcors\b/i,
    /Vite\s+proxy/i,
    /\bIdempotency-Key\b/i,
    /\bJWT\b/,
    /\bBearer\b/,
    /\bbcrypt\b/i,
    /\bArgon2\b/i,
    /\bRBAC\b/,
    /\brequireAuth\b/,
    /\brequireRole\b/,
    /\bHttpOnly\b/i,
    /\bOAuth\b/i,
    /\bQRIS\b/i,
    /\bWebhook\b/i,
    /\bHMAC\b/i,
    /\bDocker\b/i,
    /TanStack\s+Query/i,
  ];

  for (const pattern of forbiddenF14Plus) {
    assert.equal(
      pattern.test(exprSimText),
      false,
      `EXPRESS_IN_MEMORY_SCENARIOS must not leak ${pattern}`
    );
  }

  const archText = JSON.stringify(PHASE_ARCHITECTURE_GUIDES[13]);
  for (const pattern of forbiddenF14Plus) {
    assert.equal(pattern.test(archText), false, `F13 architecture guide must not leak ${pattern}`);
  }

  // Validasi 6 sub-modul, beginnerGuide, progresi internal, dan 18 latihan TS runnable
  let f13ExerciseCount = 0;
  for (let i = 0; i < phase13.submodules.length; i++) {
    const sub = phase13.submodules[i];
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for F13 submodule ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `F13 ${sub.id} glossary should have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `F13 ${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `F13 ${sub.id} must have >= 3 exercises`);

    const guideText = JSON.stringify(guide);
    for (const pattern of forbiddenF14Plus) {
      assert.equal(pattern.test(guideText), false, `F13 guide ${sub.id} must not leak ${pattern}`);
    }

    const subText = [
      sub.title,
      sub.summary,
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
    ].join('\n');
    for (const pattern of forbiddenF14Plus) {
      assert.equal(pattern.test(subText), false, `F13 ${sub.id} must not leak ${pattern}`);
    }

    // Progresi internal ketat
    if (i <= 1) {
      const codeOnly = sub.dissectedCode.lines.map((l) => l.code).join('\n');
      assert.equal(/node:http/.test(codeOnly), false, `F13 ${sub.id} dissectedCode must not use node:http yet`);
      assert.equal(/\bexpress\b/i.test(codeOnly), false, `F13 ${sub.id} dissectedCode must not use express yet`);
    }
    if (i === 2) {
      const codeOnly = sub.dissectedCode.lines.map((l) => l.code).join('\n');
      assert.equal(/\bexpress\b/i.test(codeOnly), false, 'F13 13.3 dissectedCode must not use express');
    }

    const diffs = (sub.exercises ?? []).map((e) => e.difficulty);
    for (let d = 1; d < diffs.length; d++) {
      assert.ok(diffs[d] >= diffs[d - 1], `F13 ${sub.id} difficulties must be non-decreasing: ${JSON.stringify(diffs)}`);
    }

    for (const ex of sub.exercises ?? []) {
      f13ExerciseCount++;
      assert.equal(ex.language, 'typescript', `F13 ${ex.id} must declare language: 'typescript'`);

      const solOnly = stripCommentsForRubric(ex.solution);
      if (i <= 1) {
        assert.equal(/node:http/.test(solOnly), false, `F13 ${ex.id} must not use node:http`);
        assert.equal(/\bexpress\b/i.test(solOnly), false, `F13 ${ex.id} must not use express`);
      }
      if (i === 2) {
        assert.equal(/\bexpress\b/i.test(solOnly), false, `F13 ${ex.id} must not use express`);
      }

      assert.equal(/:\s*any\b|\bas\s+any\b|<any>|,\s*any>|\bany\[\]|array<any>/i.test(solOnly), false, `F13 ${ex.id} must not use any`);
      for (const pattern of forbiddenF14Plus) {
        assert.equal(pattern.test(solOnly), false, `F13 ${ex.id} must not leak ${pattern}`);
      }

      const solLogs = await executeInTestVmAsync(ex.solution, { stripTypeScript: true });
      const solCmp = compareExpectedOutput(solLogs, ex.expectedOutput);
      assert.equal(solCmp.passed, true, `F13 ${ex.id} solution mismatch: ${solCmp.mismatchSummary ?? 'unknown'}`);

      const startLogs = await executeInTestVmAsync(ex.starterCode, { stripTypeScript: true });
      assert.equal(
        compareExpectedOutput(startLogs, ex.expectedOutput).passed,
        false,
        `F13 ${ex.id} starterCode must not pass`
      );
    }
  }
  assert.equal(f13ExerciseCount, 18);

  // Uji anti-false-pass & anti-mutasi F13
  const f13m2ex3 = phase13.submodules[1].exercises!.find((e) => e.id === 'f13-m2-ex3')!;
  const m2ex3Tampered = f13m2ex3.solution.replace(
    'total += product.price * item.qty;',
    'total += (item.unitPrice ?? product.price) * item.qty;'
  );
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m2ex3Tampered, { stripTypeScript: true }), f13m2ex3.expectedOutput).passed,
    false,
    'f13-m2-ex3 must reject trusting client unitPrice'
  );

  const f13m4ex2 = phase13.submodules[3].exercises!.find((e) => e.id === 'f13-m4-ex2')!;
  const m4ex2Mutated = f13m4ex2.solution.replace('let result = products.slice();', 'let result = products;');
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m4ex2Mutated, { stripTypeScript: true }), f13m4ex2.expectedOutput).passed,
    false,
    'f13-m4-ex2 must reject returning original products reference'
  );

  const f13m5ex1 = phase13.submodules[4].exercises!.find((e) => e.id === 'f13-m5-ex1')!;
  const m5ex1LoopAll = f13m5ex1.starterCode.replace(
    '// TODO: implementasikan dispatch(index) yang berhenti saat res.sent atau next() tidak dipanggil',
    'for (const mw of middlewares) { mw(req, res, () => {}); }'
  );
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m5ex1LoopAll, { stripTypeScript: true }), f13m5ex1.expectedOutput).passed,
    false,
    'f13-m5-ex1 must reject running middleware after response is already sent'
  );

  const f13m5ex3 = phase13.submodules[4].exercises!.find((e) => e.id === 'f13-m5-ex3')!;
  const m5ex3NoSkip = f13m5ex3.solution.replace(
    'if (err) {',
    'if (err) { dispatch(index + 1);'
  );
  assert.notEqual(m5ex3NoSkip, f13m5ex3.solution, 'mutation must actually alter solution');
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m5ex3NoSkip, { stripTypeScript: true }), f13m5ex3.expectedOutput).passed,
    false,
    'f13-m5-ex3 must stop normal middleware chain after next(err)'
  );

  // Challenge validation: ordered b1..b6 & sufficient widthCh
  const blankOrder = phase13.challenge.lines.flatMap((l) =>
    l.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
  );
  assert.deepEqual(blankOrder, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);
  for (const blank of Object.values(phase13.challenge.blanks)) {
    const minNeeded = Math.max(blank.placeholder.length, blank.acceptedAnswers[0].length) + 2;
    assert.ok(
      (blank.widthCh ?? 0) >= minNeeded,
      `F13 blank ${blank.id} widthCh (${blank.widthCh}) should be >= ${minNeeded}`
    );
  }

  // Scratch mission validation: runnableInSandbox === false, 8 rules, starter 0/8, solution raw/stripped 8/8, comment-only 0/8, full any ban
  assert.equal(phase13.scratchMission.runnableInSandbox, false);
  const starterStripped = stripCommentsForRubric(
    phase13.scratchMission.starterCode,
    phase13.scratchMission.fileName
  ).toLowerCase();
  const solutionRaw = phase13.scratchMission.solutionCode.toLowerCase();
  const solutionStripped = stripCommentsForRubric(
    phase13.scratchMission.solutionCode,
    phase13.scratchMission.fileName
  ).toLowerCase();
  assert.equal(phase13.scratchMission.rules.length, 8);
  for (const rule of phase13.scratchMission.rules) {
    assert.equal(evaluateScratchRule(starterStripped, rule), false, `F13 scratch starter must fail ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionRaw, rule), true, `F13 scratch solution raw must pass ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionStripped, rule), true, `F13 scratch solution stripped must pass ${rule.id}`);
  }
  const f13CommentOnly = stripCommentsForRubric(
    "// express.json() (req, res, next) => { next(); } '/api/products' '/api/products/:sku' req.params status(404) .post( status(400) status(409) status(201) .patch( .delete( status(204) /preview .find( app.use((err, _req, res, _next) => { res.status(500); }); interface Product {}",
    phase13.scratchMission.fileName
  ).toLowerCase();
  for (const rule of phase13.scratchMission.rules) {
    assert.equal(evaluateScratchRule(f13CommentOnly, rule), false, `F13 comment-only must fail ${rule.id}`);
  }
  const f13R3 = phase13.scratchMission.rules.find((r) => r.id === 'r3')!;
  const f13R8 = phase13.scratchMission.rules.find((r) => r.id === 'r8')!;
  assert.equal(
    evaluateScratchRule('router.get("/api/products", h); router.get("/:sku", (q, s) => { const k = req.params.sku; s.status(404); });', f13R3),
    true
  );
  assert.equal(evaluateScratchRule('type p = record<string, any>;', f13R8), false);
  assert.equal(evaluateScratchRule('type p = record<string,any>;', f13R8), false);
  assert.equal(evaluateScratchRule('type p = any[];', f13R8), false);
  assert.equal(evaluateScratchRule('type p = array<any>;', f13R8), false);
  for (const pattern of forbiddenF14Plus) {
    assert.equal(pattern.test(phase13.scratchMission.solutionCode), false, `F13 scratch must not leak ${pattern}`);
  }

  // Lab F13 invariants: zero F14+, 0 &&, 0 echo >, 0 curl.exe -d, macOS/Linux alternativeTrack on every step with terminalBlocks
  const labAllText = JSON.stringify(phase13.handsOnLab);
  for (const pattern of forbiddenF14Plus) {
    assert.equal(pattern.test(labAllText), false, `F13 lab must not leak ${pattern}`);
  }
  for (const kw of ['api-produk-tokokarsa', 'curl.exe', 'Invoke-RestMethod', '.http', 'KPI-01', 'TEH-01', 'ROT-01', 'SUS-01']) {
    assert.ok(labAllText.includes(kw), `F13 lab must mention ${kw}`);
  }
  for (const step of phase13.handsOnLab.steps) {
    if ((step.terminalBlocks?.length ?? 0) > 0) {
      assert.ok(step.alternativeTrack, `F13 lab ${step.id} must provide alternativeTrack`);
      assert.equal(step.alternativeTrack!.secondaryLabel, 'macOS / Linux');
      const psCmds = step.terminalBlocks!.map((b) => b.command).join('\n');
      assert.equal(psCmds.includes('&&'), false, `F13 ${step.id} PowerShell commands must not use &&`);
      assert.equal(/echo\s+.*>/i.test(psCmds), false, `F13 ${step.id} must not use echo ... >`);
      assert.equal(/curl\.exe[\s\S]*\s-d\s/i.test(psCmds), false, `F13 ${step.id} must not use curl.exe -d inline`);
    }
    for (const snip of step.fileSnippets ?? []) {
      if (snip.language === 'ts' || snip.language === 'tsx') {
        assert.equal(
          /:\s*any\b|\bas\s+any\b|<any>|,\s*any>|\bany\[\]|array<any>/i.test(stripCommentsForRubric(snip.code, snip.filePath)),
          false,
          `F13 lab ${step.id} (${snip.filePath}) must not use any`
        );
      }
    }
  }

  // Quiz validation: zero F14+ leaks, exact 2/3/3/2, balanced lengths
  const quizCounts = [0, 0, 0, 0];
  let qLongest = 0;
  let qShortest = 0;
  for (const q of phase13.quiz) {
    quizCounts[q.correctIndex]++;
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenF14Plus) {
      assert.equal(pattern.test(qText), false, `F13 quiz ${q.id} must not leak ${pattern}`);
    }
    const cLen = q.options[q.correctIndex].length;
    const otherLens = q.options.filter((_, idx) => idx !== q.correctIndex).map((o) => o.length);
    if (cLen > Math.max(...otherLens)) qLongest++;
    if (cLen < Math.min(...otherLens)) qShortest++;
  }
  assert.deepEqual(quizCounts, [2, 3, 3, 2], `F13 quiz distribution must be 2/3/3/2, got ${JSON.stringify(quizCounts)}`);
  assert.ok(qLongest <= 4, `F13 quiz correct answer strictly longest in ${qLongest}/10 (must be <= 4)`);
  assert.ok(qShortest <= 4, `F13 quiz correct answer strictly shortest in ${qShortest}/10 (must be <= 4)`);
});

test('F14 (S18a + S18b) meets Definition of Done: 9 submodules, 34 runnable SQL exercises, challenge, SQL scratch mission, 4-step lab with 20 reports, 10 balanced quiz questions, and zero F15+/F16+ leaks', async () => {
  const phase14 = await loadPhase(14);
  const meta14 = PHASE_META[14];
  assert.equal(phase14.status, 'ready');
  assert.equal(meta14.status, 'ready');
  assert.equal(meta14.edition, 'new');
  assert.equal(meta14.hasSimulator, false);
  assert.equal(phase14.simulatorId, undefined);
  assert.equal(phase14.blockId, 'D');
  assert.equal(meta14.submoduleCount, 9);
  assert.equal(meta14.labStepCount, 4);
  assert.equal(meta14.quizCount, 10);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[14], 'PHASE_ARCHITECTURE_GUIDES[14] must exist');
  assert.ok(HANDS_ON_LABS[14], 'HANDS_ON_LABS[14] must exist');
  assert.deepEqual(
    phase14.submodules.map((s) => s.id),
    ['f14-m1', 'f14-m2', 'f14-m3', 'f14-m4', 'f14-m5', 'f14-m6', 'f14-m7', 'f14-m8', 'f14-m9']
  );

  // Zero bocoran F15+ dan F16+ di seluruh F14
  const forbiddenF15Plus = [
    // F15+
    /001_init\.sql/i,
    /\bmigrate\.ts\b/i,
    /\bCTE\b/,
    /\bWITH\s+[a-z_][a-z0-9_]*\s+AS\s*\(/i,
    /\bROW_NUMBER\b/i,
    /\bOVER\s*\(/i,
    /\bCREATE\s+VIEW\b/i,
    /\bUPSERT\b/i,
    /\bON\s+CONFLICT\b/i,
    /\bCREATE\s+TRIGGER\b/i,
    /\bpg_trgm\b/i,
    /full-text\s+search/i,
    /\btsvector\b/i,
    /\bCREATE\s+INDEX\b/i,
    /\bB-Tree\b/i,
    /\bEXPLAIN\s+ANALYZE\b/i,
    /\bSeq\s+Scan\b/i,
    /\bN\+1\b/,
    /\bACID\b/,
    /\bBEGIN;/i,
    /\bCOMMIT\b/,
    /\bROLLBACK\b/,
    /\bFOR\s+UPDATE\b/i,
    /\bdeadlock\b/i,
    /\bpg_dump\b/i,
    /\bpg_restore\b/i,
    // F16+
    /pg\.Pool/i,
    /npm\s+install\s+pg\b/i,
    /\bpool\.query\b/i,
    /\$1\b/,
    /\$2\b/,
    /\bDATABASE_URL\b/,
    /\.env\b/,
    /\bPrisma\b/i,
    /\bDrizzle\b/i,
    /\bORM\b/,
    /\bCORS\b/,
    /Vite\s+proxy/i,
    /\bJWT\b/,
    /\bbcrypt\b/i,
    /\bRBAC\b/,
    /\bZod\b/,
    /TanStack\s+Query/i,
    /\bExpress\b/,
  ];

  // Zero bocoran 14.6-14.9 dini pada 14.1-14.5 (jaga progresi S18a)
  const forbiddenEarlyLateF14 = [
    /\bGROUP\s+BY\b/i,
    /\bHAVING\b/i,
    /\bINNER\s+JOIN\b/i,
    /\bLEFT\s+JOIN\b/i,
    /\bJOIN\b/,
    /\bCOUNT\s*\(/i,
    /\bSUM\s*\(/i,
    /\bAVG\s*\(/i,
    /\bERD\b/,
    /\b1:N\b/,
    /\bM:N\b/,
    /Junction\s+Table/i,
    /\border_items\b/i,
    /\bFOREIGN\s+KEY\b/i,
    /\bREFERENCES\b/i,
    /ON\s+DELETE\s+(CASCADE|RESTRICT)/i,
    /\b1NF\b/,
    /\b2NF\b/,
    /\b3NF\b/,
    /\bDenormalisasi\b/i,
    /Snapshot\s+Harga/i,
    /\bCOALESCE\b/i,
  ];

  let totalF14Exercises = 0;

  for (let idx = 0; idx < phase14.submodules.length; idx++) {
    const sub = phase14.submodules[idx];
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for ${sub.id}`);
    assert.ok(guide.glossary.length >= 4, `${sub.id} glossary must have >= 4 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.bullets?.length ?? 0) >= 3, `${sub.id} must have >= 3 bullets`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `${sub.id} must have >= 3 exercises`);

    const subText = [
      sub.title,
      sub.summary,
      sub.windowsPowerShellNote ?? '',
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.table ? JSON.stringify(sub.table) : '',
      sub.dissectedCode.title,
      sub.dissectedCode.caption ?? '',
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.syntaxFocus} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
      JSON.stringify(guide),
    ].join('\n');

    for (const pattern of forbiddenF15Plus) {
      assert.equal(
        pattern.test(subText),
        false,
        `F14 ${sub.id} (incl. guide) must not leak F15+/F16+ term ${pattern}`
      );
    }

    if (idx < 5) {
      for (const pattern of forbiddenEarlyLateF14) {
        assert.equal(
          pattern.test(subText),
          false,
          `F14 ${sub.id} (S18a) must not leak 14.6-14.9 term ${pattern}`
        );
      }
    }

    const diffs = (sub.exercises ?? []).map((e) => e.difficulty);
    for (let d = 1; d < diffs.length; d++) {
      assert.ok(diffs[d] >= diffs[d - 1], `F14 ${sub.id} difficulties must be non-decreasing`);
    }

    for (const ex of sub.exercises ?? []) {
      totalF14Exercises++;
      assert.equal(ex.language, 'javascript', `${ex.id} should run as JS SQL-runner`);
      assert.equal(ex.starterCode.includes('???'), false, `${ex.id} must not use ??? placeholder`);

      const solLogs = await executeInTestVmAsync(ex.solution);
      const solCmp = compareExpectedOutput(solLogs, ex.expectedOutput);
      assert.equal(solCmp.passed, true, `${ex.id} solution failed: ${solCmp.mismatchSummary ?? ''}`);

      const startLogs = await executeInTestVmAsync(ex.starterCode);
      assert.equal(
        compareExpectedOutput(startLogs, ex.expectedOutput).passed,
        false,
        `${ex.id} starterCode must not already pass`
      );
    }
  }
  assert.ok(totalF14Exercises >= 30, `F14 must contain >= 30 SQL exercises, got ${totalF14Exercises}`);
  assert.equal(totalF14Exercises, 34, 'F14 S18a+S18b must contain 34 SQL exercises (18+16)');

  // PowerShell 5.1 safety check pada 14.2
  const m2CommandsText = [
    ...(phase14.submodules[1].table?.rows ?? []).map((r) => r[0]),
    ...phase14.submodules[1].dissectedCode.lines.map((l) => l.code),
  ].join('\n');
  assert.equal(m2CommandsText.includes('&&'), false, '14.2 commands must not use && in PowerShell');
  assert.equal(/\becho\s+[^>]*>/i.test(m2CommandsText), false, '14.2 commands must not use echo ... >');
  assert.ok(m2CommandsText.includes('Get-Service *postgres*'));
  assert.ok(m2CommandsText.includes('5432'));

  // Helper mengganti isi const sql / const query pada latihan untuk uji toleransi & anti-cheat
  const findEx = (subIdx: number, exId: string) =>
    phase14.submodules[subIdx].exercises!.find((e) => e.id === exId)!;

  const replaceTemplateVar = (src: string, varName: string, newSql: string) =>
    src.replace(new RegExp(`const\\s+${varName}\\s*=\\s*\`[\\s\\S]*?\`;`), `const ${varName} = \`${newSql}\`;`);

  const expectPass = async (subIdx: number, exId: string, varName: string, sql: string, label: string) => {
    const ex = findEx(subIdx, exId);
    const code = replaceTemplateVar(ex.starterCode, varName, sql);
    const logs = await executeInTestVmAsync(code);
    const cmp = compareExpectedOutput(logs, ex.expectedOutput);
    assert.equal(cmp.passed, true, `[TOLERANCE] ${exId} (${label}) should pass: ${cmp.mismatchSummary ?? ''}`);
  };

  const expectFail = async (subIdx: number, exId: string, varName: string, sql: string, label: string) => {
    const ex = findEx(subIdx, exId);
    const code = replaceTemplateVar(ex.starterCode, varName, sql);
    const logs = await executeInTestVmAsync(code);
    const cmp = compareExpectedOutput(logs, ex.expectedOutput);
    assert.equal(cmp.passed, false, `[ANTI-CHEAT] ${exId} (${label}) must fail`);
  };

  // Uji toleransi sintaks SQL pemula 14.1-14.9
  await expectPass(0, 'f14-m1-ex1', 'query', '  select   sku , name ,  price\n  from   products  ', 'lowercase no semicolon');
  await expectPass(1, 'f14-m2-ex1', 'sql', "create   user   tokokarsa\npassword 'rahasia_lokal'", 'lowercase without WITH or semicolon');
  await expectPass(2, 'f14-m3-ex1', 'sql', 'create table products (\n id bigint generated always as identity primary key,\n sku text unique not null,\n name text not null,\n price numeric(12, 2) not null,\n stock int not null\n)', 'lowercase NUMERIC(12,2) reordered modifiers');
  await expectPass(3, 'f14-m4-ex2', 'sql', 'select sku, name, price from products where stock > 0 and price <= 35000 order by price', 'reordered AND & implicit ASC no semicolon');
  await expectPass(4, 'f14-m5-ex1', 'sql', "update products set stock = stock + 5, price = 48000 where sku = 'KPI-01'", 'reordered SET no semicolon');
  await expectPass(4, 'f14-m5-ex4', 'sql', 'select sku, name, price\nfrom products\nwhere deleted_at is null\norder by sku', 'lowercase implicit ASC no semicolon');
  await expectPass(5, 'f14-m6-ex1', 'sql', 'select count(*), sum(stock), min(price), max(price) from products', 'lowercase aggregation no alias no semicolon');
  await expectPass(5, 'f14-m6-ex3', 'sql', 'select category, sum(stock) from products where deleted_at is null group by category having sum(stock) >= 20 order by sum(stock) desc', 'HAVING without alias');
  await expectPass(6, 'f14-m7-ex1', 'sql', 'create table products (id bigint generated always as identity primary key, sku text not null unique, price numeric(12, 2) not null, category_id bigint not null, foreign key (category_id) references categories(id))', 'table-level FOREIGN KEY');
  await expectPass(7, 'f14-m8-ex1', 'sql', 'select p.sku, p.name, c.name from products p join categories c on p.category_id = c.id order by p.sku', 'JOIN shorthand & swapped ON');
  await expectPass(7, 'f14-m8-ex3', 'sql', 'select p.sku, p.name from products p left outer join transaction_items ti on p.id = ti.product_id where ti.product_id is null order by p.sku', 'LEFT OUTER JOIN with ti.product_id IS NULL');
  await expectPass(8, 'f14-m9-ex4', 'sql', 'select p.sku, sum(ti.unit_price * ti.qty) from transaction_items ti join products p on ti.product_id = p.id group by p.sku order by p.sku', 'lowercase reversed multiplication');

  // Uji anti-cheat 14.1-14.9
  await expectFail(0, 'f14-m1-ex1', 'query', 'SELECT * FROM products;', 'SELECT * rejected');
  await expectFail(0, 'f14-m1-ex1', 'query', '-- SELECT sku, name, price FROM products;', 'comment-only rejected');
  await expectFail(1, 'f14-m2-ex1', 'sql', "CREATE USER postgres WITH PASSWORD 'rahasia_lokal';", 'superuser postgres rejected');
  await expectFail(2, 'f14-m3-ex1', 'sql', 'CREATE TABLE products (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, sku TEXT NOT NULL UNIQUE, name TEXT NOT NULL, price FLOAT NOT NULL, stock INTEGER NOT NULL);', 'FLOAT rejected in ex1');
  await expectFail(2, 'f14-m3-ex2', 'sql', 'CREATE TABLE store_prices (sku TEXT NOT NULL UNIQUE, price FLOAT NOT NULL, recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW());', 'FLOAT rejected in ex2');
  await expectFail(2, 'f14-m3-ex2', 'sql', 'CREATE TABLE store_prices (sku TEXT NOT NULL UNIQUE, price BIGINT NOT NULL, recorded_at TIMESTAMP NOT NULL DEFAULT NOW());', 'plain TIMESTAMP rejected in ex2');
  await expectFail(3, 'f14-m4-ex3', 'sql', "SELECT sku, name FROM products WHERE name LIKE '%kopi%' ORDER BY sku ASC;", 'case-sensitive LIKE rejected');
  await expectFail(3, 'f14-m4-ex4', 'sql', 'SELECT sku, name, price FROM products ORDER BY price DESC LIMIT 2;', 'missing WHERE stock > 0 rejected');
  await expectFail(3, 'f14-m4-ex4', 'sql', 'SELECT sku, name, price FROM products WHERE stock > 0 ORDER BY price DESC;', 'missing LIMIT 2 rejected');
  await expectFail(4, 'f14-m5-ex1', 'sql', 'UPDATE products SET price = 48000, stock = stock + 5;', 'UPDATE without WHERE rejected');
  await expectFail(4, 'f14-m5-ex2', 'sql', 'DELETE FROM products;', 'DELETE without WHERE rejected');
  await expectFail(4, 'f14-m5-ex3', 'sql', "DELETE FROM products WHERE sku = 'ROT-01';", 'hard DELETE rejected in soft delete exercise');
  await expectFail(4, 'f14-m5-ex4', 'sql', 'SELECT sku, name, price FROM products WHERE deleted_at = NULL ORDER BY sku ASC;', 'deleted_at = NULL rejected');
  await expectFail(5, 'f14-m6-ex3', 'sql', 'SELECT category, SUM(stock) FROM products WHERE deleted_at IS NULL AND SUM(stock) >= 20 GROUP BY category ORDER BY SUM(stock) DESC;', 'WHERE SUM rejected');
  await expectFail(6, 'f14-m7-ex1', 'sql', 'CREATE TABLE products (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, sku TEXT NOT NULL UNIQUE, price BIGINT NOT NULL, category_id BIGINT NOT NULL);', 'missing REFERENCES rejected');
  await expectFail(6, 'f14-m7-ex2', 'sql', 'CREATE TABLE transaction_items (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, transaction_id BIGINT NOT NULL REFERENCES transactions(id) ON DELETE CASCADE, product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE, qty INTEGER NOT NULL CHECK (qty > 0), unit_price FLOAT NOT NULL CHECK (unit_price >= 0));', 'FLOAT & wrong ON DELETE rejected');
  await expectFail(7, 'f14-m8-ex3', 'sql', 'SELECT p.sku, p.name FROM products p INNER JOIN transaction_items ti ON ti.product_id = p.id WHERE ti.id IS NULL ORDER BY p.sku ASC;', 'INNER JOIN dead stock rejected');
  await expectFail(7, 'f14-m8-ex4', 'sql', 'SELECT p.sku, COALESCE(SUM(ti.qty), 0), COALESCE(SUM(ti.qty * p.price), 0) FROM products p LEFT JOIN transaction_items ti ON ti.product_id = p.id GROUP BY p.id, p.sku ORDER BY p.sku ASC;', 'p.price rejected in revenue report');
  await expectFail(8, 'f14-m9-ex4', 'sql', 'SELECT p.sku, SUM(ti.qty * p.price) FROM transaction_items ti INNER JOIN products p ON p.id = ti.product_id GROUP BY p.sku ORDER BY p.sku ASC;', 'p.price rejected in historical audit');

  // Challenge validation: ordered b1..b6, sufficient widthCh, no answer leaked on same line
  const blankOrder = phase14.challenge.lines.flatMap((l) =>
    l.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
  );
  assert.deepEqual(blankOrder, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);
  for (const blank of Object.values(phase14.challenge.blanks)) {
    const minNeeded = Math.max(blank.placeholder.length, blank.acceptedAnswers[0].length) + 2;
    assert.ok(
      (blank.widthCh ?? 0) >= minNeeded,
      `F14 blank ${blank.id} widthCh (${blank.widthCh}) should be >= ${minNeeded}`
    );
  }
  for (const line of phase14.challenge.lines) {
    const textOnly = line.parts
      .filter((p) => p.type === 'text')
      .map((p) => p.value)
      .join(' ')
      .toLowerCase();
    for (const part of line.parts) {
      if (part.type === 'blank') {
        const primaryAnswer = phase14.challenge.blanks[part.blankId].acceptedAnswers[0].toLowerCase();
        assert.equal(
          textOnly.includes(primaryAnswer),
          false,
          `F14 challenge line ${line.lineNumber} must not leak answer "${primaryAnswer}"`
        );
      }
    }
  }

  // Scratch mission validation (.sql): runnableInSandbox === false, 8 rules, anti-comment -- & /* */, block FLOAT/REAL/DOUBLE
  assert.equal(phase14.scratchMission.fileName, 'tokokarsa_schema_reports.sql');
  assert.equal(phase14.scratchMission.runnableInSandbox, false);
  const starterStripped = stripCommentsForRubric(
    phase14.scratchMission.starterCode,
    phase14.scratchMission.fileName
  ).toLowerCase();
  const solutionRaw = phase14.scratchMission.solutionCode.toLowerCase();
  const solutionStripped = stripCommentsForRubric(
    phase14.scratchMission.solutionCode,
    phase14.scratchMission.fileName
  ).toLowerCase();
  assert.equal(phase14.scratchMission.rules.length, 8);
  for (const rule of phase14.scratchMission.rules) {
    assert.equal(evaluateScratchRule(starterStripped, rule), false, `F14 scratch starter must fail ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionRaw, rule), true, `F14 scratch solution raw must pass ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionStripped, rule), true, `F14 scratch solution stripped must pass ${rule.id}`);
  }
  const f14CommentOnly = stripCommentsForRubric(
    `-- CREATE TABLE categories (id BIGINT PRIMARY KEY); CREATE TABLE products (id BIGINT PRIMARY KEY, price BIGINT, created_at TIMESTAMPTZ NOT NULL UNIQUE CHECK (price >= 0) CHECK (qty > 0));
/* CREATE TABLE transactions (invoice_number TEXT); CREATE TABLE transaction_items (unit_price BIGINT REFERENCES products(id) ON DELETE RESTRICT);
   INSERT INTO products VALUES ('KPI-01','TEH-01','ROT-01','SUS-01');
   SELECT * FROM products p INNER JOIN transaction_items ti ON ti.product_id = p.id LEFT JOIN categories c ON c.id = p.category_id WHERE ti.id IS NULL GROUP BY p.id HAVING SUM(ti.qty) > 0 COALESCE(SUM(ti.qty), 0); */`,
    phase14.scratchMission.fileName
  ).toLowerCase();
  for (const rule of phase14.scratchMission.rules) {
    assert.equal(evaluateScratchRule(f14CommentOnly, rule), false, `F14 comment-only must fail ${rule.id}`);
  }
  const f14R2 = phase14.scratchMission.rules.find((r) => r.id === 'r2')!;
  const f14R5 = phase14.scratchMission.rules.find((r) => r.id === 'r5')!;
  assert.equal(evaluateScratchRule('create table p (price float not null, created_at timestamptz);', f14R2), false);
  assert.equal(evaluateScratchRule('create table p (price real not null, created_at timestamptz);', f14R2), false);
  assert.equal(evaluateScratchRule('create table p (price double precision not null, created_at timestamptz);', f14R2), false);
  assert.equal(evaluateScratchRule('create table p (price numeric(12, 2) not null, created_at timestamptz);', f14R2), true);
  assert.equal(evaluateScratchRule('create table transactions (invoice_no text); create table transaction_items (unit_price_at_sale bigint);', f14R5), false);
  for (const pattern of forbiddenF15Plus) {
    assert.equal(pattern.test(phase14.scratchMission.solutionCode), false, `F14 scratch must not leak ${pattern}`);
  }

  // Architecture guide & Lab F14 invariants
  const archText = JSON.stringify(PHASE_ARCHITECTURE_GUIDES[14]);
  for (const pattern of forbiddenF15Plus) {
    assert.equal(pattern.test(archText), false, `F14 architecture guide must not leak ${pattern}`);
  }

  const lab14 = phase14.handsOnLab;
  assert.equal(lab14.steps.length, 4);
  const labAllText = JSON.stringify(lab14);
  for (const pattern of forbiddenF15Plus) {
    assert.equal(pattern.test(labAllText), false, `F14 lab must not leak ${pattern}`);
  }
  for (const kw of ['database-tokokarsa', 'schema.sql', 'seed.sql', 'reports.sql', 'KPI-01', 'TEH-01', 'ROT-01', 'SUS-01', 'C:\\\\Program Files\\\\PostgreSQL\\\\16\\\\bin']) {
    assert.ok(labAllText.includes(kw), `F14 lab must mention ${kw}`);
  }
  const reportMatches = labAllText.match(/-- Laporan (?:0[1-9]|1[0-9]|20):/g) ?? [];
  assert.equal(new Set(reportMatches).size, 20, `F14 lab reports.sql must contain 20 numbered reports, found ${new Set(reportMatches).size}`);

  for (const step of lab14.steps) {
    if ((step.terminalBlocks?.length ?? 0) > 0) {
      assert.ok(step.alternativeTrack, `F14 lab ${step.id} must provide alternativeTrack`);
      assert.equal(step.alternativeTrack!.secondaryLabel, 'macOS / Linux');
      const psCmds = step.terminalBlocks!.map((b) => b.command).join('\n');
      assert.equal(psCmds.includes('&&'), false, `F14 ${step.id} PowerShell commands must not use &&`);
      assert.equal(/echo\s+.*>/i.test(psCmds), false, `F14 ${step.id} must not use echo ... >`);
    }
  }

  // Quiz validation: 10 questions, zero F15+/F16+ leaks, exact 2/3/3/2, balanced lengths
  assert.equal(phase14.quiz.length, 10);
  const quizCounts = [0, 0, 0, 0];
  let qLongest = 0;
  let qShortest = 0;
  for (const q of phase14.quiz) {
    quizCounts[q.correctIndex]++;
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenF15Plus) {
      assert.equal(pattern.test(qText), false, `F14 quiz ${q.id} must not leak ${pattern}`);
    }
    const cLen = q.options[q.correctIndex].length;
    const otherLens = q.options.filter((_, idx) => idx !== q.correctIndex).map((o) => o.length);
    if (cLen > Math.max(...otherLens)) qLongest++;
    if (cLen < Math.min(...otherLens)) qShortest++;
  }
  assert.deepEqual(quizCounts, [2, 3, 3, 2], `F14 quiz distribution must be 2/3/3/2, got ${JSON.stringify(quizCounts)}`);
  assert.ok(qLongest <= 4, `F14 quiz correct answer strictly longest in ${qLongest}/10 (must be <= 4)`);
  assert.ok(qShortest <= 4, `F14 quiz correct answer strictly shortest in ${qShortest}/10 (must be <= 4)`);
});

test('F15 (S19) meets Definition of Done: 7 submodules, 21 runnable SQL/CLI exercises, synced ACID simulator, challenge, SQL scratch mission, 4-step lab with pg_dump -f safety, 10 balanced quiz questions, and zero F16+ leaks', async () => {
  const phase15 = await loadPhase(15);
  const meta15 = PHASE_META[15];
  assert.equal(phase15.status, 'ready');
  assert.equal(meta15.status, 'ready');
  assert.equal(meta15.edition, 'new');
  assert.equal(meta15.hasSimulator, true);
  assert.equal(meta15.simulatorId, 'postgres-acid');
  assert.equal(phase15.simulatorId, 'postgres-acid');
  assert.equal(phase15.blockId, 'D');
  assert.equal(meta15.submoduleCount, 7);
  assert.equal(meta15.labStepCount, 4);
  assert.equal(meta15.quizCount, 10);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[15], 'PHASE_ARCHITECTURE_GUIDES[15] must exist');
  assert.ok(HANDS_ON_LABS[15], 'HANDS_ON_LABS[15] must exist');
  assert.deepEqual(
    phase15.submodules.map((s) => s.id),
    ['f15-m1', 'f15-m2', 'f15-m3', 'f15-m4', 'f15-m5', 'f15-m6', 'f15-m7']
  );

  // Simulator aktif hanya di 15.6 (f15-m6)
  for (const sub of phase15.submodules) {
    assert.equal(
      Boolean(sub.includeSimulator),
      sub.id === 'f15-m6',
      `includeSimulator should only be true on f15-m6 (got ${sub.includeSimulator} on ${sub.id})`
    );
  }

  // Simulator file synced with F14-F15 schema & zero legacy/F16+ terms
  const simPath = path.resolve(process.cwd(), 'src/components/simulators/Phase5PostgresAcidSimulator.tsx');
  const simSrc = fs.readFileSync(simPath, 'utf8');
  for (const required of ['KPI-01', 'ROT-01', 'transaction_items', 'unit_price', 'FOR UPDATE']) {
    assert.ok(simSrc.includes(required), `Simulator must reference ${required}`);
  }
  for (const legacy of ['sale_items', 'unit_price_at_sale', 'KP-01', 'SO-02', 'RS-03', 'Roti Sourdough', '201 Created', '409 Conflict']) {
    assert.equal(simSrc.includes(legacy), false, `Simulator must not contain legacy/HTTP term ${legacy}`);
  }

  // Zero bocoran F16+ dan nama tabel/SKU lama di seluruh F15
  const forbiddenF16Plus = [
    /pg\.Pool/i,
    /\bpool\.query\b/i,
    /\bpool\.connect\b/i,
    /\bclient\.release\b/i,
    /\bnew\s+Pool\s*\(/i,
    /npm\s+install\s+pg\b/i,
    /\bdotenv\b/i,
    /\bDATABASE_URL\b/,
    /\.env\b/,
    /\bVITE_/,
    /\$[1-4]\b/,
    /\bExpress\b/,
    /\bapp\.(get|post|put|delete)\s*\(/i,
    /\bCORS\b/,
    /Vite\s+proxy/i,
    /\bReact\b/,
    /\bJWT\b/,
    /\bbcrypt\b/i,
    /\bArgon2\b/i,
    /\bRBAC\b/,
    /\bIDOR\b/,
    /\bOWASP\b/,
    /\bPrisma\b/i,
    /\bDrizzle\b/i,
    /\bORM\b/,
    /\bZod\b/,
    /TanStack\s+Query/i,
    /multi-stage/i,
    /CI\/CD/i,
    /GitHub\s+Actions/i,
    /\bmigrate\.ts\b/i,
    /\bcheckoutService\.ts\b/i,
    /\border_items\b/i,
    /\bsale_items\b/i,
    /\bunit_price_at_sale\b/i,
    /\bKOPI-001\b/,
    /\bMATC-002\b/,
    /\bCROI-003\b/,
    /\bTEHM-004\b/,
    /\bKP-01\b/,
    /\bSO-02\b/,
    /\bRS-03\b/,
    /Roti\s+Sourdough/i,
  ];

  // Cek no pg_dump > redirection across F15 prose/commands
  const checkNoBadPgDumpRedir = (text: string, label: string) => {
    const lines = text.split('\n');
    for (const line of lines) {
      if (/\bpg_dump(?:\.exe)?\b/i.test(line) && /\s>\s*\S+/.test(line)) {
        const isWarning = /DILARANG|JANGAN|jangan|dilarang|tidak\s+boleh|tanpa\s+memakai|tanpa\s+melewati|rusak\s+saat\s+di-restore|Selalu\s+pakai\s+flag\s+resmi/i.test(line);
        assert.equal(isWarning, true, `${label} must not teach pg_dump > redirection: ${line}`);
      }
    }
  };

  let totalF15Exercises = 0;

  for (const sub of phase15.submodules) {
    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginner guide for ${sub.id}`);
    assert.ok(guide.glossary.length >= 5, `${sub.id} glossary must have >= 5 entries`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `${sub.id} must have >= 2 pitfalls`);
    assert.ok((sub.bullets?.length ?? 0) >= 4, `${sub.id} must have >= 4 bullets`);
    assert.ok((sub.exercises?.length ?? 0) >= 3, `${sub.id} must have >= 3 exercises`);
    assert.ok(sub.summary.startsWith('Setelah ini kamu bisa'), `${sub.id} summary must follow Template 1.1`);

    const subText = [
      sub.title,
      sub.summary,
      sub.windowsPowerShellNote ?? '',
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      sub.table ? JSON.stringify(sub.table) : '',
      sub.dissectedCode.title,
      sub.dissectedCode.caption ?? '',
      sub.dissectedCode.lines.map((l) => `${l.code} ${l.syntaxFocus} ${l.explanation} ${l.whyUsed}`).join('\n'),
      ...(sub.pitfalls ?? []).map((p) => `${p.title} ${p.mistake} ${p.industryFix}`),
      JSON.stringify(guide),
    ].join('\n');

    for (const pattern of forbiddenF16Plus) {
      assert.equal(
        pattern.test(subText),
        false,
        `F15 ${sub.id} (incl. guide) must not leak F16+/legacy term ${pattern}`
      );
    }
    checkNoBadPgDumpRedir(subText, `F15 ${sub.id}`);

    const diffs = (sub.exercises ?? []).map((e) => e.difficulty);
    for (let d = 1; d < diffs.length; d++) {
      assert.ok(diffs[d] >= diffs[d - 1], `F15 ${sub.id} difficulties must be non-decreasing`);
    }

    for (const ex of sub.exercises ?? []) {
      totalF15Exercises++;
      assert.equal(ex.language, 'javascript', `${ex.id} should run as JS SQL/CLI-runner`);
      assert.equal(ex.starterCode.includes('???'), false, `${ex.id} must not use ??? placeholder`);

      const solLogs = await executeInTestVmAsync(ex.solution);
      const solCmp = compareExpectedOutput(solLogs, ex.expectedOutput);
      assert.equal(solCmp.passed, true, `${ex.id} solution failed: ${solCmp.mismatchSummary ?? ''}`);

      const startLogs = await executeInTestVmAsync(ex.starterCode);
      assert.equal(
        compareExpectedOutput(startLogs, ex.expectedOutput).passed,
        false,
        `${ex.id} starterCode must not already pass`
      );
    }
  }
  assert.ok(totalF15Exercises >= 21, `F15 must contain >= 21 exercises, got ${totalF15Exercises}`);
  assert.equal(totalF15Exercises, 21, 'F15 S19 has 21 exercises (3 per submodule)');

  // Helper untuk uji toleransi & anti-cheat
  const findEx = (subIdx: number, exId: string) =>
    phase15.submodules[subIdx].exercises!.find((e) => e.id === exId)!;

  const replaceTemplateVar = (src: string, varName: string, newVal: string) =>
    src.replace(new RegExp(`const\\s+${varName}\\s*=\\s*\`[\\s\\S]*?\`;`), `const ${varName} = \`${newVal}\`;`);

  const expectPass = async (subIdx: number, exId: string, varName: string, val: string, label: string) => {
    const ex = findEx(subIdx, exId);
    const code = replaceTemplateVar(ex.starterCode, varName, val);
    const logs = await executeInTestVmAsync(code);
    const cmp = compareExpectedOutput(logs, ex.expectedOutput);
    assert.equal(cmp.passed, true, `[TOLERANCE] ${exId} (${label}) should pass: ${cmp.mismatchSummary ?? ''}`);
  };

  const expectFail = async (subIdx: number, exId: string, varName: string, val: string, label: string) => {
    const ex = findEx(subIdx, exId);
    const code = replaceTemplateVar(ex.starterCode, varName, val);
    const logs = await executeInTestVmAsync(code);
    const cmp = compareExpectedOutput(logs, ex.expectedOutput);
    assert.equal(cmp.passed, false, `[ANTI-CHEAT] ${exId} (${label}) must fail`);
  };

  // Uji toleransi sintaks pemula 15.1-15.7
  await expectPass(0, 'f15-m1-ex1', 'sql', 'create table if not exists schema_migrations (\n  filename text primary key,\n  applied_at timestamptz not null default now()\n)', 'lowercase no semicolon');
  await expectPass(1, 'f15-m2-ex1', 'sql', 'with product_sales as (select product_id, sum(unit_price * qty) as total_revenue from transaction_items group by product_id) select p.sku, ps.total_revenue from product_sales ps join products p on ps.product_id = p.id where ps.total_revenue >= 100000 order by ps.total_revenue desc', 'JOIN shorthand & swapped ON/mul');
  await expectPass(1, 'f15-m2-ex2', 'sql', 'select sku, name, total_qty, row_number() over (order by total_qty desc, sku) sales_rank from product_summary', 'implicit ASC & implicit AS');
  await expectPass(2, 'f15-m3-ex1', 'sql', 'create view v_active_products as select sku, name, price, stock from products where deleted_at is null', 'CREATE VIEW without OR REPLACE');
  await expectPass(2, 'f15-m3-ex3', 'sql', 'create trigger trg_audit_product_stock after update on products for each row execute procedure log_stock_change()', 'AFTER UPDATE & EXECUTE PROCEDURE');
  await expectPass(3, 'f15-m4-ex2', 'sql', "select sku, name from products where word_similarity('kopy', name) >= .3 and deleted_at is null order by word_similarity('kopy', name) desc", 'reordered AND & .3');
  await expectPass(3, 'f15-m4-ex3', 'sql', "select sku, name from products where to_tsvector('simple', name) @@ to_tsquery('simple', 'kopi & arabika') and deleted_at is null order by sku", 'simple dictionary & to_tsquery');
  await expectPass(4, 'f15-m5-ex2', 'sql', "explain (analyze, buffers) select invoice_number, total_amount from transactions where created_at >= '2026-12-23 00:00:00+07' and created_at < '2026-12-24 00:00:00+07' order by created_at desc", 'EXPLAIN (ANALYZE, BUFFERS)');
  await expectPass(4, 'f15-m5-ex3', 'sql', 'select transaction_id, product_id, qty, unit_price from transaction_items where transaction_id = any(array[1, 2, 3]) order by transaction_id, product_id', '= ANY(ARRAY[1,2,3])');
  await expectPass(5, 'f15-m6-ex3', 'sql', "select id, sku, stock from products where sku in ('ROT-01', 'KPI-01') order by sku for update", 'swapped IN & implicit ASC');
  await expectPass(6, 'f15-m7-ex1', 'cmd', 'pg_dump.exe -f backup_tokokarsa.sql -d tokokarsa_dev -p 5432 -h localhost -U tokokarsa', 'pg_dump.exe reordered flags');
  await expectPass(6, 'f15-m7-ex2', 'cmd', 'pg_dump.exe --format=custom -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f backup_tokokarsa.dump', '--format=custom');
  await expectPass(6, 'f15-m7-ex3', 'cmd', 'pg_restore.exe -d tokokarsa_restore -p 5432 -h localhost -U tokokarsa backup_tokokarsa.dump', 'pg_restore.exe reordered flags');

  // Uji anti-cheat 15.1-15.7
  await expectFail(0, 'f15-m1-ex1', 'sql', 'CREATE TABLE IF NOT EXISTS schema_migrations (filename TEXT PRIMARY KEY, applied_at TIMESTAMP NOT NULL DEFAULT NOW());', 'plain TIMESTAMP rejected');
  await expectFail(0, 'f15-m1-ex1', 'sql', '-- CREATE TABLE IF NOT EXISTS schema_migrations (filename TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW());', 'comment-only rejected');
  await expectFail(1, 'f15-m2-ex1', 'sql', 'WITH product_sales AS (SELECT product_id, SUM(qty * p.price) AS total_revenue FROM transaction_items GROUP BY product_id) SELECT p.sku, ps.total_revenue FROM product_sales ps INNER JOIN products p ON p.id = ps.product_id WHERE ps.total_revenue >= 100000 ORDER BY ps.total_revenue DESC;', 'p.price rejected');
  await expectFail(1, 'f15-m2-ex1', 'sql', 'SELECT p.sku, SUM(ti.qty * ti.unit_price) AS total_revenue FROM transaction_items ti INNER JOIN products p ON p.id = ti.product_id GROUP BY p.sku HAVING SUM(ti.qty * ti.unit_price) >= 100000 ORDER BY total_revenue DESC;', 'missing WITH rejected');
  await expectFail(1, 'f15-m2-ex2', 'sql', 'SELECT sku, name, total_qty, RANK() OVER (ORDER BY total_qty DESC, sku ASC) AS sales_rank FROM product_summary;', 'RANK rejected in ROW_NUMBER exercise');
  await expectFail(1, 'f15-m2-ex3', 'sql', 'SELECT category_name, sku, total_revenue, ROW_NUMBER() OVER (PARTITION BY category_name ORDER BY total_revenue DESC) AS category_rank FROM category_product_sales;', 'ROW_NUMBER rejected in RANK exercise');
  await expectFail(2, 'f15-m3-ex1', 'sql', 'CREATE OR REPLACE VIEW v_active_products AS SELECT * FROM products WHERE deleted_at IS NULL;', 'SELECT * rejected in VIEW');
  await expectFail(2, 'f15-m3-ex2', 'sql', "INSERT INTO products (sku, name, price, stock) VALUES ('KPI-01', 'Kopi Arabika 250g', 50000, 5) ON CONFLICT (sku) DO UPDATE SET price = 50000, stock = 17;", 'missing EXCLUDED rejected');
  await expectFail(3, 'f15-m4-ex2', 'sql', "SELECT sku, name FROM products WHERE deleted_at IS NULL AND name LIKE '%kopy%' ORDER BY sku ASC;", 'LIKE rejected in similarity exercise');
  await expectFail(4, 'f15-m5-ex2', 'sql', "EXPLAIN ANALYZE SELECT invoice_number, total_amount FROM transactions WHERE DATE(created_at) = '2026-12-23' ORDER BY created_at DESC;", 'DATE(created_at) rejected');
  await expectFail(5, 'f15-m6-ex2', 'sql', "SELECT id, sku, stock FROM products WHERE sku = 'ROT-01';", 'missing FOR UPDATE rejected');
  await expectFail(5, 'f15-m6-ex3', 'sql', "SELECT id, sku, stock FROM products WHERE sku IN ('KPI-01', 'ROT-01') FOR UPDATE;", 'missing ORDER BY sku rejected');
  await expectFail(6, 'f15-m7-ex1', 'cmd', 'pg_dump -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev > backup_tokokarsa.sql', 'redirection > rejected');
  await expectFail(6, 'f15-m7-ex2', 'cmd', 'pg_dump -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev -f backup_tokokarsa.dump', 'missing -Fc rejected');
  await expectFail(6, 'f15-m7-ex3', 'cmd', 'pg_restore -U tokokarsa -h localhost -p 5432 -d tokokarsa_dev backup_tokokarsa.dump', 'restore onto tokokarsa_dev rejected');

  // Challenge validation: ordered b1..b6, sufficient widthCh, no answer leaked on same line
  const blankOrder = phase15.challenge.lines.flatMap((l) =>
    l.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
  );
  assert.deepEqual(blankOrder, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);
  for (const blank of Object.values(phase15.challenge.blanks)) {
    const minNeeded = Math.max(blank.placeholder.length, blank.acceptedAnswers[0].length) + 2;
    assert.ok(
      (blank.widthCh ?? 0) >= minNeeded,
      `F15 blank ${blank.id} widthCh (${blank.widthCh}) should be >= ${minNeeded}`
    );
  }
  for (const line of phase15.challenge.lines) {
    const textOnly = line.parts
      .filter((p) => p.type === 'text')
      .map((p) => p.value)
      .join(' ')
      .toLowerCase();
    for (const part of line.parts) {
      if (part.type === 'blank') {
        const primaryAnswer = phase15.challenge.blanks[part.blankId].acceptedAnswers[0].toLowerCase();
        assert.equal(
          textOnly.includes(primaryAnswer),
          false,
          `F15 challenge line ${line.lineNumber} must not leak answer "${primaryAnswer}"`
        );
      }
    }
  }

  // Scratch mission validation (.sql): runnableInSandbox === false, 8 rules, anti-comment -- & /* */, block FLOAT/REAL/DOUBLE
  assert.equal(phase15.scratchMission.fileName, 'f15_tokokarsa_advanced.sql');
  assert.equal(phase15.scratchMission.runnableInSandbox, false);
  const starterStripped = stripCommentsForRubric(
    phase15.scratchMission.starterCode,
    phase15.scratchMission.fileName
  ).toLowerCase();
  const solutionRaw = phase15.scratchMission.solutionCode.toLowerCase();
  const solutionStripped = stripCommentsForRubric(
    phase15.scratchMission.solutionCode,
    phase15.scratchMission.fileName
  ).toLowerCase();
  assert.equal(phase15.scratchMission.rules.length, 8);
  for (const rule of phase15.scratchMission.rules) {
    assert.equal(evaluateScratchRule(starterStripped, rule), false, `F15 scratch starter must fail ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionRaw, rule), true, `F15 scratch solution raw must pass ${rule.id}`);
    assert.equal(evaluateScratchRule(solutionStripped, rule), true, `F15 scratch solution stripped must pass ${rule.id}`);
  }
  const f15CommentOnly = stripCommentsForRubric(
    `-- CREATE TABLE IF NOT EXISTS schema_migrations (filename TEXT, applied_at TIMESTAMPTZ);
/* CREATE TABLE stock_audit_logs (id BIGINT, changed_at TIMESTAMPTZ);
   WITH ps AS (SELECT unit_price FROM transaction_items) SELECT ROW_NUMBER() OVER (ORDER BY unit_price) FROM ps;
   CREATE OR REPLACE VIEW v_active_products AS SELECT sku FROM products WHERE deleted_at IS NULL;
   INSERT INTO products (sku) VALUES ('KPI-01') ON CONFLICT (sku) DO UPDATE SET price = EXCLUDED.price;
   CREATE FUNCTION f() RETURNS TRIGGER AS $$ BEGIN INSERT INTO stock_audit_logs VALUES (1); END; $$ LANGUAGE plpgsql;
   CREATE TRIGGER t AFTER UPDATE ON products FOR EACH ROW EXECUTE FUNCTION f();
   CREATE INDEX i ON products USING GIN (name gin_trgm_ops);
   BEGIN; SELECT id FROM products ORDER BY sku FOR UPDATE; COMMIT; */`,
    phase15.scratchMission.fileName
  ).toLowerCase();
  for (const rule of phase15.scratchMission.rules) {
    assert.equal(evaluateScratchRule(f15CommentOnly, rule), false, `F15 comment-only must fail ${rule.id}`);
  }
  const f15R2 = phase15.scratchMission.rules.find((r) => r.id === 'r2')!;
  const f15R8 = phase15.scratchMission.rules.find((r) => r.id === 'r8')!;
  assert.equal(evaluateScratchRule('create table stock_audit_logs (old_stock float, changed_at timestamptz);', f15R2), false);
  assert.equal(evaluateScratchRule('create table stock_audit_logs (old_stock real, changed_at timestamptz);', f15R2), false);
  assert.equal(evaluateScratchRule('create table stock_audit_logs (old_stock double precision, changed_at timestamptz);', f15R2), false);
  assert.equal(evaluateScratchRule('create table stock_audit_logs (old_stock integer, changed_at timestamptz);', f15R2), true);
  assert.equal(evaluateScratchRule('begin; select id from order_items order by sku for update; commit;', f15R8), false);
  assert.equal(evaluateScratchRule('begin; select id from products where sku = $1 order by sku for update; commit;', f15R8), false);
  for (const pattern of forbiddenF16Plus) {
    assert.equal(pattern.test(phase15.scratchMission.solutionCode), false, `F15 scratch must not leak ${pattern}`);
  }

  // Architecture guide & Lab F15 invariants
  const archText = JSON.stringify(PHASE_ARCHITECTURE_GUIDES[15]);
  for (const pattern of forbiddenF16Plus) {
    assert.equal(pattern.test(archText), false, `F15 architecture guide must not leak ${pattern}`);
  }

  const lab15 = phase15.handsOnLab;
  assert.equal(lab15.steps.length, 4);
  const labAllText = JSON.stringify(lab15);
  for (const pattern of forbiddenF16Plus) {
    assert.equal(pattern.test(labAllText), false, `F15 lab must not leak ${pattern}`);
  }
  for (const kw of ['001_core_schema.sql', '002_stock_audit_trigger.sql', '003_search_and_indexes.sql', '001_seed_tokokarsa.sql', 'pg_dump.exe', 'pg_restore.exe', 'tokokarsa_restore', 'UTF-16 LE BOM', 'KPI-01', 'TEH-01', 'ROT-01', 'SUS-01']) {
    assert.ok(labAllText.includes(kw), `F15 lab must mention ${kw}`);
  }
  for (const step of lab15.steps) {
    if ((step.terminalBlocks?.length ?? 0) > 0) {
      assert.ok(step.alternativeTrack, `F15 lab ${step.id} must provide alternativeTrack`);
      assert.equal(step.alternativeTrack!.secondaryLabel, 'macOS / Linux');
      const psCmds = step.terminalBlocks!.map((b) => b.command).join('\n');
      assert.equal(psCmds.includes('&&'), false, `F15 ${step.id} PowerShell commands must not use &&`);
      assert.equal(/echo\s+.*>/i.test(psCmds), false, `F15 ${step.id} must not use echo ... >`);
      assert.equal(/pg_dump[^\n]*>/i.test(psCmds), false, `F15 ${step.id} must not use pg_dump ... > redirection`);
    }
  }

  // Quiz validation: 10 questions, zero F16+/legacy leaks, exact 2/3/3/2, balanced lengths
  assert.equal(phase15.quiz.length, 10);
  const quizCounts = [0, 0, 0, 0];
  let qLongest = 0;
  let qShortest = 0;
  for (const q of phase15.quiz) {
    quizCounts[q.correctIndex]++;
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenF16Plus) {
      assert.equal(pattern.test(qText), false, `F15 quiz ${q.id} must not leak ${pattern}`);
    }
    checkNoBadPgDumpRedir(qText, `F15 quiz ${q.id}`);
    const cLen = q.options[q.correctIndex].length;
    const otherLens = q.options.filter((_, idx) => idx !== q.correctIndex).map((o) => o.length);
    if (cLen > Math.max(...otherLens)) qLongest++;
    if (cLen < Math.min(...otherLens)) qShortest++;
  }
  assert.deepEqual(quizCounts, [2, 3, 3, 2], `F15 quiz distribution must be 2/3/3/2, got ${JSON.stringify(quizCounts)}`);
  assert.ok(qLongest <= 4, `F15 quiz correct answer strictly longest in ${qLongest}/10 (must be <= 4)`);
  assert.ok(qShortest <= 4, `F15 quiz correct answer strictly shortest in ${qShortest}/10 (must be <= 4)`);
});

test('S19-fix-A regression: F13 & F14 Gerbang 2 review fixes (anti-false-pass, r7/r8 rubrics, 5 edge cases, quiz balance, simulator shape, SKU sync, SQL PG16 variations, r2 & Laporan 09)', async () => {
  const fs = await import('node:fs');
  const phase13 = await loadPhase(13);
  const phase14 = await loadPhase(14);

  // 1. F13 f13-m5-ex1: instruction return type + anti-false-pass fake for loop WITH if (res.sent) break
  const f13m5ex1 = phase13.submodules[4].exercises!.find((e) => e.id === 'f13-m5-ex1')!;
  assert.ok(f13m5ex1.instruction.includes(': MiniRes'), 'f13-m5-ex1 instruction must use : MiniRes');
  assert.equal(f13m5ex1.instruction.includes(': ChainResult'), false, 'f13-m5-ex1 instruction must not mention ChainResult');
  const m5ex1FakeLoop = f13m5ex1.starterCode.replace(
    '// TODO: implementasikan dispatch(index) yang berhenti saat res.sent atau next() tidak dipanggil',
    'for (const mw of middlewares) { if (res.sent) break; mw(req, res, () => {}); }'
  );
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m5ex1FakeLoop, { stripTypeScript: true }), f13m5ex1.expectedOutput).passed,
    false,
    'f13-m5-ex1 must reject fake for-loop even with if (res.sent) break'
  );

  // 2. F13 scratchMission r7: inline arrow + named function errorHandler + const arrow + reject 3-arg / unregistered
  const f13R7 = phase13.scratchMission.rules.find((r) => r.id === 'r7')!;
  assert.equal(
    evaluateScratchRule('app.use((err, _req, res, _next) => { res.status(500).json({ error: "x" }); });', f13R7),
    true,
    'r7 must accept inline 4-arg arrow'
  );
  assert.equal(
    evaluateScratchRule('function errorHandler(err, _req, res, _next) { res.status(500).json({ error: "x" }); } app.use(errorHandler);', f13R7),
    true,
    'r7 must accept named function errorHandler + app.use(errorHandler)'
  );
  assert.equal(
    evaluateScratchRule('const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction): void => { res.status(500).json({ error: "x" }); }; app.use(errorHandler);', f13R7),
    true,
    'r7 must accept const arrow errorHandler + app.use(errorHandler)'
  );
  assert.equal(
    evaluateScratchRule('function errorHandler(err, _req, res) { res.status(500).json({ error: "x" }); } app.use(errorHandler);', f13R7),
    false,
    'r7 must reject 3-arg handler'
  );
  assert.equal(
    evaluateScratchRule('function errorHandler(err, _req, res, _next) { res.status(500).json({ error: "x" }); }', f13R7),
    false,
    'r7 must reject unregistered 4-arg handler'
  );

  // 3. F13 scratchMission r8: block | any, <any,, => any, allow clean interface & word "company"
  const f13R8 = phase13.scratchMission.rules.find((r) => r.id === 'r8')!;
  assert.equal(evaluateScratchRule('interface product { name: string | any; }', f13R8), false, 'r8 must reject | any');
  assert.equal(evaluateScratchRule('type m = map<any, string>;', f13R8), false, 'r8 must reject <any,');
  assert.equal(evaluateScratchRule('type fn = () => any;', f13R8), false, 'r8 must reject => any');
  assert.equal(evaluateScratchRule('type fn = (x: string) =>any;', f13R8), false, 'r8 must reject =>any');
  assert.equal(evaluateScratchRule('interface product { sku: string; company: string; }', f13R8), true, 'r8 must allow clean interface with company');

  // 4. F13 5 small exercise test cases
  const f13m1ex2 = phase13.submodules[0].exercises!.find((e) => e.id === 'f13-m1-ex2')!;
  const m1ex2NoLower = f13m1ex2.solution.replace('.trim().toLowerCase()', '.trim()');
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m1ex2NoLower, { stripTypeScript: true }), f13m1ex2.expectedOutput).passed,
    false,
    'f13-m1-ex2 must catch missing lowercase header normalization'
  );

  const f13m2ex1 = phase13.submodules[1].exercises!.find((e) => e.id === 'f13-m2-ex1')!;
  const m2ex1NoUpper = f13m2ex1.solution.replace(' && parsedPort <= 65535', '');
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m2ex1NoUpper, { stripTypeScript: true }), f13m2ex1.expectedOutput).passed,
    false,
    'f13-m2-ex1 must catch port 99999 exceeding 65535'
  );

  const f13m2ex2 = phase13.submodules[1].exercises!.find((e) => e.id === 'f13-m2-ex2')!;
  const m2ex2NoEmpty = f13m2ex2.solution.replace('cleanName.length === 0 ||\n', '');
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m2ex2NoEmpty, { stripTypeScript: true }), f13m2ex2.expectedOutput).passed,
    false,
    'f13-m2-ex2 must reject empty fileName'
  );
  const m2ex2NoBackslash = f13m2ex2.solution.replace(" ||\n    cleanName.includes('\\\\')", '');
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m2ex2NoBackslash, { stripTypeScript: true }), f13m2ex2.expectedOutput).passed,
    false,
    'f13-m2-ex2 must reject backslash traversal'
  );

  const f13m5ex2 = phase13.submodules[4].exercises!.find((e) => e.id === 'f13-m5-ex2')!;
  const m5ex2NoSku = f13m5ex2.solution.replace(
    "if (typeof sku !== 'string' || sku.trim().length === 0) {\n    res.reply(400, { error: 'SKU wajib diisi' });\n    return;\n  }",
    ''
  );
  assert.equal(
    compareExpectedOutput(await executeInTestVmAsync(m5ex2NoSku, { stripTypeScript: true }), f13m5ex2.expectedOutput).passed,
    false,
    'f13-m5-ex2 must reject empty SKU'
  );

  const f13m6ex3 = phase13.submodules[5].exercises!.find((e) => e.id === 'f13-m6-ex3')!;
  assert.ok(f13m6ex3.expectedOutput.some((l) => l.startsWith('FAIL ')), 'f13-m6-ex3 must test at least one FAIL case');
  assert.ok(f13m6ex3.expectedOutput.includes('Ringkasan: 4/5'), 'f13-m6-ex3 summary must be 4/5');

  // 5. F13 quiz f13-q4, f13-q8, f13-q9 length balance & 2/3/3/2 distribution
  const f13QuizCounts = [0, 0, 0, 0];
  for (const q of phase13.quiz) f13QuizCounts[q.correctIndex]++;
  assert.deepEqual(f13QuizCounts, [2, 3, 3, 2]);
  for (const qid of ['f13-q4', 'f13-q8', 'f13-q9']) {
    const q = phase13.quiz.find((x) => x.id === qid)!;
    const cLen = q.options[q.correctIndex].length;
    const maxOther = Math.max(...q.options.filter((_, idx) => idx !== q.correctIndex).map((o) => o.length));
    assert.ok(cLen <= maxOther, `${qid} correct answer (${cLen}) should not be strictly longest (maxOther=${maxOther})`);
  }

  // 6. Phase4RestApiSimulator create-product-201 has no id: 5
  const simRaw = fs.readFileSync('src/components/simulators/Phase4RestApiSimulator.tsx', 'utf8');
  const exprBlock = simRaw.slice(simRaw.indexOf('const EXPRESS_IN_MEMORY_SCENARIOS'), simRaw.indexOf('const API_SCENARIOS'));
  assert.equal(/id:\s*5\b/.test(exprBlock), false, 'EXPRESS_IN_MEMORY_SCENARIOS create-product-201 must not include id: 5');

  // 7. F13 SKU alignment with F14-F15
  const f13Raw = fs.readFileSync('src/data/phases/f13.ts', 'utf8');
  const lab13Text = JSON.stringify(HANDS_ON_LABS[13]);
  for (const stale of ['Teh Melati', 'Roti Sourdough', 'Susu Oat Barista']) {
    assert.equal(f13Raw.includes(stale), false, `f13.ts must not contain stale SKU name "${stale}"`);
    assert.equal(lab13Text.includes(stale), false, `Lab 13 must not contain stale SKU name "${stale}"`);
  }
  for (const aligned of ['Teh Hijau 100g', 'Roti Gandum', 'Susu Oat 1L', '18000', '35000']) {
    assert.ok(f13Raw.includes(aligned), `f13.ts must include aligned value "${aligned}"`);
    assert.ok(lab13Text.includes(aligned), `Lab 13 must include aligned value "${aligned}"`);
  }

  // Helper for F14 SQL exercise checks
  const findF14Ex = (subIdx: number, exId: string) =>
    phase14.submodules[subIdx].exercises!.find((e) => e.id === exId)!;
  const replaceTpl = (src: string, varName: string, newSql: string) =>
    src.replace(new RegExp(`const\\s+${varName}\\s*=\\s*\`[\\s\\S]*?\`;`), `const ${varName} = \`${newSql}\`;`);
  const f14Pass = async (subIdx: number, exId: string, varName: string, sql: string, label: string) => {
    const ex = findF14Ex(subIdx, exId);
    const logs = await executeInTestVmAsync(replaceTpl(ex.starterCode, varName, sql));
    const cmp = compareExpectedOutput(logs, ex.expectedOutput);
    assert.equal(cmp.passed, true, `[S19-fix-A PASS] ${exId} (${label}): ${cmp.mismatchSummary ?? ''}`);
  };
  const f14Fail = async (subIdx: number, exId: string, varName: string, sql: string, label: string) => {
    const ex = findF14Ex(subIdx, exId);
    const logs = await executeInTestVmAsync(replaceTpl(ex.starterCode, varName, sql));
    assert.equal(compareExpectedOutput(logs, ex.expectedOutput).passed, false, `[S19-fix-A FAIL] ${exId} (${label}) must fail`);
  };

  // 8. F14 anti-false-pass closures
  await f14Fail(4, 'f14-m5-ex1', 'sql', "UPDATE products SET price = 48000, stock = 17 WHERE sku = 'KPI-01';", 'hardcoded stock = 17 rejected');
  await f14Pass(4, 'f14-m5-ex1', 'sql', "UPDATE products SET price = 48000, stock = 5 + stock WHERE sku = 'KPI-01';", 'stock = 5 + stock accepted');
  await f14Fail(6, 'f14-m7-ex3', 'sql', 'REFERENCES transactions(id) REFERENCES products(id) UNIQUE (transaction_id, product_id)', 'fragment without CREATE TABLE rejected');

  // 9. F14 valid PostgreSQL 16 variations
  // (a) optional AS on column aliases & table aliases
  await f14Pass(0, 'f14-m1-ex1', 'query', 'SELECT sku kode, name nama, price harga FROM products;', 'column alias without AS');
  await f14Pass(5, 'f14-m6-ex1', 'sql', 'SELECT COUNT(*) jml, SUM(stock) total, MIN(price) min_h, MAX(price) max_h FROM products;', 'm6-ex1 alias without AS');
  await f14Pass(5, 'f14-m6-ex2', 'sql', 'SELECT category kat, COUNT(*) jml, SUM(stock) total FROM products GROUP BY category ORDER BY category ASC;', 'm6-ex2 alias without AS');
  await f14Pass(5, 'f14-m6-ex3', 'sql', 'SELECT category kat, SUM(stock) total_stok FROM products WHERE deleted_at IS NULL GROUP BY category HAVING SUM(stock) >= 20 ORDER BY total_stok DESC;', 'm6-ex3 alias without AS');
  await f14Pass(5, 'f14-m6-ex4', 'sql', 'SELECT category kat, ROUND(AVG(price)) rata, SUM(price * stock) nilai FROM products GROUP BY category HAVING COUNT(*) >= 2 ORDER BY category ASC;', 'm6-ex4 alias without AS');
  await f14Pass(7, 'f14-m8-ex1', 'sql', 'SELECT p.sku kode, p.name produk, c.name kat FROM products AS p INNER JOIN categories AS c ON c.id = p.category_id ORDER BY p.sku ASC;', 'm8-ex1 AS table & no-AS col alias');
  await f14Pass(7, 'f14-m8-ex2', 'sql', "SELECT t.invoice_number inv, p.sku kode, ti.qty jml, ti.qty * ti.unit_price sub FROM transactions AS t INNER JOIN transaction_items AS ti ON ti.transaction_id = t.id INNER JOIN products AS p ON p.id = ti.product_id WHERE t.invoice_number = 'INV-001' ORDER BY p.sku ASC;", 'm8-ex2 AS table & no-AS col alias');
  await f14Pass(7, 'f14-m8-ex3', 'sql', 'SELECT p.sku kode, p.name produk FROM products AS p LEFT JOIN transaction_items AS ti ON ti.product_id = p.id WHERE ti.id IS NULL ORDER BY p.sku ASC;', 'm8-ex3 AS table & no-AS col alias');
  await f14Pass(7, 'f14-m8-ex4', 'sql', 'SELECT p.sku kode, COALESCE(SUM(ti.qty), 0) jml, COALESCE(SUM(ti.qty * ti.unit_price), 0) omzet FROM products AS p LEFT JOIN transaction_items AS ti ON ti.product_id = p.id GROUP BY p.id, p.sku ORDER BY p.sku ASC;', 'm8-ex4 AS table & no-AS col alias');

  // (b) <> / != and WHERE (...) parentheses
  await f14Pass(3, 'f14-m4-ex2', 'sql', 'SELECT sku, name, price FROM products WHERE (price <= 35000 AND stock <> 0) ORDER BY price ASC;', 'WHERE parens & <>');
  await f14Pass(3, 'f14-m4-ex2', 'sql', 'SELECT sku, name, price FROM products WHERE (price <= 35000) AND (stock != 0) ORDER BY price ASC;', 'per-cond parens & !=');
  await f14Pass(3, 'f14-m4-ex4', 'sql', 'SELECT sku, name, price FROM products WHERE (stock <> 0) ORDER BY price DESC LIMIT 2;', 'm4-ex4 parens & <>');
  await f14Pass(3, 'f14-m4-ex4', 'sql', 'SELECT sku, name, price FROM products WHERE stock != 0 ORDER BY price DESC LIMIT 2;', 'm4-ex4 !=');

  // (c) reordered IN (...) on f14-m9-ex1
  await f14Pass(8, 'f14-m9-ex1', 'sql', "CREATE TABLE transactions (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, invoice_number TEXT UNIQUE NOT NULL, payment_method TEXT CHECK (payment_method IN ('QRIS', 'DEBIT', 'CASH')) NOT NULL, total_amount BIGINT CHECK (total_amount >= 0) NOT NULL, created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL);", 'reordered IN, constraints, TIMESTAMP WITH TIME ZONE & CURRENT_TIMESTAMP');

  // (d) reordered constraints on f14-m7-ex2 & f14-m7-ex4
  await f14Pass(6, 'f14-m7-ex2', 'sql', 'CREATE TABLE transaction_items (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, transaction_id BIGINT REFERENCES transactions(id) ON DELETE CASCADE NOT NULL, product_id BIGINT REFERENCES products(id) ON DELETE RESTRICT NOT NULL, qty INTEGER CHECK (qty > 0) NOT NULL, unit_price BIGINT CHECK (unit_price >= 0) NOT NULL);', 'm7-ex2 reordered CHECK/REFERENCES NOT NULL');
  const m7ex4 = findF14Ex(6, 'f14-m7-ex4');
  const m7ex4Logs = await executeInTestVmAsync(
    replaceTpl(
      m7ex4.solution,
      'sql',
      'CREATE TABLE transactions (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, invoice_number TEXT UNIQUE NOT NULL, cashier_name TEXT NOT NULL, total_amount BIGINT CHECK (total_amount >= 0) NOT NULL, created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL);'
    )
  );
  assert.equal(compareExpectedOutput(m7ex4Logs, m7ex4.expectedOutput).passed, true, 'f14-m7-ex4 reordered constraints + TIMESTAMP WITH TIME ZONE should pass');

  // (e) BOOL, TIMESTAMP WITH TIME ZONE, DEFAULT CURRENT_TIMESTAMP, RETURNING *
  await f14Pass(2, 'f14-m3-ex3', 'sql', 'CREATE TABLE products (sku TEXT UNIQUE NOT NULL, price BIGINT CHECK (price >= 0) NOT NULL, stock INTEGER DEFAULT 0 CHECK (stock >= 0) NOT NULL, is_active BOOL DEFAULT TRUE NOT NULL, created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL);', 'BOOL, TIMESTAMP WITH TIME ZONE, CURRENT_TIMESTAMP');
  await f14Pass(2, 'f14-m3-ex4', 'sql', 'CREATE TABLE cashier_shifts (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, shift_code TEXT UNIQUE NOT NULL, cashier_name TEXT NOT NULL, opening_cash NUMERIC(12, 2) DEFAULT 0 CHECK (opening_cash >= 0) NOT NULL, is_closed BOOL DEFAULT FALSE NOT NULL, opened_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL);', 'm3-ex4 BOOL, TIMESTAMP WITH TIME ZONE, CURRENT_TIMESTAMP');
  await f14Pass(4, 'f14-m5-ex2', 'sql', "DELETE FROM products WHERE sku = 'TEST-99' RETURNING *;", 'DELETE ... RETURNING *');
  await f14Fail(4, 'f14-m5-ex2', 'sql', 'DELETE FROM products RETURNING *;', 'DELETE without WHERE with RETURNING * still rejected');

  // (f) f14-m9-ex3 optional alias & AS alias; f14-m9-ex4 swapped INNER JOIN & GROUP BY p.id, p.sku
  await f14Pass(8, 'f14-m9-ex3', 'sql', "INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price) SELECT 1, id, 2, price FROM products WHERE sku = 'KPI-01';", 'm9-ex3 without table alias');
  await f14Pass(8, 'f14-m9-ex3', 'sql', "INSERT INTO transaction_items (transaction_id, product_id, qty, unit_price) SELECT 1, p.id, 2, p.price FROM products AS p WHERE p.sku = 'KPI-01';", 'm9-ex3 with AS alias');
  await f14Pass(8, 'f14-m9-ex4', 'sql', 'SELECT p.sku kode, SUM(ti.qty * ti.unit_price) omzet FROM products AS p INNER JOIN transaction_items AS ti ON ti.product_id = p.id GROUP BY p.id, p.sku ORDER BY p.sku ASC;', 'm9-ex4 swapped INNER JOIN + GROUP BY p.id, p.sku');

  // 10. F14 scratchMission r2: bare NUMERIC and DECIMAL(12, 2) accepted, FLOAT/REAL/DOUBLE blocked
  const f14R2 = phase14.scratchMission.rules.find((r) => r.id === 'r2')!;
  assert.equal(evaluateScratchRule('create table p (price numeric not null, created_at timestamptz);', f14R2), true, 'r2 must accept bare NUMERIC');
  assert.equal(evaluateScratchRule('create table p (price decimal(12, 2) not null, created_at timestamptz);', f14R2), true, 'r2 must accept DECIMAL(12, 2)');
  assert.equal(evaluateScratchRule('create table p (price float not null, created_at timestamptz);', f14R2), false, 'r2 must block FLOAT');
  assert.equal(evaluateScratchRule('create table p (price real not null, created_at timestamptz);', f14R2), false, 'r2 must block REAL');
  assert.equal(evaluateScratchRule('create table p (price double precision not null, created_at timestamptz);', f14R2), false, 'r2 must block DOUBLE');

  // 11. Lab F14 Laporan 09 comment fixed to LEFT JOIN + GROUP BY
  const lab14Text = JSON.stringify(HANDS_ON_LABS[14]);
  assert.ok(lab14Text.includes('-- Laporan 09: Jumlah SKU & total stok per kategori (LEFT JOIN + GROUP BY)'), 'Lab 14 Laporan 09 comment must say LEFT JOIN + GROUP BY');
  assert.equal(lab14Text.includes('-- Laporan 09: Jumlah SKU & total stok per kategori (INNER JOIN + GROUP BY)'), false);
});

test('S19-fix-B regression: F15 pg_trgm accuracy, ACID simulator WHERE filter, 11 SQL/CLI variations, scratch rubrics, small details & Vite preloadError guard', async () => {
  const fs = await import('node:fs');
  const phase15 = await loadPhase(15);

  // 1. pg_trgm accuracy: word_similarity('kopy', name) & no false similarity score 0.38
  const f15Raw = fs.readFileSync('src/data/phases/f15.ts', 'utf8');
  const lab15Text = JSON.stringify(HANDS_ON_LABS[15]);
  assert.ok(f15Raw.includes("word_similarity('kopy', name)"), 'f15.ts must use word_similarity(\'kopy\', name)');
  assert.ok(lab15Text.includes("word_similarity('kopy', name)"), 'Lab 15 must use word_similarity(\'kopy\', name)');
  assert.equal(f15Raw.includes('0.38'), false, 'f15.ts must not contain fake similarity score 0.38');
  assert.equal(lab15Text.includes('0.38'), false, 'Lab 15 must not contain fake similarity score 0.38');
  assert.equal(
    /AND\s+similarity\(name,\s*'kopy'\)\s*>=\s*0\.3/i.test(f15Raw),
    false,
    'f15.ts must not filter with similarity(name, \'kopy\') >= 0.3'
  );
  assert.equal(
    /AND\s+similarity\(name,\s*'kopy'\)\s*>=\s*0\.3/i.test(lab15Text),
    false,
    'Lab 15 must not filter with similarity(name, \'kopy\') >= 0.3'
  );

  // 2. ACID Simulator Preset 1 has WHERE date range filter for Index Scan (29 rows)
  const simRaw = fs.readFileSync('src/components/simulators/Phase5PostgresAcidSimulator.tsx', 'utf8');
  const preset1Block = simRaw.slice(simRaw.indexOf("id: 'join-report'"), simRaw.indexOf("id: 'low-stock'"));
  assert.ok(/WHERE\s+t\.created_at\s*>=\s*'2026-12-23/i.test(preset1Block), 'Simulator Preset 1 must filter with WHERE t.created_at range');
  assert.ok(preset1Block.includes('Index Scan using idx_transactions_created_at'), 'Simulator Preset 1 must reference idx_transactions_created_at');
  assert.ok(preset1Block.includes('29 baris dibaca'), 'Simulator Preset 1 keeps 29 baris dibaca now accurately justified by WHERE');

  // Helper for F15 SQL/CLI variation checks
  const findF15Ex = (subIdx: number, exId: string) =>
    phase15.submodules[subIdx].exercises!.find((e) => e.id === exId)!;
  const replaceTpl = (src: string, varName: string, newVal: string) =>
    src.replace(new RegExp(`const\\s+${varName}\\s*=\\s*\`[\\s\\S]*?\`;`), `const ${varName} = \`${newVal}\`;`);
  const f15Pass = async (subIdx: number, exId: string, varName: string, val: string, label: string) => {
    const ex = findF15Ex(subIdx, exId);
    const logs = await executeInTestVmAsync(replaceTpl(ex.starterCode, varName, val));
    const cmp = compareExpectedOutput(logs, ex.expectedOutput);
    assert.equal(cmp.passed, true, `[S19-fix-B PASS] ${exId} (${label}): ${cmp.mismatchSummary ?? ''}`);
  };
  const f15Fail = async (subIdx: number, exId: string, varName: string, val: string, label: string) => {
    const ex = findF15Ex(subIdx, exId);
    const logs = await executeInTestVmAsync(replaceTpl(ex.starterCode, varName, val));
    assert.equal(compareExpectedOutput(logs, ex.expectedOutput).passed, false, `[S19-fix-B FAIL] ${exId} (${label}) must fail`);
  };

  // 3. All 11 valid SQL/CLI variations for F15
  // (a) m1-ex1/2/3
  await f15Pass(0, 'f15-m1-ex1', 'sql', 'CREATE TABLE IF NOT EXISTS schema_migrations (filename TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP);', 'DEFAULT CURRENT_TIMESTAMP');
  await f15Pass(0, 'f15-m1-ex2', 'sql', 'ALTER TABLE products ADD IF NOT EXISTS barcode TEXT UNIQUE;', 'ADD IF NOT EXISTS without COLUMN');
  await f15Pass(0, 'f15-m1-ex3', 'sql', "INSERT INTO schema_migrations (filename) VALUES ('001_init_tokokarsa.sql') ON CONFLICT DO NOTHING;", 'ON CONFLICT DO NOTHING without target column');

  // (b) m2-ex1/2/3
  await f15Pass(1, 'f15-m2-ex1', 'sql', 'WITH product_sales AS (SELECT ti.product_id, SUM(ti.qty * ti.unit_price) AS total_revenue FROM transaction_items ti GROUP BY ti.product_id) SELECT p.sku, ps.total_revenue FROM products AS p INNER JOIN product_sales AS ps ON ps.product_id = p.id WHERE ps.total_revenue >= 100000 ORDER BY ps.total_revenue DESC;', 'ti alias, products p INNER JOIN product_sales ps, AS alias');
  await f15Pass(1, 'f15-m2-ex2', 'sql', 'SELECT sku, name, total_qty, ROW_NUMBER() OVER (ORDER BY total_qty DESC, sku ASC) AS sales_rank FROM product_summary ORDER BY sales_rank ASC;', 'ORDER BY sales_rank ASC');
  await f15Pass(1, 'f15-m2-ex3', 'sql', 'SELECT category_name, sku, total_revenue, RANK() OVER (PARTITION BY category_name ORDER BY total_revenue DESC) AS category_rank FROM category_product_sales ORDER BY category_name ASC, category_rank ASC;', 'ORDER BY category_name ASC, category_rank ASC');

  // (c) m3-ex3
  await f15Pass(2, 'f15-m3-ex3', 'sql', 'CREATE OR REPLACE TRIGGER trg_audit_product_stock AFTER UPDATE OF stock ON products FOR EACH ROW EXECUTE FUNCTION log_stock_change();', 'CREATE OR REPLACE TRIGGER');

  // (d) m4-ex2 (word_similarity + AS score + reject raw similarity & orphan ORDER BY score)
  await f15Pass(3, 'f15-m4-ex2', 'sql', "SELECT sku, name, word_similarity('kopy', name) AS score FROM products WHERE deleted_at IS NULL AND word_similarity('kopy', name) >= 0.3 ORDER BY score DESC;", 'word_similarity AS score ORDER BY score DESC');
  await f15Fail(3, 'f15-m4-ex2', 'sql', "SELECT sku, name FROM products WHERE deleted_at IS NULL AND similarity(name, 'kopy') >= 0.3 ORDER BY similarity(name, 'kopy') DESC;", 'raw similarity(name, kopy) rejected');
  await f15Fail(3, 'f15-m4-ex2', 'sql', "SELECT sku, name FROM products WHERE deleted_at IS NULL AND word_similarity('kopy', name) >= 0.3 ORDER BY score DESC;", 'ORDER BY score DESC without AS score rejected');

  // (e) m4-ex3
  await f15Pass(3, 'f15-m4-ex3', 'sql', "SELECT sku, name FROM products WHERE deleted_at IS NULL AND to_tsvector('indonesian', name) @@ plainto_tsquery('indonesian', 'arabika kopi') ORDER BY sku ASC;", 'reversed arabika kopi');

  // (f) m5-ex2
  await f15Pass(4, 'f15-m5-ex2', 'sql', "EXPLAIN (BUFFERS, ANALYZE) SELECT invoice_number, total_amount FROM transactions WHERE created_at >= '2026-12-23 00:00:00+07' AND created_at < '2026-12-24 00:00:00+07' ORDER BY created_at DESC;", 'EXPLAIN (BUFFERS, ANALYZE)');

  // (g) m6-ex1
  await f15Pass(5, 'f15-m6-ex1', 'sql', "BEGIN TRANSACTION; UPDATE products SET stock = stock - 2 WHERE sku = 'KPI-01' AND stock >= 2; INSERT INTO transactions (invoice_number, cashier_name, payment_method, total_amount) VALUES ('INV-2026-005', 'Budi', 'QRIS', 96000); COMMIT;", 'BEGIN TRANSACTION;');

  // (h) m7-ex1 & m7-ex2
  await f15Pass(6, 'f15-m7-ex1', 'cmd', 'pg_dump -U tokokarsa -h localhost -p 5432 --file=backup_tokokarsa.sql tokokarsa_dev', 'positional DB & --file=');
  await f15Pass(6, 'f15-m7-ex2', 'cmd', 'pg_dump -U tokokarsa -h localhost -p 5432 -F c -f backup_tokokarsa.dump tokokarsa_dev', '-F c with space & positional DB');
  await f15Pass(6, 'f15-m7-ex2', 'cmd', 'pg_dump -U tokokarsa -h localhost -p 5432 --format=c --file=backup_tokokarsa.dump tokokarsa_dev', '--format=c & --file= & positional DB');

  // 4. Scratch Mission F15 rubrics (r1, r2 word boundary, r8 BEGIN/START TRANSACTION)
  const r1 = phase15.scratchMission.rules.find((r) => r.id === 'r1')!;
  const r2 = phase15.scratchMission.rules.find((r) => r.id === 'r2')!;
  const r8 = phase15.scratchMission.rules.find((r) => r.id === 'r8')!;
  assert.equal(evaluateScratchRule('create table if not exists schema_migrations (filename text primary key, applied_at timestamp with time zone not null);', r1), true, 'r1 must accept TIMESTAMP WITH TIME ZONE');
  assert.equal(evaluateScratchRule('create table stock_audit_logs (real_stock integer not null, changed_at timestamp with time zone not null);', r2), true, 'r2 must allow real_stock column & TIMESTAMP WITH TIME ZONE');
  assert.equal(evaluateScratchRule('create table stock_audit_logs (old_stock float not null, changed_at timestamptz not null);', r2), false, 'r2 must block FLOAT');
  assert.equal(evaluateScratchRule('create table stock_audit_logs (old_stock real not null, changed_at timestamptz not null);', r2), false, 'r2 must block REAL');
  assert.equal(evaluateScratchRule('create table stock_audit_logs (old_stock double precision not null, changed_at timestamptz not null);', r2), false, 'r2 must block DOUBLE');
  assert.equal(evaluateScratchRule('begin transaction; select id from products order by sku for update; commit;', r8), true, 'r8 must accept BEGIN TRANSACTION;');
  assert.equal(evaluateScratchRule('start transaction; select id from products order by sku for update; commit;', r8), true, 'r8 must accept START TRANSACTION;');

  // 5. Small detail checks
  const f15m4Text = JSON.stringify(phase15.submodules[3]);
  assert.ok(f15m4Text.includes('PostgreSQL 12+'), '15.4 must explain indonesian dictionary is built-in since PostgreSQL 12+');
  assert.ok(f15m4Text.includes("'simple'"), '15.4 must explain simple dictionary');
  assert.ok(lab15Text.includes('Seq Scan'), 'Lab 15 f15-lab-3 must note Seq Scan on small 4-row table');
  assert.ok(JSON.stringify(phase15.submodules[6]).includes('--clean --if-exists'), '15.7 must mention --clean --if-exists');
  assert.ok(lab15Text.includes('--clean --if-exists'), 'Lab 15 f15-lab-4 must mention --clean --if-exists');
  assert.equal(
    phase15.scratchMission.requirements.join('\n').includes('$1'),
    false,
    'scratchMission.requirements F15 must not mention $1'
  );

  // 6. Vite stale chunk preloadError guard
  const mainSrc = fs.readFileSync('src/main.tsx', 'utf8');
  assert.ok(mainSrc.includes('vite:preloadError'), 'main.tsx must listen to vite:preloadError');
  assert.ok(mainSrc.includes('sessionStorage'), 'main.tsx must guard reload with sessionStorage');
  assert.ok(mainSrc.includes('window.location.reload()'), 'main.tsx must reload on stale chunk');

  const workspaceSrc = fs.readFileSync('src/views/ModuleWorkspace.tsx', 'utf8');
  assert.ok(workspaceSrc.includes('dynamically imported module'), 'ModuleWorkspace must detect dynamically imported module errors');
  assert.ok(workspaceSrc.includes('loading chunk'), 'ModuleWorkspace must detect loading chunk errors');
  assert.ok(workspaceSrc.includes('window.location.reload()'), 'ModuleWorkspace retry button must reload on stale chunk error');
});

test('F16 (S20a + S20b): 9 submodules, 27 runnable TS exercises, updated simulator, challenge, scratch mission, 10 balanced quiz, PS 5.1 full-stack lab, zero F17+/F18+ leaks & anti-cheat', async () => {
  const phase16 = await loadPhase(16);
  const meta16 = PHASE_META[16];

  assert.equal(phase16.status, 'ready');
  assert.equal(meta16.status, 'ready');
  assert.equal(meta16.edition, 'new');
  assert.equal(meta16.hasSimulator, true);
  assert.equal(meta16.simulatorId, 'local-setup');
  assert.equal(phase16.simulatorId, 'local-setup');
  assert.equal(phase16.submodules.length, 9);
  assert.equal(phase16.handsOnLab.steps.length, 4);
  assert.equal(phase16.quiz.length, 10);
  assert.ok(PHASE_ARCHITECTURE_GUIDES[16]);
  assert.ok(HANDS_ON_LABS[16]);

  // Simulator hanya terpasang pada 16.6 (f16-m6)
  for (const sub of phase16.submodules) {
    assert.equal(
      Boolean(sub.includeSimulator),
      sub.id === 'f16-m6',
      `Only f16-m6 should include simulator, mismatch on ${sub.id}`
    );
  }

  const forbiddenF17Plus = [
    // F17+
    /\bbcrypt\b/i,
    /\bargon2\b/i,
    /\bjwt\b/i,
    /\bjsonwebtoken\b/i,
    /refresh token/i,
    /session cookie/i,
    /\bhttponly\b/i,
    /\breq\.user\b/i,
    /\bcashierId\b/i,
    /\blogin\b/i,
    /\bregister\b/i,
    /\brbac\b/i,
    /\bidor\b/i,
    /\bcsrf\b/i,
    /rate limit/i,
    /\bhelmet\b/i,
    /\boauth\b/i,
    /\b2fa\b/i,
    /audit log/i,
    // F18+
    /\bzod\b/i,
    /z\.object/i,
    /\btanstack\b/i,
    /\bprisma\b/i,
    /\bdrizzle\b/i,
    /\borm\b/i,
    /\bs3\b/i,
    /\br2\b/i,
    /\bqris\b/i,
    /\bwebhook\b/i,
    /\bhmac\b/i,
    /\bvitest\b/i,
    /\bplaywright\b/i,
    /docker multi-stage/i,
    /github actions/i,
    /ci\/cd/i,
    /\bpino\b/i,
    /\bsentry\b/i,
    // Legacy table/column/SKU names
    /\bKOPI-01\b/i,
    /\bSUSU-01\b/i,
    /\border_items\b/i,
    /\bunit_price_at_sale\b/i,
    /\binvoice_no\b/i,
  ];

  const forbiddenInFirstFiveOnly = [
    /\bcors\b/i,
    /access-control-allow-origin/i,
    /vite proxy/i,
    /server\.proxy/i,
    /\bVITE_/,
    /\bdotenv\b/i,
    /\.env\.example/i,
    /\bswagger\b/i,
    /\bopenapi\b/i,
    /\/api\/v1/i,
  ];

  let exCount = 0;
  for (let idx = 0; idx < phase16.submodules.length; idx++) {
    const sub = phase16.submodules[idx];
    assert.ok(sub.summary.startsWith('Setelah ini kamu bisa'), `${sub.id} summary must start with "Setelah ini kamu bisa"`);
    assert.ok(sub.paragraphs.length >= 4, `${sub.id} must have >= 4 paragraphs`);
    assert.ok(sub.analogy && sub.analogy.length > 20, `${sub.id} must have analogy`);
    assert.ok((sub.bullets?.length ?? 0) >= 4, `${sub.id} must have >= 4 bullets`);
    assert.ok(sub.table && sub.table.rows.length >= 3, `${sub.id} must have table`);
    assert.ok(sub.dissectedCode.lines.length >= 6, `${sub.id} must have >= 6 dissectedCode lines`);
    assert.ok((sub.pitfalls?.length ?? 0) >= 2, `${sub.id} must have >= 2 pitfalls`);

    const guide = BEGINNER_SUBMODULE_GUIDES[sub.id];
    assert.ok(guide, `Missing beginnerGuide for ${sub.id}`);
    assert.ok(guide.glossary.length >= 5, `${sub.id} beginnerGuide must have >= 5 glossary entries`);

    const exercises = sub.exercises ?? [];
    assert.equal(exercises.length, 3, `${sub.id} must have exactly 3 exercises`);
    for (const ex of exercises) {
      exCount++;
      assert.equal(ex.language, 'typescript', `${ex.id} must use language: 'typescript'`);
      assert.equal(/\bimport\s+/.test(ex.solution), false, `${ex.id} must not use import in sandbox`);
      assert.equal(/\bexport\s+/.test(ex.solution), false, `${ex.id} must not use export in sandbox`);
      assert.equal(/(?::|\bas|\||&|=>|<|,)\s*any\b|\bany\s*(?:\[\]|>|,|\||&)/.test(ex.solution), false, `${ex.id} must not use any`);

      const solLogs = await executeInTestVmAsync(ex.solution, { stripTypeScript: true });
      const solCmp = compareExpectedOutput(solLogs, ex.expectedOutput);
      assert.equal(solCmp.passed, true, `${ex.id} solution failed: ${solCmp.mismatchSummary ?? ''}`);

      const startLogs = await executeInTestVmAsync(ex.starterCode, { stripTypeScript: true });
      assert.equal(compareExpectedOutput(startLogs, ex.expectedOutput).passed, false, `${ex.id} starterCode must not pass`);
    }

    const combinedText = [
      sub.title,
      sub.summary,
      ...sub.paragraphs,
      sub.analogy ?? '',
      ...(sub.bullets ?? []),
      JSON.stringify(sub.architectureBlueprint ?? {}),
      sub.windowsPowerShellNote ?? '',
      JSON.stringify(sub.table ?? {}),
      JSON.stringify(sub.dissectedCode),
      JSON.stringify(sub.pitfalls ?? []),
      guide.plainExplanation,
      guide.reassurance ?? '',
      ...guide.glossary.map((g) => `${g.term} ${g.plainMeaning}`),
    ].join('\n');

    for (const pattern of forbiddenF17Plus) {
      assert.equal(
        pattern.test(combinedText),
        false,
        `F16 ${sub.id} (incl. guide) must not leak ${pattern}`
      );
    }
    if (idx < 5) {
      for (const pattern of forbiddenInFirstFiveOnly) {
        assert.equal(
          pattern.test(combinedText),
          false,
          `F16a ${sub.id} (incl. guide) must not leak ${pattern}`
        );
      }
    }
  }

  assert.equal(exCount, 27, 'F16 must have exactly 27 TS exercises');

  // Ensure PowerShell commands in f16-m1 do not use &&
  for (const line of phase16.submodules[0].dissectedCode.lines) {
    assert.equal(line.code.includes('&&'), false, 'f16-m1 dissectedCode must not use &&');
  }

  // Anti-cheat checks on F16a (16.1-16.5) + F16b (16.6-16.9)
  const getEx = (subIdx: number, exId: string) =>
    phase16.submodules[subIdx].exercises!.find((e) => e.id === exId)!;

  // f16-m2-ex1: leaving price as string must fail
  const m2ex1 = getEx(1, 'f16-m2-ex1');
  const m2ex1Cheat = m2ex1.solution.replace('price: Number(row.price)', 'price: row.price as unknown as number');
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m2ex1Cheat, { stripTypeScript: true }), m2ex1.expectedOutput).passed, false);

  // f16-m2-ex2: removing ORDER BY whitelist must fail
  const m2ex2 = getEx(1, 'f16-m2-ex2');
  const m2ex2Cheat = m2ex2.solution.replace(
    "filter.sortBy && ALLOWED_SORT_COLUMNS.has(filter.sortBy) ? filter.sortBy : 'sku'",
    "filter.sortBy ?? 'sku'"
  );
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m2ex2Cheat, { stripTypeScript: true }), m2ex2.expectedOutput).passed, false);

  // f16-m2-ex3: removing client.release() from finally must fail (pool exhaustion)
  const m2ex3 = getEx(1, 'f16-m2-ex3');
  const m2ex3Cheat = m2ex3.solution.replace('client.release();', '// leaked!');
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m2ex3Cheat, { stripTypeScript: true }), m2ex3.expectedOutput).passed, false);

  // f16-m3-ex3: returning 200 on payload mismatch with same key must fail
  const m3ex3 = getEx(2, 'f16-m3-ex3');
  const m3ex3Cheat = m3ex3.solution.replace(
    "if (existing.fingerprint !== fingerprint) {\n      return { status: 409, code: 'IDEMPOTENCY_CONFLICT', replayed: false };\n    }",
    ''
  );
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m3ex3Cheat, { stripTypeScript: true }), m3ex3.expectedOutput).passed, false);

  // f16-m4-ex1: leaking extra unknown property must fail
  const m4ex1 = getEx(3, 'f16-m4-ex1');
  const m4ex1Cheat = m4ex1.solution.replace(
    'return {\n    sku,\n    name,\n    price: price as number,\n    stock: stock as number,\n    categoryId: categoryId as number,\n  };',
    'return { ...(record as unknown as CreateProductInput), sku, name };'
  );
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m4ex1Cheat, { stripTypeScript: true }), m4ex1.expectedOutput).passed, false);

  // f16-m4-ex3: leaking secret error message on 500 must fail
  const m4ex3 = getEx(3, 'f16-m4-ex3');
  const m4ex3Cheat = m4ex3.solution.replace(
    "message: 'Terjadi gangguan pada server.',",
    "message: err instanceof Error ? err.message : 'err',"
  );
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m4ex3Cheat, { stripTypeScript: true }), m4ex3.expectedOutput).passed, false);

  // f16-m5-ex2: allowing negative stock must fail
  const m5ex2 = getEx(4, 'f16-m5-ex2');
  const m5ex2Cheat = m5ex2.solution.replace(
    "if (nextStock < 0) {\n    throw new AppError(409, 'INSUFFICIENT_STOCK', 'Stok tidak boleh negatif.');\n  }",
    ''
  );
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m5ex2Cheat, { stripTypeScript: true }), m5ex2.expectedOutput).passed, false);

  // f16-m6-ex1: allowing wildcard ALLOWED_ORIGIN must fail
  const m6ex1 = getEx(5, 'f16-m6-ex1');
  const m6ex1Cheat = m6ex1.solution.replace("allowedOrigins.includes('*')", 'false');
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m6ex1Cheat, { stripTypeScript: true }), m6ex1.expectedOutput).passed, false);

  // f16-m6-ex2: removing both '*' guards must fail
  const m6ex2 = getEx(5, 'f16-m6-ex2');
  const m6ex2Cheat = m6ex2.solution
    .replace("if (cleanOrigin === '*') {\n    return { allowed: false, header: null, reason: 'CORS_ORIGIN_BLOCKED' };\n  }", '')
    .replace(" && item !== '*'", '');
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m6ex2Cheat, { stripTypeScript: true }), m6ex2.expectedOutput).passed, false);

  // f16-m6-ex3: leaking server DATABASE_URL as VITE_ leak must fail
  const m6ex3 = getEx(5, 'f16-m6-ex3');
  const m6ex3Cheat = m6ex3.solution.replace("if (!upper.startsWith('VITE_')) return false;", '');
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m6ex3Cheat, { stripTypeScript: true }), m6ex3.expectedOutput).passed, false);

  // f16-m7-ex1: skipping !res.ok guard must fail
  const m7ex1 = getEx(6, 'f16-m7-ex1');
  const m7ex1Cheat = m7ex1.solution.replace('if (!res.ok) {', 'if (false) {');
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m7ex1Cheat, { stripTypeScript: true }), m7ex1.expectedOutput).passed, false);

  // f16-m7-ex2: mutating initial array must fail immutable:true
  const m7ex2 = getEx(6, 'f16-m7-ex2');
  const m7ex2Cheat = m7ex2.solution.replace(
    'return [action.item, ...items];',
    'const ref = items as Product[]; ref.unshift(action.item); return ref;'
  );
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m7ex2Cheat, { stripTypeScript: true }), m7ex2.expectedOutput).passed, false);

  // f16-m7-ex3: removing double-submit guard must fail
  const m7ex3 = getEx(6, 'f16-m7-ex3');
  const m7ex3Cheat = m7ex3.solution.replace(
    "if (state.submitting) {\n    return { nextState: state, outcome: 'BLOCKED' };\n  }",
    ''
  );
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m7ex3Cheat, { stripTypeScript: true }), m7ex3.expectedOutput).passed, false);

  // f16-m8-ex1: forgetting page=1 reset on filter change must fail
  const m8ex1 = getEx(7, 'f16-m8-ex1');
  const m8ex1Cheat = m8ex1.solution.replace("params.set('page', '1');", '');
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m8ex1Cheat, { stripTypeScript: true }), m8ex1.expectedOutput).passed, false);

  // f16-m8-ex2: removing ORDER BY whitelist must fail
  const m8ex2 = getEx(7, 'f16-m8-ex2');
  const m8ex2Cheat = m8ex2.solution.replace("ALLOWED_SORT[input.sort ?? ''] ?? 'sku'", "input.sort ?? 'sku'");
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m8ex2Cheat, { stripTypeScript: true }), m8ex2.expectedOutput).passed, false);

  // f16-m8-ex3: disabling AbortController.abort() must fail race condition guard
  const m8ex3 = getEx(7, 'f16-m8-ex3');
  const m8ex3Cheat = m8ex3.solution.replace('activeController.abort();', '// skipped abort');
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m8ex3Cheat, { stripTypeScript: true }), m8ex3.expectedOutput).passed, false);

  // f16-m9-ex1: skipping /api/v1/ prefix check must fail
  const m9ex1 = getEx(8, 'f16-m9-ex1');
  const m9ex1Cheat = m9ex1.solution.replace("if (!p.startsWith('/api/v1/')) {", 'if (false) {');
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m9ex1Cheat, { stripTypeScript: true }), m9ex1.expectedOutput).passed, false);

  // f16-m9-ex2: treating RENAME_FIELD as non-breaking must fail
  const m9ex2 = getEx(8, 'f16-m9-ex2');
  const m9ex2Cheat = m9ex2.solution
    .replace("case 'RENAME_FIELD':\n    ", '')
    .replace("case 'ADD_ENDPOINT':", "case 'ADD_ENDPOINT':\n    case 'RENAME_FIELD':");
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m9ex2Cheat, { stripTypeScript: true }), m9ex2.expectedOutput).passed, false);

  // f16-m9-ex3: disabling duplicate detection must fail
  const m9ex3 = getEx(8, 'f16-m9-ex3');
  const m9ex3Cheat = m9ex3.solution.replace('if (seen.has(key)) {', 'if (false) {');
  assert.equal(compareExpectedOutput(await executeInTestVmAsync(m9ex3Cheat, { stripTypeScript: true }), m9ex3.expectedOutput).passed, false);

  // Simulator file aligned with 5173/4000/5432, /api/v1, KPI-01, and free of F17+/F18+
  const simPath = path.resolve('src/components/simulators/Phase0LocalSetupSimulator.tsx');
  const simSrc = fs.readFileSync(simPath, 'utf8');
  for (const kw of ['5173', '4000', '5432', '/api/v1/products', 'KPI-01', '.env.example', 'VITE_DATABASE_URL']) {
    assert.ok(simSrc.includes(kw), `Phase0LocalSetupSimulator must mention ${kw}`);
  }
  for (const pattern of forbiddenF17Plus) {
    assert.equal(pattern.test(simSrc), false, `Phase0LocalSetupSimulator must not leak ${pattern}`);
  }
  assert.equal(/credentials\s*:\s*true/i.test(simSrc), false, 'Phase0LocalSetupSimulator must not mention credentials: true');
  assert.equal(/\bcookie\b/i.test(simSrc), false, 'Phase0LocalSetupSimulator must not mention cookie');

  // Challenge validation: 6 ordered blanks b1..b6 with generous widthCh & no leak
  const blankOrder = phase16.challenge.lines.flatMap((l) =>
    l.parts.filter((p) => p.type === 'blank').map((p) => p.blankId)
  );
  assert.deepEqual(blankOrder, ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']);
  for (const blank of Object.values(phase16.challenge.blanks)) {
    assert.ok(
      (blank.widthCh ?? 0) >= blank.placeholder.length + 2,
      `F16 blank ${blank.id} widthCh (${blank.widthCh}) too narrow for "${blank.placeholder}"`
    );
  }
  const challengeText = JSON.stringify(phase16.challenge);
  for (const pattern of forbiddenF17Plus) {
    assert.equal(pattern.test(challengeText), false, `F16 challenge must not leak ${pattern}`);
  }

  // Scratch mission validation: runnableInSandbox: false, 8 rules, full any blocking
  assert.equal(phase16.scratchMission.runnableInSandbox, false);
  assert.equal(phase16.scratchMission.rules.length, 8);
  const scratchStarter = stripCommentsForRubric(phase16.scratchMission.starterCode, phase16.scratchMission.fileName).toLowerCase();
  const scratchRaw = phase16.scratchMission.solutionCode.toLowerCase();
  const scratchStripped = stripCommentsForRubric(phase16.scratchMission.solutionCode, phase16.scratchMission.fileName).toLowerCase();
  for (const rule of phase16.scratchMission.rules) {
    assert.equal(evaluateScratchRule(scratchStarter, rule), false, `F16 scratch starter must fail ${rule.id}`);
    assert.equal(evaluateScratchRule(scratchRaw, rule), true, `F16 scratch solution (raw) must pass ${rule.id}`);
    assert.equal(evaluateScratchRule(scratchStripped, rule), true, `F16 scratch solution (stripped) must pass ${rule.id}`);
  }
  const scratchCommentOnly = stripCommentsForRubric(
    "// import 'dotenv/config'; process.env.DATABASE_URL throw new Error('x'); cors({ origin: 'a' }); express.json(); new Pool({ connectionString: databaseUrl }); $1 deleted_at IS NULL Number(x); /api/v1/products LIMIT OFFSET /api/docs swaggerUi.serve swaggerUi.setup(s); app.use((e,q,r,n)=>r.status(500)); interface P {}",
    phase16.scratchMission.fileName
  ).toLowerCase();
  for (const rule of phase16.scratchMission.rules) {
    assert.equal(evaluateScratchRule(scratchCommentOnly, rule), false, `F16 comment-only must fail ${rule.id}`);
  }
  const r2 = phase16.scratchMission.rules.find((r) => r.id === 'r2')!;
  assert.equal(evaluateScratchRule("app.use(cors({ origin: '*' })); app.use(express.json());", r2), false);
  const r8 = phase16.scratchMission.rules.find((r) => r.id === 'r8')!;
  for (const badAny of [
    'interface P { x: any }',
    'interface P { x: string | any }',
    'interface P { x: Map<any, string> }',
    'interface P { fn: () => any }',
    'interface P { items: any[] }',
    'interface P { data: Record<string, any> }',
  ]) {
    assert.equal(evaluateScratchRule(badAny.toLowerCase(), r8), false, `F16 r8 must reject: ${badAny}`);
  }
  const scratchText = [
    phase16.scratchMission.title,
    phase16.scratchMission.milestoneName,
    phase16.scratchMission.scenario,
    ...phase16.scratchMission.requirements,
    ...phase16.scratchMission.guidedSteps.map((s) => `${s.title} ${s.instruction} ${s.whyItMatters} ${s.syntaxTip}`),
    phase16.scratchMission.starterCode,
    phase16.scratchMission.solutionCode,
    ...phase16.scratchMission.expectedOutput,
  ].join('\n');
  for (const pattern of forbiddenF17Plus) {
    assert.equal(pattern.test(scratchText), false, `F16 scratchMission must not leak ${pattern}`);
  }

  // Lab invariants: 4 steps, PowerShell 5.1 safety (0 &&, 0 echo ... >), macOS/Linux tracks, required keywords
  const labText = JSON.stringify(phase16.handsOnLab);
  for (const kw of [
    'tokokarsa-fullstack',
    '.env.example',
    '/api/v1/products',
    '/api/docs',
    'useSearchParams',
    'AbortController',
    'deleted_at IS NULL',
    'Number(',
    'npm.cmd',
    'curl.exe',
  ]) {
    assert.ok(labText.includes(kw), `F16 lab must mention ${kw}`);
  }
  for (const step of phase16.handsOnLab.steps) {
    const hasTerminal = (step.terminalBlocks?.length ?? 0) > 0;
    if (hasTerminal) {
      assert.ok(step.alternativeTrack, `F16 lab step ${step.id} must include macOS/Linux alternativeTrack`);
    }
    for (const block of step.terminalBlocks ?? []) {
      assert.equal(block.command.includes('&&'), false, `F16 lab ${step.id} must not use && in PowerShell`);
      assert.equal(/\becho\b.*>/i.test(block.command), false, `F16 lab ${step.id} must not use echo ... > in PowerShell`);
    }
  }
  for (const pattern of forbiddenF17Plus) {
    assert.equal(pattern.test(labText), false, `F16 lab must not leak ${pattern}`);
  }

  // Architecture guide leak check
  const archText = JSON.stringify(PHASE_ARCHITECTURE_GUIDES[16]);
  for (const pattern of forbiddenF17Plus) {
    assert.equal(pattern.test(archText), false, `F16 architecture guide must not leak ${pattern}`);
  }

  // Quiz validation: 2/3/3/2 key balance & natural length balance
  const counts = [0, 0, 0, 0];
  let longestCount = 0;
  let shortestCount = 0;
  for (const q of phase16.quiz) {
    counts[q.correctIndex]++;
    const lens = q.options.map((o) => o.length);
    const correctLen = lens[q.correctIndex];
    const otherLens = lens.filter((_, i) => i !== q.correctIndex);
    if (otherLens.every((l) => correctLen > l)) longestCount++;
    if (otherLens.every((l) => correctLen < l)) shortestCount++;
    const qText = [q.question, q.codeSnippet ?? '', ...q.options, q.explanation].join('\n');
    for (const pattern of forbiddenF17Plus) {
      assert.equal(pattern.test(qText), false, `F16 quiz ${q.id} must not leak ${pattern}`);
    }
  }
  assert.deepEqual(counts, [2, 3, 3, 2], `F16 quiz key distribution must be [2,3,3,2], got ${JSON.stringify(counts)}`);
  assert.ok(longestCount <= 4, `F16 quiz correct option strictly longest in ${longestCount}/10 (must be <= 4)`);
  assert.ok(shortestCount <= 4, `F16 quiz correct option strictly shortest in ${shortestCount}/10 (must be <= 4)`);
});
