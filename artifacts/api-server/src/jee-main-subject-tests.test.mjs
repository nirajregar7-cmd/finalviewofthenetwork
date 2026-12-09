import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildJeeMainSubjectTests } from './jee-main-subject-tests.ts';

const sourceDir = path.dirname(fileURLToPath(import.meta.url));
const physicsQuestions = JSON.parse(fs.readFileSync(path.join(sourceDir, 'jee-main-physics-question-bank.json'), 'utf8'));
const chemistryQuestions = JSON.parse(fs.readFileSync(path.join(sourceDir, 'jee-main-chemistry-question-bank.json'), 'utf8'));
const sourceNotes = {
  physics: 'Top 500 PYQs of JEE Main (Physics), MathonGo. User-supplied PDF; original page crops are shown.',
  chemistry: 'Photochemistry.pdf (user-supplied theory notes); original practice questions generated from its material.',
};

function assertCompleteSeries(series, pool, subject) {
  assert.equal(series.length, 30);
  const coveredIds = new Set();
  for (const exam of series) {
    assert.equal(exam.questions.length, 30, `${exam.slug} should have 30 questions`);
    assert.equal(exam.durationSeconds, 3600);
    assert.equal(exam.maxMarks, 120);
    assert.equal(new Set(exam.questions.map(question => question.id)).size, 30, `${exam.slug} repeats a question`);
    for (const question of exam.questions) coveredIds.add(question.id);
  }
  assert.equal(coveredIds.size, pool.length, `${subject} series should use its whole question pool`);
}

test('JEE Main Physics bank has 500 keyed, image-based PYQs with no missing source crops', () => {
  assert.equal(physicsQuestions.length, 500);
  assert.equal(new Set(physicsQuestions.map(question => question.id)).size, 500);
  assert.equal(physicsQuestions.filter(question => question.questionType === 'multiple_choice').length, 340);
  assert.equal(physicsQuestions.filter(question => question.questionType === 'numeric').length, 160);

  for (const question of physicsQuestions) {
    assert.ok(question.source.includes('PDF page'));
    assert.ok(question.imageUrl.startsWith('/api/aptitude/images/physics/'));
    const imagePath = path.join(sourceDir, 'public', 'jee-main-maths', 'physics', path.basename(question.imageUrl));
    assert.ok(fs.statSync(imagePath).size > 1000, `missing crop for ${question.id}`);
    if (question.questionType === 'multiple_choice') {
      assert.equal(question.options.length, 4);
      assert.ok(question.answerIndex >= 0 && question.answerIndex < 4);
    } else {
      assert.ok(Number.isFinite(question.answerValue));
      assert.equal(question.tolerance, 0.01);
    }
  }
});

test('JEE Main Physics tests contain 30 unique questions each and cover all 500 PYQs', () => {
  const series = buildJeeMainSubjectTests({
    slugPrefix: 'jee-main-physics-pyq',
    titlePrefix: 'JEE Main Physics PYQ Test',
    subjectName: 'Physics',
    sourceNote: sourceNotes.physics,
    questions: physicsQuestions,
  });
  assertCompleteSeries(series, physicsQuestions, 'Physics');
});

test('JEE Main Chemistry tests use original Photochemistry questions and cover the question pool', () => {
  assert.equal(chemistryQuestions.length, 90);
  assert.equal(new Set(chemistryQuestions.map(question => question.id)).size, 90);
  const series = buildJeeMainSubjectTests({
    slugPrefix: 'jee-main-chemistry-photochemistry',
    titlePrefix: 'JEE Main Chemistry · Photochemistry Test',
    subjectName: 'Chemistry · Photochemistry',
    sourceNote: sourceNotes.chemistry,
    questions: chemistryQuestions,
  });
  assertCompleteSeries(series, chemistryQuestions, 'Chemistry');
  for (const exam of series) {
    assert.ok(exam.questions.every(question => question.source.includes('Photochemistry.pdf')));
    assert.ok(exam.questions.every(question => question.explanation));
  }
});
