import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeAptitudeAnswer, scoreAptitudeAnswers } from './aptitude-scoring.ts';

test('numeric answers are validated and scored within the configured tolerance', () => {
  const question = {
    id: 'numeric-1',
    questionType: 'numeric',
    answerValue: 2.5,
    tolerance: 0.01,
    marksCorrect: 4,
    marksWrong: -1,
  };

  assert.deepEqual(normalizeAptitudeAnswer(question, '2.505'), { valid: true, value: '2.505' });
  assert.deepEqual(normalizeAptitudeAnswer(question, ''), { valid: false });
  assert.deepEqual(normalizeAptitudeAnswer(question, 'Infinity'), { valid: false });
  assert.deepEqual(normalizeAptitudeAnswer(question, '0x10'), { valid: false });
  assert.deepEqual(
    scoreAptitudeAnswers([question], { 'numeric-1': '2.505' }),
    { score: 4, correctCount: 1, answeredCount: 1 },
  );
  assert.deepEqual(
    scoreAptitudeAnswers([question], { 'numeric-1': '3' }),
    { score: -1, correctCount: 0, answeredCount: 1 },
  );
});

test('multiple-choice questions retain legacy scoring and validate option indexes', () => {
  const question = { id: 'mcq-1', options: ['a', 'b', 'c', 'd'], answerIndex: 2 };

  assert.deepEqual(normalizeAptitudeAnswer(question, 3), { valid: true, value: 3 });
  assert.deepEqual(normalizeAptitudeAnswer(question, 4), { valid: false });
  assert.deepEqual(
    scoreAptitudeAnswers([question], { 'mcq-1': 2 }),
    { score: 1, correctCount: 1, answeredCount: 1 },
  );
  assert.deepEqual(
    scoreAptitudeAnswers([question], { 'mcq-1': null }),
    { score: 0, correctCount: 0, answeredCount: 0 },
  );
});

test('multiple-select answers are normalized as sets and require every correct option', () => {
  const question = {
    id: 'msq-1',
    options: ['a', 'b', 'c', 'd'],
    questionType: 'multiple_select',
    answerIndices: [0, 2],
    marksCorrect: 2,
    marksWrong: 0,
  };

  assert.deepEqual(normalizeAptitudeAnswer(question, [2, 0]), { valid: true, value: [0, 2] });
  assert.deepEqual(normalizeAptitudeAnswer(question, []), { valid: false });
  assert.deepEqual(normalizeAptitudeAnswer(question, [0, 0]), { valid: false });
  assert.deepEqual(normalizeAptitudeAnswer(question, [4]), { valid: false });
  assert.deepEqual(
    scoreAptitudeAnswers([question], { 'msq-1': [2, 0] }),
    { score: 2, correctCount: 1, answeredCount: 1 },
  );
  assert.deepEqual(
    scoreAptitudeAnswers([question], { 'msq-1': [0] }),
    { score: 0, correctCount: 0, answeredCount: 1 },
  );
});
