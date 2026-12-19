import assert from 'node:assert/strict';
import test from 'node:test';
import { PHASES } from '../src/data/curriculum';
import {
  diagnoseChallengeMismatch,
  isRunnableJsFile,
  normalizeChallengeToken,
  stripCommentsForRubric,
} from '../src/utils/codeSandbox';
import {
  calculatePhaseBreakdown,
  createDefaultProgress,
  createEmptyPhaseProgress,
  SUBMODULES_PER_PHASE,
  TOTAL_PHASES,
} from '../src/utils/storage';

test('curriculum has all 10 phases and 6 submodules per phase', () => {
  assert.equal(PHASES.length, TOTAL_PHASES);
  for (let i = 0; i < TOTAL_PHASES; i++) {
    const phase = PHASES[i];
    assert.equal(phase.id, i);
    assert.equal(
      phase.submodules.length,
      SUBMODULES_PER_PHASE,
      `Phase ${i} should have ${SUBMODULES_PER_PHASE} submodules`
    );
    assert.ok(phase.handsOnLab.steps.length > 0, `Phase ${i} should have lab steps`);
  }
});

test('all challenge blanks, scratch rules, and quiz answers are valid', () => {
  for (const phase of PHASES) {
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
  assert.equal(labsSource.includes('"typecheck": "tsc -b"'), true, 'Client package.json uses tsc -b');
  assert.equal(labsSource.includes('"esbuild":'), true, 'Server package.json declares esbuild');
  assert.equal(labsSource.includes('docker build -t tokokarsa-pos'), true, 'Phase 08 tests docker build');
  assert.equal(labsSource.includes('docker exec -it tokokarsa-db psql'), true, 'Docker track verifies psql');

  for (const file of [
    'src/data/phase2.ts',
    'src/data/phase5.ts',
    'src/data/phase7.ts',
    'src/data/phase8.ts',
    'src/data/phase9.ts',
    'src/data/phaseArchitectureGuides.ts',
  ]) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(content.includes('unit_price_at_sale'), false, `${file} should use unit_price`);
    assert.equal(content.includes('invoice_no'), false, `${file} should use invoice_number`);
    assert.equal(content.includes('executeCheckoutSafe'), false, `${file} should use executePosCheckout`);
  }
});
