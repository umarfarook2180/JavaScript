// ============================
// TechNova Onboarding Quiz
// Vanilla JS (ES6) – No libs
// ============================

// --- Data: Questions Array ---
// Each question has: question, options[], correctAnswer (index), explanation
const questions = [
  {
    question: "Which of the following is a core TechNova value?",
    options: ["Speed", "Sustainability", "Security", "Style"],
    correctAnswer: 2,
    explanation: "Security is a core value at TechNova due to our enterprise clients."
  },
  {
    question: "When do employees become eligible for health insurance at TechNova?",
    options: ["After 90 days", "After 30 days", "From day one", "After 6 months"],
    correctAnswer: 2,
    explanation: "Correct! TechNova offers health insurance coverage from day one."
  },
  {
    question: "What should you do if you suspect a phishing email?",
    options: [
      "Reply and ask for clarification",
      "Click the link from your phone",
      "Report it via the Security portal and delete",
      "Forward it to colleagues"
    ],
    correctAnswer: 2,
    explanation: "Report suspected phishing through the Security portal and delete the email."
  },
  {
    question: "Which practice best protects sensitive data?",
    options: ["Sharing credentials with your manager", "Using MFA and strong passwords", "Saving secrets in plain text", "Reusing passwords across apps"],
    correctAnswer: 1,
    explanation: "Use multi-factor authentication and strong unique passwords to protect data."
  },
  {
    question: "What is the right channel to request IT equipment?",
    options: ["Direct message any engineer", "Raise a ticket in the IT Helpdesk", "Email the CEO", "Ask in a group chat"],
    correctAnswer: 1,
    explanation: "Use the IT Helpdesk ticketing system so requests can be tracked and fulfilled."
  }
];

// --- State ---
let current = 0;            // current question index
let score = 0;              // total score
let startTime = 0;          // ms timestamp for timer
let timerInterval = null;
const TRANSITION_DELAY = 2000; // 2 seconds between questions

// --- Elements ---
const elWelcome = document.getElementById('welcome');
const elQuiz = document.getElementById('quiz');
const elResult = document.getElementById('result');
const elStart = document.getElementById('startBtn');
const elRetake = document.getElementById('retakeBtn');
const elQText = document.getElementById('questionText');
const elOptions = document.getElementById('options');
const elExplain = document.getElementById('explanation');
const elCounter = document.getElementById('qCounter');
const elScore = document.getElementById('score');
const elProgress = document.getElementById('progressBar');
const elFinalScore = document.getElementById('finalScore');
const elFinalMsg = document.getElementById('finalMessage');
const elTimer = document.getElementById('timer');
const sndCorrect = document.getElementById('sndCorrect');
const sndWrong = document.getElementById('sndWrong');

// --- Helpers ---
function formatTime(ms) {
  const totalSec = Math.floor(ms / 1000);
  const m = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const s = String(totalSec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function setView(activeId) {
  [elWelcome, elQuiz, elResult].forEach(sec => {
    const active = sec.id === activeId;
    sec.classList.toggle('active', active);
    sec.setAttribute('aria-hidden', String(!active));
  });
}

function updateProgress() {
  const percent = Math.round((current) / questions.length * 100);
  elProgress.style.width = `${percent}%`;
  elCounter.textContent = `Question ${Math.min(current + 1, questions.length)} of ${questions.length}`;
  elProgress.parentElement.setAttribute('aria-valuenow', String(percent));
}

function startTimer() {
  startTime = Date.now();
  elTimer.textContent = '00:00';
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    elTimer.textContent = formatTime(Date.now() - startTime);
  }, 1000);
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
}

// --- Core Flow ---
function startQuiz() {
  current = 0; score = 0;
  elScore.textContent = `Score: ${score}`;
  setView('quiz');
  startTimer();
  renderQuestion();
}

function renderQuestion() {
  const q = questions[current];
  updateProgress();
  elQText.textContent = q.question;
  elExplain.textContent = '';
  elOptions.innerHTML = '';

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.type = 'button';
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');
    btn.dataset.index = String(idx);
    btn.innerHTML = `<span class="index">${String.fromCharCode(65 + idx)}.</span> <span>${opt}</span>`;

    // Mouse
    btn.addEventListener('click', () => selectAnswer(idx));
    // Keyboard (Enter / Space)
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectAnswer(idx); }
    });

    elOptions.appendChild(btn);
  });
}

function lockOptions() {
  [...elOptions.querySelectorAll('button')].forEach(b => b.disabled = true);
}

function selectAnswer(idx) {
  const q = questions[current];
  const correctIdx = q.correctAnswer;
  const buttons = [...elOptions.querySelectorAll('button')];
  lockOptions();

  buttons[correctIdx].classList.add('correct');
  if (idx === correctIdx) {
    score++; elScore.textContent = `Score: ${score}`;
    elExplain.textContent = q.explanation;
    try { sndCorrect.currentTime = 0; sndCorrect.play().catch(() => { }); } catch { }
  } else {
    buttons[idx]?.classList.add('wrong');
    elExplain.textContent = `Incorrect. ${q.explanation}`;
    try { sndWrong.currentTime = 0; sndWrong.play().catch(() => { }); } catch { }
  }

  // Advance after delay
  setTimeout(nextQuestion, TRANSITION_DELAY);
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    renderQuestion();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  stopTimer();
  const total = questions.length;
  elFinalScore.textContent = `You scored ${score} out of ${total}.`;

  let msg = '';
  if (score === total) msg = "Excellent! You're off to a great start.";
  else if (score >= Math.ceil(total * 0.6)) msg = "Nice job! Review our documentation to improve.";
  else msg = "Don't worry — visit our onboarding resources again.";

  elFinalMsg.textContent = msg;
  setView('result');
  // fill progress to 100%
  elProgress.style.width = '100%';
}

// --- Events ---
elStart.addEventListener('click', startQuiz);
elRetake.addEventListener('click', () => setView('welcome'));

// Accessibility: allow Enter/Space to trigger main buttons
[elStart, elRetake].forEach(btn => btn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
}));

// Initial view
setView('welcome');
