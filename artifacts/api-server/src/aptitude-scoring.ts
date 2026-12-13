export type AptitudeAnswer = number | number[] | string | null;

export type ScorableAptitudeQuestion = {
  id: string;
  options?: string[];
  questionType?: 'multiple_choice' | 'multiple_select' | 'numeric';
  answerIndex?: number;
  answerIndices?: number[];
  answerValue?: number;
  tolerance?: number;
  marksCorrect?: number;
  marksWrong?: number;
};

export function normalizeAptitudeAnswer(
  question: ScorableAptitudeQuestion,
  value: unknown,
): { valid: true; value: AptitudeAnswer } | { valid: false } {
  if (value === null) return { valid: true, value: null };

  if (question.questionType === 'numeric') {
    if (typeof value !== 'number' && typeof value !== 'string') return { valid: false };
    const text = String(value).trim();
    if (
      !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text) ||
      text.length > 64 ||
      !Number.isFinite(Number(text))
    ) return { valid: false };
    return { valid: true, value: text };
  }

  const optionCount = question.options?.length ?? 4;
  if (question.questionType === 'multiple_select') {
    if (
      !Array.isArray(value) ||
      value.length === 0 ||
      value.some(index => !Number.isInteger(index) || index < 0 || index >= optionCount) ||
      new Set(value).size !== value.length
    ) return { valid: false };
    return { valid: true, value: [...value].sort((a, b) => a - b) };
  }

  if (!Number.isInteger(value) || Number(value) < 0 || Number(value) >= optionCount) {
    return { valid: false };
  }
  return { valid: true, value: Number(value) };
}

export function scoreAptitudeAnswers(
  questions: ScorableAptitudeQuestion[],
  answers: Record<string, AptitudeAnswer>,
) {
  return questions.reduce(
    (result, question) => {
      const answer = answers[question.id];
      const answered = Array.isArray(answer)
        ? answer.length > 0
        : answer !== null && answer !== undefined && String(answer).trim() !== '';
      const correct = question.questionType === 'numeric'
        ? answered &&
          question.answerValue !== undefined &&
          Number.isFinite(Number(answer)) &&
          Math.abs(Number(answer) - question.answerValue) <= (question.tolerance ?? 0)
        : question.questionType === 'multiple_select'
          ? Array.isArray(answer) &&
            Array.isArray(question.answerIndices) &&
            answer.length === question.answerIndices.length &&
            answer.every(index => question.answerIndices?.includes(index))
          : answer === question.answerIndex;

      return {
        score: result.score + (correct
          ? (question.marksCorrect ?? 1)
          : answered
            ? (question.marksWrong ?? 0)
            : 0),
        correctCount: result.correctCount + (correct ? 1 : 0),
        answeredCount: result.answeredCount + (answered ? 1 : 0),
      };
    },
    { score: 0, correctCount: 0, answeredCount: 0 },
  );
}
