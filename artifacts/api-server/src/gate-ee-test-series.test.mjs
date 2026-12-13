import assert from 'node:assert/strict';
import test from 'node:test';
import { buildGateEeTestSeries, GATE_EE_TEST_SLUGS, GATE_EE_TEST_SUBJECTS } from './gate-ee-test-series.ts';

test('GATE EE catalog contains five practice sets per subject and ten complete mocks', () => {
  const tests = buildGateEeTestSeries();
  const mocks = tests.filter((exam) => exam.slug.startsWith('gate-ee-full-mock-'));

  assert.equal(tests.length, 40);
  assert.equal(GATE_EE_TEST_SLUGS.length, tests.length);
  assert.equal(tests.filter((exam) => !exam.slug.startsWith('gate-ee-full-mock-')).length, 30);
  assert.equal(mocks.length, 10);
  for (const mock of mocks) {
    assert.equal(mock.questions.length, 65);
    assert.equal(mock.durationSeconds, 180 * 60);
    assert.equal(mock.maxMarks, 100);
  }
  for (const exam of tests) {
    assert.ok(GATE_EE_TEST_SUBJECTS[exam.slug]);
    assert.equal(exam.questions.reduce((total, question) => total + question.marksCorrect, 0), exam.maxMarks);
  }
  assert.deepEqual(
    tests.map((exam) => exam.slug).sort(),
    [
      'gate-ee-digital-circuits-01',
      'gate-ee-digital-circuits-02',
      'gate-ee-digital-circuits-03',
      'gate-ee-digital-circuits-04',
      'gate-ee-digital-circuits-05',
      'gate-ee-electrical-machines-01',
      'gate-ee-electrical-machines-02',
      'gate-ee-electrical-machines-03',
      'gate-ee-electrical-machines-04',
      'gate-ee-electrical-machines-05',
      'gate-ee-engineering-mathematics-01',
      'gate-ee-engineering-mathematics-02',
      'gate-ee-engineering-mathematics-03',
      'gate-ee-engineering-mathematics-04',
      'gate-ee-engineering-mathematics-05',
      'gate-ee-full-mock-01',
      'gate-ee-full-mock-02',
      'gate-ee-full-mock-03',
      'gate-ee-full-mock-04',
      'gate-ee-full-mock-05',
      'gate-ee-full-mock-06',
      'gate-ee-full-mock-07',
      'gate-ee-full-mock-08',
      'gate-ee-full-mock-09',
      'gate-ee-full-mock-10',
      'gate-ee-general-aptitude-01',
      'gate-ee-general-aptitude-02',
      'gate-ee-general-aptitude-03',
      'gate-ee-general-aptitude-04',
      'gate-ee-general-aptitude-05',
      'gate-ee-network-theory-01',
      'gate-ee-network-theory-02',
      'gate-ee-network-theory-03',
      'gate-ee-network-theory-04',
      'gate-ee-network-theory-05',
      'gate-ee-signals-systems-01',
      'gate-ee-signals-systems-02',
      'gate-ee-signals-systems-03',
      'gate-ee-signals-systems-04',
      'gate-ee-signals-systems-05',
    ].sort(),
  );
});

test('GATE practice questions use unique IDs and exercise MCQ, MSQ, and NAT formats', () => {
  const tests = buildGateEeTestSeries();
  const questions = tests.find((exam) => exam.slug === 'gate-ee-full-mock-01').questions;
  const questionIds = questions.map((question) => question.id);

  assert.equal(new Set(questionIds).size, questionIds.length);
  assert.ok(questions.some((question) => question.questionType === 'multiple_choice'));
  assert.ok(questions.some((question) => question.questionType === 'multiple_select'));
  assert.ok(questions.some((question) => question.questionType === 'numeric'));
  assert.ok(questions.every((question) => question.source.includes('not copied from a PYQ')));
  for (const exam of tests) {
    for (const question of exam.questions) {
      if (question.questionType === 'multiple_choice') {
        assert.ok(Number.isInteger(question.answerIndex));
        assert.ok(question.answerIndex >= 0 && question.answerIndex < question.options.length);
      } else if (question.questionType === 'multiple_select') {
        assert.ok(question.answerIndices.length > 0);
        assert.equal(new Set(question.answerIndices).size, question.answerIndices.length);
        assert.ok(question.answerIndices.every((index) => index >= 0 && index < question.options.length));
      } else {
        assert.ok(Number.isFinite(question.answerValue));
      }
    }
  }
  const mockPrompts = tests
    .filter((exam) => exam.slug.startsWith('gate-ee-full-mock-'))
    .flatMap((exam) => exam.questions.map((question) => question.prompt));
  assert.equal(new Set(mockPrompts).size, 650);
  assert.notDeepEqual(
    tests.find((exam) => exam.slug === 'gate-ee-network-theory-01').questions.map((question) => question.prompt),
    tests.find((exam) => exam.slug === 'gate-ee-network-theory-02').questions.map((question) => question.prompt),
  );
});
