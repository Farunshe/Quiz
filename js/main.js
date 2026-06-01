let questions = [
    {
        question: "Что означает HTML?",
        answers: ["Язык разметки", "Язык программирования", "База данных", "Операционная система"],
        correct: 0
    },
    {
        question: "Для чего используется CSS?",
        answers: ["Для стилей страницы", "Для хранения файлов", "Для создания серверов", "Для защиты компьютера"],
        correct: 0
    },
    {
        question: "Для чего нужен JavaScript?",
        answers: ["Для интерактивности", "Для рисования только картинок", "Для замены интернета", "Для включения компьютера"],
        correct: 0
    },
    {
        question: "Какой тег используется для заголовка первого уровня?",
        answers: ["<p>", "<h1>", "<div>", "<button>"],
        correct: 1
    },
    {
        question: "Какой тег используется для кнопки?",
        answers: ["<button>", "<img>", "<style>", "<title>"],
        correct: 0
    },
    {
        question: "Как подключить CSS-файл к HTML?",
        answers: ["Через тег <link>", "Через тег <table>", "Через тег <audio>", "Через тег <br>"],
        correct: 0
    },
    {
        question: "Какой символ используется для обращения к id в CSS?",
        answers: [".", "#", "*", "%"],
        correct: 1
    },
    {
        question: "Какой символ используется для обращения к class в CSS?",
        answers: ["#", ".", "@", "!"],
        correct: 1
    },
    {
        question: "Что такое массив в JavaScript?",
        answers: ["Список значений", "Только число", "Только цвет", "Название файла"],
        correct: 0
    },
    {
        question: "Что делает onclick?",
        answers: ["Запускает действие при клике", "Меняет название сайта", "Удаляет браузер", "Создаёт картинку"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

let questionNumber = document.getElementById("questionNumber");
let questionText = document.getElementById("questionText");
let answers = document.getElementById("answers");
let nextBtn = document.getElementById("nextBtn");
let resultBtn = document.getElementById("resultBtn");
let resultBox = document.getElementById("resultBox");
let scoreText = document.getElementById("scoreText");
let progressBar = document.getElementById("progressBar");

function showQuestion() {
    answered = false;
    answers.innerHTML = "";

    questionNumber.textContent = "Вопрос " + (currentQuestion + 1) + " из " + questions.length;
    questionText.textContent = questions[currentQuestion].question;

    let progress = ((currentQuestion + 1) / questions.length) * 100;
    progressBar.style.width = progress + "%";

    for (let i = 0; i < questions[currentQuestion].answers.length; i++) {
        let button = document.createElement("button");
        button.textContent = questions[currentQuestion].answers[i];
        button.className = "answer-btn";
        button.onclick = function() {
            checkAnswer(i, button);
        };
        answers.appendChild(button);
    }

    if (currentQuestion == questions.length - 1) {
        nextBtn.style.display = "none";
        resultBtn.style.display = "inline-block";
    } else {
        nextBtn.style.display = "inline-block";
        resultBtn.style.display = "none";
    }
}

function checkAnswer(index, button) {
    if (answered == true) {
        return;
    }

    answered = true;
    let correctIndex = questions[currentQuestion].correct;
    let allButtons = document.getElementsByClassName("answer-btn");

    if (index == correctIndex) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        allButtons[correctIndex].classList.add("correct");
    }
}

function nextQuestion() {
    if (answered == false) {
        alert("Сначала выберите ответ!");
        return;
    }

    currentQuestion++;
    showQuestion();
}

function showResult() {
    if (answered == false) {
        alert("Сначала выберите ответ!");
        return;
    }

    questionNumber.style.display = "none";
    questionText.style.display = "none";
    answers.style.display = "none";
    nextBtn.style.display = "none";
    resultBtn.style.display = "none";
    resultBox.style.display = "block";
    progressBar.style.width = "100%";

    scoreText.textContent = "Вы набрали " + score + " из " + questions.length + " баллов.";
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    questionNumber.style.display = "block";
    questionText.style.display = "block";
    answers.style.display = "block";
    resultBox.style.display = "none";

    showQuestion();
}

showQuestion();
