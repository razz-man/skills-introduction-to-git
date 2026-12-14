const questions = [
  {
    company: "Meta",
    question: "Design a home feed for millions of people. What should you clarify first?",
    answers: [
      {
        text: "Who the feed serves, expected traffic, freshness needs, and ranking goals.",
        explanation: "Strong start. Requirements and scale shape the APIs, data model, and architecture.",
        correct: true,
      },
      {
        text: "Which database brand the team should use.",
        explanation: "Choose technologies after understanding the product requirements and workload.",
        correct: false,
      },
      {
        text: "How to shard every table across all regions.",
        explanation: "That is premature detail. First establish requirements and the main system boundaries.",
        correct: false,
      },
    ],
  },
  {
    company: "Google",
    question: "Design a URL shortener. How would you make short links unique at high volume?",
    answers: [
      {
        text: "Allocate unique IDs at scale, then encode each ID into a compact URL-safe key.",
        explanation: "Good approach. Discuss ID generation trade-offs and how the key maps to the original URL.",
        correct: true,
      },
      {
        text: "Hash each URL and assume collisions cannot happen.",
        explanation: "Hashes can collide. A robust design detects or prevents collisions rather than assuming them away.",
        correct: false,
      },
      {
        text: "Use the current timestamp as the entire key.",
        explanation: "Timestamps alone can collide across machines and may expose creation patterns.",
        correct: false,
      },
    ],
  },
  {
    company: "Meta",
    question: "A messaging service must deliver chat messages reliably. What would you prioritize?",
    answers: [
      {
        text: "Persist messages, define delivery guarantees, and make retries safe with message IDs.",
        explanation: "Exactly. Persistence, explicit delivery semantics, and idempotent retries address common failure cases.",
        correct: true,
      },
      {
        text: "Keep messages only in each server's memory for the lowest latency.",
        explanation: "In-memory-only messages can disappear on a restart and are hard to deliver across devices.",
        correct: false,
      },
      {
        text: "Retry every send forever without tracking its status.",
        explanation: "Unbounded retries can duplicate messages and overload the system. Track delivery and bound retries.",
        correct: false,
      },
    ],
  },
  {
    company: "Google",
    question: "Design search autocomplete. How can the service stay responsive during traffic spikes?",
    answers: [
      {
        text: "Serve popular prefixes from a cache and keep suggestions in a structure optimized for prefix lookup.",
        explanation: "Good trade-off: caching reduces repeated work, while a prefix-friendly index supports fast lookups.",
        correct: true,
      },
      {
        text: "Scan every document for every keystroke.",
        explanation: "A full scan per request becomes expensive as the corpus and request rate grow.",
        correct: false,
      },
      {
        text: "Wait until the user finishes typing, then return one result.",
        explanation: "That avoids intermediate requests but does not meet the responsive autocomplete experience.",
        correct: false,
      },
    ],
  },
  {
    company: "Meta",
    question: "Design photo uploads for a global social app. How should large files be handled?",
    answers: [
      {
        text: "Upload directly to object storage, then process thumbnails asynchronously and serve them through a CDN.",
        explanation: "Strong design. It keeps large file traffic away from application servers and scales image processing separately.",
        correct: true,
      },
      {
        text: "Send each full-resolution photo through one application server and keep it there.",
        explanation: "This bottlenecks application servers and makes storage durability and global delivery harder.",
        correct: false,
      },
      {
        text: "Make the upload request wait for every image size to be generated.",
        explanation: "Synchronous processing increases latency and ties up resources; background jobs are a better fit.",
        correct: false,
      },
    ],
  },
  {
    company: "Google",
    question: "A metrics platform receives billions of events. How would you control storage and query costs?",
    answers: [
      {
        text: "Aggregate by time window, set retention tiers, and monitor high-cardinality dimensions.",
        explanation: "Exactly. Aggregation and retention reduce volume, while cardinality controls protect both storage and query performance.",
        correct: true,
      },
      {
        text: "Keep every raw event forever in one table with an index on every field.",
        explanation: "This creates unbounded storage and indexing costs, and can make writes and queries slower.",
        correct: false,
      },
      {
        text: "Drop events whenever the service is busy without tracking what was lost.",
        explanation: "Load shedding can be part of a plan, but it should be deliberate, observable, and tied to clear priorities.",
        correct: false,
      },
    ],
  },
];

const interviewCard = document.querySelector(".interview-card");
const resultsCard = document.getElementById("results");
const company = document.getElementById("company");
const questionText = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");
const progress = document.getElementById("progress");
const progressBar = document.getElementById("progressBar");
const progressTrack = document.querySelector('[role="progressbar"]');
const scoreDisplay = document.getElementById("score");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const restartButton = document.getElementById("restartButton");

let questionIndex = 0;
let score = 0;

function renderQuestion() {
  const currentQuestion = questions[questionIndex];
  company.textContent = currentQuestion.company;
  questionText.textContent = currentQuestion.question;
  progress.textContent = `Question ${questionIndex + 1} of ${questions.length}`;
  progressBar.style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", questionIndex + 1);
  scoreDisplay.textContent = score;
  feedback.hidden = true;
  feedback.textContent = "";
  nextButton.hidden = true;
  answersContainer.replaceChildren();

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const answerText = document.createElement("span");
    answerText.textContent = answer.text;
    button.append(letter, answerText);
    button.addEventListener("click", () => selectAnswer(button, answer));
    answersContainer.append(button);
  });
}

function selectAnswer(selectedButton, answer) {
  if (nextButton.hidden === false) return;

  const answerButtons = answersContainer.querySelectorAll(".answer-button");
  answerButtons.forEach((button) => {
    button.disabled = true;
  });
  selectedButton.classList.add(answer.correct ? "correct" : "incorrect");
  if (answer.correct) {
    score++;
    scoreDisplay.textContent = score;
  } else {
    const correctAnswerIndex = questions[questionIndex].answers.findIndex((option) => option.correct);
    answerButtons[correctAnswerIndex].classList.add("correct");
  }

  feedback.textContent = answer.explanation;
  feedback.classList.toggle("feedback-correct", answer.correct);
  feedback.classList.toggle("feedback-incorrect", !answer.correct);
  feedback.hidden = false;
  nextButton.hidden = false;
  nextButton.focus();
}

function showResults() {
  interviewCard.hidden = true;
  resultsCard.hidden = false;
  finalScore.textContent = score;
  if (score === questions.length) {
    resultMessage.textContent = "A perfect round. You are thinking about requirements, scale, and trade-offs.";
  } else if (score >= questions.length / 2) {
    resultMessage.textContent = "Solid instincts. Keep practicing how to explain your trade-offs.";
  } else {
    resultMessage.textContent = "Every interview is practice. Review the feedback and take another round.";
  }
  restartButton.focus();
}

nextButton.addEventListener("click", () => {
  questionIndex++;
  if (questionIndex === questions.length) {
    showResults();
    return;
  }
  renderQuestion();
  questionText.focus();
});

restartButton.addEventListener("click", () => {
  questionIndex = 0;
  score = 0;
  resultsCard.hidden = true;
  interviewCard.hidden = false;
  renderQuestion();
  questionText.focus();
});

renderQuestion();
