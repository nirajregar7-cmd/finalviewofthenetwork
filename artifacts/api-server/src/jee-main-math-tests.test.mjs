import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const sourceDir = path.dirname(fileURLToPath(import.meta.url));
const tests = JSON.parse(fs.readFileSync(path.join(sourceDir, 'jee-main-math-tests.json'), 'utf8'));

test('JEE Main mathematics series contains 13 complete, text-based 25+5 timed tests', () => {
  assert.equal(tests.length, 13);
  const questionIds = new Set();

  for (const exam of tests) {
    assert.equal(exam.questions.length, 30);
    assert.equal(exam.questions.filter((question) => question.questionType === 'multiple_choice').length, 25);
    assert.equal(exam.questions.filter((question) => question.questionType === 'numeric').length, 5);
    assert.equal(exam.durationSeconds, 3600);
    assert.equal(exam.maxMarks, 120);

    for (const question of exam.questions) {
      assert.ok(!questionIds.has(question.id), `duplicate source question ${question.id}`);
      questionIds.add(question.id);
      assert.equal(question.imageUrl, undefined);
      assert.ok(question.textLayout);
      assert.ok(question.textLayout.width > 0);
      assert.ok(question.textLayout.height > 0);
      assert.ok(question.textLayout.items.length > 0);
      assert.ok(question.textLayout.items.every((item) =>
        typeof item.text === 'string' &&
        Number.isFinite(item.x) &&
        Number.isFinite(item.top) &&
        Number.isFinite(item.fontSize) &&
        item.fontSize > 0 &&
        Number.isFinite(item.width) &&
        item.width > 0 &&
        ['serif', 'sans-serif', 'monospace'].includes(item.fontFamily),
      ));
      assert.ok(question.source.includes('PDF page'));

      if (question.questionType === 'multiple_choice') {
        assert.ok(question.answerIndex >= 0 && question.answerIndex < question.options.length);
        assert.equal(question.options.length, 4);
        assert.equal(question.choiceLabels.length, 4);
      } else {
        assert.ok(Number.isFinite(question.answerValue));
        assert.ok(Number.isFinite(question.tolerance));
      }
    }
  }
});
