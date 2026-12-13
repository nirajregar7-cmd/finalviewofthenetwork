export type GateQuestionType = 'multiple_choice' | 'multiple_select' | 'numeric';

export type GateQuestion = {
  id: string;
  prompt: string;
  options: string[];
  questionType: GateQuestionType;
  answerIndex?: number;
  answerIndices?: number[];
  answerValue?: number;
  tolerance?: number;
  marksCorrect: number;
  marksWrong: number;
  source: string;
  explanation: string;
};

type GateTestSeed = {
  id: string;
  slug: string;
  title: string;
  description: string;
  durationSeconds: number;
  maxMarks: number;
  questions: GateQuestion[];
  sourceNote: string;
};

const source = 'Original GATE-style practice question; not copied from a PYQ.';
const sourceNote = 'Original GATE-format practice questions. Exact previous-year papers and answer keys are linked from the official GATE archive.';

function mcq(
  id: string,
  prompt: string,
  options: string[],
  answerIndex: number,
  marksCorrect: number,
  explanation: string,
): GateQuestion {
  return {
    id,
    prompt,
    options,
    questionType: 'multiple_choice',
    answerIndex,
    marksCorrect,
    marksWrong: marksCorrect === 1 ? -1 / 3 : -2 / 3,
    source,
    explanation,
  };
}

function msq(
  id: string,
  prompt: string,
  options: string[],
  answerIndices: number[],
  marksCorrect: number,
  explanation: string,
): GateQuestion {
  return {
    id,
    prompt,
    options,
    questionType: 'multiple_select',
    answerIndices,
    marksCorrect,
    marksWrong: 0,
    source,
    explanation,
  };
}

function nat(
  id: string,
  prompt: string,
  answerValue: number,
  marksCorrect: number,
  explanation: string,
  tolerance = 0.01,
): GateQuestion {
  return {
    id,
    prompt,
    options: [],
    questionType: 'numeric',
    answerValue,
    tolerance,
    marksCorrect,
    marksWrong: 0,
    source,
    explanation,
  };
}

const generalAptitude: GateQuestion[] = [
  mcq('gate-ee-ga-01', 'The sequence 2, 6, 12, 20, 30, ... follows a simple pattern. The next term is', ['36', '40', '42', '44'], 2, 1, 'The terms are n(n + 1), so the next term is 6 × 7 = 42.'),
  mcq('gate-ee-ga-02', 'A vehicle covers equal distances at 30 km/h and 60 km/h. Its average speed over the total journey is', ['40 km/h', '45 km/h', '48 km/h', '50 km/h'], 0, 1, 'For equal distances, the average speed is the harmonic mean: 2 × 30 × 60 / (30 + 60) = 40 km/h.'),
  mcq('gate-ee-ga-03', 'The word closest in meaning to “concise” is', ['Brief', 'Uncertain', 'Elaborate', 'Repetitive'], 0, 1, 'Concise means brief while conveying the necessary information.'),
  mcq('gate-ee-ga-04', 'A price is increased by 10% and then reduced by 10%. The final price is', ['unchanged', '1% lower than the original', '1% higher than the original', '10% lower than the original'], 1, 1, 'For an original price P, the result is 1.1 × 0.9P = 0.99P.'),
  mcq('gate-ee-ga-05', 'The median of 4, 6, 9, 11 and 18 is', ['6', '8', '9', '11'], 2, 1, 'The middle value of the ordered list is 9.'),
  mcq('gate-ee-ga-06', 'A bag contains 4 white and 3 black counters. Two counters are selected without replacement. The probability that both are white is', ['1/7', '2/7', '3/7', '4/7'], 1, 2, 'The probability is (4/7)(3/6) = 2/7.'),
  mcq('gate-ee-ga-07', 'A team of 5 people completes a task in 12 days. At the same rate, 8 people complete it in', ['6 days', '7.5 days', '8 days', '9.6 days'], 1, 2, 'The work is 5 × 12 = 60 person-days; 60/8 = 7.5 days.'),
  msq('gate-ee-ga-08', 'For real numbers x and y, which statements must be true?', ['(x + y)² = x² + 2xy + y²', 'x² ≥ 0', 'x² + y² = 0 implies x = y = 0', 'x + y = 0 implies x = y'], [0, 1, 2], 2, 'The first three are algebraic or non-negativity identities; x + y = 0 does not require x = y.'),
  mcq('gate-ee-ga-09', 'In a group, 60% study mathematics, 45% study physics and 25% study both. The percentage studying neither is', ['10%', '20%', '25%', '30%'], 1, 2, 'The union is 60 + 45 − 25 = 80%; therefore 20% study neither.'),
  nat('gate-ee-ga-10', 'A machine produces 120 units in 3 hours at a constant rate. How many units will it produce in 7 hours?', 280, 2, 'The rate is 40 units/hour, so 7 hours gives 280 units.', 0),
];

const engineeringMathematics: GateQuestion[] = [
  mcq('gate-ee-math-01', 'The determinant of the matrix [[2, 1], [5, 3]] is', ['-1', '0', '1', '11'], 2, 1, 'The determinant is 2 × 3 − 1 × 5 = 1.'),
  nat('gate-ee-math-02', 'Evaluate the integral of 3x² from x = 0 to x = 2.', 8, 1, 'The antiderivative is x³; its change from 0 to 2 is 8.', 0),
  mcq('gate-ee-math-03', 'The value of d(e^(2x))/dx at x = 0 is', ['1', '2', 'e', '2e'], 1, 1, 'The derivative is 2e^(2x), which equals 2 at x = 0.'),
  mcq('gate-ee-math-04', 'The eigenvalues of [[3, 0], [0, -1]] are', ['3 and -1', '2 and 0', '3 and 1', '-3 and 1'], 0, 1, 'A diagonal matrix has its diagonal entries as eigenvalues.'),
  msq('gate-ee-math-05', 'For a real symmetric matrix A, which statements are always true?', ['All eigenvalues of A are real', 'A is orthogonally diagonalizable', 'All eigenvalues of A are positive', 'Eigenvectors for distinct eigenvalues are orthogonal'], [0, 1, 3], 1, 'The spectral theorem gives real eigenvalues and an orthonormal eigenbasis; positivity is not guaranteed.'),
  nat('gate-ee-math-06', 'The smaller root of x² − 5x + 6 = 0 is', 2, 1, 'The polynomial factors as (x − 2)(x − 3).', 0),
  mcq('gate-ee-math-07', 'The probability density f(x) = 2x on 0 ≤ x ≤ 1 has mean', ['1/3', '1/2', '2/3', '1'], 2, 1, 'The mean is ∫₀¹ x·2x dx = 2/3.'),
  nat('gate-ee-math-08', 'Evaluate the integral of e^x from x = 0 to x = ln(2).', 1, 2, 'The value is e^(ln 2) − e^0 = 2 − 1 = 1.', 0),
  mcq('gate-ee-math-09', 'If x + y = 3 and x − y = 1, the value of xy is', ['1', '2', '3', '4'], 1, 2, 'Solving gives x = 2 and y = 1, so xy = 2.'),
  mcq('gate-ee-math-10', 'The solution of dy/dx + y = 0 with y(0) = 2 is', ['2e^x', '2e^(−x)', 'e^(−2x)', '2 − x'], 1, 2, 'The solution is y = Ce^(−x); applying the initial condition gives C = 2.'),
];

const networkTheory: GateQuestion[] = [
  mcq('gate-ee-nt-01', 'A 10 V ideal source is connected across 2 Ω and 3 Ω resistors in series. The current is', ['1 A', '2 A', '3 A', '5 A'], 1, 1, 'The series resistance is 5 Ω, so the current is 10/5 = 2 A.'),
  mcq('gate-ee-nt-02', 'The equivalent resistance of 6 Ω and 3 Ω connected in parallel is', ['1 Ω', '2 Ω', '3 Ω', '9 Ω'], 1, 1, 'The equivalent is (6 × 3)/(6 + 3) = 2 Ω.'),
  nat('gate-ee-nt-03', 'An RC circuit has R = 2 kΩ and C = 5 μF. Its time constant in milliseconds is', 10, 1, 'τ = RC = 2000 × 5 μF = 0.01 s = 10 ms.', 0),
  mcq('gate-ee-nt-04', 'An ideal 12 V source is in series with a 4 Ω resistor. The Thevenin voltage at the open-circuit output terminals is', ['0 V', '3 V', '8 V', '12 V'], 3, 1, 'With an open circuit, no current flows through the series resistor, so its voltage drop is zero.'),
  nat('gate-ee-nt-05', 'A Thevenin equivalent has Vth = 12 V and Rth = 4 Ω. The maximum power transferable to a resistive load, in watts, is', 9, 2, 'At maximum power, RL = Rth and Pmax = Vth²/(4Rth) = 144/16 = 9 W.', 0),
  nat('gate-ee-nt-06', 'A total current of 6 A enters two parallel branches of 2 Ω and 4 Ω. The current through the 4 Ω branch, in amperes, is', 2, 2, 'Current division gives I4 = 6 × 2/(2 + 4) = 2 A.', 0),
  nat('gate-ee-nt-07', 'A 10 Ω resistor is connected to v(t) = 100 cos(100t) V. The steady-state RMS current, in amperes, is', 7.071, 2, 'The RMS voltage is 100/√2 V, so Irms = 100/(10√2) ≈ 7.071 A.', 0.01),
  nat('gate-ee-nt-08', 'A series RLC circuit has L = 0.1 H and C = 100 μF. Its resonant angular frequency, rounded to the nearest integer in rad/s, is', 316, 2, 'ω₀ = 1/√(LC) = 1/√(10⁻⁵) ≈ 316.23 rad/s.', 1),
  nat('gate-ee-nt-09', 'A 10 V step is applied to an initially uncharged RC circuit with time constant 2 ms. The capacitor voltage at t = 2 ms, in volts, is', 6.32, 2, 'vc = 10(1 − e^(−t/τ)); at t = τ this is 6.32 V.', 0.02),
  msq('gate-ee-nt-10', 'Which statements are valid for lumped electrical networks?', ['Kirchhoff’s current law follows from charge conservation', 'Kirchhoff’s voltage law applies when the lumped-circuit assumptions hold', 'Superposition applies to linear circuits', 'Superposition applies to every nonlinear circuit'], [0, 1, 2], 2, 'KCL and KVL follow from conservation laws under circuit assumptions; superposition requires linearity.'),
  mcq('gate-ee-nt-11', 'For a sinusoidal source v(t) = Vm cos(ωt) applied to a pure inductor L, the current', ['lags voltage by 90°', 'leads voltage by 90°', 'is in phase with voltage', 'lags voltage by 180°'], 0, 2, 'Inductor impedance is jωL, so current lags voltage by 90°.'),
];

const digitalCircuits: GateQuestion[] = [
  mcq('gate-ee-dc-01', 'The Boolean expression A + AB simplifies to', ['A', 'B', 'AB', 'A + B'], 0, 1, 'By the absorption law, A + AB = A.'),
  mcq('gate-ee-dc-02', 'The binary sum 1011₂ + 0110₂ is', ['10001₂', '10011₂', '11001₂', '11101₂'], 0, 1, '11 + 6 = 17, which is 10001₂.'),
  mcq('gate-ee-dc-03', 'The output of a three-input XOR gate is 1 when the number of inputs equal to 1 is', ['even', 'odd', 'exactly one', 'exactly two'], 1, 1, 'Cascaded XOR computes odd parity.'),
  mcq('gate-ee-dc-04', 'A positive-edge-triggered D flip-flop has D = 1 just before the active edge. Immediately after that edge, Q is', ['0', '1', 'unchanged', 'undefined'], 1, 1, 'A D flip-flop transfers D to Q on the active clock edge.'),
  mcq('gate-ee-dc-05', 'The 8-bit two’s-complement representation of −13 is', ['11110011', '11110101', '00001101', '10001101'], 0, 2, 'Invert 00001101 and add one: 11110010 + 1 = 11110011.'),
  nat('gate-ee-dc-06', 'The number of distinct states in a 4-bit binary counter is', 16, 2, 'A counter with four state bits has 2⁴ = 16 states.', 0),
  msq('gate-ee-dc-07', 'Which statements about a standard Gray-code sequence are true?', ['Adjacent code words differ in one bit', 'The code is cyclic with the last and first words differing in one bit', 'It is a weighted positional code', 'A reflected Gray code can be generated recursively'], [0, 1, 3], 2, 'Reflected Gray code has unit-distance adjacency, is cyclic, and has a recursive construction; it is not a weighted code.'),
  mcq('gate-ee-dc-08', 'An 8-to-1 multiplexer requires how many select inputs?', ['2', '3', '4', '8'], 1, 2, 'Three select bits address 2³ = 8 data inputs.'),
  mcq('gate-ee-dc-09', 'For a NOR-based SR latch, the input combination S = R = 1 is', ['the hold condition', 'the set condition', 'the reset condition', 'the forbidden condition'], 3, 2, 'For an active-high NOR SR latch, S = R = 1 forces both outputs low and is forbidden.'),
  nat('gate-ee-dc-10', 'A 5-bit ripple counter is driven by a 3.2 MHz clock. The frequency at its most significant output, in kHz, is', 100, 2, 'The MSB toggles at f/2⁵ = 3.2 MHz/32 = 100 kHz.', 0),
  mcq('gate-ee-dc-11', 'A synchronous binary counter differs from a ripple counter because', ['all flip-flops receive the same clock', 'it has no flip-flops', 'its output is analog', 'it cannot count down'], 0, 2, 'In a synchronous counter, all flip-flops share the clock; next-state logic controls toggling.'),
];

const signalsSystems: GateQuestion[] = [
  mcq('gate-ee-ss-01', 'For an LTI system, convolution of x(t) with δ(t) produces', ['0', 'x(t)', 'dx(t)/dt', 'x(−t)'], 1, 1, 'The impulse is the identity element for convolution.'),
  mcq('gate-ee-ss-02', 'The fundamental period of cos(5t) is', ['π/5', '2π/5', '5π', '10π'], 1, 1, 'For angular frequency 5 rad/s, T = 2π/5.'),
  mcq('gate-ee-ss-03', 'The Laplace transform of e^(−3t)u(t) is', ['1/(s − 3)', '1/(s + 3), Re(s) > −3', 's/(s + 3)', '3/(s + 3)'], 1, 1, 'The unilateral/right-sided transform is 1/(s + 3), with ROC Re(s) > −3.'),
  mcq('gate-ee-ss-04', 'The discrete-time sequence h[n] = δ[n] + δ[n − 1] has length', ['1', '2', '3', 'infinite'], 1, 1, 'It is nonzero only at n = 0 and n = 1.'),
  nat('gate-ee-ss-05', 'A sinusoid has angular frequency 20π rad/s. Its frequency in hertz is', 10, 2, 'f = ω/(2π) = 20π/(2π) = 10 Hz.', 0),
  mcq('gate-ee-ss-06', 'An LTI system with impulse response h(t) = e^(−2t)u(t) is', ['causal and BIBO stable', 'causal but not BIBO stable', 'noncausal and stable', 'noncausal and unstable'], 0, 2, 'It is causal and ∫₀∞ e^(−2t)dt = 1/2 is finite.'),
  nat('gate-ee-ss-07', 'The DC gain of H(s) = 5/(s + 5) is', 1, 2, 'At s = 0, H(0) = 5/5 = 1.', 0),
  msq('gate-ee-ss-08', 'Which statements about Fourier transforms and LTI systems are true?', ['Convolution in time corresponds to multiplication in frequency', 'A real-valued signal has conjugate-symmetric Fourier transform', 'Every finite-energy signal is periodic', 'The Fourier transform of an even real signal is real and even'], [0, 1, 3], 2, 'The first, second, and fourth are standard Fourier properties; finite energy does not imply periodicity.'),
  mcq('gate-ee-ss-09', 'The frequency response of h(t) = e^(−t)u(t) at ω = 0 is', ['0', '1', 'j', '−1'], 1, 2, 'H(jω) = 1/(1 + jω); at DC it equals 1.'),
  nat('gate-ee-ss-10', 'An ideal sampler must sample a bandlimited signal with highest frequency 4 kHz at a rate strictly greater than how many kHz to avoid aliasing?', 8, 2, 'The Nyquist rate is twice the highest frequency: 8 kHz; the sampling rate must be greater than it.', 0),
  mcq('gate-ee-ss-11', 'The discrete-time sinusoid x[n] = cos(πn/3) has fundamental period', ['3', '6', '12', 'infinite'], 1, 2, 'A period N satisfies (π/3)N = 2πk; the smallest positive integer period is 6.'),
];

const electricalMachines: GateQuestion[] = [
  mcq('gate-ee-em-01', 'An ideal transformer has Ns/Np = 2. If the primary voltage is 230 V, the secondary voltage is', ['115 V', '230 V', '460 V', '920 V'], 2, 1, 'For an ideal transformer, Vs/Vp = Ns/Np = 2.'),
  nat('gate-ee-em-02', 'The synchronous speed of a 4-pole machine supplied at 50 Hz, in rpm, is', 1500, 1, 'Ns = 120f/P = 120 × 50/4 = 1500 rpm.', 0),
  nat('gate-ee-em-03', 'An induction motor has synchronous speed 1500 rpm and rotor speed 1440 rpm. Its slip in percent is', 4, 1, 's = (1500 − 1440)/1500 × 100 = 4%.', 0),
  mcq('gate-ee-em-04', 'At standstill, the rotor frequency of a 50 Hz induction motor is', ['0 Hz', '25 Hz', '50 Hz', '100 Hz'], 2, 1, 'At standstill, slip s = 1, so rotor frequency fr = sf = 50 Hz.'),
  mcq('gate-ee-em-05', 'For a transformer, the principal components of core loss are', ['hysteresis and eddy-current losses', 'copper and friction losses', 'windage and stray-load losses', 'dielectric and brush losses'], 0, 1, 'Alternating core flux produces hysteresis and eddy-current losses.'),
  nat('gate-ee-em-06', 'A balanced three-phase load draws 10 A from a 400 V line at 0.8 power factor. Its real power in kW, rounded to two decimals, is', 5.54, 1, 'P = √3 V_L I_L cosφ = √3 × 400 × 10 × 0.8 ≈ 5.54 kW.', 0.01),
  mcq('gate-ee-em-07', 'The rotor current frequency of a 50 Hz induction motor operating at 4% slip is', ['0.5 Hz', '2 Hz', '4 Hz', '50 Hz'], 1, 2, 'Rotor frequency is sf = 0.04 × 50 = 2 Hz.'),
  msq('gate-ee-em-08', 'Which statements about a conventional transformer are true?', ['It transfers power by mutual induction', 'Its core loss is approximately constant at fixed voltage and frequency', 'It can change frequency', 'Copper loss varies approximately with the square of load current'], [0, 1, 3], 2, 'A transformer transfers power magnetically, core loss is nearly fixed at rated conditions, and copper loss is I²R; frequency is unchanged.'),
  mcq('gate-ee-em-09', 'A DC shunt motor starter is used mainly because', ['the armature resistance is small and starting current can be excessive', 'the field winding has zero resistance', 'the motor cannot develop starting torque', 'it changes the supply frequency'], 0, 2, 'At standstill, back EMF is zero; the small armature resistance would otherwise allow a large current.'),
  nat('gate-ee-em-10', 'A 50 Hz, 6-pole induction motor runs at 960 rpm. Its slip in percent is', 4, 2, 'Synchronous speed is 120 × 50/6 = 1000 rpm, so slip = (1000 − 960)/1000 × 100 = 4%.', 0),
  mcq('gate-ee-em-11', 'For an ideal transformer, a 5:1 turns ratio (primary:secondary) with a 10 Ω load on the secondary appears at the primary as', ['2 Ω', '10 Ω', '50 Ω', '250 Ω'], 3, 2, 'Impedance is reflected by the square of the turns ratio: (5/1)² × 10 = 250 Ω.'),
  msq('gate-ee-em-12', 'Which conditions are desirable before connecting two transformers in parallel?', ['Same polarity', 'Compatible voltage ratios and tap settings', 'Compatible phase sequence for three-phase units', 'Different frequency ratings'], [0, 1, 2], 2, 'Correct polarity, voltage ratio, and phase sequence are essential; frequency ratings must match.'),
];

const allQuestions = [
  ...generalAptitude,
  ...engineeringMathematics,
  ...networkTheory,
  ...digitalCircuits,
  ...signalsSystems,
  ...electricalMachines,
];

const questionsForPractice = [
  { slug: 'gate-ee-general-aptitude-01', title: 'GATE General Aptitude Practice 01', subject: 'General Aptitude', questions: generalAptitude },
  { slug: 'gate-ee-engineering-mathematics-01', title: 'GATE Engineering Mathematics Practice 01', subject: 'Engineering Mathematics', questions: engineeringMathematics },
  { slug: 'gate-ee-network-theory-01', title: 'GATE EE Network Theory Practice 01', subject: 'Network Theory', questions: networkTheory },
  { slug: 'gate-ee-digital-circuits-01', title: 'GATE EE Digital Circuits Practice 01', subject: 'Digital Circuits', questions: digitalCircuits },
  { slug: 'gate-ee-signals-systems-01', title: 'GATE EE Signals & Systems Practice 01', subject: 'Signals & Systems', questions: signalsSystems },
  { slug: 'gate-ee-electrical-machines-01', title: 'GATE EE Electrical Machines Practice 01', subject: 'Electrical Machines', questions: electricalMachines },
];

type VariantQuestionFactory = (id: string, variant: number, marks: number) => GateQuestion;

const variantQuestionFactories: Record<string, VariantQuestionFactory[]> = {
  'general-aptitude': [
    (id, v, marks) => {
      const n = v + 3;
      const answer = (n + 3) ** 2;
      return mcq(id, `The sequence ${n ** 2}, ${(n + 1) ** 2}, ${(n + 2) ** 2}, ... follows the same pattern. What is the next term?`, [answer - 3, answer, answer + 3, answer + 8].map(String), 1, marks, 'The terms are consecutive squares; the next is the square of the next integer.');
    },
    (id, v, marks) => {
      const slower = 18 + 3 * v;
      const answer = 4 * slower / 3;
      return mcq(id, `A trip has two equal-distance legs at ${slower} km/h and ${2 * slower} km/h. What is the average speed?`, [answer - 4, answer, answer + 4, answer + 8].map(value => `${value} km/h`), 1, marks, 'For equal distances, average speed is the harmonic mean of the two speeds.');
    },
    (id, v, marks) => {
      const vocabularyOptions: Array<[string, string[]]> = [
        ['meticulous', ['Careful', 'Careless', 'Impatient', 'Uncertain']],
        ['obsolete', ['Outdated', 'Current', 'Useful', 'Frequent']],
        ['alleviate', ['Reduce', 'Increase', 'Measure', 'Predict']],
        ['ambiguous', ['Unclear', 'Certain', 'Brief', 'Accurate']],
        ['resilient', ['Robust', 'Fragile', 'Rigid', 'Temporary']],
        ['scarce', ['Rare', 'Common', 'Plentiful', 'Ordinary']],
        ['impartial', ['Unbiased', 'Unequal', 'Unclear', 'Uncertain']],
        ['coherent', ['Logical', 'Confused', 'Incomplete', 'Unrelated']],
        ['inadvertent', ['Unintentional', 'Deliberate', 'Careful', 'Repeated']],
      ];
      const [word, options] = vocabularyOptions[(v - 1) % vocabularyOptions.length];
      return mcq(id, `The word closest in meaning to “${word}” is`, options, 0, marks, `${word} means ${options[0].toLowerCase()}.`);
    },
    (id, v, marks) => {
      const percent = 10 + 5 * v;
      return nat(id, `A price is increased by ${percent}% and then decreased by the same percentage. What is the net percentage change? Enter the signed change.`, -(percent * percent / 100), marks, 'The combined multiplier is (1 + p/100)(1 − p/100) = 1 − p²/100.', 0.01);
    },
    (id, v, marks) => {
      const answer = v + 4;
      return nat(id, `Find the median of the five ordered values ${v}, ${v + 2}, ${v + 4}, ${v + 6}, and ${v + 8}.`, answer, marks, 'For five ordered values, the median is the third value.', 0);
    },
    (id, v, marks) => {
      const red = v + 3;
      const blue = v + 2;
      const total = red + blue;
      const options = [`${red * (red - 1)}/${total * (total - 1)}`, `${red}/${total}`, `${red * (red - 1)}/${total * total}`, '1/2'];
      return mcq(id, `A bag has ${red} red and ${blue} blue balls. Two are drawn without replacement. What is the probability that both are red?`, options, 0, marks, 'Multiply the probability of drawing a red ball first by the conditional probability of drawing another red ball.');
    },
    (id, v, marks) => {
      const people = v + 4;
      const days = v + 6;
      const workers = v + 8;
      const answer = Math.round(people * days / workers * 100) / 100;
      return nat(id, `${people} people complete a task in ${days} days. At the same rate, how many days will ${workers} people take?`, answer, marks, 'Work is constant in person-days; divide total person-days by the new workforce.', 0.01);
    },
    (id, v, marks) => msq(id, `Let u = x + ${v} and w = y − ${v}, where x and y are real. Which statements must be true?`, ['(u + w)² = u² + 2uw + w²', 'u² ≥ 0', 'u² + w² = 0 implies u = w = 0', 'u + w = 0 implies u = w'], [0, 1, 2], marks, 'The first three are identities or non-negativity facts; the final implication is false in general.'),
    (id, v, marks) => {
      const math = 40 + 2 * v;
      const physics = 30 + 2 * v;
      const both = 10 + v;
      const neither = 100 - math - physics + both;
      return mcq(id, `In a group, ${math}% study mathematics, ${physics}% study physics and ${both}% study both. What percentage study neither?`, [neither, neither + 5, neither - 5, neither + 10].map(value => `${value}%`), 0, marks, 'Use inclusion-exclusion to find the percentage studying at least one subject, then subtract from 100%.');
    },
    (id, v, marks) => {
      const rate = 25 + 5 * v;
      const hours = v + 2;
      return nat(id, `A machine makes ${rate} units per hour. How many units will it make in ${hours} hours at the same rate?`, rate * hours, marks, 'Multiply the constant hourly rate by the operating time.', 0);
    },
  ],
  'engineering-mathematics': [
    (id, v, marks) => {
      const answer = (v + 1) * (v + 2) - 6;
      return mcq(id, `Evaluate the determinant of [[${v + 1}, 2], [3, ${v + 2}]].`, [answer - 1, answer, answer + 1, answer + 2].map(String), 1, marks, 'For a 2 by 2 matrix, the determinant is the product of the main diagonal minus the product of the other diagonal.');
    },
    (id, v, marks) => nat(id, `Evaluate the integral of 2x from x = 0 to x = ${v + 2}.`, (v + 2) ** 2, marks, 'An antiderivative is x²; evaluate it at the two limits.', 0),
    (id, v, marks) => mcq(id, `What is the derivative of e^(${v + 1}x) at x = 0?`, [v + 1, v + 2, 2 * v + 3, 2 * v + 5].map(String), 0, marks, 'By the chain rule, the derivative is (v + 1)e^((v + 1)x).'),
    (id, v, marks) => mcq(id, `The eigenvalues of the diagonal matrix [[${v + 2}, 0], [0, -${v + 1}]] are`, [`${v + 2} and -${v + 1}`, `${v + 1} and -${v + 2}`, `${2 * v + 3} and 0`, `${v + 2} and ${v + 1}`], 0, marks, 'The eigenvalues of a diagonal matrix are its diagonal entries.'),
    (id, v, marks) => msq(id, `For any real symmetric matrix A of order ${v + 1}, which statements are always true?`, ['All eigenvalues are real', 'A is orthogonally diagonalizable', 'All eigenvalues must be positive', 'Eigenvectors for distinct eigenvalues are orthogonal'], [0, 1, 3], marks, 'These are consequences of the spectral theorem; positive eigenvalues are not guaranteed.'),
    (id, v, marks) => nat(id, `The roots of x² − ${2 * v + 3}x + ${(v + 1) * (v + 2)} = 0 are consecutive integers. Enter the smaller root.`, v + 1, marks, 'The polynomial factors as (x − (v + 1))(x − (v + 2)).', 0),
    (id, v, marks) => mcq(id, `A random variable has density f(x) = ${v + 1}x^${v} on 0 ≤ x ≤ 1. Its mean is`, [`${v + 1}/${v + 2}`, `${v}/${v + 1}`, '1/2', '1'], 0, marks, 'The expectation is the integral of x f(x) from 0 to 1, equal to (v + 1)/(v + 2).'),
    (id, v, marks) => nat(id, `Evaluate the integral of e^x from x = 0 to x = ln(${v + 2}).`, v + 1, marks, 'The integral is e^(ln(v + 2)) − 1.', 0),
    (id, v, marks) => nat(id, `If x + y = ${2 * v + 3} and x − y = 1, find xy.`, (v + 1) * (v + 2), marks, 'Solving the two linear equations gives x = v + 2 and y = v + 1.', 0),
    (id, v, marks) => mcq(id, `The solution of dy/dx + ${v + 1}y = 0 with y(0) = ${v + 2} is`, [`${v + 2}e^(-${v + 1}x)`, `${v + 2}e^(${v + 1}x)`, `${v + 1}e^(-${v + 2}x)`, `${v + 2} − (${v + 1})x`], 0, marks, 'The first-order homogeneous equation has solution y = Ce^(-(v + 1)x); use the initial condition to find C.'),
  ],
  'network-theory': [
    (id, v, marks) => {
      const answer = 2 * (v + 2);
      return mcq(id, `A source of ${2 * (2 * v + 5)} V drives series resistors of ${v + 2} Ω and ${v + 3} Ω. What is the voltage across the ${v + 2} Ω resistor?`, [answer, answer + 2, answer + 4, answer - 2].map(value => `${value} V`), 0, marks, 'The total resistance is 2v + 5 Ω, so the current is 2 A; multiply by the required resistance.');
    },
    (id, v, marks) => nat(id, `Resistors of ${3 * v} Ω and ${6 * v} Ω are connected in parallel. Find the equivalent resistance in ohms.`, 2 * v, marks, 'The parallel equivalent is the product divided by the sum.', 0),
    (id, v, marks) => nat(id, `An RC circuit has R = ${v + 1} kΩ and C = ${v + 2} μF. Find the time constant in milliseconds.`, (v + 1) * (v + 2), marks, 'A kilohm multiplied by a microfarad gives a millisecond.', 0),
    (id, v, marks) => mcq(id, `An ideal ${5 * (v + 1)} V source is in series with a resistor. With the output open-circuited, the Thevenin voltage at the output is`, [`${5 * (v + 1)} V`, '0 V', `${v + 1} V`, `${10 * (v + 1)} V`], 0, marks, 'No current flows with an open circuit, so the series resistor has no voltage drop.'),
    (id, v, marks) => nat(id, `A Thevenin source has Vth = ${4 * (v + 1)} V and Rth = ${2 * (v + 1)} Ω. Find the maximum load power in watts.`, 2 * (v + 1), marks, 'Maximum power occurs when load resistance equals Rth; Pmax = Vth²/(4Rth).', 0),
    (id, v, marks) => nat(id, `A total current of ${3 * (v + 1)} A enters parallel branches of 2 Ω and 4 Ω. Find the current through the 4 Ω branch.`, v + 1, marks, 'Current division gives I4 = Itotal × 2/(2 + 4).', 0),
    (id, v, marks) => nat(id, `A sinusoidal voltage with peak value ${100 + 20 * v} V is applied to a ${10 + 2 * v} Ω resistor. Find the RMS current in amperes.`, 10 / Math.sqrt(2), marks, 'The peak current is Vpeak/R = 10 A; RMS current is the peak divided by √2.', 0.01),
    (id, v, marks) => nat(id, `A series RLC circuit has L = 0.1 H and C = ${100 / ((v + 1) ** 2)} μF. Find its resonant angular frequency in rad/s, to the nearest integer.`, Math.round(1 / Math.sqrt(0.1 * (100 / ((v + 1) ** 2)) * 1e-6)), marks, 'The resonant angular frequency is 1/√(LC).', 0),
    (id, v, marks) => nat(id, `A ${5 * (v + 1)} V step is applied to an initially uncharged RC circuit. Find the capacitor voltage after ${v + 1} time constants, in volts.`, 5 * (v + 1) * (1 - Math.exp(-(v + 1))), marks, 'The charging response is V(1 − e^(−t/τ)); substitute the stated voltage and t/τ.', 0.02),
    (id, v, marks) => msq(id, `A lumped network has ${v + 2} branches. Which statements are valid?`, ['Kirchhoff’s current law follows from charge conservation', 'Kirchhoff’s voltage law applies when lumped-circuit assumptions hold', 'Superposition applies to linear circuits', 'Superposition applies to every nonlinear circuit'], [0, 1, 2], marks, 'KCL and KVL follow from conservation under circuit assumptions; superposition requires linearity.'),
    (id, v, marks) => mcq(id, `A sinusoidal source at ${50 * (v + 1)} Hz is applied to a pure inductor. The steady-state current`, ['lags voltage by 90°', 'leads voltage by 90°', 'is in phase with voltage', 'lags voltage by 180°'], 0, marks, 'The inductor impedance is jωL, so current lags voltage by 90° at every nonzero frequency.'),
  ],
  'digital-circuits': [
    (id, v, marks) => mcq(id, `The Boolean expression A + AB + A${v}C simplifies to`, ['A', 'B', 'AB', 'A + B'], 0, marks, 'By the absorption law, A + AB + AC = A.'),
    (id, v, marks) => {
      const sum = 8 + v + 3 * v + 2;
      return mcq(id, `Add ${(8 + v).toString(2)}₂ and ${(3 * v + 2).toString(2)}₂.`, [sum - 1, sum, sum + 1, sum + 2].map(value => `${value.toString(2)}₂`), 1, marks, 'Convert the two binary numbers to decimal, add them, and convert the sum back to binary.');
    },
    (id, v, marks) => mcq(id, `A ${v + 2}-input XOR gate produces 1 when the number of inputs equal to 1 is`, ['even', 'odd', 'exactly one', 'exactly two'], 1, marks, 'Cascaded XOR computes odd parity, independent of the number of inputs.'),
    (id, v, marks) => {
      const input = v % 2;
      return mcq(id, `A positive-edge-triggered D flip-flop has D = ${input} just before the active edge of a ${v + 1} ms clock. Immediately after that edge, Q is`, ['0', '1', 'unchanged', 'undefined'], input, marks, 'A D flip-flop transfers D to Q on the active clock edge.');
    },
    (id, v, marks) => {
      const negative = 8 + 2 * v;
      const answer = (256 - negative).toString(2).padStart(8, '0');
      return mcq(id, `The 8-bit two’s-complement representation of −${negative} is`, [answer, (answer === '11111111' ? '00000000' : (Number.parseInt(answer, 2) - 1).toString(2).padStart(8, '0')), (negative).toString(2).padStart(8, '0'), `1${negative.toString(2).padStart(7, '0')}`], 0, marks, 'Invert the 8-bit positive representation and add one.');
    },
    (id, v, marks) => nat(id, `How many distinct states are available in a ${v + 3}-bit binary counter?`, 2 ** (v + 3), marks, 'A counter with n state bits has 2ⁿ distinct states.', 0),
    (id, v, marks) => msq(id, `A standard reflected Gray-code sequence has ${v + 2} bits. Which statements are true?`, ['Adjacent code words differ in one bit', 'The sequence is cyclic with the last and first words differing in one bit', 'It is a weighted positional code', 'It can be generated recursively'], [0, 1, 3], marks, 'Reflected Gray code has unit-distance adjacency, is cyclic, and has a recursive construction.'),
    (id, v, marks) => mcq(id, `A ${2 ** (v + 2)}-to-1 multiplexer requires how many select inputs?`, [String(v + 1), String(v + 2), String(v + 3), String(2 ** (v + 2))], 1, marks, 'The select-bit count is log₂ of the number of inputs.'),
    (id, v, marks) => mcq(id, `A 4-bit ring counter starts in state 0001 and shifts right, feeding the LSB back to the MSB. What is its state after ${v} active clock pulses?`, ['0001', '1000', '0100', '0010'], v % 4, marks, 'The single 1 rotates one position per clock pulse through the four-bit ring.'),
    (id, v, marks) => nat(id, `A 3.2 MHz clock drives a ${v + 2}-bit ripple counter. Find the frequency at its most significant output in kHz.`, 3200 / (2 ** (v + 2)), marks, 'The most significant stage divides the input clock by 2ⁿ.', 0),
    (id, v, marks) => mcq(id, `A ${v + 2}-bit synchronous binary counter differs from a ripple counter because`, ['all flip-flops receive the same clock', 'it has no flip-flops', 'its output is analog', 'it cannot count down'], 0, marks, 'All flip-flops in a synchronous counter share the clock; next-state logic controls toggling.'),
  ],
  'signals-systems': [
    (id, v, marks) => mcq(id, `For an LTI system, convolution of x${v}(t) = cos(${v + 1}t) with δ(t) produces`, ['0', `x${v}(t)`, `dx${v}(t)/dt`, `x${v}(−t)`], 1, marks, 'The impulse is the identity element for convolution.'),
    (id, v, marks) => mcq(id, `The fundamental period of cos(2πt/${v + 1}) is`, [String(v), String(v + 1), String(2 * (v + 1)), String(2 * Math.PI)], 1, marks, 'A sinusoid with angular frequency 2π/(v + 1) has period v + 1.'),
    (id, v, marks) => mcq(id, `The Laplace transform of e^(−${v + 3}t)u(t) is`, [`1/(s − ${v + 3})`, `1/(s + ${v + 3}), Re(s) > −${v + 3}`, `s/(s + ${v + 3})`, `${v + 3}/(s + ${v + 3})`], 1, marks, 'A right-sided exponential e^(−at)u(t) transforms to 1/(s + a), with Re(s) > −a.'),
    (id, v, marks) => mcq(id, `The sequence x[n] = δ[n] + δ[n − ${v + 1}] has how many nonzero samples?`, ['1', '2', String(v + 2), 'infinite'], 1, marks, 'The impulses are nonzero at two distinct sample indices.'),
    (id, v, marks) => nat(id, `A sinusoid has angular frequency 2π(${5 + v}) rad/s. Find its frequency in hertz.`, 5 + v, marks, 'Frequency in hertz is angular frequency divided by 2π.', 0),
    (id, v, marks) => mcq(id, `An LTI system has impulse response h(t) = e^(−${v + 1}t)u(t). It is`, ['causal and BIBO stable', 'causal but not BIBO stable', 'noncausal and stable', 'noncausal and unstable'], 0, marks, 'It is causal and its impulse response has a finite absolute integral.'),
    (id, v, marks) => nat(id, `Find the DC gain of H(s) = ${v + 2}/(s + ${v + 2}).`, 1, marks, 'Evaluate the transfer function at s = 0.', 0),
    (id, v, marks) => msq(id, `For x(t) = exp(−t²/${v + 1}), which statements about Fourier transforms are true?`, ['Convolution in time corresponds to multiplication in frequency', 'A real signal has a conjugate-symmetric Fourier transform', 'Every finite-energy signal is periodic', 'The Fourier transform of an even real signal is real and even'], [0, 1, 3], marks, 'The first, second, and fourth are standard Fourier properties; finite energy does not imply periodicity.'),
    (id, v, marks) => nat(id, `For h(t) = ${v + 1}e^(−${v + 1}t)u(t), find the DC value of its frequency response.`, 1, marks, 'The DC response is the integral of h(t) from zero to infinity, equal to one.', 0),
    (id, v, marks) => nat(id, `An ideal sampler observes a bandlimited signal with highest frequency ${4 + v} kHz. What is its Nyquist rate in kHz?`, 2 * (4 + v), marks, 'The Nyquist rate is twice the highest frequency.', 0),
    (id, v, marks) => mcq(id, `The discrete-time sinusoid x[n] = cos(πn/${v + 3}) has fundamental period`, [String(v + 3), String(2 * (v + 3)), String(4 * (v + 3)), 'infinite'], 1, marks, 'The smallest positive integer period makes πN/(v + 3) an integer multiple of 2π.'),
  ],
  'electrical-machines': [
    (id, v, marks) => nat(id, `An ideal transformer has Np:Ns = 1:${v + 2}. If Vp = 100 V, find Vs in volts.`, 100 * (v + 2), marks, 'For an ideal transformer, Vs/Vp = Ns/Np.', 0),
    (id, v, marks) => nat(id, `Find the synchronous speed in rpm of a ${2 * (v + 1)}-pole machine supplied at 50 Hz.`, 3000 / (v + 1), marks, 'Synchronous speed is Ns = 120f/P.', 0),
    (id, v, marks) => nat(id, `A 50 Hz induction motor has synchronous speed 1500 rpm and rotor speed ${1500 - 30 * (v + 1)} rpm. Find the slip in percent.`, 2 * (v + 1), marks, 'Slip is (Ns − Nr)/Ns × 100%.', 0),
    (id, v, marks) => nat(id, `A 50 Hz induction motor operates at ${(2 * v)}% slip. Find the rotor frequency in hertz.`, v, marks, 'Rotor frequency equals slip multiplied by the supply frequency.', 0),
    (id, v, marks) => mcq(id, `At ${100 + 20 * v} V and ${50 + 5 * v} Hz, the principal components of transformer core loss are`, ['hysteresis and eddy-current losses', 'copper and friction losses', 'windage and stray-load losses', 'dielectric and brush losses'], 0, marks, 'Alternating core flux produces hysteresis and eddy-current losses.'),
    (id, v, marks) => {
      const answer = Math.round(Math.sqrt(3) * 400 * (5 * (v + 1)) * 0.8 / 10) / 100;
      return nat(id, `A balanced three-phase load draws ${5 * (v + 1)} A from a 400 V line at 0.8 power factor. Find its real power in kW.`, answer, marks, 'Real power is √3 times line voltage, line current, and power factor.', 0.01);
    },
    (id, v, marks) => nat(id, `An induction motor has slip ${v}/10 and air-gap power ${100 * (v + 1)} W. Find the rotor copper loss in watts.`, 10 * v * (v + 1), marks, 'Rotor copper loss equals slip multiplied by air-gap power.', 0),
    (id, v, marks) => msq(id, `Which statements about a ${10 * (v + 1)} kVA conventional transformer are true?`, ['It transfers power by mutual induction', 'Core loss is approximately constant at fixed voltage and frequency', 'It can change frequency', 'Copper loss varies approximately with current squared'], [0, 1, 3], marks, 'A transformer transfers power magnetically; frequency is unchanged, and copper loss varies as I²R.'),
    (id, v, marks) => mcq(id, `A ${v + 1} kW DC shunt motor starter is used mainly because`, ['armature resistance is small and starting current can be excessive', 'the field winding has zero resistance', 'the motor cannot develop starting torque', 'it changes the supply frequency'], 0, marks, 'At standstill, back EMF is zero; the small armature resistance would otherwise allow a large current.'),
    (id, v, marks) => nat(id, `A transformer has a primary-to-secondary turns ratio of ${v + 2}:1 and a ${5 * (v + 1)} Ω secondary load. Find the load resistance referred to the primary in ohms.`, (v + 2) ** 2 * 5 * (v + 1), marks, 'Impedance is reflected by the square of the turns ratio.', 0),
    (id, v, marks) => msq(id, `Two ${10 * (v + 1)} kVA transformers are proposed for parallel operation. Which conditions are desirable?`, ['Same polarity', 'Compatible voltage ratios and tap settings', 'Compatible phase sequence for three-phase units', 'Different frequency ratings'], [0, 1, 2], marks, 'Correct polarity, voltage ratio, phase sequence, and frequency rating are required.'),
    (id, v, marks) => mcq(id, `At ${3000 / (v + 1)} rpm, a ${2 * (v + 1)}-pole, 50 Hz induction motor is at synchronous speed. Its electromagnetic torque is ideally`, ['zero', 'maximum', 'equal to rated torque', 'infinite'], 0, marks, 'At synchronous speed, slip is zero, so an induction motor has no induced rotor current and no torque.'),
  ],
};

const variantSeriesSpecs = [
  { key: 'general-aptitude', slugPrefix: 'gate-ee-general-aptitude', titlePrefix: 'GATE General Aptitude Practice', subject: 'General Aptitude' },
  { key: 'engineering-mathematics', slugPrefix: 'gate-ee-engineering-mathematics', titlePrefix: 'GATE Engineering Mathematics Practice', subject: 'Engineering Mathematics' },
  { key: 'network-theory', slugPrefix: 'gate-ee-network-theory', titlePrefix: 'GATE EE Network Theory Practice', subject: 'Network Theory' },
  { key: 'digital-circuits', slugPrefix: 'gate-ee-digital-circuits', titlePrefix: 'GATE EE Digital Circuits Practice', subject: 'Digital Circuits' },
  { key: 'signals-systems', slugPrefix: 'gate-ee-signals-systems', titlePrefix: 'GATE EE Signals & Systems Practice', subject: 'Signals & Systems' },
  { key: 'electrical-machines', slugPrefix: 'gate-ee-electrical-machines', titlePrefix: 'GATE EE Electrical Machines Practice', subject: 'Electrical Machines' },
];

function getVariantQuestionSet(key: string, setNumber: number) {
  const factories = variantQuestionFactories[key];
  if (!factories) throw new Error(`Unknown GATE EE practice subject: ${key}`);
  return factories.map((factory, index) => {
    const marks = key === 'general-aptitude'
      ? index < 5 ? 1 : 2
      : key === 'engineering-mathematics'
        ? index < 7 ? 1 : 2
        : key === 'electrical-machines'
          ? index < 6 ? 1 : 2
          : index < 4 ? 1 : 2;
    const id = `gate-ee-${key}-s${String(setNumber).padStart(2, '0')}-q${String(index + 1).padStart(2, '0')}`;
    return factory(id, setNumber - 1, marks);
  });
}

const additionalPracticeTests = variantSeriesSpecs.flatMap(spec =>
  [2, 3, 4, 5].map(setNumber => {
    const questions = getVariantQuestionSet(spec.key, setNumber);
    return {
      id: `${spec.slugPrefix}-${String(setNumber).padStart(2, '0')}-test`,
      slug: `${spec.slugPrefix}-${String(setNumber).padStart(2, '0')}`,
      title: `${spec.titlePrefix} ${String(setNumber).padStart(2, '0')}`,
      subject: spec.subject,
      description: `${questions.length} original ${spec.subject} questions in 30 minutes. Includes varied GATE-style MCQ, MSQ and NAT practice.`,
      durationSeconds: 30 * 60,
      maxMarks: questions.reduce((total, question) => total + question.marksCorrect, 0),
      questions,
      sourceNote,
    };
  }),
);

const baseFullMock: GateTestSeed = {
  id: 'gate-ee-full-mock-test-01',
  slug: 'gate-ee-full-mock-01',
  title: 'GATE EE Full-Length Practice Mock 01',
  description: '65 original GATE-format questions · 180 minutes · 100 marks. Focuses on General Aptitude, Engineering Mathematics, Network Theory, Digital Circuits, Signals & Systems, and Electrical Machines; it does not cover the full GATE EE syllabus.',
  durationSeconds: 180 * 60,
  maxMarks: 100,
  questions: allQuestions,
  sourceNote,
};

function buildVariantFullMock(setNumber: number): GateTestSeed {
  const questions = [
    ...getVariantQuestionSet('general-aptitude', setNumber),
    ...getVariantQuestionSet('engineering-mathematics', setNumber),
    ...getVariantQuestionSet('network-theory', setNumber),
    ...getVariantQuestionSet('digital-circuits', setNumber),
    ...getVariantQuestionSet('signals-systems', setNumber),
    ...getVariantQuestionSet('electrical-machines', setNumber),
  ];
  const maxMarks = questions.reduce((total, question) => total + question.marksCorrect, 0);
  if (questions.length !== 65 || maxMarks !== 100) {
    throw new Error(`GATE EE full mock ${setNumber} must contain 65 questions and 100 marks.`);
  }
  return {
    id: `gate-ee-full-mock-test-${String(setNumber).padStart(2, '0')}`,
    slug: `gate-ee-full-mock-${String(setNumber).padStart(2, '0')}`,
    title: `GATE EE Full-Length Practice Mock ${String(setNumber).padStart(2, '0')}`,
    description: '65 original GATE-format questions · 180 minutes · 100 marks. Focuses on General Aptitude, Engineering Mathematics, Network Theory, Digital Circuits, Signals & Systems, and Electrical Machines; it does not cover the full GATE EE syllabus.',
    durationSeconds: 180 * 60,
    maxMarks,
    questions,
    sourceNote,
  };
}

const fullMocks = [baseFullMock, ...Array.from({ length: 9 }, (_, index) => buildVariantFullMock(index + 2))];

const practiceTestSubjects = [
  ...questionsForPractice.map(test => [test.slug, test.subject] as const),
  ...additionalPracticeTests.map(test => [test.slug, test.subject] as const),
];

export const GATE_EE_TEST_SLUGS = [
  ...practiceTestSubjects.map(([slug]) => slug),
  ...fullMocks.map(test => test.slug),
];

export const GATE_EE_TEST_SUBJECTS: Record<string, string> = {
  ...Object.fromEntries(practiceTestSubjects),
  ...Object.fromEntries(fullMocks.map(test => [test.slug, 'Full-length mock'])),
};

export function buildGateEeTestSeries(): GateTestSeed[] {
  const ids = new Set(allQuestions.map(question => question.id));
  if (allQuestions.length !== 65 || ids.size !== allQuestions.length) {
    throw new Error('GATE EE question bank must contain 65 uniquely identified questions.');
  }

  const marks = allQuestions.reduce((total, question) => total + question.marksCorrect, 0);
  if (marks !== 100) {
    throw new Error(`GATE EE full mock must total 100 marks; found ${marks}.`);
  }

  const practiceTests = questionsForPractice.map(({ slug, title, subject, questions }) => ({
    id: `${slug}-test`,
    slug,
    title,
    description: `${questions.length} original ${subject} questions in 30 minutes. GATE-style MCQ, MSQ and NAT scoring.`,
    durationSeconds: 30 * 60,
    maxMarks: questions.reduce((total, question) => total + question.marksCorrect, 0),
    questions,
    sourceNote,
  }));

  const tests = [...practiceTests, ...additionalPracticeTests, ...fullMocks];
  if (tests.length !== 40 || new Set(tests.map(test => test.slug)).size !== tests.length) {
    throw new Error('GATE EE series must contain 30 unique subject tests and 10 unique full mocks.');
  }
  for (const test of tests) {
    const questionIds = new Set(test.questions.map(question => question.id));
    if (questionIds.size !== test.questions.length) {
      throw new Error(`GATE EE test ${test.slug} contains duplicate question IDs.`);
    }
  }
  return tests;
}
