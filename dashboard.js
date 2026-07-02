// =====================================
// dashboard.js
// Final Version
// =====================================

// Check Login
const isLoggedIn = localStorage.getItem("isLoggedIn");

if (isLoggedIn !== "true") {
    alert("Please Login First!");
    window.location.href = "login.html";
}

// Welcome User
const welcome = document.getElementById("welcome");
const userName = localStorage.getItem("userName");

if (userName) {
    welcome.innerHTML = "Welcome, " + userName + " 👋";
} else {
    welcome.innerHTML = "Welcome Student 👋";
}

// Open Course
function openCourse(course) {

    // Save Selected Course
    localStorage.setItem("selectedCourse", course);

    // Reset Previous Progress
    localStorage.removeItem("currentTopic");
    localStorage.removeItem("topicNumber");
    localStorage.removeItem("completedTopics");

    // Open Roadmap
    window.location.href = "roadmap.html";
}

// Logout
function logout() {

    if (confirm("Are you sure you want to logout?")) {

        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("selectedCourse");

        alert("Logout Successful");

        window.location.href = "login.html";
    }
}

// Show Progress
let progress = Number(localStorage.getItem("progress")) || 0;

console.log("Progress : " + progress + "%");

// Certificate Button
function openCertificate() {

    if (progress >= 100) {

        window.location.href = "certificate.html";

    } else {

        alert("Complete the course first.");

    }
}

// Quiz Button
function openQuiz() {

    if (progress >= 100) {

        window.location.href = "quiz.html";

    } else {

        alert("Complete all topics first.");

    }
}