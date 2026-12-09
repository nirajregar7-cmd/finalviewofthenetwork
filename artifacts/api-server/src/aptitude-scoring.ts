export type AptitudeAnswer = number | string | null;

export type ScorableAptitudeQuestion = {
  id: string;
  options?: string[];
  questionType?: 'multiple_choice' | 'numeric';
  answerIndex?: number;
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
      const answered = answer !== null && answer !== undefined && String(answer).trim() !== '';
      const correct = question.questionType === 'numeric'
        ? answered &&
          question.answerValue !== undefined &&
          Number.isFinite(Number(answer)) &&
          Math.abs(Number(answer) - question.answerValue) <= (question.tolerance ?? 0)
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
