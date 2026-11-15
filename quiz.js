
// Quiz settings
const form = document.getElementById("quiz-form");
const results = document.getElementById("results");
const timerText = document.getElementById("time-left");
const submitButton = document.getElementById("submit-btn");

const timeLimit = 600;
let startTime;
let timer;
let finished = false;

// Correct answers
const answers = [
  "hypertext transfer protocol",
  "quic",
  "get",
  "404",
  "independent",
  "persistent",
  "multiplexing",
  "tls",
  "udp",
  "compression,framing,multiplexing"
];

// Answers displayed after submission
const answerText = [
  "Hypertext Transfer Protocol",
  "QUIC",
  "GET",
  "404",
  "Each request is independent",
  "Persistent connections",
  "Multiplexing",
  "TLS",
  "UDP",
  "Binary framing, Multiplexing, Header compression"
];

// Convert seconds to minutes and seconds
function formatTime(seconds) {
  let minutes = Math.floor(seconds / 60);
  let rest = seconds % 60;
  return minutes + ":" + String(rest).padStart(2, "0");
}

// Start the timer
function startTimer() {
  clearInterval(timer);
  startTime = Date.now();
  timerText.textContent = "10:00";

  timer = setInterval(function() {
    let elapsed = Math.floor((Date.now() - startTime) / 1000);
    let remaining = Math.max(0, timeLimit - elapsed);

    timerText.textContent = formatTime(remaining);

    if (remaining === 0) {
      checkQuiz();
    }
  }, 1000);
}

// Check answers and display results
function checkQuiz() {
  if (finished) return;

  finished = true;
  clearInterval(timer);

  let data = new FormData(form);
  let score = 0;
  let details = "";

  for (let i = 0; i < 10; i++) {
    let selected = data.getAll("q" + (i + 1));

    let userAnswer = selected.map(function(value) {
      return value.trim().toLowerCase();
    }).sort().join(",");

    let correct = userAnswer === answers[i];

    if (correct) {
      score += 10;
    }

    details += "<p class='" + (correct ? "correct" : "incorrect") + "'>" +
      "Question " + (i + 1) + ": " +
      (correct ? "Correct (10/10)" : "Incorrect (0/10)") +
      " | Answer: " + answerText[i] + "</p>";
  }

  let elapsed = Math.min(
    timeLimit,
    Math.floor((Date.now() - startTime) / 1000)
  );

  let passed = score >= 70;

  results.innerHTML =
    "<h2>Quiz Results</h2>" +
    "<p class='" + (passed ? "pass" : "fail") + "'>" +
    (passed ? "PASS" : "FAIL") + "</p>" +
    "<p>Total score: " + score + "/100</p>" +
    "<p>Time spent: " + formatTime(elapsed) + "</p>" +
    details;

  results.hidden = false;

  // Disable answers after submission
  form.querySelectorAll("input").forEach(function(input) {
    input.disabled = true;
  });

  submitButton.disabled = true;
}

// Submit quiz
form.addEventListener("submit", function(event) {
  event.preventDefault();
  checkQuiz();
});

// Retake quiz
document.getElementById("reset-btn").addEventListener("click", function() {
  form.querySelectorAll("input").forEach(function(input) {
    input.disabled = false;
  });

  form.reset();
  submitButton.disabled = false;

  results.innerHTML = "";
  results.hidden = true;
  finished = false;

  startTimer();
});

// Start when the page loads
startTimer();
