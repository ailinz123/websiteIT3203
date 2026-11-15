const questions = [
    {type: "text", answer: "hypertext transfer protocol"}
    {type: "text", answer: "quic"},
    {type: "radio", answer: "GET"},
    {type: "radio", answer: "404"},
    {type: "radio", answer: "independent"},
    {type: "radio", answer: "persistent"},
    {type: "radio", answer: "multiplexing"},
    {type: "radio", answer: "TLS"},
    {type: "radio", answer: "UDP"},
    {
      type: "checkbox",
      answer: ["framing", "multiplexing", "compression"]
    }
];

const form = document.getElementById("quiz-form");
const timerText = document.getElementById("timer-left");
const results = document.getElementById("result");


const TIME_LIMIT = 600;
let startTime;
let timer;

function startTimer() {
  startTime = Date.now();

  timer = setInterval(function () {
    const elapsed = Math.floor(
      (Date.now() - startTime) / 1000
    );

    const left = Math.max(0, TIME_LIMIT - elapsed);

    // Update the countdown display
    timerText.textContent = formatTime(left);

    if (left === 0) {
      finishQuiz(true);
    }
  }, 1000);
}

const selected = form.querySelector(
  'input[name="q3"]:checked'
);

if (selected !== null && selected.value === "GET") {
  score += 10;
}

const answer = document.getElementById("q1")
  .value.trim().toLowerCase();
