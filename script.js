const quizData = [
    {
      question: "What is the function of the HTML style attribute?",
      a: "It is used to add styles to an HTML element.",
      b: "It is used to uniquely identify some specific styles of some elements.",
      c: "Both (a) and (b)",
      d: "None",
      correct: "a"
    },
    {
      question: "Which language runs in a web browser?",
      a: "Java",
      b: "C",
      c: "Python",
      d: "JavaScript",
      correct: "d"
    },
    {
      question: "What does CSS stand for?",
      a: "Cascading Style Sheets",
      b: "Computer Style Sheets",
      c: "Creative Style Syntax",
      d: "Colorful Style Sheet",
      correct: "a"
    }
];

const startScreen = document.getElementById('start-screen');
const instructionsScreen = document.getElementById('instructions-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const questionEl = document.getElementById("question");
const answersEls = document.querySelectorAll(".answer");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");

let currentQuiz = 0;
let score = 0;

function showInstructions() {
    startScreen.classList.add('hidden');
    instructionsScreen.classList.remove('hidden');
}

function showStart() {
    instructionsScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}

function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuiz();
}

function loadQuiz() {
    deselectAnswers();
    const current = quizData[currentQuiz];
    questionEl.innerText = current.question;
    a_text.innerText = current.a;
    b_text.innerText = current.b;
    c_text.innerText = current.c;
    d_text.innerText = current.d;
}

function getSelected() {
    let answer = undefined;
    answersEls.forEach((el) => {
        if (el.checked) {
            answer = el.id;
        }
    });
    return answer;
}

function deselectAnswers() {
    answersEls.forEach((el) => el.checked = false);
}

submitBtn.addEventListener("click", () => {
    const answer = getSelected();
    if (answer) {
        if (answer === quizData[currentQuiz].correct) {
            score++;
        }
        currentQuiz++;
        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            showResults();
        }
    }
});

function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    resultScreen.innerHTML = `
        <h2>You answered ${score}/${quizData.length} questions correctly.</h2>
        <button onclick="resetQuiz()">Try Again</button>
    `;
}

function resetQuiz() {
    score = 0;
    currentQuiz = 0;
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}

// Event Listeners for Buttons
document.querySelector("#start-quiz-btn").addEventListener("click", startQuiz);
document.querySelector("#instructions-btn").addEventListener("click", showInstructions);
document.querySelector("#back-btn").addEventListener("click", showStart);
