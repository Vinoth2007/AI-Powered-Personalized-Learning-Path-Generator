// ==========================
// AI Learning Path Generator
// script.js
// ==========================
// Project Loaded
window.onload = function () {
    console.log("AI Learning Path Generator Loaded Successfully!");
};
// ==========================
// Get Started Button
// ==========================
function startLearning() {
    alert("Welcome to AI Learning Path Generator!");
    window.location.href = "register.html";
}
// ==========================
// Select Course
// ==========================
function selectCourse(course) {
    localStorage.setItem("selectedCourse", course);
    alert(course + " Learning Path Selected!");
    window.location.href = "login.html";
}
// ==========================
// Show Selected Course
// ==========================
function showCourse() {
    const course = localStorage.getItem("selectedCourse");
    if (course) {
        console.log("Selected Course : " + course);
    }
}
showCourse();
// ==========================
// AI Recommendation
// ==========================
function recommendCourse(score) {
    if (score >= 80) {
        return "Python";
    }
    else if (score >= 60) {
        return "Java";
    }
    else if (score >= 40) {
        return "C";
    }
    else {
        return "C++";
    }
}
// Example
let score = 75;
console.log("Recommended Course : " + recommendCourse(score));
// ==========================
// Smooth Scroll
// ==========================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
// ==========================
// Button Hover Animation
// ==========================
const buttons = document.querySelectorAll("button");
buttons.forEach(button => {
    button.addEventListener("mouseover", () => {
        button.style.transform = "scale(1.05)";
    });
    button.addEventListener("mouseout", () => {
        button.style.transform = "scale(1)";
    });
});
// ==========================
// Future Dashboard Support
// ==========================
function openDashboard() {
    window.location.href = "dashboard.html";
}