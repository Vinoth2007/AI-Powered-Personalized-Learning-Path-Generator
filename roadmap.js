// ==============================
// roadmap.js
// Part 1 - Course Data
// ==============================

// Get Selected Course
const course =
localStorage.getItem("selectedCourse") || "python";

// Show Course Name
document.getElementById("courseName").innerHTML =
course.toUpperCase() + " Learning Path";

// ==============================
// Roadmap Topics
// ==============================

const roadmap = {

    // ======================
    // PYTHON
    // ======================

    python: [

        "Introduction to Python",
        "Python Installation",
        "Variables",
        "Data Types",
        "Operators",
        "If Else",
        "Loops",
        "Functions",
        "Lists",
        "OOP"

    ],

    // ======================
    // JAVA
    // ======================

    java: [

        "Introduction to Java",
        "JDK Installation",
        "Variables (Java)",
        "Data Types (Java)",
        "Operators (Java)",
        "If Else (Java)",
        "Loops (Java)",
        "Methods",
        "Arrays",
        "OOP (Java)"

    ],

    // ======================
    // C
    // ======================

    c: [

        "Introduction to C",
        "C Installation",
        "Variables (C)",
        "Data Types (C)",
        "Operators (C)",
        "If Else (C)",
        "Loops (C)",
        "Functions (C)",
        "Arrays (C)",
        "Pointers"

    ],

    // ======================
    // C++
    // ======================

    cpp: [

        "Introduction to C++",
        "C++ Installation",
        "Variables (C++)",
        "Data Types (C++)",
        "Operators (C++)",
        "If Else (C++)",
        "Loops (C++)",
        "Functions (C++)",
        "Classes",
        "OOP (C++)"

    ]

};
// ==============================
// Part 2 - Display Roadmap
// ==============================

// Get Roadmap Container
const roadmapContainer =
document.getElementById("roadmapContainer");

// Get Topics
const topics = roadmap[course];

// Display Topics
topics.forEach(function(topic, index) {

    // Create Card
    const topicCard = document.createElement("div");

    topicCard.className = "topic";

    topicCard.innerHTML = `

        <h3>Topic ${index + 1}</h3>

        <p>${topic}</p>

    `;

    // Open Video Page
    topicCard.addEventListener("click", function () {

        localStorage.setItem("currentTopic", topic);

        localStorage.setItem("topicNumber", index + 1);

        window.location.href = "video.html";

    });

    roadmapContainer.appendChild(topicCard);

});

// ==============================
// Progress
// ==============================

let progress =
Number(localStorage.getItem("progress")) || 0;

document.getElementById("progressBar").value =
progress;

document.getElementById("progressText").innerHTML =
progress + "% Completed";

// ==============================
// Buttons
// ==============================

function startCourse() {

    localStorage.setItem("currentTopic", topics[0]);

    localStorage.setItem("topicNumber", 1);

    window.location.href = "video.html";

}

function goDashboard() {

    window.location.href = "dashboard.html";

}// ==============================
// Part 3 - Progress & Completion
// ==============================

// Total Topics
const totalTopics = topics.length;

// Completed Topics
let completedTopics =
JSON.parse(localStorage.getItem("completedTopics")) || [];

// Update Progress
function updateProgress() {

    let percentage = Math.round(
        (completedTopics.length / totalTopics) * 100
    );

    localStorage.setItem("progress", percentage);

    document.getElementById("progressBar").value = percentage;

    document.getElementById("progressText").innerHTML =
        percentage + "% Completed";

}

// Complete Current Topic
function completeCurrentTopic() {

    const currentTopic =
    localStorage.getItem("currentTopic");

    if (!completedTopics.includes(currentTopic)) {

        completedTopics.push(currentTopic);

        localStorage.setItem(
            "completedTopics",
            JSON.stringify(completedTopics)
        );

    }

    updateProgress();

}

// Continue Learning
function continueLearning() {

    let next = completedTopics.length;

    if (next < totalTopics) {

        localStorage.setItem(
            "currentTopic",
            topics[next]
        );

        localStorage.setItem(
            "topicNumber",
            next + 1
        );

        window.location.href = "video.html";

    } else {

        alert("🎉 Course Completed!");

        localStorage.setItem("quizUnlocked", "true");

        window.location.href = "quiz.html";

    }

}

// Open Quiz
function openQuiz() {

    if (completedTopics.length === totalTopics) {

        window.location.href = "quiz.html";

    } else {

        alert("Complete all topics first.");

    }

}

// Load Progress
updateProgress();
function openCourse(course) {

    // Selected Course
    localStorage.setItem("selectedCourse", course);

    // Reset Previous Course Data
    localStorage.removeItem("currentTopic");
    localStorage.removeItem("topicNumber");
    localStorage.removeItem("completedTopics");
    localStorage.removeItem("progress");
    localStorage.removeItem("quizUnlocked");

    // Open Roadmap
    window.location.href = "roadmap.html";

}