
const questionsData = [
    { question: "What does HTML stand for?", answers: ["Hyper Text Markup Language", "High Tech Machine Learning", "Hyperlink and Text Markup Language", "Home Tool Markup Language"], correctIndex: 0 },
    { question: "What does CPU stand for?", answers: ["Computer Personal Unit", "Central Processing Unit", "Central Process Unit", "Computer Processing User"], correctIndex: 1 },
    { question: "True or False: JavaScript is exactly the same as Java.", answers: ["True", "False"], correctIndex: 1 },
    { question: "Which of these is a version control system?", answers: ["Python", "Git", "Docker", "React"], correctIndex: 1 },
    { question: "What does RAM stand for?", answers: ["Random Access Memory", "Read Access Memory", "Run All Memory", "Random Application Memory"], correctIndex: 0 },
    { question: "What does CSS stand for?", answers: ["Creative Style System", "Computer Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"], correctIndex: 2 },
    { question: "True or False: Solid State Drives (SSDs) have moving mechanical parts.", answers: ["True", "False"], correctIndex: 1 },
    { question: "What does HTTP stand for?", answers: ["HyperText Transfer Protocol", "HyperText Transmission Process", "Hyper Transfer Text Protocol", "Hyperlink Transfer Technology"], correctIndex: 0 },
    { question: "Which company originally developed the React framework?", answers: ["Google", "Apple", "Facebook (Meta)", "Microsoft"], correctIndex: 2 },
    { question: "True or False: Python is a compiled programming language.", answers: ["True", "False"], correctIndex: 1 }, // It's interpreted
    { question: "What is the main function of an IP address?", answers: ["To run software", "To identify a device on a network", "To store data", "To power the CPU"], correctIndex: 1 },
    { question: "What does SQL stand for?", answers: ["Standard Query Logic", "Structured Question Language", "System Query Language", "Structured Query Language"], correctIndex: 3 },
    { question: "True or False: L x is an open-source operating system.", answers: ["True", "False"], correctIndex: 0 },
    { question: "Which data struc e operates on a Last In, First Out (LIFO) principle?", answers: ["Queue", "Array", "Stack", "Linked List"], correctIndex: 2 },
    { question: "What is the proc  of finding and fixing errors in software code called?", answers: ["Compiling", "Executing", "Debugging", "Parsing"], correctIndex: 2 }
];

let shuffledQuestions, currentQuestionIndex, score, timer, timeLeft;
const maxTime = 15; // 15 seconds per question

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const timeLeftDisplay = document.getElementById('time-left');
const scoreDisplay = document.getElementById('score');
const progressFill = document.getElementById('progress-fill');
const questionCounter = document.getElementById('question-counter');

// Start Quiz
document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('home-btn').addEventListener('click', goHome );

function startGame() {
    startScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');
    
    // Functionality: Randomized questions
    shuffledQuestions = questionsData.sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    score = 0;
    scoreDisplay.innerText = score;
    
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    showQuestion(shuffledQuestions[currentQuestionIndex]);
    startTimer();
    
    // Update Progress Bar
    const progress = ((currentQuestionIndex) / shuffledQuestions.length) * 100;
    progressFill.style.width = `${progress}%`;
    questionCounter.innerText = `Question ${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
}

function showQuestion(question) {
    questionText.innerText = question.question;
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.innerText = answer;
        button.classList.add('btn', 'answer-btn');
        if (index === question.correctIndex) {
            button.dataset.correct = true;
        }
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    clearInterval(timer);
    timeLeft = maxTime;
    timeLeftDisplay.innerText = timeLeft;
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeLeftDisplay.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeout();
        }
    }, 1000);
}

// Functionality: Instant Feedback
function selectAnswer(e) {
    clearInterval(timer);
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    
    if (isCorrect) {
        score += 10;
        scoreDisplay.innerText = score;
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("wrong");
        // Show the correct answer
        Array.from(answerButtons.children).forEach(button => {
            if (button.dataset.correct === "true") button.classList.add("correct");
        });
    }

    // Disable buttons to prevent multiple clicks
    Array.from(answerButtons.children).forEach(button => button.disabled = true);

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < shuffledQuestions.length) {
            setNextQuestion();
        } else {
            endQuiz();
        }
    }, 1500); // Wait 1.5 seconds so user can see feedback
}

function handleTimeout() {
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") button.classList.add("correct");
        button.disabled = true;
    });
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < shuffledQuestions.length) {
            setNextQuestion();
        } else {
            endQuiz();
        }
    }, 1500);
}

// Gamification & Leaderboards
function endQuiz() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    document.getElementById('final-score').innerText = score;
    
    // Gamification Badges
    let badge = "Novice 🥉";
    if (score >= 120) badge = "IT Master 🏆";
    else if (score >= 80) badge = "Pro 🥈";
    
    document.getElementById('badge-display').innerText = badge;
    saveScoreAndLoadLeaderboard();
}

function saveScoreAndLoadLeaderboard() {
    // Save to local storage for persistence
    let highscore = localStorage.getItem('ITQuizHighscore') || 0;
    if (score > highscore) {
        localStorage.setItem('ITQuizHighscore', score);
        highscore = score;
    }
    
    const leaderboardList = document.getElementById('leaderboard-list');
    leaderboardList.innerHTML = `
        <li><span>Best Local Score:</span> <strong>${highscore}</strong></li>
        <li><span>Last Attempt:</span> <strong>${score}</strong></li>
    `;
}
// Function to return to the start screen
function goHome() {
    resultScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    startScreen.classList.add('active');
}

document.getElementById('in-game-back-btn').addEventListener('click', goHome);

function goHome() {
    clearInterval(timer); // CRITICAL: Stop the timer if they leave mid-game!
    
    resultScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    startScreen.classList.add('active');
}
const leaderboardScreen = document.getElementById('leaderboard-screen');
const globalLeaderboardList = document.getElementById('global-leaderboard-list');

document.getElementById('view-leaderboard-btn').addEventListener('click', showLeaderboard);
document.getElementById('leaderboard-back-btn').addEventListener('click', goHome);


function endQuiz() {
    clearInterval(timer);
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    document.getElementById('final-score').innerText = score;
    
    let badge = "Novice 🥉";
    if (score >= 120) badge = "IT Master 🏆";
    else if (score >= 80) badge = "Pro 🥈";
    
    document.getElementById('badge-display').innerText = badge;
    
    saveNewScore(score); // Save the current attempt
}

function saveNewScore(newScore) {
    // Get existing scores or empty array
    let scores = JSON.parse(localStorage.getItem('ITQuizRanks')) || [];
    
    // Add new score
    scores.push(newScore);
    
    // Sort descending and keep top 5
    scores.sort((a, b) => b - a);
    scores = scores.slice(0, 5);
    
    localStorage.setItem('ITQuizRanks', JSON.stringify(scores));
}

function showLeaderboard() {
    startScreen.classList.remove('active');
    leaderboardScreen.classList.add('active');
    
    let scores = JSON.parse(localStorage.getItem('ITQuizRanks')) || [];
    globalLeaderboardList.innerHTML = scores.length > 0 
        ? scores.map((s, i) => `<li><span>#${i+1} Player</span> <span>${s} pts</span></li>`).join('')
        : "<li>No scores yet!</li>";
}

function goHome() {
    clearInterval(timer);
    resultScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    leaderboardScreen.classList.remove('active'); // Hide leaderboard too
    startScreen.classList.add('active');
}


