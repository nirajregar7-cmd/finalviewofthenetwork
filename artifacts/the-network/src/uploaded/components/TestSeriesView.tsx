import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowUpRight, BookOpen, ClipboardList, FileSearch, Loader2, Search } from 'lucide-react';
import { api, ApiRequestError } from '../../api';
import type { User } from '../types';
import { AptitudeExamPanel } from './AptitudeExamPanel';

type ExamCategory = 'School & entrance' | 'Government jobs' | 'Banking' | 'Graduation & teaching';

type Exam = {
  id: string;
  name: string;
  category: ExamCategory;
  description: string;
  officialUrl: string;
  officialSource: string;
};

const exams: Exam[] = [
  {
    id: 'jee-main',
    name: 'JEE Main',
    category: 'School & entrance',
    description: 'Engineering entrance exam for admission to NITs, IIITs and other participating institutes.',
    officialUrl: 'https://jeemain.nta.nic.in/',
    officialSource: 'National Testing Agency',
  },
  {
    id: 'jee-advanced',
    name: 'JEE Advanced',
    category: 'School & entrance',
    description: 'Advanced engineering entrance exam for admission to the IITs.',
    officialUrl: 'https://jeeadv.ac.in/',
    officialSource: 'JEE Advanced',
  },
  {
    id: 'neet-ug',
    name: 'NEET UG',
    category: 'School & entrance',
    description: 'National entrance exam for undergraduate medical programmes.',
    officialUrl: 'https://neet.nta.nic.in/',
    officialSource: 'National Testing Agency',
  },
  {
    id: 'cuet-ug',
    name: 'CUET UG',
    category: 'School & entrance',
    description: 'Common entrance exam for undergraduate admissions at participating universities.',
    officialUrl: 'https://cuet.nta.nic.in/',
    officialSource: 'National Testing Agency',
  },
  {
    id: 'nda',
    name: 'NDA',
    category: 'School & entrance',
    description: 'UPSC entrance examination for admission to the National Defence Academy and Naval Academy.',
    officialUrl: 'https://upsc.gov.in/examinations/previous-question-papers',
    officialSource: 'UPSC previous question papers',
  },
  {
    id: 'clat',
    name: 'CLAT',
    category: 'School & entrance',
    description: 'Common Law Admission Test for participating National Law Universities.',
    officialUrl: 'https://consortiumofnlus.ac.in/',
    officialSource: 'Consortium of NLUs',
  },
  {
    id: 'upsc-cse',
    name: 'UPSC CSE (Prelims)',
    category: 'Government jobs',
    description: 'Civil Services Examination preliminary stage conducted by UPSC.',
    officialUrl: 'https://upsc.gov.in/examinations/previous-question-papers',
    officialSource: 'UPSC previous question papers',
  },
  {
    id: 'ssc-cgl',
    name: 'SSC CGL',
    category: 'Government jobs',
    description: 'Combined Graduate Level recruitment examination.',
    officialUrl: 'https://ssc.gov.in/',
    officialSource: 'Staff Selection Commission',
  },
  {
    id: 'ssc-chsl',
    name: 'SSC CHSL',
    category: 'Government jobs',
    description: 'Combined Higher Secondary Level recruitment examination.',
    officialUrl: 'https://ssc.gov.in/',
    officialSource: 'Staff Selection Commission',
  },
  {
    id: 'ssc-gd',
    name: 'SSC GD',
    category: 'Government jobs',
    description: 'Constable recruitment examination conducted by SSC.',
    officialUrl: 'https://ssc.gov.in/',
    officialSource: 'Staff Selection Commission',
  },
  {
    id: 'rrb-ntpc',
    name: 'RRB NTPC',
    category: 'Government jobs',
    description: 'Railway recruitment examination for Non-Technical Popular Categories.',
    officialUrl: 'https://indianrailways.gov.in/',
    officialSource: 'Indian Railways — choose your regional RRB',
  },
  {
    id: 'rrb-group-d',
    name: 'RRB Group D',
    category: 'Government jobs',
    description: 'Railway recruitment examination for various Level 1 posts.',
    officialUrl: 'https://indianrailways.gov.in/',
    officialSource: 'Indian Railways — choose your regional RRB',
  },
  {
    id: 'ibps-po',
    name: 'IBPS PO',
    category: 'Banking',
    description: 'Common recruitment process for Probationary Officers at participating banks.',
    officialUrl: 'https://www.ibps.in/',
    officialSource: 'Institute of Banking Personnel Selection',
  },
  {
    id: 'ibps-clerk',
    name: 'IBPS Clerk',
    category: 'Banking',
    description: 'Common recruitment process for clerical posts at participating banks.',
    officialUrl: 'https://www.ibps.in/',
    officialSource: 'Institute of Banking Personnel Selection',
  },
  {
    id: 'sbi-po',
    name: 'SBI PO',
    category: 'Banking',
    description: 'State Bank of India Probationary Officer recruitment examination.',
    officialUrl: 'https://sbi.bank.in/web/careers',
    officialSource: 'State Bank of India Careers',
  },
  {
    id: 'sbi-clerk',
    name: 'SBI Clerk',
    category: 'Banking',
    description: 'State Bank of India Junior Associate (Customer Support & Sales) recruitment.',
    officialUrl: 'https://sbi.bank.in/web/careers',
    officialSource: 'State Bank of India Careers',
  },
  {
    id: 'gate',
    name: 'GATE',
    category: 'Graduation & teaching',
    description: 'Graduate Aptitude Test in Engineering for postgraduate admission and recruitment.',
    officialUrl: 'https://gate2026.iitg.ac.in/QPs-answer-keys.html',
    officialSource: 'GATE 2026 master question papers & answer keys',
  },
  {
    id: 'cat',
    name: 'CAT',
    category: 'Graduation & teaching',
    description: 'Common Admission Test for postgraduate management programmes at IIMs.',
    officialUrl: 'https://iimcat.ac.in/',
    officialSource: 'CAT official portal',
  },
  {
    id: 'ugc-net',
    name: 'UGC NET',
    category: 'Graduation & teaching',
    description: 'Eligibility test for Assistant Professor and Junior Research Fellowship.',
    officialUrl: 'https://ugcnet.nta.nic.in/',
    officialSource: 'National Testing Agency',
  },
  {
    id: 'ctet',
    name: 'CTET',
    category: 'Graduation & teaching',
    description: 'Central Teacher Eligibility Test for aspiring teachers.',
    officialUrl: 'https://ctet.nic.in/',
    officialSource: 'Central Teacher Eligibility Test',
  },
];

const categories: Array<'All exams' | ExamCategory> = [
  'All exams',
  'School & entrance',
  'Government jobs',
  'Banking',
  'Graduation & teaching',
];

type PublishedTest = {
  slug: string;
  title: string;
  subject?: string;
  description: string;
  durationSeconds: number;
  maxMarks: number;
  sourceNote: string;
  questionCount: number;
};

const fallbackJeeMathTests: PublishedTest[] = Array.from({ length: 13 }, (_, index) => {
  const testNumber = String(index + 1).padStart(2, '0');
  return {
    slug: `jee-main-maths-pyq-${testNumber}`,
    title: `JEE Main Mathematics PYQ Test ${testNumber}`,
    subject: 'Mathematics',
    description: '25 objective and 5 numerical-entry questions from the MathonGo JEE Main Mathematics PYQ book.',
    durationSeconds: 3600,
    maxMarks: 120,
    sourceNote: 'Top 500 PYQs of JEE Main (Mathematics) - MathonGo',
    questionCount: 30,
  };
});

const fallbackJeePhysicsTests: PublishedTest[] = Array.from({ length: 30 }, (_, index) => {
  const testNumber = String(index + 1).padStart(2, '0');
  return {
    slug: `jee-main-physics-pyq-${testNumber}`,
    title: `JEE Main Physics PYQ Test ${testNumber}`,
    subject: 'Physics',
    description: '30 timed Physics PYQs with original question diagrams and equations.',
    durationSeconds: 3600,
    maxMarks: 120,
    sourceNote: 'Top 500 PYQs of JEE Main (Physics), MathonGo',
    questionCount: 30,
  };
});

const fallbackJeeChemistryTests: PublishedTest[] = Array.from({ length: 30 }, (_, index) => {
  const testNumber = String(index + 1).padStart(2, '0');
  return {
    slug: `jee-main-chemistry-photochemistry-${testNumber}`,
    title: `JEE Main Chemistry · Photochemistry Test ${testNumber}`,
    subject: 'Chemistry',
    description: '30 original multiple-choice questions based on the supplied Photochemistry notes.',
    durationSeconds: 3600,
    maxMarks: 120,
    sourceNote: 'Photochemistry.pdf (user-supplied theory notes)',
    questionCount: 30,
  };
});

const fallbackJeeTests = [
  ...fallbackJeeMathTests,
  ...fallbackJeePhysicsTests,
  ...fallbackJeeChemistryTests,
];

const fallbackGatePracticeSpecs = [
  { slugPrefix: 'gate-ee-general-aptitude', titlePrefix: 'GATE General Aptitude Practice', subject: 'General Aptitude', questionCount: 10, maxMarks: 15 },
  { slugPrefix: 'gate-ee-engineering-mathematics', titlePrefix: 'GATE Engineering Mathematics Practice', subject: 'Engineering Mathematics', questionCount: 10, maxMarks: 13 },
  { slugPrefix: 'gate-ee-network-theory', titlePrefix: 'GATE EE Network Theory Practice', subject: 'Network Theory', questionCount: 11, maxMarks: 18 },
  { slugPrefix: 'gate-ee-digital-circuits', titlePrefix: 'GATE EE Digital Circuits Practice', subject: 'Digital Circuits', questionCount: 11, maxMarks: 18 },
  { slugPrefix: 'gate-ee-signals-systems', titlePrefix: 'GATE EE Signals & Systems Practice', subject: 'Signals & Systems', questionCount: 11, maxMarks: 18 },
  { slugPrefix: 'gate-ee-electrical-machines', titlePrefix: 'GATE EE Electrical Machines Practice', subject: 'Electrical Machines', questionCount: 12, maxMarks: 18 },
];

const fallbackGateTests: PublishedTest[] = [
  ...fallbackGatePracticeSpecs.flatMap((spec) =>
    Array.from({ length: 5 }, (_, index) => {
      const seriesNumber = String(index + 1).padStart(2, '0');
      return {
        slug: `${spec.slugPrefix}-${seriesNumber}`,
        title: `${spec.titlePrefix} ${seriesNumber}`,
        subject: spec.subject,
        description: `${spec.questionCount} original ${spec.subject} questions in 30 minutes.`,
        durationSeconds: 1800,
        maxMarks: spec.maxMarks,
        sourceNote: 'Original practice questions; not copied from PYQs.',
        questionCount: spec.questionCount,
      };
    }),
  ),
  ...Array.from({ length: 10 }, (_, index) => {
    const seriesNumber = String(index + 1).padStart(2, '0');
    return {
      slug: `gate-ee-full-mock-${seriesNumber}`,
      title: `GATE EE Full-Length Practice Mock ${seriesNumber}`,
      subject: 'Full-length mock',
      description: '65 original GATE-format questions · 180 minutes · 100 marks. Focuses on General Aptitude, Engineering Mathematics, Network Theory, Digital Circuits, Signals & Systems, and Electrical Machines; it does not cover the full GATE EE syllabus.',
      durationSeconds: 180 * 60,
      maxMarks: 100,
      sourceNote: 'Original practice questions; not copied from PYQs.',
      questionCount: 65,
    };
  }),
];

const jeeSubjectPrefixes = [
  { prefix: 'jee-main-maths-pyq-', count: 13 },
  { prefix: 'jee-main-physics-pyq-', count: 30 },
  { prefix: 'jee-main-chemistry-photochemistry-', count: 30 },
];

function getPublishedTestSubject(test: PublishedTest) {
  if (test.subject) return test.subject;
  if (test.slug.startsWith('jee-main-maths-pyq-')) return 'Mathematics';
  if (test.slug.startsWith('jee-main-physics-pyq-')) return 'Physics';
  if (test.slug.startsWith('jee-main-chemistry-photochemistry-')) return 'Chemistry';
  if (test.slug.startsWith('gate-ee-general-aptitude-')) return 'General Aptitude';
  if (test.slug.startsWith('gate-ee-engineering-mathematics-')) return 'Engineering Mathematics';
  if (test.slug.startsWith('gate-ee-network-theory-')) return 'Network Theory';
  if (test.slug.startsWith('gate-ee-digital-circuits-')) return 'Digital Circuits';
  if (test.slug.startsWith('gate-ee-signals-systems-')) return 'Signals & Systems';
  if (test.slug.startsWith('gate-ee-electrical-machines-')) return 'Electrical Machines';
  if (test.slug.startsWith('gate-ee-full-mock-')) return 'Full-length mock';
  return undefined;
}

function hasCompleteJeeTestCatalog(tests: PublishedTest[]) {
  return jeeSubjectPrefixes.every(({ prefix, count }) =>
    tests.filter((test) => test.slug.startsWith(prefix)).length >= count,
  );
}

function hasCompleteGateTestCatalog(tests: PublishedTest[]) {
  return fallbackGateTests.every(({ slug }) => tests.some((test) => test.slug === slug));
}

interface TestSeriesViewProps {
  currentUser?: User;
  onSignIn?: () => void;
}

export function TestSeriesView({ currentUser, onSignIn }: TestSeriesViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof categories)[number]>('All exams');
  const [selectedExamId, setSelectedExamId] = useState(exams[0].id);
  const [selectedSubject, setSelectedSubject] = useState('All subjects');
  const [publishedTests, setPublishedTests] = useState<PublishedTest[]>([]);
  const [testsLoading, setTestsLoading] = useState(Boolean(currentUser));
  const [testsNotice, setTestsNotice] = useState<string | null>(null);
  const [selectedTestSlug, setSelectedTestSlug] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    if (!currentUser) {
      setPublishedTests([...fallbackJeeTests, ...fallbackGateTests]);
      setTestsNotice('Previewing JEE Main and GATE EE test series. Sign in to attempt; the updated API must be running to load questions and save your score.');
      setTestsLoading(false);
      return () => {
        active = false;
      };
    }

    const showFallbackTests = (notice: string | null, additionalTests: PublishedTest[] = []) => {
      const existingSlugs = new Set(additionalTests.map((test) => test.slug));
      const missingJeeTests = hasCompleteJeeTestCatalog(additionalTests)
        ? []
        : fallbackJeeTests.filter((test) => !existingSlugs.has(test.slug));
      const missingGateTests = hasCompleteGateTestCatalog(additionalTests)
        ? []
        : fallbackGateTests.filter((test) => !existingSlugs.has(test.slug));
      if (active) {
        setPublishedTests([...additionalTests, ...missingJeeTests, ...missingGateTests]);
        const missingCatalogs = [
          missingJeeTests.length > 0 ? 'JEE Main' : '',
          missingGateTests.length > 0 ? 'GATE EE' : '',
        ].filter(Boolean);
        setTestsNotice(missingCatalogs.length > 0
          ? `${notice ? `${notice} ` : ''}Showing ${missingCatalogs.join(' and ')} preview entries; updated API content is required to attempt them.`
          : notice);
      }
    };

    api.aptitude.listExams()
      .then((data: { exams?: PublishedTest[] }) => {
        const availableTests = Array.isArray(data.exams) ? data.exams : [];
        showFallbackTests(null, availableTests);
      })
      .catch(async (error: unknown) => {
        if (error instanceof ApiRequestError && (error.status === 404 || error.status === 405)) {
          let additionalTests: PublishedTest[] = [];
          try {
            const data = await api.aptitude.getExam(currentUser.id);
            if (data.exam) {
              additionalTests = [{
                slug: data.exam.slug || 'gate-general-aptitude-15',
                title: data.exam.title,
                description: data.exam.description,
                durationSeconds: data.exam.durationSeconds,
                maxMarks: data.exam.maxMarks,
                sourceNote: data.exam.sourceNote,
                questionCount: data.exam.questionCount,
              }];
            }
          } catch {
            showFallbackTests('The test catalogue could not be loaded from the server.');
            return;
          }
          showFallbackTests('The full test catalogue is not available yet.', additionalTests);
          return;
        }
        showFallbackTests('The test server is unavailable. Showing the test list, but attempts cannot start until the API is running.');
      })
      .finally(() => {
        if (active) setTestsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [currentUser?.id]);

  const filteredExams = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return exams.filter((exam) => {
      const matchesCategory = category === 'All exams' || exam.category === category;
      const matchesQuery = !normalizedQuery
        || `${exam.name} ${exam.category} ${exam.description}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const selectedExam = filteredExams.find((exam) => exam.id === selectedExamId) ?? filteredExams[0];
  const allExamTests = selectedExam
    ? publishedTests.filter((test) => test.slug.startsWith(`${selectedExam.id}-`))
    : [];
  const examTests = ['jee-main', 'gate'].includes(selectedExam?.id ?? '') && selectedSubject !== 'All subjects'
    ? allExamTests.filter((test) => getPublishedTestSubject(test) === selectedSubject)
    : allExamTests;
  const selectedTest = examTests.find((test) => test.slug === selectedTestSlug);

  useEffect(() => {
    if (!selectedTest) return;
    const previousOverflow = document.body.style.overflow;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedTestSlug(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [selectedTest?.slug]);

  useEffect(() => {
    setSelectedTestSlug(null);
    setSelectedSubject('All subjects');
  }, [selectedExam?.id]);

  useEffect(() => {
    setSelectedTestSlug(null);
  }, [selectedSubject]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-4 pb-28 sm:px-6 sm:py-5 lg:px-8">
      <header className="mb-4 overflow-hidden rounded-3xl bg-gradient-to-br from-[#202b66] via-[#35428b] to-[#5a4bb5] p-4 text-white shadow-lg sm:mb-6 sm:p-8">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-200">Exam preparation hub</p>
        <h1 className="mt-1 text-xl font-black tracking-tight sm:mt-2 sm:text-3xl">Test Series & Previous Year Papers</h1>
        <p className="mt-2 hidden max-w-2xl text-xs leading-5 text-indigo-100 sm:mt-3 sm:block sm:text-sm sm:leading-6">
          Browse official previous-year papers and take timed practice tests, with saved attempts and score review.
        </p>
        <div className="mt-3 hidden flex-wrap gap-2 text-[9px] font-bold text-indigo-100 sm:mt-5 sm:flex sm:text-[10px]">
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">20 exams</span>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">Official sources</span>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">Timed tests · saved scores</span>
        </div>
      </header>

      {testsNotice && (
        <p className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-semibold leading-4 text-amber-800 sm:mb-4 sm:px-4 sm:py-3 sm:text-xs">
          {testsNotice}
        </p>
      )}

      <section aria-label="Exam list" className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
        <div className="min-w-0">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search exams..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <div className="mt-3 hidden gap-2 overflow-x-auto pb-2 lg:flex" aria-label="Filter by exam group">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full border px-3 py-2 text-[11px] font-bold transition ${
                  category === item
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-700'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <label className="mt-2 block lg:hidden">
            <span className="mb-1 block text-[11px] font-bold text-slate-600">Choose exam</span>
            <select
              aria-label="Choose exam"
              value={selectedExam?.id ?? ''}
              onChange={(event) => setSelectedExamId(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-bold text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            >
              {!selectedExam && <option value="">No matching exams</option>}
              {categories.slice(1).map((examCategory) => {
                const categoryExams = filteredExams.filter((exam) => exam.category === examCategory);
                return categoryExams.length > 0 ? (
                  <optgroup key={examCategory} label={examCategory}>
                    {categoryExams.map((exam) => (
                      <option key={exam.id} value={exam.id}>{exam.name}</option>
                    ))}
                  </optgroup>
                ) : null;
              })}
            </select>
          </label>

          {selectedExam && (
            <div className="mt-2 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3 lg:hidden">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[9px] font-black uppercase tracking-wider text-indigo-600">Selected exam</p>
                  <h2 className="truncate text-sm font-black text-slate-900">{selectedExam.name}</h2>
                </div>
                <span className="shrink-0 text-right text-[10px] font-semibold text-slate-600">
                  {testsLoading ? 'Loading tests…' : `${examTests.length} tests available`}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-slate-600">{selectedExam.description}</p>
              <a
                href={selectedExam.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-indigo-700"
              >
                Official source <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          )}

          <div className="mt-3 hidden gap-3 lg:grid lg:grid-cols-2">
            {filteredExams.map((exam) => (
              <button
                key={exam.id}
                type="button"
                aria-pressed={selectedExam?.id === exam.id}
                onClick={() => setSelectedExamId(exam.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  selectedExamId === exam.id
                    ? 'border-indigo-300 bg-indigo-50 shadow-sm ring-1 ring-indigo-100'
                    : 'border-slate-200 bg-white hover:border-indigo-200 hover:shadow-sm'
                }`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="text-sm font-black text-slate-900">{exam.name}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-[9px] font-bold text-slate-500">{exam.category}</span>
                </span>
                <span className="mt-2 block text-[11px] leading-5 text-slate-500">{exam.description}</span>
              </button>
            ))}
          </div>

          {filteredExams.length === 0 && (
            <p className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
              No exams match that search. Try another exam name or group.
            </p>
          )}
        </div>

        <aside className="hidden h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-5 lg:block">
          {selectedExam ? (
            <>
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-indigo-600">Selected exam</p>
              <h2 className="mt-2 text-xl font-black text-slate-900">{selectedExam.name}</h2>
              <p className="mt-2 text-xs leading-5 text-slate-600">{selectedExam.description}</p>

              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-3">
                  <div className="flex items-center gap-2 text-xs font-black text-slate-800">
                    <FileSearch className="h-4 w-4 text-indigo-600" /> PYQs & answer keys
                  </div>
                  <p className="mt-1 text-[11px] leading-4 text-slate-600">
                    Check the official portal for published question papers, response sheets and answer keys.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                  <div className="flex items-center gap-2 text-xs font-black text-slate-800">
                    <BookOpen className="h-4 w-4 text-indigo-600" /> Syllabus & exam pattern
                  </div>
                  <p className="mt-1 text-[11px] leading-4 text-slate-600">
                    Use the latest official notification; syllabus and availability can change by exam year.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                  <div className="flex items-center gap-2 text-xs font-black text-slate-800">
                    <ClipboardList className="h-4 w-4 text-indigo-600" /> Timed test series
                  </div>
                  {testsLoading ? (
                    <p className="mt-2 flex items-center gap-2 text-[11px] text-slate-500"><Loader2 className="h-3.5 w-3.5 animate-spin" /> Checking published tests…</p>
                  ) : examTests.length > 0 ? (
                    <p className="mt-1 text-[11px] leading-4 text-slate-600">
                      {examTests.length} timed {examTests.length === 1 ? 'test is' : 'tests are'} available
                      {selectedExam.id === 'jee-main' && selectedSubject !== 'All subjects' ? ` for ${selectedSubject}` : ' for this exam'}.
                    </p>
                  ) : (
                    <p className="mt-1 text-[11px] leading-4 text-slate-600">
                      No timed test has been published for this exam yet. We will not fill this with made-up questions.
                    </p>
                  )}
                </div>
              </div>

              <a
                href={selectedExam.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-xs font-black text-white transition hover:bg-indigo-700"
              >
                Open {selectedExam.officialSource}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-2 text-center text-[10px] leading-4 text-slate-400">
                Opens an external official website. Paper availability varies by exam and year.
              </p>
            </>
          ) : (
            <p className="text-sm text-slate-500">Choose an exam to view its official resources.</p>
          )}
        </aside>
      </section>

      {selectedExam && !testsLoading && examTests.length > 0 && (
        <section className="mt-6" aria-label={`${selectedExam.name} timed tests`}>
          <div className="mb-3">
            <h2 className="text-lg font-black text-slate-900">Available timed tests</h2>
            <p className="mt-1 text-xs text-slate-500">Choose a published set to review its details and start an anytime attempt.</p>
          </div>
          {['jee-main', 'gate'].includes(selectedExam.id) && (
          <div className="mb-3 flex flex-wrap gap-2" aria-label={`Filter by ${selectedExam.name} subject`}>
            {(selectedExam.id === 'jee-main'
              ? ['All subjects', 'Mathematics', 'Physics', 'Chemistry']
              : ['All subjects', 'General Aptitude', 'Engineering Mathematics', 'Network Theory', 'Digital Circuits', 'Signals & Systems', 'Electrical Machines', 'Full-length mock']
            ).map((subject) => (
                <button
                  key={subject}
                  type="button"
                  aria-pressed={selectedSubject === subject}
                  onClick={() => setSelectedSubject(subject)}
                  className={`rounded-full border px-3 py-2 text-[11px] font-bold transition ${
                    selectedSubject === subject
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-700'
                  }`}
                >
                  {subject}
                </button>
              ))}
            </div>
          )}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {examTests.map((test) => (
              <button
                key={test.slug}
                type="button"
                aria-pressed={selectedTestSlug === test.slug}
                onClick={() => setSelectedTestSlug(test.slug)}
                className={`rounded-2xl border p-4 text-left transition ${
                  selectedTestSlug === test.slug
                    ? 'border-indigo-300 bg-indigo-50 shadow-sm ring-1 ring-indigo-100'
                    : 'border-slate-200 bg-white hover:border-indigo-200 hover:shadow-sm'
                }`}
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="text-sm font-black text-slate-900">{test.title}</span>
                  {['jee-main', 'gate'].includes(selectedExam.id) && getPublishedTestSubject(test) && (
                    <span className="shrink-0 rounded-full bg-indigo-50 px-2 py-1 text-[9px] font-bold text-indigo-700">
                      {getPublishedTestSubject(test)}
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-[11px] leading-5 text-slate-500">{test.description}</span>
                <span className="mt-3 inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">
                  {Math.ceil(test.durationSeconds / 60)} min · {test.questionCount} questions · {test.maxMarks} marks
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {selectedTest && typeof document !== 'undefined' && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedTest.title} timed exam`}
          className="fixed inset-0 z-[120] flex h-[100dvh] flex-col bg-slate-50"
        >
          <header className="z-10 flex min-h-14 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-3 py-2 shadow-sm sm:px-5">
            <button
              type="button"
              onClick={() => setSelectedTestSlug(null)}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
              aria-label="Return to test list"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Test list</span>
            </button>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-sm font-black text-slate-900">{selectedTest.title}</h2>
              <p className="truncate text-[10px] font-semibold text-slate-500">
                {Math.ceil(selectedTest.durationSeconds / 60)} minutes · {selectedTest.questionCount} questions · {selectedTest.maxMarks} marks
              </p>
            </div>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-3 sm:px-5 sm:py-4">
            <div className="mx-auto w-full max-w-7xl">
              {currentUser ? (
                <AptitudeExamPanel
                  key={selectedTest.slug}
                  currentUser={currentUser}
                  examSlug={selectedTest.slug}
                  autoStart
                />
              ) : (
                <div className="mx-auto mt-8 max-w-md rounded-2xl border border-indigo-200 bg-white p-5 text-center shadow-sm">
                  <h3 className="text-base font-black text-slate-900">{selectedTest.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Sign in to start this {Math.ceil(selectedTest.durationSeconds / 60)}-minute timed exam and save your score.
                  </p>
                  {onSignIn && (
                    <button
                      type="button"
                      onClick={onSignIn}
                      className="mt-4 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
                    >
                      Log in to start
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
