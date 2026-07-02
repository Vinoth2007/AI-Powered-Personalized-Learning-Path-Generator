// ==============================
// quiz.js - Part 1
// ==============================

// Questions
const questions = [

{
question:"1. Python is a ______ ?",

options:[
"Programming Language",
"Database",
"Browser",
"Operating System"
],

answer:0

},

{
question:"2. Which keyword is used to define a function in Python?",

options:[
"function",
"def",
"fun",
"define"
],

answer:1

},

{
question:"3. Java is a ______ language.",

options:[
"Object Oriented",
"Markup",
"Database",
"Scripting"
],

answer:0

},

{
question:"4. Which symbol is used for comments in Python?",

options:[
"//",
"#",
"/* */",
"--"
],

answer:1

},

{
question:"5. Which loop is available in C?",

options:[
"For",
"While",
"Do While",
"All of the Above"
],

answer:3

},

{
question:"6. C++ supports ______.",

options:[
"OOP",
"HTML",
"CSS",
"SQL"
],

answer:0

},

{
question:"7. Which keyword creates an object in Java?",

options:[
"create",
"new",
"object",
"class"
],

answer:1

},

{
question:"8. Which data type stores decimal numbers?",

options:[
"int",
"float",
"char",
"boolean"
],

answer:1

},

{
question:"9. Which operator checks equality?",

options:[
"=",
"==",
"!=",
">"
],

answer:1

},

{
question:"10. HTML stands for?",

options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Tool Markup Language",
"None"
],

answer:0

}

];

// Variables
let currentQuestion = 0;

let score = 0;

let userAnswers = [];

// Load First Question
loadQuestion();
// ==============================
// quiz.js - Part 2
// Load Questions
// ==============================

// Load Question
function loadQuestion() {

    const q = questions[currentQuestion];

    document.getElementById("questionNumber").innerHTML =
        "Question " + (currentQuestion + 1) + " / " + questions.length;

    document.getElementById("question").innerHTML =
        q.question;

    document.getElementById("option0").innerHTML =
        q.options[0];

    document.getElementById("option1").innerHTML =
        q.options[1];

    document.getElementById("option2").innerHTML =
        q.options[2];

    document.getElementById("option3").innerHTML =
        q.options[3];

    // Clear old selection
    document.querySelectorAll('input[name="answer"]').forEach(radio => {
        radio.checked = false;
    });

    // Load saved answer
    if (userAnswers[currentQuestion] !== undefined) {

        document.querySelector(
            'input[name="answer"][value="' +
            userAnswers[currentQuestion] +
            '"]'
        ).checked = true;

    }

    updateProgressBar();
}

// Save Selected Answer
function saveAnswer() {

    const selected =
        document.querySelector('input[name="answer"]:checked');

    if (selected) {

        userAnswers[currentQuestion] =
            Number(selected.value);

    }

}

// Next Question
function nextQuestion() {

    saveAnswer();

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        loadQuestion();

    }

}

// Previous Question
function previousQuestion() {

    saveAnswer();

    if (currentQuestion > 0) {

        currentQuestion--;

        loadQuestion();

    }

}

// Progress Bar
function updateProgressBar() {

    let progress =
        ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progressBar").style.width =
        progress + "%";

}
// ==============================  
// quiz.js - Part 3  
// Timer + Submit + Result  
// ==============================  
  
// Timer  
let timeLeft = 600; // 10 Minutes  
  
const timer = setInterval(function () {  
  
    let minutes = Math.floor(timeLeft / 60);  
  
    let seconds = timeLeft % 60;  
  
    document.getElementById("timer").innerHTML =  
        minutes + ":" + (seconds < 10 ? "0" : "") + seconds;  
  
    timeLeft--;  
  
    if (timeLeft < 0) {  
  
        clearInterval(timer);  
  
        submitQuiz();  
  
    }  
  
}, 1000);  
  
// ==============================  
// Submit Quiz  
// ==============================  
  
function submitQuiz() {  
  
    saveAnswer();  
  
    score = 0;  
  
    // Calculate Score  
    for (let i = 0; i < questions.length; i++) {  
  
        if (userAnswers[i] === questions[i].answer) {  
  
            score++;  
  
        }  
  
    }  
  
    clearInterval(timer);  
  
    let percentage = (score / questions.length) * 100;  
  
    // Save Score  
    localStorage.setItem("quizScore", percentage);  
  
    // Unlock Certificate  
    if (percentage >= 60) {  
  
        localStorage.setItem("certificateUnlocked", "true");  
  
        document.getElementById("result").innerHTML =  
  
            "🎉 Congratulations!<br>" +  
            "Score : " + score + "/" + questions.length +  
            "<br>Percentage : " + percentage + "%" +  
            "<br><br>✅ Certificate Unlocked";  
  
    } else {  
  
        localStorage.setItem("certificateUnlocked", "false");  
  
        document.getElementById("result").innerHTML =  
  
            "❌ You Did Not Pass.<br>" +  
            "Score : " + score + "/" + questions.length +  
            "<br>Percentage : " + percentage + "%" +  
            "<br><br>Please Try Again.";  
  
    }  
  
}  
  
// ==============================  
// Restart Quiz  
// ==============================  
  
function restartQuiz() {  
  
    localStorage.removeItem("quizScore");  
  
    localStorage.removeItem("certificateUnlocked");  
  
    location.reload();  
  
}