export type JeeMainSubjectQuestion = {
  id: string;
  prompt: string;
  options: string[];
  questionType?: 'multiple_choice' | 'numeric';
  answerIndex?: number;
  answerValue?: number;
  tolerance?: number;
  choiceLabels?: string[];
  marksCorrect?: number;
  marksWrong?: number;
  imageUrl?: string;
  source?: string;
  explanation?: string;
};

type JeeMainSubjectSeriesConfig = {
  slugPrefix: string;
  titlePrefix: string;
  subjectName: string;
  sourceNote: string;
  questions: JeeMainSubjectQuestion[];
};

const TEST_COUNT = 30;
const QUESTIONS_PER_TEST = 30;
const TEST_DURATION_SECONDS = 60 * 60;
const TEST_MAX_MARKS = QUESTIONS_PER_TEST * 4;

export function buildJeeMainSubjectTests({
  slugPrefix,
  titlePrefix,
  subjectName,
  sourceNote,
  questions: questionPool,
}: JeeMainSubjectSeriesConfig) {
  const questionIds = new Set(questionPool.map(question => question.id));
  if (questionPool.length < QUESTIONS_PER_TEST || questionIds.size !== questionPool.length) {
    throw new Error(`${subjectName} question pool must contain at least 30 uniquely identified questions.`);
  }

  const normalizedQuestions = questionPool.map(question => ({
    ...question,
    questionType: question.questionType ?? 'multiple_choice',
    source: question.source ?? sourceNote,
  }));

  return Array.from({ length: TEST_COUNT }, (_, testIndex) => {
    const testNumber = String(testIndex + 1).padStart(2, '0');
    const startIndex = Math.floor(testIndex * normalizedQuestions.length / TEST_COUNT);
    const testQuestions = Array.from({ length: QUESTIONS_PER_TEST }, (_, questionIndex) =>
      normalizedQuestions[(startIndex + questionIndex) % normalizedQuestions.length],
    );

    return {
      id: `${slugPrefix}-test-${testNumber}`,
      slug: `${slugPrefix}-${testNumber}`,
      title: `${titlePrefix} ${testNumber}`,
      description: `30 timed ${subjectName} questions. Questions may repeat across tests, but not within a test.`,
      durationSeconds: TEST_DURATION_SECONDS,
      maxMarks: TEST_MAX_MARKS,
      questions: testQuestions,
      sourceNote,
    };
  });
}
