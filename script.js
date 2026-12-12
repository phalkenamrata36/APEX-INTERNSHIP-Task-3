
document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
            });
        });
    }

    // 2. INTERACTIVE QUIZ
    const questions = [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Tool Multi Language",
                "Home Text Markup Language"
            ],
            answer: 0
        },
        {
            question: "Which CSS property changes text color?",
            options: ["font-style", "text-color", "color", "background-color"],
            answer: 2
        },
        {
            question: "Which keyword declares a variable that can be reassigned?",
            options: ["const", "let", "static", "fixed"],
            answer: 1
        },
        {
            question: "Which HTML tag adds JavaScript to a webpage?",
            options: ["<css>", "<javascript>", "<script>", "<code>"],
            answer: 2
        },
        {
            question: "Which method is used to fetch API data?",
            options: ["fetch()", "print()", "write()", "style()"],
            answer: 0
        }
    ];

    let current = 0;
    let score = 0;
    let answered = false;

    const question = document.getElementById("question");
    const options = document.getElementById("options");
    const feedback = document.getElementById("quizFeedback");
    const nextBtn = document.getElementById("nextBtn");
    const counter = document.getElementById("questionCounter");
    const scoreDisplay = document.getElementById("scoreDisplay");
    const progress = document.getElementById("progressBar");
    const quizBox = document.getElementById("quizContainer");

    function loadQuestion() {
        if (!question || !options || !nextBtn) return;

        answered = false;

        const q = questions[current];

        question.textContent = q.question;
        options.innerHTML = "";
        feedback.textContent = "";
        feedback.className = "quiz-feedback";

        counter.textContent = `Question ${current + 1} of ${questions.length}`;
        scoreDisplay.textContent = `Score: ${score}`;

        progress.style.width = `${(current / questions.length) * 100}%`;

        nextBtn.disabled = true;
        nextBtn.textContent =
            current === questions.length - 1 ? "View Result" : "Next Question →";

        q.options.forEach(function (option, index) {
            const button = document.createElement("button");

            button.type = "button";
            button.textContent = option;
            button.className = "quiz-option";

            button.addEventListener("click", function () {
                checkAnswer(index);
            });

            options.appendChild(button);
        });
    }

    function checkAnswer(selected) {
        if (answered) return;

        answered = true;

        const correct = questions[current].answer;
        const buttons = options.querySelectorAll("button");

        buttons.forEach(function (button, index) {
            button.disabled = true;

            if (index === correct) {
                button.classList.add("correct");
            }
        });

        if (selected === correct) {
            score++;
            feedback.textContent = "Correct Answer! Well Done! 🎉";
            feedback.classList.add("success");
        } else {
            buttons[selected].classList.add("incorrect");
            feedback.textContent =
                "Wrong Answer! Correct answer: " +
                questions[current].options[correct];
            feedback.classList.add("error");
        }

        scoreDisplay.textContent = `Score: ${score}`;
        progress.style.width = `${((current + 1) / questions.length) * 100}%`;

        nextBtn.disabled = false;
    }

    function showResult() {
        const percentage = Math.round((score / questions.length) * 100);

        quizBox.innerHTML = `
            <h3>Quiz Completed! 🎉</h3>
            <h2>Your Score: ${score} / ${questions.length}</h2>
            <p>${percentage}% Correct</p>
            <p>Keep learning and improving!</p>
            <button type="button" class="main-btn" id="restartBtn">
                Restart Quiz
            </button>
        `;

        document.getElementById("restartBtn").addEventListener("click", function () {
            current = 0;
            score = 0;

            quizBox.innerHTML = `
                <div class="quiz-topline">
                    <span id="questionCounter"></span>
                    <span id="scoreDisplay"></span>
                </div>
                <div class="progress-track">
                    <div class="progress-bar" id="progressBar"></div>
                </div>
                <h3 id="question"></h3>
                <div id="options" class="quiz-options"></div>
                <p id="quizFeedback" class="quiz-feedback"></p>
                <div class="quiz-actions">
                    <button id="nextBtn" class="main-btn" disabled>
                        Next Question →
                    </button>
                </div>
            `;

            location.reload();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            if (!answered) return;

            if (current < questions.length - 1) {
                current++;
                loadQuestion();
            } else {
                showResult();
            }
        });
    }

    loadQuestion();


    // 3. EXTERNAL API - PROGRAMMING JOKE
    const jokeButton = document.getElementById("jokeButton");
    const jokeText = document.getElementById("jokeText");
    const jokeDelivery = document.getElementById("jokeDelivery");

    if (jokeButton) {
        jokeButton.addEventListener("click", async function () {
            jokeButton.disabled = true;
            jokeText.textContent = "Loading joke...";
            jokeDelivery.textContent = "";

            try {
                const response = await fetch(
                    "https://v2.jokeapi.dev/joke/Programming?safe-mode"
                );

                if (!response.ok) {
                    throw new Error("API request failed");
                }

                const data = await response.json();

                if (data.type === "single") {
                    jokeText.textContent = data.joke;
                } else {
                    jokeText.textContent = data.setup;
                    jokeDelivery.textContent = data.delivery;
                }

            } catch (error) {
                jokeText.textContent =
                    "Unable to load joke. Please try again.";
                console.error(error);

            } finally {
                jokeButton.disabled = false;
            }
        });
    }


    // 4. CONTACT FORM VALIDATION
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            const result = document.getElementById("form-result");

            if (!name || !email || !subject || !message) {
                result.textContent = "Please fill all fields!";
                result.style.color = "red";
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                result.textContent = "Please enter a valid email!";
                result.style.color = "red";
                return;
            }

            result.textContent =
                "Thank you, " + name + "! Your details are valid.";
            result.style.color = "#FFD700";

            contactForm.reset();
        });
    }

});


document.addEventListener("DOMContentLoaded", function () {

    const questions = [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Tool Multi Language",
                "Home Tool Markup Language"
            ],
            answer: 0
        },
        {
            question: "Which CSS property changes text color?",
            options: ["font-style", "text-color", "color", "background-color"],
            answer: 2
        },
        {
            question: "Which keyword declares a reassignable variable in JavaScript?",
            options: ["const", "let", "static", "fixed"],
            answer: 1
        },
        {
            question: "Which HTML tag is used to add JavaScript?",
            options: ["<css>", "<javascript>", "<script>", "<code>"],
            answer: 2
        },
        {
            question: "Which method is used to fetch API data?",
            options: ["fetch()", "print()", "write()", "style()"],
            answer: 0
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const questionCounter = document.getElementById("questionCounter");
    const scoreCounter = document.getElementById("scoreCounter");
    const progressFill = document.getElementById("progressFill");
    const questionText = document.getElementById("questionText");
    const answerOptions = document.getElementById("answerOptions");
    const quizResult = document.getElementById("quiz-result");
    const nextButton = document.getElementById("nextQuestionBtn");
    const restartButton = document.getElementById("restartQuizBtn");

    function showQuestion() {

        answered = false;

        const q = questions[currentQuestion];

        questionCounter.textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        scoreCounter.textContent = `Score: ${score}`;

        progressFill.style.width =
            `${(currentQuestion / questions.length) * 100}%`;

        questionText.textContent = q.question;
        answerOptions.innerHTML = "";
        quizResult.textContent = "";

        nextButton.disabled = true;
        nextButton.hidden = false;

        restartButton.hidden = true;

        q.options.forEach(function (option, index) {

            const label = document.createElement("label");
            label.className = "answer-option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "quizAnswer";
            radio.value = index;

            const span = document.createElement("span");
            span.textContent = option;

            radio.addEventListener("change", function () {
                checkAnswer(index);
            });

            label.appendChild(radio);
            label.appendChild(span);

            answerOptions.appendChild(label);
        });
    }

    function checkAnswer(selectedIndex) {

        if (answered) return;

        answered = true;

        const correctAnswer = questions[currentQuestion].answer;

        const labels =
            answerOptions.querySelectorAll(".answer-option");

        labels.forEach(function (label, index) {

            const radio = label.querySelector("input");
            radio.disabled = true;

            if (index === correctAnswer) {
                label.classList.add("correct");
            }

            if (index === selectedIndex && index !== correctAnswer) {
                label.classList.add("incorrect");
            }
        });

        if (selectedIndex === correctAnswer) {

            score++;

            quizResult.textContent =
                "Correct Answer! Well Done! 🎉";

        } else {

            quizResult.textContent =
                "Wrong Answer! Correct Answer: " +
                questions[currentQuestion].options[correctAnswer];
        }

        scoreCounter.textContent = `Score: ${score}`;

        nextButton.disabled = false;

        nextButton.textContent =
            currentQuestion === questions.length - 1
                ? "View Result"
                : "Next Question →";
    }

    function showResult() {

        questionCounter.textContent = "Quiz Completed";

        scoreCounter.textContent =
            `Final Score: ${score}/${questions.length}`;

        progressFill.style.width = "100%";

        questionText.textContent =
            `Your Score: ${score} out of ${questions.length}`;

        answerOptions.innerHTML = "";

        quizResult.textContent =
            score === questions.length
                ? "Excellent! All answers are correct! 🏆"
                : "Good effort! Keep practising! 💛";

        nextButton.hidden = true;
        restartButton.hidden = false;
    }

    nextButton.addEventListener("click", function () {

        if (!answered) return;

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;
            showQuestion();

        } else {

            showResult();
        }
    });

    restartButton.addEventListener("click", function () {

        currentQuestion = 0;
        score = 0;

        showQuestion();
    });

    showQuestion();

});
